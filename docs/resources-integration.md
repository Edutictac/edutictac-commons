# Integración de EduTicTac Play con `recursos`

## Objetivo

Las actividades H5P creadas en Play pueden incorporarse al módulo `recursos`,
que ya dispone de su propio catálogo. Desde el panel docente se seleccionan
como cualquier otro recurso y se añaden a la cesta, sin copiar manualmente sus
identificadores.

## Estado comprobado

En el aula HTTP, `PLAY_PUBLIC_URL` llega también a Recursos: admite ese origen
exacto para publicar y mantiene la lista `PLAY_ALLOWED_HOSTS`. El contenedor
Recursos recibe además la credencial interna de identidad para generar
alumnado después del login OIDC; no se entrega al navegador.

`make test-recursos` y `make test-teacher-resources` leen la configuración de
esta instalación, crean recursos temporales propios y los retiran al acabar.
La segunda prueba usa la credencial técnica configurada para el flujo de
asignación; la comprobación del login docente OIDC se hace desde el navegador.

Recursos existe actualmente y ya puede desplegarse dentro del entorno Docker
local de Commons mediante el perfil opcional `recursos`. La instalación
pública sigue separada en:

- `Edutictac/recursos`: frontend estático/PWA y catálogo;
- `Edutictac/recursos-api`: API FastAPI + SQLite, publicada bajo
  `https://recursos.edutictac.es/api/`.

En el stack local se levantan los contenedores `recursos` y `recursos-api` con
`make up-recursos`; no se activan por defecto para que Play siga funcionando
sin Recursos. La instalación de producción continúa usando el servicio
`recursos-api.service` separado. Por tanto, Play no depende de Recursos para
funcionar en una instalación local o de intranet.

La API actual de Recursos expone el índice federado (`GET /api/resources`),
favoritos, valoraciones, propuestas y autenticación. També exposa
`GET /api/teacher/favorites`, que resol els favorits del docent OIDC a recursos
complets del catàleg sense exposar la identitat a l'índex públic. El repositori
`recursos-api` ya incorpora el endpoint de ingesta autenticada para Play y está
probado en el perfil Docker local; todavía no se ha activado en producción.

## Flujo implementado en local

```text
Play crea y guarda la actividad
        |
        | publicación o exportación autorizada
        v
recursos almacena/indexa el recurso público
        |
        +--> visor H5P propio de recursos
        |
        +--> enlace canónico para compartir
```

Play conserva el borrador y el modelo simplificado. La publicación desde Play
envía los metadatos al API de Recursos, guarda la respuesta —incluido
`resource_id` y `status`— en la actividad y permite retirarla posteriormente.
Mientras no se configure un visor canónico de Recursos, `/play/{id}` sigue
siendo el enlace autónomo.

El caso EduHoot funciona al revés: `recursos-api` ejecuta una sincronización
pull del endpoint público `GET /api/public-quizzes` de EduHoot, normaliza los
quizzes y los indexa como proveedor `eduhoot`. No es un contrato reutilizable
para publicar Play, porque no permite enviar un H5P ni registrar su
`resource_id`.

## Decisiones preparadas

- El identificador de actividad será estable y podrá asociarse a un
  `resource_id` externo.
- La exportación `.h5p` seguirá disponible aunque `recursos` no esté instalado.
- La API de ingesta ya puede recibir el paquete H5P y sus metadatos: título,
  descripción, tipo, idioma, etapa, materia, etiquetas, licencia, autor
  pseudónimo y estado de publicación.
- El enlace público deberá admitir una política configurable: visor local de
  Play, visor de `recursos` o redirección a la URL canónica de `recursos`.
- Las actividades privadas o de clase nunca se enviarán a `recursos` como
  públicas; se comprobarán permisos antes de la sincronización.
- La integración no duplicará innecesariamente el archivo: se estudiará si
  `recursos` recibe el `.h5p`, una URL de descarga firmada temporalmente o una
  referencia a almacenamiento compartido.

## Contrato v1 implementado (producción pendiente)

El adaptador local `services/play/recursos.py` construye y valida el payload
que consume el endpoint implementado en `Edutictac/recursos-api`. El endpoint
está versionado y probado, pero no se habilitará hasta desplegar el servicio y
configurar su token de servicio.

Play ya conserva estos campos opcionales en cada actividad guardada:
`description`, `subject`, `educational_stage`, `tags`, `license` y
`author_pseudonym`. Se validan en el servidor, se limitan en tamaño y no se
interpretan como HTML.

La publicación se solicitará sobre la API de Recursos y será idempotente:

```http
POST /api/integrations/recursos/activities/{id}/publish
GET  /api/integrations/recursos/activities/{id}
POST /api/integrations/recursos/activities/{id}/unpublish
```

El cuerpo de publicación tendrá esta forma estable:

```json
{
  "contract_version": "1",
  "external_id": "edutictac-play:Ab12Cd34",
  "version": "sha256-corto",
  "idempotency_key": "edutictac-play:Ab12Cd34:sha256-corto",
  "metadata": {
    "title": "Animales",
    "description": "",
    "type": "multiple-choice",
    "language": "es",
    "subject": "",
    "educational_stage": "",
    "tags": [],
    "license": "CC BY-SA",
    "author_pseudonym": ""
  },
  "visibility": "public",
  "canonical_url": "https://play.example/play/Ab12Cd34",
  "download_url": "https://play.example/play/api/activities/Ab12Cd34/download",
  "package": {"format": "h5p", "delivery": "download_url"}
}
```

Recursos responde con `resource_id`, `canonical_url`,
`status` (`published`, `updated`, `unpublished` o `error`) y la versión
aceptada. Las publicaciones repetidas con la misma `idempotency_key` no deben
crear recursos duplicados.

Play solo permitirá publicar actividades `public`; las actividades `private`
o `class` seguirán bajo el control de Commons. Recursos será catálogo y visor,
no autoridad de identidad, asignaciones ni resultados.

La URL base de `recursos` será configurable y no se incorporará como requisito
duro del contenedor Play. La autenticación usa una credencial Bearer de
servicio (`PLAY_INGEST_TOKEN`), nunca contraseñas almacenadas por Play. El
endpoint valida HTTPS, lista de hosts permitidos y rechaza actividades no
públicas.

## Uso desde el tablero docente de Commons

Cuando el perfil Compose `recursos` está activo, el tablero docente de Commons
expone un buscador del catálogo. El flujo local es:

1. el docente inicia sesión y selecciona un grupo;
2. consulta `GET /api/resources` a través del proxy interno de Commons;
3. asigna un recurso al grupo mediante `POST /api/teacher/activity-assignments`;
4. si el proveedor es `edutictac-play`, la asignación conserva el `activity_id`
   de Play y los resultados siguen apareciendo en Commons;
5. otros proveedores quedan preparados para asignación, pero no generan
   resultados hasta que exista un adaptador de lanzamiento y reporte.

Los documentos que sube cada docente (`teacher-upload`) son privados. Commons
conserva su identificador tal cual, porque el Banco distingue mayúsculas, y
pregunta a `GET /api/internal/documents/{id}` quién lo subió: solo esa persona
puede asignarlo y se vuelve a comprobar cada vez que el alumnado lo abre desde
su aula. Los demás recursos del catálogo son públicos y no pasan por esta
comprobación. Requiere una versión del Banco con esa ruta; sin ella, los
documentos no se pueden asignar ni abrir.

Este flujo no convierte aún a Recursos en el visor canónico. La URL pública de
Play continúa siendo la de reproducción hasta activar y probar el enlace de
producción de Recursos.

## Prioridad

Prioridad posterior al MVP de Play y a la integración con Authentik/Commons.
Antes de activarla en un centro se probarán publicación, actualización,
retirada, permisos, enlaces canónicos y restauración desde backup.
