# Control eventos · 24 dic 2026 · Fecha caducada «Next: Wednesday 23 December» en destino de pago (miércoles 1 €)

## Qué falló
El jueves 24 dic 2026, el DG detectó (incidencia prioritaria, tolerancia cero, orden `ask-tbfgvw`) que los destinos activos del grupo de pago «Erasmus · Wednesday» (campaña 24216839645 «Dubliners Local · Sol») seguían mostrando el miércoles anterior:

| URL | Origen HTML ANTES (curl, UA iPhone, `?nc=`) | Renderizado ANTES (Chrome headless, JS) |
|---|---|---|
| /wednesday-1-euro-shots-madrid/ | HTTP 200 · «Next: Wednesday 23 December» · `data-next-date-key="2026-12-23"` · `data-ends-at="2026-12-24T02:00:00+01:00"` | «Next: Wednesday 30 December» · `data-next-date-key="2026-12-30"` |
| /es/miercoles-chupitos-1-euro/ | HTTP 200 · «Próxima: miércoles 23 de diciembre» · `data-next-date-key="2026-12-23"` | «Próxima: miércoles 30 de diciembre» · `data-next-date-key="2026-12-30"` |

Last-Modified en vivo ANTES: 23 dic 2026 22:16:17 GMT (23:16 CET). Captura ANTES: 24 dic 2026 05:53 CET (ficheros en el box: `/workspace/miercoles-fecha-2026-12-24/antes/`).

No había fecha hardcoded: meta description, OG, Twitter y JSON-LD (`WebPage`, sin `Event`/`startDate`) de ambas páginas no contienen ninguna fecha; la única referencia al 23 dic estaba en la línea `<p class="shots-next-date">` (texto + `data-next-date-key` + `data-ends-at`). Ninguna otra página del sitio usa ese componente.

## Causa raíz
1. **El HTML de origen es la foto del último build.** La línea se calcula al compilar con `nextWednesdayShotsNight(buildNow())` (Europe/Madrid). El último despliegue fue el **miércoles 23 dic a las 23:15 CET** (push del botón de música, `main` d69e49be → `gh-pages` 068cacd1), cuando el miércoles vigente era el 23. Desde el **jueves 24 dic a las 02:00** el vigente pasa a ser el 30, pero no hubo ningún build posterior.
2. **El rebuild diario programado no corre a su hora.** `.github/workflows/daily-gh-pages-madrid.yml` (cron `0 5 * * *`, 06:00 CET; NO modificado) solo ha tenido ejecuciones `schedule` con horas de retraso: del 17 al 23 dic, entre las 11:21 y las 13:29 CET (12:56 CET el 23 dic). Por eso cada jueves de madrugada el origen queda con el miércoles anterior hasta el siguiente push o cron.
3. **El cliente sí corregía la vista, pero no el origen.** El script `ShotsNightNextDateScript.astro` (PR #233, 17 dic) recalcula la fecha en el navegador: Chrome mostraba ya «Wednesday 30 December». Un control con curl, un rastreador sin JS o «ver código fuente» siguen leyendo el 23 dic del HTML estático.

## Quién y cuándo
- **Detectado por:** DG, jueves 24 dic 2026 (orden `ask-tbfgvw`).
- **Corregido por:** Dubliners (executor), jueves 24 dic 2026, 05:52–06:10 CET, rama `fix/wednesday-shots-next-date-anti-stale`.

## Corrección y mecanismo definitivo (build + cliente)
- **Build:** hoy 24 dic el build calcula «Next: Wednesday 30 December» / «Próxima: miércoles 30 de diciembre» (`data-next-date-key="2026-12-30"`, fin de ventana `2026-12-31T02:00:00+01:00`). El merge a `main` dispara el despliegue de gh-pages, así que el origen queda actualizado sin esperar al cron.
- **Guard de build** en `src/components/ShotsNightNextDate.astro`: si la ventana del miércoles calculado (jueves 02:00 Madrid) ya terminó en el instante del build, el build falla en vez de publicar una fecha caducada.
- **Cliente reforzado** en `src/components/ShotsNightNextDateScript.astro`: mismos ganchos `data-shots-next-wed` más los nuevos `data-next-wednesday-en` / `data-next-wednesday-es`; detecta si el miércoles renderizado en build ya pasó (su `data-show-until-ms` terminó o su fecha es anterior al miércoles vigente) y lo sustituye al instante por el siguiente miércoles vigente en Europe/Madrid, antes del primer pintado; marca `data-rolled-from`. Se ejecuta inline justo después del `<p>`, en `DOMContentLoaded`, cada 30 s, al volver a la pestaña, en `pageshow` (bfcache) y en `focus`.
- **Tests:** `scripts/shots-night.test.mjs` añade: jueves 24 dic 05:50 → 30 dic; cambio exacto a las 02:00 del jueves 24; barrido horario del 1 dic 2026 al 31 mar 2027 comprobando que la ventana nunca está terminada y que la fecha es miércoles; presencia del guard y de los ganchos de cliente.
- Simulación: build con `AGENDA_NOW=2026-12-23T23:16:00+01:00` genera «Wednesday 23 December»; abierto hoy en Chrome pasa a «Wednesday 30 December» / «miércoles 30 de diciembre» con `data-rolled-from="2026-12-23"`. El auditor `check-stale-shots-next` evaluado a las 05:50 del 24 dic sobre ese build marca los 4 fallos esperados.

## Límite conocido
El HTML de origen seguirá mostrando la fecha del último build hasta el siguiente despliegue; entre el jueves a las 02:00 y el siguiente rebuild, curl/sin JS puede leer el miércoles anterior. La vista en navegador (con JS) siempre es correcta. Para que también el origen cambie de madrugada haría falta un rebuild fiable tras las 02:00 del jueves (cron en minuto no redondo o disparo externo), pendiente de aprobación del DG y sin tocar el workflow.

## Google Ads
0 cambios (no se tocó la campaña 24216839645 ni sus destinos).

## Despliegue
- PR [#267](https://github.com/salachangolive-glitch/dubliners-madrid/pull/267) fusionado (squash) el 24 dic 2026 a las 05:57:49 CET → `main` **d70306a480fe7aa826e53c63bbc09cb706388e32**.
- Run `Daily gh-pages rebuild (Madrid)` [51513482366](https://github.com/salachangolive-glitch/dubliners-madrid/actions/runs/51513482366) — success (05:57:51 → 05:58:24 CET).
- `gh-pages` **8561446171216271d080f3d68e3ef8afda5839f5**.
- Run `pages build and deployment` [51513554240](https://github.com/salachangolive-glitch/dubliners-madrid/actions/runs/51513554240) — success (05:58:22 → 05:58:55 CET).
- Last-Modified en vivo DESPUÉS: 24 dic 2026 04:58:51 GMT (05:58:51 CET).

## Evidencia LIVE DESPUÉS (curl UA iPhone `?nc=` + Chrome headless, 24 dic 2026 05:59 CET)
| URL | HTTP | Origen: línea «Next» / «Próxima» | Renderizado | «23 December» / «23 de diciembre» | `2026-12-23` | GA4 G-FRDF0849P3 | robots |
|---|---|---|---|---|---|---|---|
| /wednesday-1-euro-shots-madrid/ | 200 | «Next: Wednesday 30 December» · `data-next-date-key="2026-12-30"` · `data-next-wednesday-en="2026-12-30"` | igual | 0 | 0 | sí | index,follow |
| /es/miercoles-chupitos-1-euro/ | 200 | «Próxima: miércoles 30 de diciembre» · `data-next-date-key="2026-12-30"` · `data-next-wednesday-es="2026-12-30"` | igual | 0 | 0 | sí | index,follow |
| / | 200 | — | — | 0 | 0 | sí | index,follow |
| /es/ | 200 | — | — | 0 | 0 | sí | index,follow |

En `/` y `/es/` siguen intactos el videoflyer NFL de Navidad (`/media/bears-packers-videoflyer-25dic-web.mp4`), el aviso de Nochebuena, el botón de música de pub (burdeos `#9B1C2E` en `/_astro/BaseLayout.CgJ2csPK.css`; `/media/galway-pub-loop.mp3` HTTP 200) y GA4. 0 referencias a localo.site. `npm run build` OK (todos los checks) y `npm test` 111/111.

Ficheros en el box: `/workspace/miercoles-fecha-2026-12-24/antes/` y `/workspace/miercoles-fecha-2026-12-24/despues/`.
