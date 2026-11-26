"""API d'accés de l'alumnat amb la sessió de LliureX (Epoptes)."""

import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

ROOT = Path(__file__).parents[1] / "services/id-api"
sys.path.insert(0, str(ROOT / "vendor"))
sys.path.insert(0, str(ROOT))

from idapi.app import create_app  # noqa: E402
from idapi.db import iso_now  # noqa: E402
from idapi.lliurex_auth import (  # noqa: E402
    LliurexAmbiguous,
    LliurexNotFound,
    LliurexUnavailable,
    LliurexUserRejected,
)
from idapi.settings import Settings  # noqa: E402


def make_app(tmp_path, *, enabled=True):
    settings = Settings(
        db_path=str(tmp_path / "id.db"),
        session_secret="synthetic-session-secret-for-tests",
        teacher_token="synthetic-teacher-token",
        cookie_secure=False,
        lliurex_login_enabled=enabled,
        lliurex_session_hours=12,
        lliurex_inventory_ttl_seconds=0,
    )
    app = create_app(settings)
    return app, app.state.commons


def add_group(c, group_id="g1", code="GABCDE", label="Aula 1"):
    with c.connect() as conn:
        conn.execute(
            "INSERT INTO groups (id, name, label, created_at, updated_at) VALUES (?, ?, ?, ?, ?)",
            (group_id, code, label, iso_now(), iso_now()),
        )


def resolve_client(ip="10.0.0.5", user="alumnat"):
    return {
        "login_name": user,
        "uid": 1000,
        "mac": "52:54:00:00:00:05",
        "ip": ip,
        "hostname": "pc-aula-05",
    }


def test_first_login_creates_account_then_joins_group_and_opens_session(tmp_path):
    app, c = make_app(tmp_path)
    add_group(c)
    c.lliurex.resolve = lambda ip, force=False: resolve_client(ip)
    client = TestClient(app, headers={"X-Real-IP": "10.0.0.5"})

    first = client.post("/api/auth/lliurex/epoptes", json={})
    assert first.status_code == 200
    assert first.json()["needs_group"] is True
    assert first.json()["login_name"] == "alumnat"

    joined = client.post("/api/student/lliurex/join", json={"group_code": "GABCDE"})
    assert joined.status_code == 200
    identity = joined.json()["identity"]
    assert identity["login_name"] == "alumnat"
    assert identity["auth_source"] == "lliurex"
    assert identity["public_code"]

    me = client.get("/api/auth/me")
    assert me.status_code == 200
    assert me.json()["identity"]["login_name"] == "alumnat"

    with c.connect() as conn:
        account = conn.execute("SELECT * FROM student_accounts WHERE login_name='alumnat'").fetchone()
        row = conn.execute("SELECT * FROM student_identities WHERE id=?", (identity["id"],)).fetchone()
        session = conn.execute("SELECT * FROM student_sessions WHERE identity_id=?", (identity["id"],)).fetchone()
    assert account and row and session
    assert row["account_id"] == account["id"]
    assert row["auth_source"] == "lliurex"
    assert session["account_id"] == account["id"]
    assert session["auth_source"] == "lliurex"
    assert session["client_ip"] == "10.0.0.5"


def test_existing_identity_enters_directly(tmp_path):
    app, c = make_app(tmp_path)
    add_group(c)
    c.lliurex.resolve = lambda ip, force=False: resolve_client(ip)
    client = TestClient(app, headers={"X-Real-IP": "10.0.0.5"})
    assert client.post("/api/auth/lliurex/epoptes", json={}).json()["needs_group"] is True
    assert client.post("/api/student/lliurex/join", json={"group_code": "GABCDE"}).status_code == 200

    again = TestClient(app, headers={"X-Real-IP": "10.0.0.5"}).post("/api/auth/lliurex/epoptes", json={})
    assert again.status_code == 200
    assert again.json()["identity"]["login_name"] == "alumnat"
    assert "needs_group" not in again.json()


def test_multiple_groups_requires_selection(tmp_path):
    app, c = make_app(tmp_path)
    add_group(c, "g1", "GABCDE", "Aula 1")
    add_group(c, "g2", "GFGHIJ", "Aula 2")
    c.lliurex.resolve = lambda ip, force=False: resolve_client(ip)
    with c.connect() as conn:
        account = c.lliurex.ensure_account(conn, "alumnat")
        c.lliurex.create_identity(conn, "g1", account["id"], resolve_client())
        second = c.lliurex.create_identity(conn, "g2", account["id"], resolve_client())
    client = TestClient(app, headers={"X-Real-IP": "10.0.0.5"})
    first = client.post("/api/auth/lliurex/epoptes", json={})
    assert first.status_code == 200
    assert first.json()["needs_selection"] is True
    assert len(first.json()["identities"]) == 2
    assert all("public_code" not in item for item in first.json()["identities"])

    selected = client.post("/api/student/lliurex/select", json={"identity_id": second["id"]})
    assert selected.status_code == 200
    assert selected.json()["identity"]["group_id"] == "g2"


def test_revoked_identity_cannot_rejoin(tmp_path):
    app, c = make_app(tmp_path)
    add_group(c)
    c.lliurex.resolve = lambda ip, force=False: resolve_client(ip)
    with c.connect() as conn:
        account = c.lliurex.ensure_account(conn, "alumnat")
        identity = c.lliurex.create_identity(conn, "g1", account["id"], resolve_client())
        conn.execute("UPDATE student_identities SET active=0 WHERE id=?", (identity["id"],))
    client = TestClient(app, headers={"X-Real-IP": "10.0.0.5"})
    first = client.post("/api/auth/lliurex/epoptes", json={})
    assert first.status_code == 200 and first.json()["needs_group"] is True
    joined = client.post("/api/student/lliurex/join", json={"group_code": "GABCDE"})
    assert joined.status_code == 409


def test_join_without_pending_cookie_is_rejected(tmp_path):
    app, c = make_app(tmp_path)
    add_group(c)
    client = TestClient(app, headers={"X-Real-IP": "10.0.0.5"})
    assert client.post("/api/student/lliurex/join", json={"group_code": "GABCDE"}).status_code == 401


@pytest.mark.parametrize("error,status", [
    (LliurexNotFound("missing"), 404),
    (LliurexAmbiguous("ambiguous"), 409),
    (LliurexUnavailable("down"), 503),
    (LliurexUserRejected("teacher"), 403),
])
def test_epoptes_errors_are_mapped(tmp_path, error, status):
    app, c = make_app(tmp_path)
    def fail(ip, force=False):
        raise error
    c.lliurex.resolve = fail
    client = TestClient(app, headers={"X-Real-IP": "10.0.0.5"})
    assert client.post("/api/auth/lliurex/epoptes", json={}).status_code == status


def test_disabled_feature_returns_404(tmp_path):
    app, c = make_app(tmp_path, enabled=False)
    client = TestClient(app, headers={"X-Real-IP": "10.0.0.5"})
    assert client.post("/api/auth/lliurex/epoptes", json={}).status_code == 404


def test_invalid_group_code_is_rejected(tmp_path):
    app, c = make_app(tmp_path)
    c.lliurex.resolve = lambda ip, force=False: resolve_client(ip)
    client = TestClient(app, headers={"X-Real-IP": "10.0.0.5"})
    assert client.post("/api/auth/lliurex/epoptes", json={}).json()["needs_group"] is True
    assert client.post("/api/student/lliurex/join", json={"group_code": "bad code"}).status_code == 400


def test_admin_can_enable_and_persist_the_feature(tmp_path):
    app, c = make_app(tmp_path, enabled=False)
    c.auth.is_oidc_admin = lambda request: True
    c.auth.oidc_cookie = lambda request: {"id": "oidc:admin"}
    client = TestClient(app)
    initial = client.get("/api/admin/lliurex/settings")
    assert initial.status_code == 200
    assert initial.json()["enabled"] is False
    saved = client.put("/api/admin/lliurex/settings", json={"enabled": True})
    assert saved.status_code == 200
    assert saved.json()["enabled"] is True
    assert c.settings.lliurex_login_enabled is True
    with c.connect() as conn:
        assert conn.execute("SELECT lliurex_login_enabled FROM feature_settings WHERE id=1").fetchone()[0] == 1
