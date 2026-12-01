# Código de la app de Mambo

Esqueleto inicial. Nada de esto publica todavía.

## Estructura
- `web/`: PWA instalable (GitHub Pages). Calendario y estado en vivo.
- `scripts/publicar.mjs`: programador que corre en GitHub Actions. Esqueleto.
- `.github/workflows/publicar.yml`: cron solo en la ventana 12:25 a 14:00 (Guatemala).
- `supabase/schema.sql`: tabla `publicaciones` y bucket `piezas`.

## Secretos necesarios (GitHub, nunca en el código)
- `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`
- `META_PAGE_TOKEN`, `IG_USER_ID`, `FB_PAGE_ID`

## Pendiente antes de publicar
- Crear proyecto en Supabase y ejecutar `schema.sql`.
- Crear app en Meta for Developers y confirmar permisos en Modo Desarrollo.
- Completar la lógica de `scripts/publicar.mjs`.
