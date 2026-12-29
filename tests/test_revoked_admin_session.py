"""Una sessió revocada enmig d'una petició d'administració dona l'error de sessió, no un 500."""
import pytest
from fastapi.testclient import TestClient

from test_central_session import module, oidc_client  # noqa: F401

FILES = {'max_file_bytes': 1, 'group_quota_bytes': 2, 'student_quota_bytes': 1, 'students_can_upload': False}
ROUTES = [
    ('GET', '/api/admin/files/settings', None),
    ('PUT', '/api/admin/files/settings', FILES),
    ('GET', '/api/admin/transfer/settings', None),
    ('PUT', '/api/admin/transfer/settings', {'enabled': False}),
]


def send(client, method, path, body):
    client.headers['Origin'] = 'http://testserver'
    return client.request(method, path, json=body)


@pytest.mark.parametrize('method,path,body', ROUTES)
def test_session_revoked_between_two_reads(module, monkeypatch, method, path, body):  # noqa: F811
    admin = oidc_client(module, {'sub': 'admin'}, role='administrador')
    assert send(admin, method, path, body).status_code == 200
    anonymous = send(TestClient(module.app), method, path, body)
    assert anonymous.status_code == 403

    auth, reads = module.commons.auth, []
    read_cookie = auth.oidc_cookie

    def revoke_after_first_read(request):
        session = read_cookie(request)
        if not reads:
            auth.revoke_oidc_session(request)
        reads.append(session)
        return session

    monkeypatch.setattr(auth, 'oidc_cookie', revoke_after_first_read)
    with module.get_conn() as db:
        tables = ('classroom_file_settings', 'classroom_transfer_settings')
        before = [[tuple(row) for row in db.execute(f'SELECT * FROM {name}')] for name in tables]
    response = send(admin, method, path, body)
    assert reads[0]
    assert (response.status_code, response.json()) == (anonymous.status_code, anonymous.json())
    with module.get_conn() as db:
        assert [[tuple(row) for row in db.execute(f'SELECT * FROM {name}')] for name in tables] == before


@pytest.mark.parametrize('role', ['profesor', 'alumno'])
@pytest.mark.parametrize('method,path,body', ROUTES)
def test_other_roles_stay_out(module, role, method, path, body):  # noqa: F811
    assert send(oidc_client(module, {}, role=role), method, path, body).status_code == 403
