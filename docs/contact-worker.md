# Worker de contacto

El Worker atiende `/api/contact` antes del fallback SPA y entrega los demás recursos
mediante el binding `ASSETS`. El formulario envía JSON al mismo origen. El primer
correo se envía a KOLECTIV; el segundo, al visitante. Si falla solo el segundo,
la respuesta es 202 y solicita no volver a enviar el formulario.

## Preparación

La configuración local de Wrangler debe cotejarse con la configuración activa antes
de desplegar. En particular, el namespace del rate limiter debe ser único en la
cuenta y las opciones de observabilidad y bindings existentes deben preservarse.
El límite de Cloudflare es aproximado y por ubicación; no garantiza un máximo global.
Revisar también las condiciones del plan antes de habilitar tráfico.

Configurar en Cloudflare, sin incluir valores sensibles en el repositorio:

- Secretos: `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET`, `ZOHO_REFRESH_TOKEN`.
- Variables: `ZOHO_ACCOUNTS_DOMAIN`, `ZOHO_API_DOMAIN`, `ZOHO_ACCOUNT_ID`,
  `CONTACT_EMAIL`, `CONTACT_FROM_EMAIL`, `CONTACT_CONFIRMATION_FROM_EMAIL`,
  `ALLOWED_ORIGINS`.

Los dominios Zoho soportados son `https://accounts.zoho.com` y
`https://mail.zoho.com`. `ZOHO_ACCOUNT_ID` debe ser el identificador numérico
de la cuenta, no una dirección de correo. El remitente debe estar autorizado en
esa cuenta. `ALLOWED_ORIGINS` es una lista separada por comas de orígenes HTTPS.
El permiso mínimo de Zoho para el envío es `ZohoMail.messages.CREATE`.

El remitente interno `info@kolectiv.com.do` ya fue utilizado en una prueba real
exitosa. Antes de publicar estos cambios debe verificarse que
`noreply@kolectiv.com.do` esté autorizado para enviar desde la misma cuenta y
que su nombre visible sea KOLECTIV. No se debe cambiar la configuración de
producción hasta completar esta verificación.

La API de envío de Zoho documenta un único contenido en formato HTML o texto
plano, y no documenta `Reply-To` por solicitud. Las plantillas incluyen ambas
versiones, pero el envío actual utiliza solo HTML. La entrega multipart y el
`Reply-To` del visitante permanecen pendientes de una solución compatible
verificada; no deben considerarse implementados ni desplegarse como completos.
Consultar https://www.zoho.com/mail/help/api/post-send-an-email.html.

La versión de producción no habilita el callback OAuth: `/api/zoho/callback`
devuelve 404. Para una rotación, el bootstrap temporal requiere una versión
específica previamente autorizada que conserve los assets y redirija el callback
a `127.0.0.1:8765`; después debe retirarse. El script
`node scripts\get-refresh-token.mjs` valida `state`, usa PKCE y configura los
secretos sin imprimirlos. `--discover-account` usa una autorización temporal
independiente de solo lectura para localizar el identificador de cuenta.
No compartir códigos de autorización ni tokens.

La versión activa antes de publicar la integración fue
`9c2b84ba-e232-4d46-830a-ddb4a9a9f64f`. Para restaurarla, utilizar
`npx wrangler versions deploy 9c2b84ba-e232-4d46-830a-ddb4a9a9f64f@100 --name kolectiv-website`.
Esa versión conserva los secretos, pero también el callback OAuth temporal.
La versión anterior al bootstrap, `7c993de7-3baa-463f-b9cf-624a60670028`,
no incluye esos secretos. Verificar la configuración y los efectos del rollback
antes de ejecutarlo.

## Validación local

Ejecutar `npm run build`, `npm test` y
`npx wrangler deploy --dry-run --outdir=.dry-run`. Las pruebas de contacto usan
respuestas Zoho simuladas y no envían correos. Para desarrollo real, configurar
las variables localmente en un archivo `.dev.vars` no versionado; nunca imprimir
ni compartir sus valores.
