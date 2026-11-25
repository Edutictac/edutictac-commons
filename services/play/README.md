# EduTicTac Play — còpia per a Commons

El desenvolupament de Play continua en el seu repositori independent:
**<https://github.com/Edutictac/edutictac-play>**.

Esta carpeta conserva el servei necessari per a construir i executar Commons.
La revisió importada s'identifica en `UPSTREAM.json`. No cal un submòdul ni
clonar Play durant la construcció de les imatges de Commons.

Per desenvolupar Play, cloneu el repositori independent i seguiu el seu README.
Les proves pròpies, el servidor local i la compilació funcionen allí sense
arrancar Commons. La integració d'identitat, aula i llançament es prova també
en Commons.

Els canvis nous de Play es fan primer en el repositori independent. Per a
incorporar-los ací, exporteu una revisió neta i provada amb
`python3 scripts/export-runtime.py --output /tmp/edutictac-play-runtime.tar`
des del checkout de Play. Seguiu el procediment de revisió, compilació i proves:
<https://github.com/Edutictac/edutictac-play/blob/main/docs/commons.md>.

No hi ha sincronització ni desplegament automàtics entre els dos repositoris.
