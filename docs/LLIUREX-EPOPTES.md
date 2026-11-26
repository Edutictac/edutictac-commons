# Pont d'Epoptes per a l'accés de l'alumnat

> Estat: implementat en la branca `feature/lliurex-student-login`, pendent de
> validació en un centre real. Quiosc pot continuar desactivat.

## Per a què servix

El pont escolta l'Epoptes de LliureX i oferix un socket Unix de root amb la
mateixa política de permisos. Commons l'usa per a dos coses independents:

- Quiosc, per a enviar ordes supervisades als equips.
- L'accés de l'alumnat, per a llegir `user`, `uid`, `ip` i `mac` del client i
  mapejar la IP d'origen de la petició al compte d'alumnat.

No cal instal·lar res en els equips de l'alumnat. N'hi ha prou que tinguen el
client d'Epoptes en marxa en la seua sessió gràfica.

## Requisits

- Epoptes instal·lat i en marxa en l'ordinador del professor.
- `epoptes-client` en marxa en cada equip de l'alumnat.
- El paquet de Commons amb la unitat `edutictac-quiosc-epoptes.socket`.
- El socket muntat en el contenidor `id-api`:
  `/run/edutictac-quiosc-epoptes/epoptes.socket`.
- `EDUTICTAC_LLIUREX_LOGIN_ENABLED=1` o l'ajust activat des d'Administració.
- `QUIOSC_SERVER_MACS` (o `EDUTICTAC_LLIUREX_SERVER_MACS`) amb les MAC dels
  equips del professor. Si no hi són, el propi servidor es podria mapejar com
  un equip d'alumnat.

## Unitats i rutes

- `edutictac-quiosc-epoptes.socket`: escolta el pont.
- `edutictac-quiosc-prepare.path` i `edutictac-quiosc-prepare.service`:
  preparen el pont quan detecten Epoptes.
- `scripts/quiosc-epoptes-bridge.py`: comprova que el port 10000 és del dimoni
  Epoptes de root i fa de passarel·la sense interpretar el protocol.
- `/run/edutictac-quiosc-epoptes/epoptes.socket`: socket que munta el
  contenidor.

El nom de les unitats és històric (van nàixer amb Quiosc). No cal activar
Quiosc perquè el pont existisca.

## Comprovació

Al servidor del professor:

```bash
systemctl status edutictac-quiosc-epoptes.socket --no-pager
ls -l /run/edutictac-quiosc-epoptes/epoptes.socket
ss -ltnp | grep 10000
```

Dins del contenidor (amb la imatge que ja inclou `inventory()` amb `user`/`ip`):

```bash
docker exec edutictac-commons-id-api-1 python3 -c \
  "from quiosc.epoptes import Epoptes; print(Epoptes('/run/quiosc-epoptes/epoptes.socket', trusted_uid=0).inventory())"
```

Cada equip ha d'apareixer una sola vegada com a usuari (uid > 0). Les
connexions de sistema (`uid=0`, `user=root`) es descarten.

## Problemes coneguts

- **El client de l'usuari no connecta**: el client de root pot crear abans
  `/tmp/.epoptes_socat_<mes>` i deixar-lo sense permisos per a l'usuari. En la
  VM es va resoldre retirant eixos fitxers i reiniciant el client de la sessió
  gràfica. És una limitació del client de LliureX, no de Commons.
- **Diverses sessions en el mateix equip**: Commons no decidix i demana codi +
  PIN.
- **IP diferent de la d'Epoptes**: NAT, proxy o IPv6 poden fer que la IP del
  navegador no coincidisca amb `info.ip`. Commons no decidix i demana codi +
  PIN.
- **Compte genèric compartit**: tots els alumnes mapen al mateix usuari; no
  usar este accés per a identificar individuals.
- **Epoptes no autentica**: un alumne amb shell local podria executar un
  client fals o manipular `user`. Per a avaluacions o dades sensibles, usar
  codi + PIN o el mode fort amb agent per equip (apèndix del pla).

## Monitorització i avisos

- El panell d'Administració mostra si el socket d'Epoptes està disponible. Si
  no ho està, la funció queda en estat d'avís i l'alumnat pot usar codi + PIN.
- No hi ha un avís push específic per a este pont. Per a monitorització
  externa, comprova el socket, el servei i `/api/health` del portal.
- Una fallada del pont no impedix entrar amb codi + PIN ni perd dades.

Privacitat i límits: [PRIVACITAT.md](PRIVACITAT.md),
[DIRECCIO-DPD.md](DIRECCIO-DPD.md) i [security.md](security.md).

## Quiosc i accés de l'alumnat

Les dos funcions compartixen el pont, però no la sessió:

- Quiosc exigix autorització docent i mode real.
- L'accés de l'alumnat només necessita una sessió d'usuari d'Epoptes i la
  funció activada en Administració.

Desactivar Quiosc no desactiva el pont. Desactivar l'accés de l'alumnat no
afecta Quiosc.

## Enllaç d'aula

El docent pot copiar des de **Credenciales** un enllaç amb el codi de l'aula:

```text
http://<portal>/student.html?join=GABCDE
```

En obrir-lo en un equip LliureX amb Epoptes, l'alumnat entra i s'uneix a l'aula
automàticament. L'enllaç només conté el codi de l'aula, no dades personals. Si
el reconeixement falla, es pot entrar amb codi + PIN. La pàgina neteja el
paràmetre `join` de la URL després d'usar-lo.

## Desactivar i rollback

Per a desactivar només l'accés de l'alumnat:

1. Administració → **Accés de l'alumnat amb LliureX**.
2. Desmarca **Permetre entrar amb la sessió de LliureX** i guarda.
3. El portal torna a mostrar només codi + PIN. No s'esborren comptes,
   identitats, resultats ni fitxers.

No desinstales el pont si Quiosc l'utilitza: és compartit. Si cal tornar a una
versió anterior del paquet o de les imatges, seguix el procediment general de
rollback del stack (`make rollback-images BACKUP=...`) i conserva una còpia
abans. En alpha no hi ha migració de dades que desfer; si el centre vol
eliminar els comptes LliureX, fes-ho després de la còpia amb el procediment de
la fitxa DPD.

## Prova d'integració en les VM — 26-11-2026

S'ha provat el flux complet amb les dos VM de laboratori:

- `lliurex-profesor` (192.168.122.15): Commons, servidor d'Epoptes i pont.
- `lliurex-alumno` (192.168.122.213): client d'Epoptes en la sessió de
  l'usuari `lliurex`.

Per a la prova s'han copiat temporalment dins dels contenidors el codi i els
actius nous (id-api, portal i admin). **No és una imatge publicada**: si es
recrea un contenidor, torna a la imatge beta6.3. La base de dades ha migrat a
la versió 7 i s'ha activat la funció per a la prova.

Des de l'equip de l'alumnat, amb `curl`:

1. `POST /api/auth/lliurex/epoptes` → `needs_group` i
   `login_name=lliurex`.
2. `POST /api/student/lliurex/join` amb el codi d'aula de prova `GHOTPX` →
   identitat creada amb `auth_source=lliurex`.
3. `GET /api/auth/me` → la mateixa identitat i `login_name=lliurex`.

La IP d'origen era 192.168.122.213 i Epoptes la va mapejar al client correcte.
L'usuari `lliurex` és un compte local de laboratori, no una ID real
(`nomcogn1cogn2`); la prova amb una ID real només es pot fer dins de la xarxa
d'un centre.

El grup `hotpatch`/`GHOTPX`, el compte `lliurex` i la seua identitat són dades
sintètiques de la prova. Per tornar la VM a la base neta, usa el procediment
habitual de reset del laboratori. Les proves de navegador amb respostes
simulades passen; la comprovació visual en el Firefox de l'alumnat queda
pendent.
