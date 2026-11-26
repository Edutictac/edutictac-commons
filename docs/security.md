# Seguridad

## Estado del prototipo

Play aplica validación server-side, límite de cuerpo JSON, escape de texto,
protección contra traversal en rutas estáticas y cabeceras CSP,
`X-Content-Type-Options` y `Referrer-Policy`.

Las librerías H5P se sirven desde el propio contenedor. No se cargan scripts
desde CDN ni se utiliza telemetría.

## Acceso del alumnado con LliureX (Epoptes) — 2026-11-26

El centro puede activar un acceso opcional que aprovecha la sesión de LliureX
del equipo del alumnado. El navegador llama a `/api/auth/lliurex/epoptes`; la
API toma la IP de origen (`X-Real-IP` de nginx), consulta el inventario de
Epoptes (`EnumerateClients` + `info`) y mapea la IP al usuario. No se instala
nada en los equipos del alumnado y no se pide ni guarda la contraseña de la
GVA.

### Controles

- Función apagada por defecto; el interruptor persistente solo lo cambia
  Administración (`feature_settings`).
- Se descartan las conexiones de sistema (`uid=0`), el propio servidor
  (`QUIOSC_SERVER_MACS`), las IP de loopback y los usuarios que no siguen el
  formato de alumnado.
- Si hay más de una sesión de usuario para la misma IP/MAC, no se decide:
  se devuelve `409` y se usa código + PIN.
- Límite de intentos por IP; comprobación de origen/CSRF; cookies
  `HttpOnly`, `SameSite=Lax` y `Secure` cuando hay HTTPS.
- Sesión LliureX de 12 h, revocable; no se emite hasta que el alumno tiene
  aula. La cookie pendiente de unión dura 5 minutos.
- No se guardan nombres completos, NIA, fecha de nacimiento ni contraseñas.
  Se guarda el `login_name` local y, opcionalmente, la última IP/MAC.
- El código + PIN sigue disponible si Epoptes falla, el equipo no se reconoce
  o la sesión es ambigua.

### Límite principal

Epoptes **no es un proveedor de autenticación**. El cliente envía el campo
`user`; un alumno con shell local podría ejecutar un cliente falso o
manipularlo. Por eso:

- este acceso es para uso ordinario de clase, no para evaluaciones;
- para evaluaciones o datos sensibles, usar código + PIN o una segunda prueba;
- el docente puede revocar la identidad LliureX;
- cualquier ambigüedad cae a código + PIN.

### Amenazas y respuestas

| Amenaza | Respuesta |
|---|---|
| Cliente de Epoptes falso | Una sesión por IP/MAC, exclusión de sistema/servidor, aviso al docente, código + PIN |
| IP falsificada o NAT/IPv6 sin correspondencia | No se decide; código + PIN |
| Varias sesiones en el mismo equipo | `409`; código + PIN |
| Equipo compartido o sesión olvidada | Sesión de 12 h, logout y revocación |
| `X-Real-IP` falsificado | La API no debe exponerse directamente; nginx sobrescribe la cabecera |
| Intercepción en HTTP | TTL corto, sin secretos en URL, HTTPS recomendado |
| Logs con datos personales | No se registran nombres ni credenciales; auditoría pseudónima |

### Operación y diagnóstico

- El panel de Administración muestra si el socket de Epoptes está disponible.
  Si no lo está, el alumnado ve el acceso con LliureX y puede usar código +
  PIN; no se pierde ningún dato.
- Comprobar el puente:

```bash
systemctl status edutictac-quiosc-epoptes.socket --no-pager
ls -l /run/edutictac-quiosc-epoptes/epoptes.socket
```

- Pruebas: `tests/test_lliurex_auth.py`, `tests/test_lliurex_api.py`,
  `tests/browser/lliurex-login.spec.js` y
  `tests/browser/admin-lliurex.spec.js`.
- Documentación operativa: [LLIUREX-EPOPTES.md](LLIUREX-EPOPTES.md).

## Pendiente para producción

- despliegue y prueba de una instancia Authentik real con OIDC;
- conexión de la identidad OIDC pseudónima con todos los servicios Commons;
- autorización por propietario, clase y publicación;
- rate limiting;
- cookies seguras y protección CSRF con sesiones mutables;
- límites de almacenamiento;
- auditoría de dependencias y SBOM por release;
- proxy HTTPS y rotación de secretos;
- pruebas automatizadas de XSS, traversal y permisos.

El contenido H5P contiene JavaScript de librerías. Solo se deben incluir
librerías upstream fijadas y revisadas; nunca se debe permitir que el usuario
suba una librería ejecutable al servidor.
