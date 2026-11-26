# Commons 0.1.1-beta6.6 — accés de l'alumnat amb la sessió de LliureX

> Estat: versió preparada. Els digests d'imatges, el SHA-256 del paquet i la
> verificació APT s'afigen després de publicar.

Aquesta versió és **independent de la línia beta6.5 de Rebost**. Es publica
com a beta6.6 per no barrejar les dos línies.

## Canvis

- Accés opcional de l'alumnat amb la sessió de LliureX a través d'Epoptes. No
  s'instal·la res en els equips de l'alumnat i no es demana ni guarda la
  contrasenya de la GVA.
- El docent pot activar-lo o desactivar-lo des d'Administració. Ve apagat per
  defecte. Si Epoptes falla, la IP no és inequívoca o hi ha diverses sessions,
  es continua entrant amb codi + PIN.
- Interfície de l'alumnat: botó «Entrar amb LliureX», codi d'aula, selector
  d'aules i enllaç `student.html?join=CODE`. La URL neteja el paràmetre.
- Interfície docent: nom d'usuari de LliureX en credencials, resultats i
  fitxers; enllaç d'aula per a compartir; revocació d'identitats LliureX.
- Migracions 6 (comptes d'alumnat i camps LliureX) i 7 (ajust persistent de
  la funció). No es migren dades d'alpha anteriors.
- Privacitat i DPD actualitzats: el `login_name` de LliureX és identificatiu i
  no pseudònim; no es guarden NIA, data de naixement ni nom complet. Epoptes
  no autentica: per a avaluacions o dades sensibles, codi + PIN.

## Validació

- Python sense les proves Play d'exportació/revisions: **632 aprovades,
  14 omeses** (37 proves Play seleccionades a banda; passen aïlladament).
- Navegador centrat en les àrees afectades: **194 proves aprovades**
  (alumnat, credencials, LliureX, admin, resultats, fitxers i idioma).
- VM de laboratori: `needs_group` → unió a `GHOTPX` → `/api/auth/me` amb
  `login_name=lliurex`, amb la IP .213 mapejada per Epoptes. L'usuari
  `lliurex` i el grup `GHOTPX` són sintètics; la prova amb una ID real queda
  per a un centre.
- La funció continua apagada per defecte; el codi + PIN no depén d'Epoptes.

## Límits

- Epoptes no és un proveïdor d'autenticació fort; un alumne amb shell local
  podria executar un client fals. No usar este accés per a avaluacions sense
  una segona prova.
- El pont d'Epoptes és compartit amb Quiosc; desactivar l'accés de l'alumnat no
  desactiva Quiosc ni el pont.
- No es desplega producció amb esta publicació; només s'actualitzen APT,
  registre d'imatges i Git. El desplegament a un centre és una decisió apart.

## Artefactes

Pendents de completar després de publicar:

- imatges i digests (`images.json`, `compose.images.json`);
- paquet `edutictac-commons 0.1.1~beta6.6` (`installer.json`);
- verificació APT (`apt-verification.json`).
