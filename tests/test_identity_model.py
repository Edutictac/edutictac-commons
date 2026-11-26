"""Model de comptes d'alumnat i identitats per aula."""

import sqlite3
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).parents[1] / "services/id-api"
sys.path.insert(0, str(ROOT / "vendor"))
sys.path.insert(0, str(ROOT))

from idapi.db import Database, iso_now  # noqa: E402
from idapi.models import public_identity, public_teacher_identity  # noqa: E402


@pytest.fixture
def db(tmp_path):
    database = Database(str(tmp_path / "id.db"))
    database.migrate()
    ts = iso_now()
    with database.connect() as conn:
        conn.execute(
            "INSERT INTO groups (id, name, created_at, updated_at) VALUES ('g1', 'G1', ?, ?)",
            (ts, ts),
        )
        conn.execute(
            "INSERT INTO groups (id, name, created_at, updated_at) VALUES ('g2', 'G2', ?, ?)",
            (ts, ts),
        )
        conn.execute(
            "INSERT INTO student_accounts (id, login_name, created_at, updated_at) VALUES ('a1', 'alumnat', ?, ?)",
            (ts, ts),
        )
    return database


def add_identity(conn, identity_id, group_id, *, account_id=None, auth_source=None, ts=None):
    ts = ts or iso_now()
    columns = ["id", "group_id", "public_code", "pin_hash", "account_id", "created_at", "updated_at"]
    values = [identity_id, group_id, identity_id[-3:].upper().ljust(3, "X"), "hidden", account_id, ts, ts]
    if auth_source is not None:
        columns.append("auth_source")
        values.append(auth_source)
    conn.execute(
        f"INSERT INTO student_identities ({', '.join(columns)}) VALUES ({', '.join('?' for _ in values)})",
        values,
    )


def test_account_can_have_identities_in_multiple_groups(db):
    with db.connect() as conn:
        add_identity(conn, "i-one", "g1", account_id="a1", auth_source="lliurex")
        add_identity(conn, "i-two", "g2", account_id="a1", auth_source="lliurex")
    with db.connect() as conn:
        rows = conn.execute(
            "SELECT group_id FROM student_identities WHERE account_id = 'a1' ORDER BY group_id"
        ).fetchall()
    assert [row["group_id"] for row in rows] == ["g1", "g2"]


def test_same_account_cannot_repeat_in_one_group(db):
    with db.connect() as conn:
        add_identity(conn, "i-one", "g1", account_id="a1", auth_source="lliurex")
    with pytest.raises(sqlite3.IntegrityError):
        with db.connect() as conn:
            add_identity(conn, "i-dup", "g1", account_id="a1", auth_source="lliurex")


def test_pin_identity_defaults_to_pin_source(db):
    with db.connect() as conn:
        add_identity(conn, "i-pin", "g1")
    with db.connect() as conn:
        row = conn.execute("SELECT account_id, auth_source FROM student_identities WHERE id = 'i-pin'").fetchone()
    assert row["account_id"] is None
    assert row["auth_source"] == "pin"


def test_public_identity_includes_account_login_name(db):
    with db.connect() as conn:
        add_identity(conn, "i-lliurex", "g1", account_id="a1", auth_source="lliurex")
        row = conn.execute(
            "SELECT i.*, a.login_name FROM student_identities i "
            "LEFT JOIN student_accounts a ON a.id = i.account_id WHERE i.id = 'i-lliurex'"
        ).fetchone()
    identity = public_identity(row)
    assert identity["login_name"] == "alumnat"
    assert identity["auth_source"] == "lliurex"
    assert identity["public_code"] == "REX"


def test_public_teacher_identity_includes_source_and_hides_hash(db):
    with db.connect() as conn:
        add_identity(conn, "i-lliurex", "g1", account_id="a1", auth_source="lliurex")
        row = conn.execute(
            "SELECT i.id, i.public_code, a.login_name, i.auth_source, i.active, i.created_at, "
            "i.pin_rotated_at, g.id AS group_id, g.name AS group_name, g.tenant_id "
            "FROM student_identities i JOIN groups g ON g.id = i.group_id "
            "LEFT JOIN student_accounts a ON a.id = i.account_id WHERE i.id = 'i-lliurex'"
        ).fetchone()
    identity = public_teacher_identity(row)
    assert identity["login_name"] == "alumnat"
    assert identity["auth_source"] == "lliurex"
    assert "pin_hash" not in identity


def test_deleting_account_cascades_identities(db):
    with db.connect() as conn:
        add_identity(conn, "i-one", "g1", account_id="a1", auth_source="lliurex")
        conn.execute("DELETE FROM student_accounts WHERE id = 'a1'")
    with db.connect() as conn:
        assert conn.execute("SELECT COUNT(*) FROM student_identities").fetchone()[0] == 0
