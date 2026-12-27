"""Límit d'intents fallits de codi i PIN per IP, i temps de resposta igual si el codi no existix."""

from __future__ import annotations

import itertools
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

ROOT = Path(__file__).parents[1] / 'services/id-api'
sys.path.insert(0, str(ROOT / 'vendor'))
sys.path.insert(0, str(ROOT))

from idapi import context  # noqa: E402
from idapi.routes import sessions  # noqa: E402
from idapi.security import CODE_ALPHABET, hash_pin  # noqa: E402
from test_central_session import module  # noqa: E402, F401

CODES = [''.join(chars) for chars in itertools.product(CODE_ALPHABET, repeat=3)]


@pytest.fixture
def classroom(module):  # noqa: F811
    """Trenta alumnes amb PIN 1234 i resums ràpids, per a no allargar les proves."""
    module.commons.settings.pin_hash_iterations = 1
    encoded = hash_pin('1234', 1)
    pupils = CODES[-30:]
    with module.get_conn() as db:
        db.executemany(
            "INSERT INTO student_identities (id,group_id,public_code,pin_hash,created_at,updated_at) "
            "VALUES (?,'group',?,?,'2026','2026')",
            [(f'pupil-{code}', code, encoded) for code in pupils],
        )
    return module, pupils


def login(client, code, pin='1234', ip='203.0.113.7'):
    return client.post('/api/auth/student', json={'public_code': code, 'pin': pin},
                       headers={'X-Real-IP': ip}).status_code


def test_failures_with_many_codes_end_in_429(classroom):
    module, pupils = classroom
    client = TestClient(module.app)
    states = [login(client, code) for code in CODES[:context.LOGIN_FAILURES_MAX + 5]]
    assert states == [401] * context.LOGIN_FAILURES_MAX + [429] * 5
    # Un PIN bo tampoc passa mentre dura el límit: si passara, es podria continuar provant.
    assert login(client, pupils[0]) == 429
    # Les altres connexions no ho noten.
    assert login(client, pupils[0], ip='203.0.113.8') == 200


def test_a_whole_class_enters_from_one_address(classroom):
    module, pupils = classroom
    client = TestClient(module.app)
    # Tota la classe s'equivoca dues voltes abans d'entrar, i després torna a entrar.
    for _ in range(2):
        assert {login(client, code, '9999') for code in pupils} == {401}
    for _ in range(5):
        assert [login(client, code) for code in pupils] == [200] * 30


def test_ipv6_addresses_of_one_network_share_the_limit(classroom):
    module, pupils = classroom
    client = TestClient(module.app)
    for number, code in enumerate(CODES[:context.LOGIN_FAILURES_MAX]):
        assert login(client, code, ip=f'2001:db8:0:1::{number + 1:x}') == 401
    assert login(client, pupils[0], ip='2001:db8:0:1:ffff::1') == 429
    assert login(client, pupils[0], ip='2001:db8:0:2::1') == 200


def test_unknown_codes_cost_the_same_hash_as_known_ones(classroom, monkeypatch):
    module, pupils = classroom
    client = TestClient(module.app)
    checked = []
    real = sessions.verify_pin

    def spy(pin, encoded):
        checked.append(encoded.split('$')[:2])
        return real(pin, encoded)

    monkeypatch.setattr(sessions, 'verify_pin', spy)
    assert login(client, pupils[0], '9999') == 401
    assert login(client, CODES[0], '9999') == 401
    assert len(checked) == 2 and checked[0] == checked[1]
