# Validació de la publicació beta6.6

> Data: 2026-11-27. Versió: `0.1.1-beta6.6`.
> Esta publicació és independent de la línia beta6.5 de Rebost.

## Publicació

- `main` i branca `release/beta6.6` en Forgejo i GitHub:
  `0fcf5f1` (artefactes); font i versió `61667dc`.
- Etiqueta anotada `v0.1.1-beta6.6`.
- Paquet APT `edutictac-commons 0.1.1~beta6.6` amd64, 5.960.412 bytes,
  SHA-256 `52a88e7532304931c7eae8ed53d0cbf41ee6548e34384cf6de1bd45e300b633d`.
  InRelease, índex i descàrrega pública verificats amb la clau
  `/usr/share/keyrings/edutictac.gpg`.
- Imatges noves:
  - id-api `@sha256:6f57ca28a2aa81cf53d197314f247244779b44f4ebed7c6a8ef67b713fc0c8fc`
  - portal `@sha256:97f583666c171af4b7a7f2f9145fef62ce549c65b50254fcffe6170a4e12223e`
  - admin `@sha256:5054a78f086c2e97a8ef618c48c3ac23954556bdb40d4f462a96652e32ffa1ea`
- Play, Blocs, Llibres, Recursos i Recursos API conserven els digests de
  beta6.4 i s'han retagat a beta6.6.

## Proves

- Python sense les proves Play d'exportació/revisions: **632 aprovades,
  14 omeses**; les 37 proves Play seleccionades passen aïlladament.
- Navegador centrat en les àrees afectades: **194 aprovades**.
- Paquet: auditoria de rutes locals i credencials superada.

## Prova en les VM amb la imatge publicada

S'han baixat les imatges beta6.6 a `lliurex-profesor` i s'han recreat només
`id-api`, `portal` i `admin`. Des de `lliurex-alumno` (192.168.122.213):

- `POST /api/auth/lliurex/epoptes` → identitat amb `login_name=lliurex` i
  `auth_source=lliurex`.
- `GET /api/auth/me` → la mateixa identitat.
- Abans, amb el hotpatch, s'havia provat el primer accés:
  `needs_group` → unió a `GHOTPX` → identitat. El compte `lliurex` i el grup
  `GHOTPX` són sintètics de laboratori.

No s'ha desplegat producció. La pàgina pública `instala-commons.html` continua
en beta6.4 perquè el repositori web té canvis d'una altra sessió sense
commit; no s'ha tocat per a no pisar-los.

## Rollback

- APT: es conserva el paquet beta6.4 anterior; es pot reinstal·lar la versió
  anterior si cal.
- Imatges: els tags beta6.4 segueixen al registre.
- VM: `reset-profesor` torna a la base neta; les imatges beta6.6 i les dades
  sintètiques de la prova es poden retirar recreant els contenidors.
