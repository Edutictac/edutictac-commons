"""Routers propis de l'ID API, en l'ordre en què es munten."""

from . import apps, assignments, groups, itineraries, lliurex, sessions, student, system, play, files, transfer

ROUTERS = [
    system.router,
    files.router,
    play.router,
    sessions.router,
    lliurex.router,
    groups.router,
    transfer.router,
    student.router,
    assignments.router,
    itineraries.router,
    apps.router,
]
