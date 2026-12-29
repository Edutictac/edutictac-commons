"""Documents privats del Banc de recursos assignats a una aula.

El Banc servix qualsevol document al testimoni d'aplicació de Commons. Per això
és Commons qui comprova, en assignar-lo i cada vegada que s'obri, que el
document és de qui el va assignar.
"""

from __future__ import annotations

import re
import sqlite3

import httpx
from fastapi import HTTPException

from .context import Commons
from .models import DOCUMENT_PREFIX

DOCUMENT_ID_RE = re.compile(r"[A-Za-z0-9_-]{1,64}")
DOWNLOAD_URL_RE = re.compile(r"/documents/([A-Za-z0-9_-]{1,64})/download/?$")


def is_document(app_id: str, activity_id: str) -> bool:
    return app_id == "resource" and activity_id.startswith(DOCUMENT_PREFIX)


def document_id(activity_id: str, launch_url: str = "") -> str:
    """Identificador del document en el Banc, que distingix majúscules.

    Les assignacions antigues el tenen en minúscules i sense guions finals; el
    seu enllaç encara conserva l'original i només s'accepta si és el mateix.
    """
    stored = activity_id[len(DOCUMENT_PREFIX):]
    link = DOWNLOAD_URL_RE.search(launch_url or "")
    if link and link[1].lower().rstrip("-") == stored:
        return link[1]
    return stored


def bank_get(c: Commons, path: str) -> httpx.Response:
    try:
        response = httpx.get(
            f"{c.settings.resources_api_url}{path}",
            headers={"Authorization": f"Bearer {c.settings.token_for_app('recursos')}"},
            timeout=30,
        )
    except httpx.HTTPError as exc:
        c.logger.exception("resources document proxy failed")
        raise HTTPException(status_code=502, detail="document service unavailable") from exc
    if response.status_code == 404:
        raise HTTPException(status_code=404, detail="document not found")
    if response.status_code >= 400:
        raise HTTPException(status_code=502, detail="document service rejected the request")
    return response


def require_owned_document(c: Commons, document: str, teacher_id: str) -> None:
    """404 si el document no existix o no és del docent: no es distingix quin dels dos casos és."""
    if not DOCUMENT_ID_RE.fullmatch(document):
        raise HTTPException(status_code=404, detail="document not found")
    try:
        owner = str(bank_get(c, f"/api/internal/documents/{document}").json()["owner_uid"])
    except (ValueError, KeyError, TypeError) as exc:
        raise HTTPException(status_code=502, detail="document service rejected the request") from exc
    if not owner.startswith("oidc:") or c.oidc_teacher_id(owner[len("oidc:"):]) != teacher_id:
        raise HTTPException(status_code=404, detail="document not found")


def assigned_document(c: Commons, assignment: sqlite3.Row) -> httpx.Response:
    """Contingut d'un document assignat, si encara és de qui el va assignar."""
    document = document_id(assignment["activity_id"], assignment["launch_url"])
    require_owned_document(c, document, assignment["created_by_teacher_id"])
    return bank_get(c, f"/api/documents/{document}/download")
