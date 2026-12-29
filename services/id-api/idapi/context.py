"""Context compartit per totes les rutes d'una instància de l'ID API."""

from __future__ import annotations

import hashlib
import hmac
import ipaddress
import logging
import secrets
import sqlite3
import time
from datetime import timedelta
from typing import Any

from authlib.integrations.starlette_client import OAuth
from fastapi import Request, Response

from edutictac_community.ratelimit import RateLimiter

from .auth import Auth, build_oauth
from .db import Database, iso_now, now_utc
from .security import (
    OIDC_COOKIE,
    OIDC_SESSION_TTL_SECONDS,
    SESSION_TTL_DAYS,
    Cookies,
    hash_pin,
    hash_token,
)
from .settings import Settings

RATE_WINDOW = 60
RATE_MAX = 12
# Entrades fallides amb codi i PIN des d'una mateixa connexió, siga quin siga el codi.
# És ample perquè un centre sencer pot eixir per una sola IP.
LOGIN_FAILURES_WINDOW = 10 * 60
LOGIN_FAILURES_MAX = 120


class FailureLimiter(RateLimiter):
    """Compta només els intents que han fallat: cridar-lo n'apunta un."""

    def blocked(self, key: str) -> bool:
        now = time.monotonic()
        with self._lock:
            recent = [hit for hit in self._hits.get(key, ()) if now - hit <= self.window_seconds]
        return len(recent) >= self.max_calls


class Commons:
    def __init__(self, settings: Settings):
        self.settings = settings
        self.db = Database(settings.db_path)
        self.cookies = Cookies(settings)
        self.auth = Auth(settings, self.cookies, self.db)
        self.oauth: OAuth = build_oauth(settings)
        self.rate_limiter = RateLimiter(max_calls=RATE_MAX, window_seconds=RATE_WINDOW)
        self.login_failures = FailureLimiter(max_calls=LOGIN_FAILURES_MAX, window_seconds=LOGIN_FAILURES_WINDOW)
        self.logger = logging.getLogger("edutictac.id.oidc")
        # El Rebost s'instal·la amb les extensions; necessita les regles
        # d'identitat ja creades.
        self.rebost: Any = None
        from .classroom_files import ClassroomFiles
        self.files = ClassroomFiles(self)

    def connect(self) -> sqlite3.Connection:
        return self.db.connect()

    def rate_limited(self, key: str) -> bool:
        return self.rate_limiter(key)

    def hash_pin(self, pin: str) -> str:
        return hash_pin(pin, self.settings.pin_hash_iterations)

    def purge_expired(self, conn: sqlite3.Connection) -> None:
        """Esborra sessions docents i testimonis de llançament caducats.

        De cada alumne i activitat es conserva l'últim testimoni, encara que haja
        caducat: el tauler el consulta per a saber si l'activitat s'ha començat.
        """
        now = iso_now()
        conn.execute("DELETE FROM oidc_sessions WHERE expires_at <= ?", (now,))
        conn.execute(
            """
            DELETE FROM app_launch_tokens
            WHERE expires_at <= ? AND id NOT IN (
                SELECT id FROM (
                    SELECT id, MAX(created_at) FROM app_launch_tokens
                    GROUP BY identity_id, assignment_id
                )
            )
            """,
            (now,),
        )

    def oidc_pseudonym(self, subject: str) -> str:
        return hmac.new(
            self.settings.session_secret.encode(),
            f"{self.settings.oidc_issuer_url}:{subject}".encode(),
            hashlib.sha256,
        ).hexdigest()[:20]

    def oidc_teacher_id(self, subject: str) -> str:
        """Identificador docent de Commons per a un `sub` d'Authentik, que és el que guarda el Banc."""
        return f"oidc:{self.oidc_pseudonym(subject)}"

    def set_oidc_cookie(self, response: Response, claims: dict[str, Any], role: str) -> None:
        # El subjecte és opac i propi del proveïdor. Basta per a relacionar
        # registres de Commons sense copiar dades de perfil.
        issuer = self.settings.oidc_issuer_url
        subject = str(claims.get("sub", ""))
        pseudonym = self.oidc_pseudonym(subject)
        rebost_sid = self.rebost.issue_oidc(issuer, subject)
        session_token = secrets.token_urlsafe(32)
        created_at = now_utc()
        expires_at = created_at + timedelta(seconds=OIDC_SESSION_TTL_SECONDS)
        with self.connect() as conn:
            self.purge_expired(conn)
            conn.execute(
                """
                INSERT INTO oidc_sessions
                    (id, token_hash, issuer, subject, role, created_at, expires_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    secrets.token_urlsafe(18),
                    hash_token(session_token),
                    issuer,
                    subject,
                    role,
                    created_at.isoformat(),
                    expires_at.isoformat(),
                ),
            )
        response.set_cookie(
            OIDC_COOKIE,
            self.cookies.encode({
                "oidc": True,
                "sid": session_token,
                "rebost_sid": rebost_sid,
                "iss": issuer,
                "sub": subject,
                "id": f"oidc:{pseudonym}",
                "pseudonym": pseudonym,
                "username": str(
                    claims.get("preferred_username")
                    or claims.get("username")
                    or claims.get("email")
                    or ""
                ),
                # Nom visible del compte; només es torna a la mateixa persona.
                "name": str(claims.get("name") or "")[:120],
                "role": role,
            }),
            **self.cookies.options(max_age=OIDC_SESSION_TTL_SECONDS),
        )


def commons(request: Request) -> Commons:
    """Dependència FastAPI: context de l'aplicació que atén la petició."""
    return request.app.state.commons


def client_ip(request: Request) -> str:
    """IP del client real darrere del portal.

    L'id-api no publica cap port: només hi arriben el portal nginx i els
    serveis interns. nginx sobreescriu `X-Real-IP` amb `$remote_addr`, així
    que un client no pot falsificar-lo des de fora. Si la capçalera no és una
    IP vàlida, es conserva la dels peer directes.
    """
    peer = request.client.host if request.client else "?"
    forwarded = (request.headers.get("x-real-ip") or "").strip()
    if forwarded:
        try:
            ipaddress.ip_address(forwarded)
        except ValueError:
            return peer
        return forwarded
    return peer


def client_network(request: Request) -> str:
    """Connexió del client per als límits: la IPv4, o la xarxa /64 si és IPv6.

    En IPv6 cada equip disposa d'una /64 sencera i pot canviar d'adreça a voluntat.
    """
    ip = client_ip(request)
    try:
        address = ipaddress.ip_address(ip)
    except ValueError:
        return ip
    if address.version == 4:
        return ip
    if address.ipv4_mapped:
        return str(address.ipv4_mapped)
    return str(ipaddress.ip_network((address.packed, 64), strict=False))
