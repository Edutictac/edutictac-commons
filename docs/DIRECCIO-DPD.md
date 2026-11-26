# Fitxa tècnica per a direcció, coordinació TIC o DPD

> Document de suport per al centre que desplega el stack EduTicTac Commons.
> No substitueix la revisió de l'Administració educativa ni del Delegat/da de
> Protecció de Dades.

## Arquitectura

- Serveis del stack autoallotjats al centre (portal + `id-api` + Authentik +
  EduHoot i Recursos opcionals).
- **Identitat de l'alumnat**: codi públic + PIN, gestionada per `id-api`, sense
  dades identificatives. Opcionalment, el centre pot activar l'accés amb la
  sessió de LliureX mitjançant Epoptes; en eixe mode es guarda el nom d'usuari
  local (pot ser derivat del nom real), mai la contrasenya de la GVA.
- **Identitat del professorat i de l'administració**: Authentik (OIDC),
  autoallotjat pel mateix centre. L'`id-api` no crea contrasenyes pròpies ni
  copia nom, correu o grups d'Authentik: només guarda el `sub` opac i un
  pseudònim derivat per HMAC. Vegeu `authentik.md`.
- Grups opacs generats pel sistema (no identifiquen cap aula real).
- Rànquings vinculats al codi pseudònim, no al nom real.
- Panell docent d'estadístiques del grup i exportació CSV.
- Catàleg de recursos (`recursos`/`recursos-api`, opcional): banc de materials
  educatius, poblable manualment o per sincronització amb un canal de
  continguts extern de materials ja publicats amb llicència oberta (autor i
  llicència del material, no dades de l'alumnat ni del professorat).
- Panell `/admin` local per a operacions tècniques (estat, backups,
  restauració i actualitzacions); l'accés requereix identitat Authentik amb
  rol `administrador` o l'usuari `ADMIN_OIDC_USERNAME`; el portal només
  l'exposa a localhost, la Tailnet o un túnel SSH, mai a la LAN directa.

## Taula de dades

| Dada | Es recull? | Finalitat | Conservació |
|---|---|---|---|
| Nom i cognoms de l'alumnat | No; només el nom d'usuari local si s'activa LliureX (pot ser derivat) | Reconéixer la sessió de l'equip | A decidir pel centre; revocable |
| Correu de l'alumnat | No | — | — |
| Contrasenya de la GVA/Aules | No | — | — |
| Identificador institucional (NIA…) | No | — | — |
| Data de naixement | No | — | — |
| Centre / curs / aula reals | No (només codi de grup opac) | Evitar informació innecessària | — |
| Codi públic | Sí | Identificació dins l'activitat | A decidir pel centre |
| PIN | No en text pla (hash) | Autenticació | Hash mentre la identitat estiga activa |
| Puntuació / progrés | Sí | Activitat educativa | A decidir pel centre |
| Informes EduHoot | Si el mòdul està actiu | Resultats de sessió | A decidir pel centre |
| Sessió tècnica | Sí | No reintroduir el PIN; en LliureX, mantindre la sessió de l'equip | 180 dies (codi + PIN); 12 h (LliureX) |
| Adreça IP/MAC | Transitòria per al rate limiting i el mapeig; l'última connexió es pot guardar si el centre ho decideix | Seguretat i reconeixement del client d'Epoptes | No historial; a decidir pel centre |
| Cookies | Sí, tècniques | Sessió | Segons caducitat de la cookie |
| Nom/correu/grups del professorat (Authentik) | No a `id-api` (resta al proveïdor Authentik) | Autenticació docent/admin | Gestionat pel centre en Authentik |
| Metadades de recursos del catàleg (autor, llicència, proveïdor) | Si el mòdul Recursos està actiu | Atribució i tria pedagògica de materials | Es reemplaça amb cada sincronització del catàleg |

## Mesures de seguretat

- PIN amb hash PBKDF2-SHA256 + salt (210 000 iteracions); mai en text pla.
- Cookies `HttpOnly`/`Secure`/`SameSite=Lax`.
- `Rate limiting` per adreça IP.
- Revocació de credencials i de sessions; regeneració de PIN.
- HTTPS en desplegament real.
- Codi font obert i auditable.
- Còpies de seguretat amb restauració verificada (retenció 7 diàries / 4
  setmanals / 6 mensuals).
- Actualitzacions guiades amb backup previ obligatori.
- Proves reproduïbles de funcionament (`make release-check`) i de
  reset/restauració en entorn controlat.
- Accés LliureX apagat per defecte; sessió de 12 h; una sola sessió d'usuari
  per equip; exclusió del servidor i de connexions de sistema; codi + PIN de
  reserva; sense contrasenya de la GVA.

## Accés de l'alumnat amb LliureX (Epoptes)

És una funció **opcional** per a centres on l'alumnat inicia sessió a LliureX
amb la seua Identitat Digital i el professor té Epoptes en el seu ordinador.
Commons mapeja la IP del navegador al client d'Epoptes i usa el camp `user`
com a nom d'usuari. No instal·la res en els equips de l'alumnat.

### Necessitat i proporcionalitat

- L'alternativa menys intrusiva és el codi + PIN, que no identifica l'alumnat.
- L'accés LliureX aporta comoditat (no repartir targetes, aprofitar la sessió
  del sistema) però guarda un nom d'usuari que pot ser derivat del nom real.
- El centre ha de justificar per què necessita eixe identificador i si pot
  aconseguir la mateixa finalitat amb codi + PIN.
- No s'ha d'usar per a avaluacions o dades sensibles sense una segona prova:
  Epoptes no autentica i un alumne amb shell local podria executar un client
  fals o manipular `user`.

### Riscos i mitigacions

| Risc | Mitigació |
|---|---|
| El nom d'usuari identifica l'alumne/a | Funció apagada per defecte; finalitat documentada; conservació limitada; codi + PIN per a activitats que no necessiten identificació |
| Suplantació amb un client d'Epoptes fals | Una sola sessió per IP/MAC; exclusió de root i del servidor; avís al docent; codi + PIN per a avaluacions |
| Equip compartit o sessió oblidada | Sessió LliureX de 12 h; logout; el docent pot revocar la identitat |
| IP/MAC com a dada personal | Ús transitori; només última connexió si cal; no historial |
| Menors d'edat | Informació a famílies; base jurídica i retenció aprovades pel centre/DPD |
| Xarxa del centre | Només LAN; no exposar a Internet; HTTPS si és possible |

### Decisió del centre

Abans d'activar-lo, el centre ha de deixar per escrit:

- si la funció és necessària i per a quins cursos o activitats;
- la base jurídica i la informació a les famílies;
- qui pot vore el `login_name` i qui pot revocar-lo;
- el termini de conservació de comptes, identitats i sessions;
- el procediment d'eliminació completa del compte;
- que les avaluacions usaran codi + PIN o una segona prova;
- el vistiplau del DPD o de qui corresponga.

## Pseudonimització, no anonimat

En el mode codi + PIN, el sistema fa **pseudonimització**: el professorat pot
relacionar el codi amb l'alumne/a **fora del sistema**. Per tant no es pot
descriure com a anonimat absolut en cap document oficial.

En el mode LliureX **no hi ha pseudonimització**: es guarda el nom d'usuari
local (`login_name`), que pot ser derivat del nom real. Cal tractar-lo com una
dada personal identificativa i no presentar-lo com a anònim.

## Decisions que ha de prendre el centre

- Base jurídica del tractament.
- Qui pot crear grups i credencials.
- Qui conserva, si cal, la correspondència codi ↔ alumne/a real.
- Termini de conservació de grups, puntuacions i informes EduHoot.
- Política de còpies de seguretat: ubicació, xifrat, accés i eliminació.
- Procediment per atendre peticions d'accés o eliminació.
- Procediment d'incidències: pèrdua de targetes, ús indegut d'un PIN o accés
  no autoritzat al panell docent/admin.
- Gestió dels comptes d'Authentik del professorat/administració (alta, baixa
  i grups), ja que eixes dades resten en Authentik, no en `id-api`.
- Si activar el mòdul Recursos i confiar en el canal de continguts extern, o
  mantindre només materials propis del centre.
- Si activar l'accés amb LliureX/Epoptes, amb quina base jurídica, retenció i
  informació a les famílies; i com es farà l'eliminació completa dels comptes.

## Procediment mínim recomanat per a un pilot

1. Completar aquesta fitxa abans de començar.
2. Canviar tots els tokens demo de `.env`.
3. Activar HTTPS si hi ha accés des de dispositius diferents del servidor.
4. Generar credencials només per al grup pilot.
5. Informar famílies/professorat amb `FAMILIES.md` i `FITXA-DOCENT.md`.
6. Fer `make backup` abans i després de la prova.
7. Si s'usa LliureX, comprovar que Epoptes i el pont funcionen, que la funció
   està activada conscientment i que el codi + PIN continua disponible.
8. En tancar el pilot, decidir si es conserven resultats, s'exporten o es
   revoquen/elimina el grup segons la política del centre. Si hi ha comptes
   LliureX, decidir si s'eliminen o es conserven.

## Plantilla per a completar pel centre

| Camp | Valor |
|---|---|
| Centre / entitat | |
| Ubicació del servidor (proveïdor / país) | |
| Responsable del tractament | |
| Delegat/da de Protecció de Dades (contacte) | |
| Base jurídica del tractament | |
| Període de conservació d'identitats i puntuacions | |
| Procediment d'incidències de seguretat | |
| Procediment d'exportació i eliminació de dades | |
| Inventari final de serveis del desplegament | |

<!-- updated: 2026-11-26 -->
