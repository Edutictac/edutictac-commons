"""Mapeig IP -> usuari d'Epoptes i comptes d'alumnat LliureX."""

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).parents[1] / "services/id-api"
sys.path.insert(0, str(ROOT / "vendor"))
sys.path.insert(0, str(ROOT))

from idapi.db import Database, iso_now  # noqa: E402
from idapi.lliurex_auth import (  # noqa: E402
    LliurexAmbiguous,
    LliurexEpoptesAuth,
    LliurexNotFound,
    LliurexUserRejected,
    normalize_group_code,
    normalize_ip,
)
from idapi.models import public_identity  # noqa: E402
from idapi.settings import Settings  # noqa: E402


class FakeAdapter:
    def __init__(self, clients):
        self.clients = clients
        self.calls = 0

    def inventory(self):
        self.calls += 1
        return [dict(item) for item in self.clients]


def client(**overrides):
    value = {
        "handle": "10.0.0.5:1234",
        "mac": "52:54:00:00:00:05",
        "uid": "1000",
        "hostname": "pc-aula-05",
        "version": "1.0",
        "user": "alumnat",
        "ip": "10.0.0.5",
    }
    value.update(overrides)
    return value


def settings(**overrides):
    values = {
        "session_secret": "synthetic-session-secret-for-tests",
        "lliurex_login_enabled": True,
        "lliurex_inventory_ttl_seconds": 60,
        "lliurex_server_macs": ("52:54:00:00:00:01",),
        "pin_hash_iterations": 1000,
    }
    values.update(overrides)
    return Settings(**values)


def test_resolve_maps_source_ip_to_student_user():
    adapter = FakeAdapter([client(), client(handle="10.0.0.6:1", ip="10.0.0.6", user="altre")])
    auth = LliurexEpoptesAuth(settings(), adapter=adapter)
    assert auth.resolve("10.0.0.5")["login_name"] == "alumnat"
    assert adapter.calls == 1
    auth.resolve("10.0.0.5")
    assert adapter.calls == 1  # cache


def test_resolve_rejects_loopback_system_server_and_teacher():
    auth = LliurexEpoptesAuth(settings(), adapter=FakeAdapter([client()]))
    with pytest.raises(LliurexNotFound):
        auth.resolve("127.0.0.1")
    auth = LliurexEpoptesAuth(settings(), adapter=FakeAdapter([client(uid="0", user="root")]))
    with pytest.raises(LliurexNotFound):
        auth.resolve("10.0.0.5")
    auth = LliurexEpoptesAuth(settings(), adapter=FakeAdapter([client(mac="52:54:00:00:00:01")]))
    with pytest.raises(LliurexNotFound):
        auth.resolve("10.0.0.5")
    auth = LliurexEpoptesAuth(settings(), adapter=FakeAdapter([client(user="n.cognom")]))
    with pytest.raises(LliurexUserRejected):
        auth.resolve("10.0.0.5")


def test_resolve_rejects_multiple_user_sessions_on_one_client():
    auth = LliurexEpoptesAuth(settings(), adapter=FakeAdapter([
        client(handle="10.0.0.5:1", user="alumnat"),
        client(handle="10.0.0.5:2", user="alumnat"),
    ]))
    with pytest.raises(LliurexAmbiguous):
        auth.resolve("10.0.0.5")


def test_ip_and_group_normalization():
    assert normalize_ip("::ffff:10.0.0.5") == "10.0.0.5"
    assert normalize_ip("10.0.0.5") == "10.0.0.5"
    assert normalize_ip("not-an-ip") == ""
    assert normalize_group_code("gabcde") == "GABCDE"
    with pytest.raises(ValueError):
        normalize_group_code("bad code")


def test_account_identity_creation_keeps_hidden_credentials(tmp_path):
    database = Database(str(tmp_path / "id.db"))
    database.migrate()
    auth = LliurexEpoptesAuth(settings(), adapter=FakeAdapter([]))
    ts = iso_now()
    with database.connect() as conn:
        conn.execute("INSERT INTO groups (id, name, created_at, updated_at) VALUES ('g1', 'GABCDE', ?, ?)", (ts, ts))
        conn.execute("INSERT INTO groups (id, name, created_at, updated_at) VALUES ('g2', 'GFGHIJ', ?, ?)", (ts, ts))
    with database.connect() as conn:
        account = auth.ensure_account(conn, "alumnat", ts)
        assert auth.identities(conn, account["id"]) == []
        identity = auth.create_identity(conn, "g1", account["id"], {"ip": "10.0.0.5", "mac": "52:54:00:00:00:05"}, ts)
        public = public_identity(identity)
        assert public["login_name"] == "alumnat"
        assert public["auth_source"] == "lliurex"
        assert public["public_code"]
        assert len(auth.identities(conn, account["id"])) == 1
        auth.create_identity(conn, "g2", account["id"], {"ip": "10.0.0.5", "mac": "52:54:00:00:00:05"}, ts)
        assert len(auth.identities(conn, account["id"])) == 2
    with database.connect() as conn:
        row = conn.execute("SELECT pin_hash FROM student_identities WHERE group_id='g1'").fetchone()
        assert row["pin_hash"].startswith("pbkdf2_sha256$")
