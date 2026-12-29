"""Documents del Banc assignats a una aula: només els propis i només per a la seua aula.

El Banc se substituïx per un de mínim que, com el de veritat, distingix majúscules.
"""
from types import SimpleNamespace

import httpx
import pytest
from fastapi import Response
from fastapi.testclient import TestClient

from test_central_session import module, oidc_client  # noqa: F401

DOCUMENT = 'teacher-upload:Ab_Cd-Ef9-'
OWNERS = {'Ab_Cd-Ef9-': 'oidc:laia', 'Pau-Doc': 'oidc:pau'}


@pytest.fixture
def classroom(module, monkeypatch):  # noqa: F811
    laia, pau = (oidc_client(module, {'sub': sub}) for sub in ('laia', 'pau'))
    bank = SimpleNamespace(calls=[], down=False)

    def fake_bank(url, headers=None, timeout=None):
        if bank.down:
            raise httpx.ConnectError('down')
        path = url.split('/api/', 1)[1]
        bank.calls.append(path)
        request = httpx.Request('GET', url)
        name = path.removeprefix('internal/').split('/')[1]
        if name not in OWNERS:
            return httpx.Response(404, request=request)
        if path == f'internal/documents/{name}':
            return httpx.Response(200, json={'id': name, 'owner_uid': OWNERS[name]}, request=request)
        assert path == f'documents/{name}/download'
        return httpx.Response(200, content=b'text of ' + name.encode(), request=request)

    monkeypatch.setattr(httpx, 'get', fake_bank)
    with module.get_conn() as db:
        for group, teacher in (('laia-group', laia), ('pau-group', pau)):
            teacher.id = teacher.get('/api/auth/me').json()['identity']['id']
            db.execute("INSERT INTO groups (id,name,created_by_teacher_id,created_at,updated_at) VALUES (?,?,?,'2026','2026')",
                       (group, group, teacher.id))
            db.execute("INSERT INTO student_identities (id,group_id,public_code,pin_hash,created_at,updated_at) VALUES (?,?,'K8M','unused','2026','2026')",
                       (group + '-pupil', group))
    return SimpleNamespace(module=module, laia=laia, pau=pau, bank=bank)


def pupil(room, group):
    response = Response()
    room.module.set_student_session(response, group + '-pupil')
    client = TestClient(room.module.app)
    client.headers['Cookie'] = response.headers['set-cookie'].split(';')[0]
    return client


def assign(teacher, group, activity=DOCUMENT, **extra):
    return teacher.post('/api/teacher/activity-assignments', json={
        'group_id': group, 'app_id': 'resource', 'activity_id': activity, 'title': 'Document', **extra})


def store(room, group, teacher_id, activity, launch_url=''):
    """Assignació que ja era en la base, per exemple d'una versió anterior o d'un trasllat."""
    with room.module.get_conn() as db:
        db.execute("""INSERT INTO activity_assignments
            (id,app_id,activity_id,title,launch_url,group_id,created_by_teacher_id,active,created_at,updated_at)
            VALUES ('stored','resource',?,'Document',?,?,?,1,'2026','2026')""", (activity, launch_url, group, teacher_id))
    return 'stored'


def launch(client, assignment_id):
    return client.post('/api/student/launch-token', json={'assignment_id': assignment_id})


def open_document(client, assignment_id):
    token = launch(client, assignment_id).json()['token']
    return client.get(f'/api/student/activity-assignments/{assignment_id}/resource', params={'launch_token': token})


def test_a_document_keeps_its_identifier_and_opens_in_its_classroom(classroom):
    created = assign(classroom.laia, 'laia-group')
    assert created.status_code == 201
    assert created.json()['assignment']['activity_id'] == DOCUMENT
    response = open_document(pupil(classroom, 'laia-group'), created.json()['assignment']['id'])
    assert response.status_code == 200
    assert response.content == b'text of Ab_Cd-Ef9-'


def test_students_of_another_classroom_cannot_open_it(classroom):
    assignment = assign(classroom.laia, 'laia-group').json()['assignment']['id']
    token = launch(pupil(classroom, 'laia-group'), assignment).json()['token']
    outsider = pupil(classroom, 'pau-group')
    assert launch(outsider, assignment).status_code == 404
    path = f'/api/student/activity-assignments/{assignment}/resource'
    assert outsider.get(path, params={'launch_token': token}).status_code == 401
    assert TestClient(classroom.module.app).get(path, params={'launch_token': token}).status_code == 401


@pytest.mark.parametrize('activity', [
    DOCUMENT, 'teacher-upload:missing', 'TEACHER-UPLOAD:Ab_Cd-Ef9-', 'teacher-upload:', 'teacher-upload:..', 'teacher-upload:a/b'])
def test_a_teacher_cannot_assign_a_document_that_is_not_theirs(classroom, activity):
    assert assign(classroom.pau, 'pau-group', activity).status_code == 404
    with classroom.module.get_conn() as db:
        assert db.execute("SELECT COUNT(*) FROM activity_assignments").fetchone()[0] == 0


def test_the_shared_teacher_token_owns_no_documents(classroom):
    client = TestClient(classroom.module.app, headers={'Authorization': 'Bearer synthetic-session-test-teacher'})
    with classroom.module.get_conn() as db:
        db.execute("UPDATE groups SET created_by_teacher_id='teacher-token' WHERE id='pau-group'")
    assert assign(client, 'pau-group').status_code == 404


def test_a_classroom_that_is_not_theirs_is_checked_before_the_document(classroom):
    assert assign(classroom.laia, 'pau-group').json()['detail'] == 'group not found'
    assert classroom.bank.calls == []


def test_a_stored_assignment_of_someone_elses_document_does_not_open(classroom):
    assignment = store(classroom, 'pau-group', classroom.pau.id, DOCUMENT)
    assert open_document(pupil(classroom, 'pau-group'), assignment).status_code == 404
    assert not any(path.endswith('/download') for path in classroom.bank.calls)


def test_an_assignment_stored_in_lowercase_recovers_its_identifier(classroom):
    url = 'http://bank.test/api/documents/Ab_Cd-Ef9-/download'
    assignment = store(classroom, 'laia-group', classroom.laia.id, 'teacher-upload:ab_cd-ef9', url)
    assert open_document(pupil(classroom, 'laia-group'), assignment).content == b'text of Ab_Cd-Ef9-'


def test_the_link_cannot_swap_the_assigned_document(classroom):
    url = 'http://bank.test/api/documents/Ab_Cd-Ef9-/download'
    assignment = store(classroom, 'pau-group', classroom.pau.id, 'teacher-upload:ab_cd-ef9', url)
    assert open_document(pupil(classroom, 'pau-group'), assignment).status_code == 404
    with classroom.module.get_conn() as db:
        db.execute("UPDATE activity_assignments SET activity_id='teacher-upload:other'")
    assert open_document(pupil(classroom, 'pau-group'), assignment).status_code == 404


def test_without_the_bank_nothing_is_assigned_or_spent(classroom):
    assignment = assign(classroom.laia, 'laia-group').json()['assignment']['id']
    client = pupil(classroom, 'laia-group')
    token = launch(client, assignment).json()['token']
    path = f'/api/student/activity-assignments/{assignment}/resource'
    classroom.bank.down = True
    assert assign(classroom.laia, 'laia-group').status_code == 502
    assert client.get(path, params={'launch_token': token}).status_code == 502
    classroom.bank.down = False
    assert client.get(path, params={'launch_token': token}).status_code == 200


def test_public_catalogue_resources_do_not_ask_the_bank(classroom):
    created = assign(classroom.pau, 'pau-group', 'teacher-link:some-key', launch_url='https://example.org/x')
    assert created.status_code == 201
    assert classroom.bank.calls == []
