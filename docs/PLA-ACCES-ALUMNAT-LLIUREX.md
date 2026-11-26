# Pla d'implementació: accés de l'alumnat amb la sessió de LliureX

> Estat: esborrany de planificació. No hi ha implementació feta.
> Branca: `feature/lliurex-student-login`, creada des de `origin/main` `b8391b6`.
> Data: 2026-11-26.
> Àmbit: alpha. No cal compatibilitat amb versions anteriors ni migració de dades.

## 1. Objectiu

Permetre que l'alumnat entre en EduTicTac Commons aprofitant la sessió de
LliureX que ja ha iniciat amb la seua Identitat Digital, sense tornar a
teclejar la contrasenya de la GVA i sense que Commons la reba o l'emmagatzeme.

La via principal no instal·la cap agent en els equips de l'alumnat: aprofita
el servidor d'Epoptes que ja té el professor i la informació de sessió que
envien els clients d'Epoptes.

Es manté el codi públic + PIN com a mètode alternatiu per a:

- equips on no està disponible Epoptes o el client no hi és;
- alumnat sense Identitat Digital o amb la ID no disponible;
- accessos on la IP d'origen no es pot mapejar de manera inequívoca;
- proves, entorns sense LliureX i activitats d'avaluació.

No es fa SSO OIDC/SAML contra la GVA. S'aprofita la **sessió local ja
autenticada** de cada equip, amb la informació que Epoptes rep del client.

## 2. Model d'implantació

El model objectiu **no és el d'Aula amb servidor i clients**. Eixe model es
considera obsolet i no és un objectiu d'este treball.

- **Ordinador del professor**: fa de servidor de Commons i executa el stack
  Docker. És també l'ordinador on corre el servidor d'Epoptes.
- **Ordinadors de l'alumnat**: equips LliureX independents, amb la seua pròpia
  sessió d'Identitat Digital i el client d'Epoptes en marxa.
- El professor ha de poder ser abastat pels equips de l'alumnat per la xarxa
  del centre (IP fixa o nom mDNS, port del portal obert).
- L'ordinador del professor ha d'estar en marxa durant la classe. Si s'apaga,
  se suspén o canvia de xarxa, l'alumnat no pot entrar amb Epoptes.

## 3. Decisions preses

- Commons només s'usa dins de la xarxa del centre.
- No s'importa el NIA, ni el nom complet, ni la data de naixement.
- No es demana, transporta ni guarda la contrasenya d'Aules o de la ID.
- El nom d'usuari local de LliureX (`nomcogn1cogn2`) és l'únic identificador
  que arriba a Commons. És una dada personal identificativa: es tracta com a
  confidencial i no es publica.
- Del client d'Epoptes s'usa `user` com a `login_name`. **No** s'usen `name`,
  `home` ni cap dada de perfil.
- El codi públic + PIN continua existint com a mètode independent. No es
  fusionen ni s'enllacen identitats antigues: en alpha no hi ha compatibilitat.
- Els canvis de model de dades poden ser incompatibles. La base de
  desenvolupament es recrearà; no es migren dades d'alpha.
- No es modifica PAM, SSSD, N4D, Epoptes ni cap servei propi de LliureX.
  Commons només llig la informació que Epoptes ja publica.
- L'agent amb clau per equip no forma part de la via principal. Queda com a
  possible **mode fort opcional** si Epoptes no és suficient (vegeu apèndix).

## 4. Fora d'abast

- Model d'Aula amb servidor i clients, LTSP o perfils mòbils.
- Autenticació directa contra la base de dades de la ID des d'un VPS o des de
  fora de la xarxa del centre.
- Ús de la contrasenya de la GVA en un formulari web de Commons.
- Instal·lació d'un agent en els equips de l'alumnat en la via principal.
- Migració o enllaç de resultats d'identitats de codi+PIN anteriors.
- Sincronització de fitxers o carpetes personals de LliureX.
- Suport de Wayland o canvis a l'escriptori de LliureX.
- Clients que no siguen LliureX o que no tinguen Epoptes: codi + PIN.

## 5. Arquitectura

### 5.1 Flux principal

```text
Equip de l'alumnat (LliureX Escritorio, sessió amb ID)
        |
        | 1. obri el portal del professor
        | 2. botó "Entrar amb la meua sessió de LliureX"
        v
Servidor del professor (Commons)
        |
        | 3. llig la IP d'origen de la petició (X-Real-IP de nginx)
        | 4. consulta l'Epoptes local: EnumerateClients + info
        | 5. descarta connexions de sistema (uid 0), el propi servidor
        |    i equips amb diverses sessions d'usuari
        | 6. mapeja IP -> client -> user (login_name)
        v
Epoptes (servidor del professor)
        |
        | 7. retorna uid, user, ip, mac, hostname del client
        v
Commons: crea o recupera el compte i obri la sessió
        |
        | 8. cap aula -> demana codi d'aula
        |    diverses aules -> selector
        v
Tauler de l'alumnat
```

No hi ha llançador, clau per equip, codi d'alta ni tiquet de traspàs en la
via principal. El navegador de l'alumnat ja és al portal del professor i la
petició porta la IP de l'equip; Epoptes diu quin usuari hi ha en eixa IP.

### 5.2 Per què este disseny

- El client d'Epoptes de LliureX publica `uid`, `user`, `ip`, `mac` i
  `hostname` en el comandament `info` (`data/client-functions` del fork de
  LliureX). `user` és exactament el nom d'usuari de la ID.
- El projecte ja parla AMP amb Epoptes: `services/id-api/quiosc/epoptes.py`
  implementa `EnumerateClients` i `ClientCommand`. `inventory()` ja llig
  `uid`, `mac` i `hostname`; cal ampliar-lo per a `user` i `ip`.
- El pont de `scripts/quiosc-epoptes-bridge.py` i la unitat
  `edutictac-quiosc-epoptes.socket` ja resolguen el cas de LliureX 23 (TCP
  10000, permisos de n4d i ACL) sense modificar LliureX.
- `services/id-api/idapi/context.py` ja calcula la IP del client amb
  `X-Real-IP`, i nginx la sobreescriu amb `$remote_addr`. Per tant, la API pot
  vore la IP real de l'equip de l'alumnat.

### 5.3 Components

| Component | Ubicació | Funció |
|---|---|---|
| `Epoptes` (existent) | contenidor `id-api` | AMP, inventari i `info` dels clients |
| `LliurexEpoptesAuth` | contenidor `id-api` | mapeja IP -> usuari i crea la sessió |
| Pont Epoptes (existent) | host del professor | socket/ACL cap a l'Epoptes de LliureX |
| Botó del portal | `student.html` | inicia el flux des del navegador |
| Rutes d'unió i selecció | `id-api` | uneixen el compte a una aula o trien aula |
| Panell docent | portal | veu identitats, revoca i genera QR d'aula |

## 6. Model de dades

Migració nova (número següent a les publicades). No es modifiquen migracions
anteriors. Com que és alpha, la migració pot recrear les taules d'identitat i
no ha de conservar dades.

### 6.1 `student_accounts` (nova)

```sql
CREATE TABLE student_accounts (
    id TEXT PRIMARY KEY,
    login_name TEXT NOT NULL UNIQUE,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);
```

`login_name` és el nom canònic de NSS, sense correu i sense domini.

No es guarda `display_name`, `name`, `home` ni cap dada de perfil d'Epoptes.

### 6.2 `student_identities` (ampliada)

Afegir:

- `account_id TEXT NULL REFERENCES student_accounts(id) ON DELETE CASCADE`
- `auth_source TEXT NOT NULL DEFAULT 'pin'` amb valors `pin` o `lliurex`
- `last_client_ip TEXT NULL` i `last_client_mac TEXT NULL` (opcional,
  només per a auditoria i depuració; no per a identificar l'alumnat)

Regles:

- `auth_source='pin'`: `account_id` NULL, `public_code` i `pin_hash` obligatoris.
- `auth_source='lliurex'`: `account_id` obligatori, sense PIN visible.
- Índex únic `(group_id, account_id)` on `account_id` no siga NULL.
- Es manté l'índex únic de `(group_id, public_code)` per a les files PIN.

`public_code` i `pin_hash` continuen sent NOT NULL. Per a les files LliureX es
generen valors interns ocults (codi de 3 caràcters i PIN aleatori) que no es
mostren ni es poden usar per a entrar: el login de codi+PIN filtra
`auth_source='pin'` i les targetes/CSV també. Així no cal reconstruir la taula
ni perdre les claus foranes existents.

### 6.3 `student_sessions`

Afegir:

- `account_id TEXT NULL REFERENCES student_accounts(id) ON DELETE CASCADE`
- `auth_source TEXT NOT NULL DEFAULT 'pin'`
- `client_ip TEXT NULL` i `client_mac TEXT NULL` (opcional, auditoria)

Sessions:

- PIN: `identity_id` obligatori, `account_id` NULL, TTL 180 dies.
- LliureX: `account_id` i `identity_id` (aula triada), TTL 12 h.
- No es crea una sessió LliureX fins que hi ha una aula triada o unida.

### 6.4 Estat pendent

Després de crear el compte, si l'alumne encara no té aula, s'emet una cookie
signada `edutictac_lliurex_pending` de 5 minuts amb `account_id`.
No necessita taula. Esta cookie només servix per a unir-se o triar aula.

### 6.5 Auditòria

Opcional: una taula `lliurex_auth_audit` amb data, IP, MAC, `login_name`
resumit, resultat i motiu (sense noms ni secrets). Servix per a diagnosticar
mapejos fallits i revocacions.

## 7. Contractes d'API

### 7.1 Accés amb Epoptes

`POST /api/auth/lliurex/epoptes`

- Sense cos o amb un testimoni CSRF.
- Mateix origen; `SameSite=Lax` i comprovació d'origen.
- Límit per IP i per compte.
- El servidor:
  1. agafa la IP del client (`client_ip`);
  2. consulta l'inventari d'Epoptes (amb caché curta, p. ej. 5 s);
  3. descarta connexions de sistema (`uid=0`), el propi servidor i IP
     desconegudes;
  4. si hi ha diverses sessions d'usuari per a la mateixa IP/MAC, no decidix;
  5. si hi ha una sola, usa `user` com a `login_name`;
  6. crea o recupera el compte, l'assigna a una aula o obri la selecció.

Respostes:

- `200` amb sessió creada i redirecció al tauler;
- `needs_group` si no hi ha cap aula;
- `needs_selection` amb la llista si n'hi ha diverses;
- `409` si hi ha ambigüitat (diverses sessions);
- `404` si la IP no correspon a cap client d'Epoptes;
- `429` si se supera el límit.

### 7.2 Unió i selecció

- `POST /api/student/lliurex/join`: codi d'aula, amb cookie pendent.
- `POST /api/student/lliurex/select`: `identity_id`, amb cookie pendent.
- `GET /api/student/lliurex/status`: estat de la sessió pendent.
- `POST /api/auth/student`: sense canvis, codi + PIN.

### 7.3 Docents i administració

- Les llistes d'identitats inclouen `login_name` i `auth_source`.
- `DELETE /api/teacher/identities/{id}` i revocació existents.
- Administració: interruptor `lliurex_login_enabled`, grup permés
  (`alumnat` per defecte, configurable), estat del pont Epoptes i de les
  darreres autenticacions (sense noms ni dades de perfil).
- Generació d'enllaç i QR d'unió a l'aula amb el codi existent.
- Opcional: confirmació docent per a la primera unió d'un compte.

## 8. Fases

### Fase 0. Validació prèvia i decisions

Objectiu: confirmar que Epoptes pot ser la font d'identitat en l'entorn real.

Tasques:

- Confirmar que l'ordinador del professor executa el servidor d'Epoptes i que
  els equips de l'alumnat tenen el client d'Epoptes en marxa.
- Confirmar que cada alumne té una sessió individual d'ID i no un compte
  genèric compartit.
- Comprovar en una versió real de LliureX que `info` retorna `user`, `uid`,
  `ip`, `mac` i `hostname`, i que `user` és el nom de la ID.
- Comprovar que la IP que veu Commons (`X-Real-IP`) coincidix amb la `ip` que
  publica Epoptes per al mateix equip.
- Comprovar IPv4/IPv6, diverses interfícies, NAT, proxys i diverses sessions
  d'usuari en un mateix equip.
- Comprovar el pont Epoptes sense Quiosc activat: el socket i l'ACL han
  d'existir igualment.
- Confirmar IP/mDNS, tallafocs i port del portal.
- Decidir si hi haurà confirmació docent en la primera unió.
- Confirmar el vistiplau de privacitat/DPD per guardar el nom d'usuari.
- Acceptar explícitament el límit de seguretat d'Epoptes (apartat 9).

Lliurables:

- Este document actualitzat amb les respostes.
- Matriu d'equips i versions d'Epoptes.
- Llista de riscos acceptats.

Criteri d'acceptació: cap decisió oberta bloquejant la Fase 1.

#### Resultats de la comprovació en les VM — 26-11-2026

S'han arrancat les dos VM de laboratori (`lliurex-profesor` 192.168.122.15 i
`lliurex-alumno` 192.168.122.213) i s'ha comprovat el camí d'Epoptes:

- Al professor hi ha el servidor d'Epoptes (`twistd3 ... epoptes`) escoltant
  en 789 (clients) i 10000 (GUI), i el pont de Commons
  `/run/edutictac-quiosc-epoptes/epoptes.socket` preparat.
- A l'alumne hi ha `epoptes-client` de root i el client de la sessió gràfica
  de l'usuari. El comandament `info` retorna `uid`, `user`, `ip`, `mac` i
  `hostname`; per a l'usuari de prova: `uid=1000`, `user=lliurex`,
  `ip=192.168.122.213`, `mac=52:54:00:7a:60:ad`.
- La IP d'origen de les peticions de l'alumne al portal del professor és
  192.168.122.213 i nginx la passa com a `X-Real-IP`.
- `inventory()` ja retornava l'entrada de l'usuari (uid 1000), però sense
  `user` ni `ip`. S'ha ampliat per a incloure estos dos camps i s'ha afegit
  la prova d'interoperabilitat AMP.
- **Incidència d'entorn:** el client d'Epoptes de l'usuari va fallar amb
  `/tmp/.epoptes_socat_<mes>: S'ha denegat el permís` perquè el client de root
  havia creat abans els fitxers temporals. S'han retirat eixos fitxers i
  reiniciat el client de l'usuari; després ha connectat i `info` ha retornat
  l'usuari correcte. Cal validar-ho en un centre real; si torna a passar, és
  una limitació del client de LliureX, no de Commons, i el codi + PIN seguix
  disponible.
- Les VM són del model d'Aula, no del model objectiu d'ordinador del professor
  amb equips independents. La part d'Epoptes és equivalent, però encara cal
  validar en producció la xarxa, el tallafocs i el fet que cada equip de
  l'alumnat tinga el seu client d'Epoptes actiu.
- L'usuari de proves és `lliurex`, no un usuari real d'ID
  (`nomcogn1cogn2`). La prova amb una ID real només es pot fer dins de la
  xarxa del centre.

### Fase 1. Model d'identitat i esquema

Objectiu: tindre el model de comptes, identitats i sessions preparat, sense
tocar encara el mapeig real d'Epoptes.

> Fet (26-11-2026): migració 6 amb `student_accounts`, `account_id`,
> `auth_source`, camps de client i sessions; login PIN, targetes, CSV i
> regeneració filtrats per `auth_source='pin'`; proves de migració i de model.
> Pendent per a fases posteriors: mostrar `login_name` a resultats/apps i
> decidir el trasllat d'aules amb identitats LliureX.

Tasques:

- Migració nova amb `student_accounts` i els camps nous.
- Revisar `public_identity`, `public_teacher_identity` i les consultes que
  assumixen codi/PIN.
- Revisar creació de grups, batch, targetes, CSV i fitxers d'aula.
- Revisar sessions: TTL per mètode i `account_id`.
- Recrear la base de desenvolupament; no migrar dades alpha.
- Afegir proves d'unicitat i d'integritat.

Fitxers principals:

- `services/id-api/idapi/db.py`
- `services/id-api/idapi/models.py`
- `services/id-api/idapi/security.py`
- `tests/test_id_api_migrations.py`
- `tests/test_identity_model.py` (nou)

Criteri d'acceptació:

- La base nova es crea des de zero.
- Un compte pot tindre identitats en diverses aules.
- Una identitat PIN no pot quedar sense codi ni PIN.
- Una identitat LliureX no pot quedar sense compte.
- Les proves existents de codi/PIN continuen passant.

### Fase 2. Mapeig Epoptes i autenticació al backend

Objectiu: resoldre IP -> usuari d'Epoptes i crear la sessió de l'alumnat.

> Fet (26-11-2026): `LliurexEpoptesAuth`, endpoints
> `/api/auth/lliurex/epoptes`, `/api/student/lliurex/{join,select,status}`,
> cookie pendent de 5 min, sessió de 12 h, filtres d'UID/servidor/docent i
> proves d'API i d'unitat. La funció comença apagada
> (`EDUTICTAC_LLIUREX_LOGIN_ENABLED=0`). Pendent: desacoblar el pont de Quiosc
> (Fase 3) i la interfície (Fase 4).

Tasques:

- Ampliar `services/id-api/quiosc/epoptes.py`:
  - `inventory()` ha de retornar `user`, `ip` i `mac` a més de `uid`,
    `hostname` i `version`;
  - descartar `name` i `home`;
  - validar i normalitzar la IP;
  - mantenir el límit de clients i temps d'espera.
- Implementar `LliurexEpoptesAuth`:
  - caché curta de l'inventari;
  - resolució per IP (i MAC com a segon criteri);
  - rebuig de connexions de sistema, del propi servidor i d'IP desconegudes;
  - rebuig d'ambigüitat (diverses sessions d'usuari);
  - creació o recuperació del compte;
  - sessió LliureX amb TTL de 12 h;
  - auditòria sense noms.
- Afegir els endpoints de l'apartat 7.
- Mantindre `/api/auth/student` intacte.
- Afegir límits per IP i per compte; CSRF i comprovació d'origen.

Fitxers principals:

- `services/id-api/quiosc/epoptes.py`
- `services/id-api/idapi/lliurex_auth.py` (nou)
- `services/id-api/idapi/routes/lliurex.py` (nou)
- `services/id-api/idapi/routes/sessions.py`
- `services/id-api/idapi/routes/student.py`
- `services/id-api/idapi/app.py`
- `tests/test_lliurex_auth.py` (nou)
- `tests/test_epoptes_inventory.py` (nou)

Criteri d'acceptació:

- Una IP amb un sol usuari d'Epoptes crea la sessió correcta.
- Una IP amb diverses sessions d'usuari no decidix i demana codi+PIN.
- Una IP desconeguda no crea sessió.
- Una connexió de sistema (uid 0) no crea sessió.
- El propi servidor no es pot identificar com a alumne.
- Un compte amb una sola aula entra directament.
- Un compte sense aula pot unir-se amb el codi.
- Un compte amb diverses aules pot triar-ne una.
- El codi + PIN continua funcionant si Epoptes falla.

### Fase 3. Pont Epoptes independent de Quiosc

Objectiu: que el mapeig funcione sense obligar a activar Quiosc.

> Fet (26-11-2026): verificat en la VM amb `QUIOSC_MODE=disabled` i el pont
> actiu; documentat en [LLIUREX-EPOPTES.md](LLIUREX-EPOPTES.md). No cal
> activar Quiosc per a l'accés de l'alumnat.

Tasques:

- Revisar el pont existent:
  - `scripts/quiosc-epoptes-bridge.py`;
  - `packaging/edutictac-quiosc-epoptes.socket`;
  - `packaging/edutictac-quiosc-prepare.path`.
- Fer que la preparació del pont i el muntatge del socket estiguen disponibles
  quan `lliurex_login_enabled` estiga actiu, independentment de Quiosc.
- Mantindre la política de permisos de LliureX: grups autoritzats, root,
  ACL i comprovació del dimoni Epoptes de root.
- No obrir el port 10000 a la xarxa; el pont només parla amb l'Epoptes local.
- Documentar el cas en què l'Epoptes és en un altre equip: quedarà fora de
  l'MVP i s'usarà codi + PIN.

Fitxers principals:

- `scripts/quiosc-epoptes-bridge.py`
- `scripts/setup-quiosc-local.py`
- `packaging/edutictac-quiosc-epoptes.socket`
- `packaging/edutictac-quiosc-prepare.path`
- `compose.yml`
- `docs/quiosc-local.md`
- `docs/INSTALACION-RAPIDA.md`

Criteri d'acceptació:

- Amb Quiosc desactivat i Epoptes present, el pont existix i respon.
- Sense Epoptes, la funció s'apaga i no trenca el portal.
- El pont no obri ports addicionals a la xarxa.

### Fase 4. Portal, interfície docent i administració

Objectiu: fer el flux usable i gestionable.

> Fet (26-11-2026): botó d'accés amb LliureX, codi d'aula, selector, enllaç
> `?join=`, nom d'usuari a credencials/resultats/fitxers, enllaç d'aula per a
> compartir i interruptor persistent en Administració. Falta generar un QR
> gràfic; l'enllaç ja es pot copiar.

Tasques:

- Botó "Entrar amb la meua sessió de LliureX" al tauler de l'alumnat.
- Missatges clars:
  - equip detectat i entrada directa;
  - IP no detectada;
  - diverses sessions a l'equip;
  - Epoptes no disponible;
  - sense aula o codi incorrecte.
- Selector d'aula i pantalla d'unió per codi.
- Avís permanent que el codi + PIN continua disponible.
- Panell de credencials docent:
  - mostrar `login_name` i mètode;
  - revocar o eliminar identitat LliureX;
  - enllaç i QR d'unió a l'aula.
- Administració:
  - activar/desactivar accés LliureX;
  - configurar grup d'alumnat;
  - estat del pont Epoptes i de les darreres autenticacions.
- i18n CA/VA (i ES si el portal ja el manté).
- No mostrar el nom d'usuari a l'alumnat si no cal; mantindre àlies i avatar.
- Quan `auth_source='lliurex'`, no mostrar el codi intern: usar àlies/avatar a
  l'alumnat i `login_name` al docent.
- Revisar resultats, apps, fitxers i exportacions per a no exposar el codi
  intern de les identitats LliureX. El trasllat d'aules amb estes identitats
  queda pendent de decisió.

Fitxers principals:

- `services/portal/src/student/StudentPanel.vue`
- `services/portal/src/student/useStudent.js`
- `services/portal/public/i18n.js`
- `services/portal/src/teacher/CredentialsPanel.vue`
- `services/portal/src/teacher/useCredentials.js`
- `admin/src/AdminApp.vue`
- `admin/public/i18n.js`

Criteri d'acceptació:

- L'alumnat pot entrar amb un clic si Epoptes el detecta.
- Si no el detecta, pot entrar amb codi + PIN sense bloquejos.
- El docent veu el nom d'usuari i pot revocar-lo.
- L'administració pot apagar la funció sense desinstal·lar res.
- Els textos estan en CA i VA.

### Fase 5. Seguretat, privacitat i documentació

Objectiu: deixar clar el model de confiança i els deures legals.

> Fet (26-11-2026): actualitzats `PRIVACITAT.md`, `DIRECCIO-DPD.md`,
> `security.md`, `GUIA-ADMIN.md`, `GUIA-DOCENTE.md`, `FAMILIES.md`,
> `INSTALL-CENTRES.md`, `README.md`, `LLIUREX-EPOPTES.md` i la pàgina
> `privacy.html`. El límit d'Epoptes, la conservació, l'eliminació de comptes
> i el fallback codi + PIN queden documentats. L'avís de fallada és l'estat
> del panell d'Administració; per a producció cal valorar monitoratge extern.

Tasques:

- Documentar el límit principal: **Epoptes no és un proveïdor
  d'autenticació**. Un alumne amb shell local podria executar un client
  d'Epoptes fals o manipular el camp `user`. No usar este mètode per a
  avaluacions o dades sensibles sense una segona prova.
- Mitigacions:
  - rebutjar connexions de sistema;
  - rebutjar ambigüitat;
  - mapejar per IP i MAC;
  - excloure el propi servidor;
  - confirmació docent opcional;
  - codi + PIN per a avaluacions;
  - mode fort amb agent per equip, si cal (apèndix).
- CSRF, `SameSite`, comprovació d'origen i límits per IP/compte.
- No exposar l'API d'identitat directament: `X-Real-IP` només es pot confiar
  darrere de nginx; si l'API és accessible, rebutjar o no usar eixa capçalera.
- TTL de sessió LliureX (12 h) i revocació; logout.
- Auditar amb identificador pseudònim; no guardar noms ni dades de perfil.
- Actualitzar privacitat:
  - `docs/PRIVACITAT.md`
  - `docs/DIRECCIO-DPD.md`
  - `services/portal/public/privacy.html`
  - retenció, drets, finalitat i base jurídica.
- Documentar el desplegament, la desactivació i el rollback.
- Afegir alerta de fallada del pont o d'Epoptes segons la norma de serveis
  amb alertes.

Criteri d'acceptació:

- Les proves de seguretat passen.
- La documentació de privacitat descriu exactament què es guarda.
- Hi ha un procediment provat per apagar la funció i tornar a codi + PIN.
- Una fallada d'Epoptes o del pont no impedix entrar amb codi + PIN.

### Fase 6. Validació en dos equips i pilot

Objectiu: validar el comportament real, no només amb simulacions.

> Fet parcial (26-11-2026): flux complet provat en les dos VM amb un hotpatch
> temporal dels contenidors: `needs_group` → unió a `GHOTPX` → `/api/auth/me`
> amb `login_name=lliurex`. La imatge publicada continua sent beta6.3 i la
> prova amb una ID real queda per al centre. Detall en
> [LLIUREX-EPOPTES.md](LLIUREX-EPOPTES.md).

Tasques:

- Dues màquines o VMs en la mateixa xarxa:
  - ordinador del professor amb Commons i Epoptes;
  - equip de l'alumnat amb LliureX Escritorio i el client d'Epoptes.
- Comprovar:
  - abast pel nom mDNS i per IP;
  - detecció de l'usuari;
  - unió, selecció, logout i codi + PIN;
  - diverses sessions al mateix equip;
  - canvi d'IP o de xarxa del professor;
  - reinici de l'ordinador del professor;
  - IPv4 i IPv6.
- Pilot en un centre amb ID Control activat:
  - un alumne real entra amb la seua ID;
  - un docent obri el portal i no crea sessió d'alumnat;
  - un alumne sense ID entra amb codi + PIN;
  - comprovar que la base de la ID només és accessible des de la xarxa del
    centre.
- Proves de càrrega bàsica: diversos alumnes alhora i consultes a Epoptes.
- Registre d'incidències i ajustos.

Criteri d'acceptació:

- El pilot funciona amb l'ordinador del professor com a servidor.
- No es filtren noms ni dades de perfil en logs.
- El temps d'entrada és inferior a 3 segons des del clic.
- El codi + PIN seguix funcionant el mateix dia.
- L'ordinador del professor aguanta els equips simultanis del grup.

### Fase 7. Publicació i seguiment

Objectiu: entregar una versió alpha/beta provada i reversible.

Tasques:

- Pujar la versió.
- Construir el `.deb` del servidor amb el pont i la interfície.
- Publicar imatges i APT.
- Notes de release amb limitacions i passos de pilot.
- Backup previ i procediment de rollback.
- Monitoratge i avís de fallada.
- Actualitzar la memòria del projecte.

Criteri d'acceptació:

- Instal·lació neta en dos equips.
- Login complet des de zero amb Epoptes.
- Rollback provat: desactivar la funció i entrar amb codi + PIN.

## 9. Seguretat i privacitat

### 9.1 Controls

- La IP d'origen la calcula nginx i la API la valida (`X-Real-IP`).
- El mapeig exix només si hi ha una sola sessió d'usuari per a la IP/MAC.
- Es descarten les connexions de sistema (`uid=0`) i el propi servidor.
- El pont Epoptes manté la política de LliureX: root, groups i ACL.
- La sessió LliureX té TTL de 12 h; logout i revocació.
- Límit per IP i per compte; auditòria pseudònima.
- Pàgina i endpoints amb `no-store`, `no-referrer`, CSP, CSRF i `SameSite`.
- No es guarden noms, `home`, contrasenyes ni dades de perfil.
- HTTPS recomanat; si el centre només té HTTP, documentar el risc.

### 9.2 Dades

Es guarda:

- nom d'usuari local de LliureX (`login_name`);
- identitat d'aula, avatar, resultats i fitxers que ja guardava Commons;
- opcionalment, IP/MAC de l'última connexió per a auditoria.

No es guarda:

- contrasenya de la ID o d'Aules;
- NIA;
- data de naixement;
- nom complet, `name`, `home` ni cap dada de perfil d'Epoptes;
- cap clau privada.

### 9.3 Límit conegut: Epoptes no autentica

Epoptes és una eina de gestió d'aula, no un proveïdor d'identitat. El client
envia el camp `user`; un alumne amb shell local podria executar un client
fals o manipular eixe camp. Per això:

- la via Epoptes és per a ús ordinari de classe, no per a avaluacions;
- per a avaluacions o dades sensibles, usar codi + PIN o el mode fort;
- el docent pot exigir confirmació en la primera unió;
- qualsevol indici d'ambigüitat fa caure a codi + PIN.

## 10. Proves

| Tipus | Què comprova |
|---|---|
| Unitàries | migracions, unicitat, mapeig IP, ambigüitat, TTL |
| Integració | AMP real o fals amb clients, usuaris i IP |
| Navegador | botó, entrada directa, unió, selector, logout, fallback |
| Seguretat | IP desconeguda, uid 0, servidor propi, diverses sessions, CSRF |
| Pont | socket, ACL, Quiosc desactivat, Epoptes absent |
| Xarxa | IPv4/IPv6, mDNS, tallafocs, canvi d'IP |
| Pilot | ID real dins de la xarxa del centre |

Ordre mínima abans de fusionar:

```bash
make release-check
python -m pytest -q tests/test_id_api_migrations.py tests/test_lliurex_auth.py \
  tests/test_epoptes_inventory.py tests/test_student_ui.py
npx playwright test tests/browser/lliurex-login.spec.js
```

## 11. Desplegament i rollback

- El paquet del professor instal·la el pont i la interfície; no s'instal·la
  res en els equips de l'alumnat.
- La funció comença desactivada fins que Administració l'activa.
- Desactivar la funció no desinstal·la res: el portal torna a mostrar només
  codi + PIN.
- El rollback complet és instal·lar la versió anterior del paquet i de les
  imatges; com que és alpha, no hi ha migració de dades que desfer.
- Backup previ amb `make backup`.
- Si Epoptes o el pont fallen, el portal ha de mostrar codi + PIN; el codi +
  PIN no pot dependre d'Epoptes.
- L'ordinador del professor ha de tindre una adreça estable a l'aula (IP o
  mDNS) i el port obert; documentar-ho com a part de la preparació de classe.

## 12. Riscos i mitigacions

| Risc | Impacte | Mitigació |
|---|---|---|
| Epoptes no està instal·lat o no hi ha clients | No hi ha detecció | Codi + PIN; mode fort opcional |
| L'ordinador del professor no és abastable | L'alumnat no pot entrar | IP/mDNS, tallafocs, prova prèvia |
| L'ordinador del professor se suspén o s'apaga | Es talla la classe | Configuració d'energia, checklist |
| IP d'origen distinta de la d'Epoptes | No hi ha mapeig | IP + MAC, proves IPv4/IPv6, codi + PIN |
| Diverses sessions al mateix equip | Ambigüitat | Rebutjar i demanar codi + PIN |
| Compte genèric compartit | Tots mapen al mateix usuari | Detectar-ho en la Fase 0; codi + PIN |
| Client d'Epoptes de l'usuari que no connecta | No hi ha mapeig | Comprovat en VM: fitxers `/tmp/.epoptes_socat_*` de root; validar en centre; codi + PIN |
| Alumne amb shell local | Pot falsificar el client d'Epoptes | Límit documentat; codi + PIN per a avaluacions; mode fort |
| El perfil d'alumnat no és un grup NSS estable | Es podria permetre un docent | Validar en sessió real; llista configurable |
| Navegador compartit | Sessió d'un alumne en un altre | Sessió curta, logout, no reutilitzar perfils |
| HTTP a la xarxa del centre | Intercepció | HTTPS recomanat; TTL curt; no secrets en URL |
| Logs amb dades personals | Privacitat | No registrar noms ni `name`/`home` |
| Pont que toca LliureX | Incompliment de la norma | Només llig; no canvia PAM, SSSD, N4D ni Epoptes |

## 13. Criteris de fi

- L'alumnat amb ID entra des del navegador del seu equip LliureX sense
  contrasenya de la GVA, amb l'ordinador del professor com a servidor.
- L'alumnat sense Epoptes, amb IP no mapejable o en avaluació entra amb codi
  + PIN.
- El docent pot vore i revocar els comptes LliureX de la seua aula.
- No hi ha noms, dades de perfil ni contrasenyes en logs ni en URLs.
- No s'instal·la cap agent en els equips de l'alumnat en la via principal.
- Hi ha proves automàtiques i una validació en dos equips i en un centre real.
- La funció es pot apagar i el codi + PIN seguix funcionant.

## 14. Decisions pendents de confirmar

1. Epoptes és al mateix ordinador del professor o en un altre equip de l'aula.
2. Els equips de l'alumnat tenen el client d'Epoptes en marxa i amb sessió
   d'usuari.
3. Mapeig per IP, per MAC o per tots dos; què fem amb IPv6.
4. Acceptació explícita del límit de seguretat d'Epoptes.
5. Confirmació docent en la primera unió o entrada directa.
6. Nom del grup NSS que identifica l'alumnat (per defecte `alumnat`).
7. Unió a l'aula per codi/QR o per assignació prèvia del docent.
8. HTTPS al portal o només HTTP dins de la xarxa del centre.
9. Durada de la sessió LliureX (12 h per defecte) i política de logout.
10. Versió de publicació: alpha interna o beta6.5.

## Apèndix. Mode fort opcional amb agent per equip

Si en el pilot es comprova que Epoptes no és suficient (avaluacions, dades
sensibles o alumnat amb shell local), es pot afegir més avant el mode amb
agent:

- agent root en cada equip de l'alumnat;
- clau Ed25519 pròpia, només llegible per root;
- alta de l'equip amb codi de classe;
- repte i asserció signada cap al servidor del professor;
- revocació d'equips des del panell docent.

No forma part de les fases d'esta entrega. Es documenta com a alternativa si
la via Epoptes no s'accepta pel risc de suplantació.
