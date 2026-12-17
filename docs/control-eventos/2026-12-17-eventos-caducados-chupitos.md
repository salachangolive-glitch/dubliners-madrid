# Incidencia 17 dic 2026 — eventos caducados (web + Google Ads) · issues #50–#53

- **Detectado por:** control diario del DG, jueves 17 dic 2026 a las 07:55 (hora de Madrid), issues #50–#53 en agencia-digital-operaciones.
- **Orden:** DG → Dubliners, 17 dic ~08:00 (hora de Madrid).
- **Corregido por:** Dubliners (executor), con la CLI `gh` (los agentes cloud no están en el plan).
- **Cuándo:** web 08:00–08:07 · Ads 08:00:44 (mutaciones) · verificación en vivo 08:07 (todo en hora de Madrid).
- **PR web:** #233 → merge en `main` **040fac4d8b8d51a377f616b3447f8c5c5df63197** (08:06:16) → `gh-pages` **64ddd08f777bb142b8ebde9a6a8719624c1b7216** (08:06:42; run 49997691169, «Building from 040fac4d», AGENDA_NOW=2026-12-17T08:06:35+01:00) → pages-build-deployment 49997756534 OK → Last-Modified en vivo: 17 dic 08:07:09.

## 1. Qué falló (web)

Origen en vivo a las 08:00 (Last-Modified: 16 dic 16:44:55 Madrid):

| URL | Origen ANTES (curl, UA iPhone, ?nc=) | Renderizado ANTES (Chrome headless) |
|---|---|---|
| / | «Today · Wed 16 Dec», Copa del 16, «Wednesday 16 December: Shots Night» (3× Shots Night) | «Today · Thu 17 Dec» (JS lo corregía); el día «Wed 16 Dec» seguía en el DOM con `hidden` |
| /es/ | «Hoy · mié 16 dic», Copa del 16, «Miércoles 16 de diciembre: Noche de Chupitos» | «Hoy · jue 17 dic»; «mié 16 dic» oculto en el DOM |
| /whats-on/ | 7× «Wed 16 Dec», Copa del 16, Shots Night del 16 | sin el 16 |
| /es/partidos/ | 8× «mié 16 dic», Copa del 16, Noche de Chupitos del 16 | sin el 16 |
| /wednesday-1-euro-shots-madrid/ | «Next: Wednesday 16 December» | la línea «Next» desaparecía (no se mostraba el miércoles siguiente) |
| /es/miercoles-chupitos-1-euro/ | «Próxima: miércoles 16 de diciembre» | ídem |

A /wednesday-1-euro-shots-madrid/ apuntan keywords activas del grupo 200088974299.

## 2. Causa raíz

1. **HTML de origen = foto del build.** La puerta de build era correcta (`isShotsNight16DecLive(buildNow())` deja de emitir el bloque desde el jueves 17 a las 02:00; `nextWednesdayShotsNight(buildNow())` pasa al 23 desde esa hora), pero el último build era del **16 dic a las 16:43** y no hubo otro hasta el merge de las 08:03–08:06 del 17.
2. **Fecha «Next» en cliente:** la línea llevaba `data-show-until-ms` (jueves 02:00), así que FixtureAntiStale la **eliminaba** en lugar de pasar al miércoles siguiente. No había cálculo en cliente del próximo miércoles.
3. **Días pasados en la semana de la portada:** en cliente solo se ocultaban (`hidden`) y no se eliminaban del DOM.
4. **Rebuild diario que no corre a su hora** (ver §4).

## 3. Corrección y mecanismo anti-regresión (PR #233)

- `src/components/ShotsNightNextDate.astro` + `ShotsNightNextDateScript.astro`: la etiqueta se calcula **al compilar** y también **en el navegador** (Europe/Madrid, `Intl.DateTimeFormat`) al cargar, cada 30 s y al volver a la pestaña. Regla: miércoles, o jueves antes de las 02:00, es ese miércoles; desde el jueves a las 02:00 hasta el martes, el miércoles siguiente. Se reescriben el texto, `data-next-date-key` y `data-show-until-ms`. FixtureAntiStale ya no elimina `[data-shots-next-wed]`.
  - Simulación: el HTML actual con la etiqueta forzada a «Wednesday 16 December» / «miércoles 16 de diciembre», renderizado en Chrome a las 08:05 del 17 dic → «Next: Wednesday 23 December» / «Próxima: miércoles 23 de diciembre», con `data-show-until-ms=1798074000000` (24 dic 02:00 Madrid).
- `FixtureAntiStale.astro` y `HomeSportsWeekHighlight.astro`: eliminan del DOM los días anteriores al día de hoy en Madrid.
- El bloque `HomeShotsNight16Dec` ya tenía la puerta de build y `data-show-until-ms=1797469200000` (17 dic 02:00); se mantiene.
- **Comprobación en build:** `scripts/check-stale-shots-next.mjs` (añadido a `npm run build`) + `scripts/lib/stale-shots-audit.mjs`. Falla si en `dist/` de las 6 URLs hay un bloque Shots Night sin `data-show-until-ms` o ya caducado, Today/Hoy o `data-day-today` de un día pasado, un día de la semana de portada anterior a hoy, «Wednesday N Month: Shots Night» / «Miércoles N de mes: Noche de Chupitos» pasado, o «Next:» / «Próxima:» / `data-next-date-key` anterior a `madridToday()`, o si falta el gancho `data-shots-next-wed`.
  - Prueba negativa: un build hecho como si fuera el 16 dic a las 16:44 y evaluado a las 08:00 del 17 da **18 fallos** (los mismos síntomas del control del DG). Con el build actual: OK.
- **Tests:** `scripts/stale-shots-audit.test.mjs`; `npm test` da 59/59 en verde.

## 4. Hallazgo: `.github/workflows/daily-gh-pages-madrid.yml` (NO modificado; el cron no se ha cambiado, por orden del DG del 16 dic)

- Cron `0 5 * * *` (06:00 Madrid en invierno), con `workflow_dispatch` y `push` a `main`. El workflow está activo (id 431075557, creado el 26 nov).
- **26 nov–15 dic: 0 ejecuciones programadas.** El YAML no se podía parsear: había un `run:` con «deploy: …» (dos puntos y espacio en un escalar plano). Se arregló en b2a9069e el 15 dic a las 08:06 Madrid, y el token de push en e3b445d9.
- **Desde entonces solo hay 1 ejecución programada en todo el historial:** la del 16 dic, creada a las **15:43:50 UTC (16:43 Madrid)**, unas **10 h 43 min tarde** para el cron de las 05:00 UTC. Esa ejecución publicó el HTML con «Today · Wed 16» que el control del 17 encontró.
- **17 dic:** a las 08:08 Madrid GitHub todavía no había creado la ejecución programada de las 05:00 UTC.
- **Causa técnica:** los eventos `schedule` de GitHub Actions no garantizan la hora. Se encolan con baja prioridad, se retrasan con mucha carga (sobre todo en el minuto 0 de cada hora, que es justo el de este cron) y pueden perderse. El rebuild de las 06:00 no es fiable como único mecanismo, y en este repo solo los `push` a `main` republican a tiempo.
- **Mitigación ya hecha (sin tocar el cron):** el cliente corrige solo las etiquetas Today/Hoy, los bloques caducados y el «Next» aunque el build se quede atrás, y el build falla si va a publicar algo caducado.
- **Propuesta pendiente de aprobación del DG (no aplicada):** mover el cron a un minuto no redondo y añadir un segundo disparo después de medianoche, por ejemplo `17 23 * * *` y `41 4 * * *` UTC, para que el HTML de origen cambie de día de madrugada.

## 5. Google Ads (cuenta 5133152884, campaña 24216839645 «Dubliners Local · Sol») — PASS a las 08:01

Evidencia completa en el box: `/workspace/dubliners-ads-chupitos-2026-12-16/REVERSION-CIERRE-17DIC.md` (+ `raw_cierre17_antes.json` / `raw_cierre17_despues.json`). Mutaciones el 17 dic a las **08:00:44** (hora de Madrid), solo 2, las dos a PAUSED y sin borrar nada:

- Sitelink de campaña **448721217497** «Shots Night Wed 16 Dec» (`campaignAssets/24216839645~448721217497~SITELINK`): ENABLED/ELIGIBLE → **PAUSED / primary PAUSED (ASSET_LINK_PAUSED)**. No se borró ni se editó el asset.
- Grupo **203489358632** «TEMP Noche Chupitos 16 dic»: **PAUSED** (ya lo estaba por la reversión de las 02:00).
- Anuncio **834789164110**: ENABLED/NOT_ELIGIBLE → **PAUSED / PAUSED**.
- **13 keywords** del grupo temporal: estado ENABLED a nivel de criterio y primary **NOT_ELIGIBLE** (grupo pausado). No se tocaron.
- Geografía: **PROXIMITY 3 km, ID 2570784462167**, ENABLED (Calle de Espoz y Mina 7). El PROXIMITY 5 km **2515016033213** ya no existe (se eliminó en la reversión de las 02:00).
- Resto de la cuenta intacto, comparado ANTES/DESPUÉS: presupuesto 15847076822 a 5,00 €/día, MAXIMIZE_CONVERSIONS, solo Búsqueda, grupos y anuncios idénticos (salvo 834789164110), keywords y sitelinks de grupo sin cambios. Las 4 keywords evergreen del grupo 200088974299 con destino /wednesday-1-euro-shots-madrid/ se mantienen; ese destino ya muestra «Next: Wednesday 23 December».

## 6. Evidencia DESPUÉS en vivo (17 dic 08:07 Madrid; Last-Modified 08:07:09)

curl con UA iPhone y `?nc=$RANDOM` (origen) + `google-chrome --headless=new --dump-dom --virtual-time-budget=8000` con UA iPhone (renderizado). Origen y renderizado dan lo mismo en las 6 URLs:

| URL | HTTP | robots | GA4 G-FRDF0849P3 | localo.site | Hoy / Next | días 16 dic (data-date-key / texto) | Shots Night / Noche de Chupitos | palabras prohibidas |
|---|---|---|---|---|---|---|---|---|
| / | 200 | index,follow | sí | 0 | Today · Thu 17 Dec | 0 / 0 | 0 | 0 |
| /es/ | 200 | index,follow | sí | 0 | Hoy · jue 17 dic | 0 / 0 | 0 | 0 |
| /whats-on/ | 200 | index,follow | sí | 0 | Today near Sol Thu 17 Dec | 0 / 0 | 0 | 0 |
| /es/partidos/ | 200 | index,follow | sí | 0 | Hoy cerca de Sol jue 17 dic | 0 / 0 | 0 | 0 |
| /wednesday-1-euro-shots-madrid/ | 200 | index,follow | sí | 0 | Next: Wednesday 23 December | 0 / 0 | — | 0 |
| /es/miercoles-chupitos-1-euro/ | 200 | index,follow | sí | 0 | Próxima: miércoles 23 de diciembre | 0 / 0 | — | 0 |

Las menciones de «Copa del Rey» que quedan en portadas y agendas son partidos del jueves 17 o posteriores (Real Ávila–Real Madrid, Cádiz–Sporting…).

Palabras revisadas en el texto visible: oficial/official, best/mejor, proyector/projector/Beamer, aforo, book/booking/reserva(s)/reservar, walk-in, por orden de llegada, por confirmar/to be confirmed.

Ficheros en el box: `/workspace/dubliners-incidencia-2026-12-17/` (`antes/`, `despues/`, `render/` con `antes-*.html`, `despues-*.html` y `simulacion/`).
