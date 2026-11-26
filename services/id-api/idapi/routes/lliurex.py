"""Accés de l'alumnat amb la sessió de LliureX (Epoptes) i codi+PIN."""

from __future__ import annotations

import os
import sqlite3
from typing import Any

from fastapi import APIRouter, Body, Depends, HTTPException, Request, Response

from ..context import Commons, client_ip, commons
from ..db import iso_now
from ..lliurex_auth import (
    LliurexAmbiguous,
    LliurexNotFound,
    LliurexUnavailable,
    LliurexUserRejected,
    PENDING_COOKIE,
    PENDING_TTL_SECONDS,
    normalize_group_code,
)
from ..models import LliurexLoginIn, LliurexSelectIn, LliurexSettingsIn, public_identity

router = APIRouter()


def _enabled(c: Commons) -> None:
    if not c.settings.lliurex_login_enabled:
        raise HTTPException(status_code=404, detail="LliureX login is disabled")


def _rate(c: Commons, request: Request, action: str) -> None:
    if c.rate_limited(f"{action}:{client_ip(request)}"):
        raise HTTPException(status_code=429, detail="too many attempts")


def _resolved_client(c: Commons, request: Request) -> dict[str, Any]:
    try:
        return c.lliurex.resolve(client_ip(request))
    except LliurexUnavailable as exc:
        raise HTTPException(status_code=503, detail="Epoptes is unavailable") from exc
    except LliurexNotFound as exc:
        raise HTTPException(status_code=404, detail="client is not connected") from exc
    except LliurexAmbiguous as exc:
        raise HTTPException(status_code=409, detail="multiple sessions on this client") from exc
    except LliurexUserRejected as exc:
        raise HTTPException(status_code=403, detail="user is not a student account") from exc


def _identity_row(c: Commons, conn: sqlite3.Connection, identity_id: str) -> sqlite3.Row | None:
    return conn.execute(
        "SELECT i.*, a.login_name FROM student_identities i "
        "LEFT JOIN student_accounts a ON a.id = i.account_id WHERE i.id = ?",
        (identity_id,),
    ).fetchone()


def _account(c: Commons, conn: sqlite3.Connection, account_id: str) -> sqlite3.Row | None:
    return conn.execute("SELECT * FROM student_accounts WHERE id = ?", (account_id,)).fetchone()


def _pending(request: Request, c: Commons) -> dict[str, Any] | None:
    cookie = c.cookies.decode(request.cookies.get(PENDING_COOKIE))
    if not cookie or not cookie.get("lliurex") or not isinstance(cookie.get("account_id"), str):
        return None
    return cookie


def _set_pending(response: Response, c: Commons, account: sqlite3.Row, client: dict[str, Any]) -> None:
    response.set_cookie(
        PENDING_COOKIE,
        c.cookies.encode({
            "lliurex": True,
            "account_id": account["id"],
            "login_name": account["login_name"],
            "ip": client.get("ip", ""),
            "mac": client.get("mac", ""),
        }),
        **c.cookies.options(max_age=PENDING_TTL_SECONDS),
    )


def _clear_pending(response: Response, c: Commons) -> None:
    response.delete_cookie(PENDING_COOKIE, **c.cookies.delete_options())


def _client_from_pending(pending: dict[str, Any], request: Request) -> dict[str, Any]:
    return {
        "ip": str(pending.get("ip") or client_ip(request)),
        "mac": str(pending.get("mac") or ""),
    }


def _start_session(c: Commons, response: Response, identity: sqlite3.Row, account_id: str, client: dict[str, Any]) -> None:
    c.auth.set_student_session(
        response,
        identity["id"],
        account_id=account_id,
        auth_source="lliurex",
        client_ip=client.get("ip") or None,
        client_mac=client.get("mac") or None,
        ttl_days=c.settings.lliurex_session_hours / 24,
    )


def _join_group(c: Commons, conn: sqlite3.Connection, account: sqlite3.Row, group_code: str, client: dict[str, Any]) -> sqlite3.Row:
    try:
        group = c.lliurex.find_group(conn, group_code)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail="invalid group code") from exc
    if not group:
        raise HTTPException(status_code=404, detail="group not found")
    ts = iso_now()
    existing = c.lliurex.identity_in_group(conn, account["id"], group["id"])
    if existing:
        if not existing["active"]:
            raise HTTPException(status_code=409, detail="identity is revoked")
        identity = _identity_row(c, conn, existing["id"])
        c.lliurex.touch_identity(conn, identity["id"], client)
        return identity
    return c.lliurex.create_identity(conn, group["id"], account["id"], client, ts)


@router.post("/api/auth/lliurex/epoptes")
def lliurex_epoptes_login(
    request: Request,
    response: Response,
    payload: LliurexLoginIn | None = Body(default=None),
    c: Commons = Depends(commons),
) -> dict[str, Any]:
    """Mapeja la IP del navegador a un client d'Epoptes i obri la sessió."""
    _enabled(c)
    _rate(c, request, "lliurex-login")
    client = _resolved_client(c, request)
    ts = iso_now()
    with c.connect() as conn:
        account = c.lliurex.ensure_account(conn, client["login_name"], ts)
        group_code = (payload.group_code if payload else "").strip()
        if group_code:
            identity = _join_group(c, conn, account, group_code, client)
            conn.commit()
            _clear_pending(response, c)
            _start_session(c, response, identity, account["id"], client)
            return {"identity": public_identity(identity)}
        identities = c.lliurex.identities(conn, account["id"])
        if len(identities) == 1:
            identity = _identity_row(c, conn, identities[0]["id"])
            c.lliurex.touch_identity(conn, identity["id"], client)
            conn.commit()
            _clear_pending(response, c)
            _start_session(c, response, identity, account["id"], client)
            return {"identity": public_identity(identity)}
        _set_pending(response, c, account, client)
        if not identities:
            return {"needs_group": True, "login_name": account["login_name"]}
        return {"needs_selection": True, "login_name": account["login_name"], "identities": identities}


@router.post("/api/student/lliurex/join")
def lliurex_join(
    payload: LliurexLoginIn,
    request: Request,
    response: Response,
    c: Commons = Depends(commons),
) -> dict[str, Any]:
    _enabled(c)
    _rate(c, request, "lliurex-join")
    pending = _pending(request, c)
    if not pending:
        raise HTTPException(status_code=401, detail="LliureX session expired")
    client = _client_from_pending(pending, request)
    with c.connect() as conn:
        account = _account(c, conn, str(pending["account_id"]))
        if not account:
            _clear_pending(response, c)
            raise HTTPException(status_code=401, detail="account not found")
        identity = _join_group(c, conn, account, payload.group_code, client)
        conn.commit()
        _clear_pending(response, c)
        _start_session(c, response, identity, account["id"], client)
        return {"identity": public_identity(identity)}


@router.post("/api/student/lliurex/select")
def lliurex_select(
    payload: LliurexSelectIn,
    request: Request,
    response: Response,
    c: Commons = Depends(commons),
) -> dict[str, Any]:
    _enabled(c)
    _rate(c, request, "lliurex-select")
    pending = _pending(request, c)
    if not pending:
        raise HTTPException(status_code=401, detail="LliureX session expired")
    client = _client_from_pending(pending, request)
    with c.connect() as conn:
        account = _account(c, conn, str(pending["account_id"]))
        if not account:
            _clear_pending(response, c)
            raise HTTPException(status_code=401, detail="account not found")
        identity = _identity_row(c, conn, payload.identity_id)
        if not identity or identity["account_id"] != account["id"] or not identity["active"]:
            raise HTTPException(status_code=404, detail="identity not found")
        c.lliurex.touch_identity(conn, identity["id"], client)
        conn.commit()
        _clear_pending(response, c)
        _start_session(c, response, identity, account["id"], client)
        return {"identity": public_identity(identity)}


@router.get("/api/student/lliurex/status")
def lliurex_status(request: Request, c: Commons = Depends(commons)) -> dict[str, Any]:
    _enabled(c)
    pending = _pending(request, c)
    if not pending:
        return {"pending": False}
    with c.connect() as conn:
        account = _account(c, conn, str(pending["account_id"]))
        if not account:
            return {"pending": False}
        return {
            "pending": True,
            "login_name": account["login_name"],
            "identities": c.lliurex.identities(conn, account["id"]),
        }

def _require_admin(c: Commons, request: Request) -> str:
    if not c.auth.is_oidc_admin(request):
        raise HTTPException(status_code=403, detail="administrator required")
    return str(c.auth.oidc_cookie(request)["id"])


def _settings_payload(c: Commons) -> dict[str, Any]:
    with c.connect() as conn:
        row = conn.execute(
            "SELECT lliurex_login_enabled, updated_at, updated_by FROM feature_settings WHERE id = 1"
        ).fetchone()
    return {
        "enabled": bool(row["lliurex_login_enabled"]) if row else bool(c.settings.lliurex_login_enabled),
        "available": os.path.exists(c.settings.lliurex_epoptes_socket),
        "session_hours": c.settings.lliurex_session_hours,
        "updated_at": row["updated_at"] if row else "",
        "updated_by": row["updated_by"] if row else "",
    }


@router.get("/api/admin/lliurex/settings")
def get_lliurex_settings(request: Request, c: Commons = Depends(commons)) -> dict[str, Any]:
    _require_admin(c, request)
    return _settings_payload(c)


@router.put("/api/admin/lliurex/settings")
def put_lliurex_settings(
    payload: LliurexSettingsIn,
    request: Request,
    c: Commons = Depends(commons),
) -> dict[str, Any]:
    if request.headers.get("sec-fetch-site") == "cross-site":
        raise HTTPException(status_code=403, detail="origin not allowed")
    actor = _require_admin(c, request)
    with c.connect() as conn:
        conn.execute(
            "UPDATE feature_settings SET lliurex_login_enabled = ?, updated_at = ?, updated_by = ? WHERE id = 1",
            (int(payload.enabled), iso_now(), actor),
        )
    c.settings.lliurex_login_enabled = payload.enabled
    return _settings_payload(c)
