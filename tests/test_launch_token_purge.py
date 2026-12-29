"""Els testimonis de llançament caducats se'n van amb les sessions caducades."""
from datetime import timedelta

from fastapi import Response

from test_central_session import module, student_client  # noqa: F401


def test_expired_launch_tokens_are_purged_without_losing_the_started_mark(module):  # noqa: F811
    from idapi.db import now_utc
    now = now_utc()
    past, future = ((now + timedelta(minutes=minutes)).isoformat() for minutes in (-1, 4))
    with module.get_conn() as db:
        for assignment in ('done', 'open', 'new'):
            db.execute("""INSERT INTO activity_assignments
                (id,app_id,activity_id,title,group_id,created_by_teacher_id,active,created_at,updated_at)
                VALUES (?,'play',?,'','group','t',1,'2026','2026')""", (assignment, assignment))
        db.execute("INSERT INTO student_identities (id,group_id,public_code,pin_hash,created_at,updated_at) VALUES ('b','group','K8M','unused','2026','2026')")
        for token, pupil, assignment, created, expires, consumed in [
            ('old-1', 'a', 'done', '2026-01-01', past, None),
            ('old-2', 'a', 'done', '2026-01-02', past, '2026-01-02'),
            ('last', 'a', 'done', '2026-01-03', past, None),
            ('replaced', 'a', 'open', '2026-01-01', past, None),
            ('live-1', 'a', 'open', '2026-01-02', future, None),
            ('live-2', 'a', 'open', '2026-01-03', future, None),
            ('classmate', 'b', 'done', '2026-01-01', past, None),
        ]:
            db.execute("INSERT INTO app_launch_tokens VALUES (?,?,?,?,'play',?,?,?,?)",
                       (token, token, pupil, assignment, assignment, created, expires, consumed))
    pupil = student_client(module)

    def started():
        return {row['id']: row['started'] for row in pupil.get('/api/student/dashboard').json()['assignments']}

    assert started() == {'done': True, 'open': True, 'new': False}
    module.set_oidc_cookie(Response(), {'iss': module.OIDC_ISSUER_URL, 'sub': 'person'}, 'profesor')
    with module.get_conn() as db:
        left = {row['id'] for row in db.execute('SELECT id FROM app_launch_tokens')}
    # De cada alumne i activitat en queda un: el tauler el necessita per a dir «començada».
    assert left == {'last', 'live-1', 'live-2', 'classmate'}
    assert started() == {'done': True, 'open': True, 'new': False}
