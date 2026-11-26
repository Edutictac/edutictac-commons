"""Accés de l'alumnat amb la sessió de LliureX a través d'Epoptes.

Epoptes publica, per a cada client, l'UID, el nom d'usuari, la IP i la MAC.
Commons mapeja la IP d'origen de la petició al client i usa `user` com a
`login_name`. No es demana ni es guarda cap contrasenya de la GVA.

Epoptes no és un proveïdor d'autenticació: un alumne amb shell local podria
executar un client fals o manipular `user`. Per això el mapeig exigeix una
sola sessió d'usuari per IP/MAC, rebutja el propi servidor i deixa sempre el
codi+PIN com a alternativa.
"""

from __future__ import annotations

import ipaddress
import re
import secrets
import sqlite3
import threading
import time
from typing import Any

from quiosc.epoptes import Epoptes, EpoptesError

from .db import iso_now
from .security import hash_pin, make_code, make_pin
from .settings import Settings

PENDING_COOKIE = "edutictac_lliurex_pending"
PENDING_TTL_SECONDS = 5 * 60
GROUP_CODE_RE = re.compile(r"^[A-Z2-9]{4,12}$")
# L'alumnat de la GVA usa nomcogn1cogn2, sense punt. Els docents usen
# n.cognom1cognom2 i queden fora d'este flux.
STUDENT_LOGIN_RE = re.compile(r"^[a-z][a-z0-9]{2,63}$")


class LliurexUnavailable(Exception):
    pass


class LliurexNotFound(Exception):
    pass


class LliurexAmbiguous(Exception):
    pass


class LliurexUserRejected(Exception):
    pass


def normalize_ip(value: Any) -> str:
    try:
        address = ipaddress.ip_address(str(value or "").strip())
    except ValueError:
        return ""
    if isinstance(address, ipaddress.IPv6Address) and address.ipv4_mapped:
        address = address.ipv4_mapped
    return str(address)


def normalize_group_code(value: Any) -> str:
    code = str(value or "").strip().upper()
    if not GROUP_CODE_RE.fullmatch(code):
        raise ValueError("invalid group code")
    return code


class LliurexEpoptesAuth:
    def __init__(self, settings: Settings, adapter: Any | None = None):
        self.settings = settings
        self._adapter = adapter
        self._lock = threading.Lock()
        self._cache: list[dict[str, Any]] = []
        self._cache_at = 0.0

    def _adapter_or_create(self) -> Any:
        if self._adapter is None:
            self._adapter = Epoptes(self.settings.lliurex_epoptes_socket, trusted_uid=0)
        return self._adapter

    def inventory(self, *, force: bool = False) -> list[dict[str, Any]]:
        with self._lock:
            now = time.monotonic()
            if not force and self._cache_at and now - self._cache_at < self.settings.lliurex_inventory_ttl_seconds:
                return [dict(item) for item in self._cache]
            try:
                clients = self._adapter_or_create().inventory()
            except EpoptesError as exc:
                raise LliurexUnavailable("Epoptes is unavailable") from exc
            self._cache = [dict(item) for item in clients]
            self._cache_at = now
            return [dict(item) for item in self._cache]

    def resolve(self, ip: Any, *, force: bool = False) -> dict[str, Any]:
        normalized = normalize_ip(ip)
        if not normalized or ipaddress.ip_address(normalized).is_loopback:
            raise LliurexNotFound("loopback is not a student client")
        server_macs = set(self.settings.lliurex_server_macs)
        rejected = False
        matches: list[dict[str, Any]] = []
        for client in self.inventory(force=force):
            if normalize_ip(client.get("ip")) != normalized:
                continue
            try:
                uid = int(client.get("uid", "0"))
            except (TypeError, ValueError):
                continue
            if uid <= 0:
                continue
            mac = str(client.get("mac", "")).strip().lower()
            if not mac or mac in server_macs:
                continue
            login_name = str(client.get("user", "")).strip().lower()
            if not STUDENT_LOGIN_RE.fullmatch(login_name):
                rejected = True
                continue
            matches.append({
                "login_name": login_name,
                "uid": uid,
                "mac": mac,
                "ip": normalized,
                "hostname": str(client.get("hostname", "")).strip()[:128],
            })
        if not matches:
            if rejected:
                raise LliurexUserRejected("user is not a student account")
            raise LliurexNotFound("client is not connected to Epoptes")
        if len(matches) != 1:
            raise LliurexAmbiguous("multiple user sessions on the same client")
        return matches[0]

    def ensure_account(self, conn: sqlite3.Connection, login_name: str, ts: str | None = None) -> sqlite3.Row:
        ts = ts or iso_now()
        row = conn.execute("SELECT * FROM student_accounts WHERE login_name = ?", (login_name,)).fetchone()
        if row:
            return row
        account_id = secrets.token_urlsafe(16)
        conn.execute(
            "INSERT INTO student_accounts (id, login_name, created_at, updated_at) VALUES (?, ?, ?, ?)",
            (account_id, login_name, ts, ts),
        )
        return conn.execute("SELECT * FROM student_accounts WHERE id = ?", (account_id,)).fetchone()

    def identities(self, conn: sqlite3.Connection, account_id: str) -> list[dict[str, Any]]:
        rows = conn.execute(
            """
            SELECT i.id, i.group_id, g.name AS group_name, g.label AS group_label
            FROM student_identities i
            JOIN groups g ON g.id = i.group_id
            WHERE i.account_id = ? AND i.active = 1
            ORDER BY g.name, i.created_at
            """,
            (account_id,),
        ).fetchall()
        return [dict(row) for row in rows]

    def find_group(self, conn: sqlite3.Connection, code: str) -> sqlite3.Row | None:
        return conn.execute(
            "SELECT id, name, label FROM groups WHERE name = ?",
            (normalize_group_code(code),),
        ).fetchone()

    def identity_in_group(self, conn: sqlite3.Connection, account_id: str, group_id: str) -> sqlite3.Row | None:
        return conn.execute(
            "SELECT * FROM student_identities WHERE account_id = ? AND group_id = ?",
            (account_id, group_id),
        ).fetchone()

    def create_identity(
        self,
        conn: sqlite3.Connection,
        group_id: str,
        account_id: str,
        client: dict[str, Any],
        ts: str | None = None,
    ) -> sqlite3.Row:
        ts = ts or iso_now()
        for _attempt in range(200):
            code = make_code()
            if not conn.execute("SELECT 1 FROM student_identities WHERE public_code = ?", (code,)).fetchone():
                break
        else:
            raise LliurexUnavailable("unable to generate a hidden public code")
        # El PIN és intern i aleatori: no es mostra ni servix per a entrar.
        pin = make_pin(6)
        identity_id = secrets.token_urlsafe(16)
        conn.execute(
            """
            INSERT INTO student_identities
                (id, group_id, public_code, pin_hash, active, created_at, updated_at,
                 pin_rotated_at, account_id, auth_source, last_client_ip, last_client_mac)
            VALUES (?, ?, ?, ?, 1, ?, ?, ?, ?, 'lliurex', ?, ?)
            """,
            (
                identity_id,
                group_id,
                code,
                hash_pin(pin, self.settings.pin_hash_iterations),
                ts,
                ts,
                ts,
                account_id,
                client["ip"],
                client["mac"],
            ),
        )
        conn.execute("UPDATE groups SET updated_at = ? WHERE id = ?", (ts, group_id))
        return conn.execute(
            "SELECT i.*, a.login_name FROM student_identities i "
            "LEFT JOIN student_accounts a ON a.id = i.account_id WHERE i.id = ?",
            (identity_id,),
        ).fetchone()

    def touch_identity(self, conn: sqlite3.Connection, identity_id: str, client: dict[str, Any]) -> None:
        conn.execute(
            "UPDATE student_identities SET last_client_ip = ?, last_client_mac = ? WHERE id = ?",
            (client["ip"], client["mac"], identity_id),
        )
