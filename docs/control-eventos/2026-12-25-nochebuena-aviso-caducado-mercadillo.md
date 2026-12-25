# Control eventos · 25 dic 2026 · Aviso de Nochebuena caducado en los destinos de Ads «Plaza Mayor Christmas market» (EN/ES)

## Qué falló
El viernes 25 dic 2026, el DG comprobó en el navegador renderizado que el aviso de Nochebuena (jueves 24 dic, traslado a O'Connell's) seguía visible en dos destinos activos de Google Ads de la campaña «Dubliners Local · Sol» (24216839645):

| URL | Anuncio | Origen HTML ANTES (curl `?nc=`) | DOM renderizado ANTES (Chrome headless, JS ejecutado) |
|---|---|---|---|
| /es/diciembre-mercadillo-navidad-plaza-mayor-pinta-junto-sol/ | 834050059331 | HTTP 200 · `nochebuena-hours-note` ×2 · «se traslada» ×1 · `data-show-until="2026-12-24"` ×1 | igual: «se traslada» ×1, `nochebuena-hours-note` ×2 |
| /plaza-mayor-december-christmas-market-pint-near-sol/ | 834050059334 | HTTP 200 · `nochebuena-hours-note` ×2 · «moves next door» ×1 · `data-show-until="2026-12-24"` ×1 | igual: «moves next door» ×1, `nochebuena-hours-note` ×2 |

Last-Modified en vivo ANTES: 24 dic 2026 11:30 GMT (12:30 CET). Captura ANTES: 25 dic 2026 07:57 CET (ficheros en el box: `/workspace/nochebuena-mercadillo-2026-12-25/antes/`).

El bloque es `<p class="nochebuena-hours-note" data-show-until="2026-12-24">`, emitido por `src/components/NochebuenaHoursNote.astro` desde el pie (`src/components/Footer.astro`) en todas las páginas.

En la portada, /es/carta/, /premier-league-pub-madrid/, /nfl-madrid/, /sports-bar-madrid/, /de/lask-fans-madrid/ y /wednesday-1-euro-shots-madrid/ el aviso ya desaparecía tras renderizar (esas páginas cargan el script de caducidad). No se han tocado.

## Causa raíz
1. **HTML estático del último build.** El último despliegue fue el 24 dic 2026 a las 12:30 CET (`gh-pages` b4b53809), cuando el aviso aún era vigente (`madridToday() > 2026-12-24` era falso). El rebuild diario programado del 25 dic (`cron: '0 5 * * *'`, 06:00 CET) no se había ejecutado a las 07:57 CET (último run programado: 24 dic 12:01 UTC), así que producción seguía con el HTML del 24.
2. **Sin red de seguridad en cliente en estas dos páginas.** Ambas usan `hidePhone` en `BaseLayout`, y `BaseLayout` solo incluía `FixtureAntiStale` (el script que elimina `[data-show-until]` cuando la fecha de Madrid ya pasó) si `!hidePhone`. Por eso el bloque caducado permanecía en el DOM tras ejecutar JavaScript. Son las únicas páginas `hidePhone` con este problema señalado; las otras (`/atletico-fenerbahce-fans-madrid/`, `/erasmus-welcome-madrid-january-2027/`, `/es/bienvenida-erasmus-madrid-enero-2027/`, `/tr/atletico-fenerbahce-taraftarlari-madrid/`) no se han modificado.

## Quién y cuándo
- Detectado por: DG (Director General Digital), 25 dic 2026, orden `ask-756qdv`.
- Corregido por: Dubliners (bot), 25 dic 2026, ~08:00 CET.

## Corrección y mecanismo
- `src/components/NochebuenaHoursNote.astro`: no emite el aviso cuando `Astro.url.pathname` es una de las dos páginas del mercadillo. Así el bloque desaparece del HTML de origen y del DOM renderizado aunque un build se haga el 24 dic y se sirva después. Comprobado en el build: esas dos rutas devuelven `null` antes de imprimir el aviso; el resto de rutas siguen igual.
- `src/layouts/BaseLayout.astro`: estas dos rutas `hidePhone` cargan también `FixtureAntiStale`, colocado después del pie, como prevención para cualquier `[data-show-until]` futuro. El resto de páginas `hidePhone` y todas las demás no cambian.
- Comparación de `dist/` de `origin/main` frente a esta rama (build del 25 dic): solo difieren los dos `index.html` del mercadillo, y la única diferencia es el script añadido.
- No se tocaron portadas, /es/carta/, páginas deportivas, videoflyer NFL, Google Ads, presupuestos ni `.github/workflows/daily-gh-pages-madrid.yml`.

## Google Ads
0 cambios.

## Despliegue
- PR: https://github.com/salachangolive-glitch/dubliners-madrid/pull/270 (squash, fusionado 25 dic 2026 08:00:58 CET)
- SHA `main`: `ebc34c588cd44603c12011294cc0be3a3099386c`
- SHA `gh-pages`: `c4230db6b0ea473194c4d008d6d33f1679d8c8c1`
- Run `Daily gh-pages rebuild (Madrid)`: [51743904644](https://github.com/salachangolive-glitch/dubliners-madrid/actions/runs/51743904644) — success
- Run `pages build and deployment`: [51743973062](https://github.com/salachangolive-glitch/dubliners-madrid/actions/runs/51743973062) — success
- `npm run build` OK · `npm test` 111/111 PASS

## Evidencia LIVE DESPUÉS (curl `?nc=` + Chrome headless `--dump-dom`, 25 dic 2026 08:02 CET)

| URL | HTTP | Last-Modified | `nochebuena-hours-note` origen / DOM | «se traslada» origen / DOM | «moves next door» origen / DOM | script caducidad | GA4 `G-FRDF0849P3` | `localo.site` |
|---|---|---|---|---|---|---|---|---|
| /es/diciembre-mercadillo-navidad-plaza-mayor-pinta-junto-sol/ | 200 | 25 dic 2026 07:02:01 GMT (08:02 CET) | 0 / 0 | 0 / 0 | 0 / 0 | presente | 1 | 0 |
| /plaza-mayor-december-christmas-market-pint-near-sol/ | 200 | 25 dic 2026 07:01:59 GMT (08:01 CET) | 0 / 0 | 0 / 0 | 0 / 0 | presente | 1 | 0 |

Resto intacto en ambas (DOM renderizado, antes → después): título y H1 iguales, 7 `<h2>`, CTA de Maps (`directions_click`) ×3, «Request information» / «Pedir información» ×1, pie y crédito musical presentes. Diff del HTML en vivo antes/después: solo desaparece el bloque `<p class="nochebuena-hours-note">` y se añade el script de caducidad (más espacios en blanco).

Portadas: `/` y `/es/` HTTP 200, videoflyer NFL `bears-packers-videoflyer-25dic-web.mp4` presente en ambas.

Ficheros en el box: `/workspace/nochebuena-mercadillo-2026-12-25/despues/`.
