# Control de eventos — 16 dic 2026 · Fase 2 Bayern: resumen semanal y «Highlights / Destacados»

Repo: `salachangolive-glitch/dubliners-madrid`. Páginas: `/`, `/es/`, `/whats-on/`, `/es/partidos/`.
Ads: no se ha tocado (ni anuncios, ni presupuesto, ni pujas, ni segmentación). Cron y workflows: sin cambios.

## Qué falló

El resumen semanal «This week’s live sports (Mon 14–Sun 20 Dec)…» / «Deporte en directo esta semana (lun 14–dom 20 dic)…» de las cuatro páginas, y la línea «Highlights:» de `/whats-on/` y «Destacados:» de `/es/partidos/`, seguían citando el **Real Madrid–FC Bayern Munich (EuroLeague, martes 15 dic, 20:45)**, jugado y terminado el 15 dic hacia las 22:45 (hora de Madrid).

## Quién y cuándo

| Cuándo (hora de Madrid) | Quién | Qué |
| --- | --- | --- |
| 16 dic 2026, 08:05 | DG | Detecta el fallo en el navegador renderizado en las cuatro páginas. Lo llama issues #42 a #49 (no existen con esos números en este repo; solo hay el #125). |
| 16 dic 2026, 08:08 | DG | Ordena corregirlo hoy y autoriza hacerlo con la CLI de `gh`, porque los agentes cloud de Cursor no están en el plan. |
| 16 dic 2026, 08:10–08:20 | Dubliners | Corrige con la CLI de `gh`, compila, prueba, abre PR, fusiona y verifica en vivo con curl. |

## Evidencia

### Antes (en vivo, 16 dic 2026 08:10 Madrid, curl con UA de iPhone y `?nc=$RANDOM`)

HTML guardado en `/workspace/dubliners-fase2-2026-12-16/antes/`. Las cuatro páginas dan 200. Último despliegue: `gh-pages` `8ae84bee` (15 dic 13:36 Madrid).

- `/`: «This week’s live sports (Mon 14–Sun 20 Dec, Madrid time), LIVE on our screens: EuroLeague **Real Madrid–FC Bayern Munich** Tuesday 15 at 20:45 (meeting point / Treffpunkt) · LaLiga Barcelona–Real Sociedad Saturday 19 at 21:00 and Deportivo–Real Madrid Sunday 20 at 21:00. …» dentro de `<p data-show-until="2026-12-20">`.
- `/es/`: el mismo texto en español, `<p data-show-until="2026-12-20">`.
- `/whats-on/`: «… Highlights: **Real Madrid vs FC Bayern Munich** Tue 15, 20:45 (EuroLeague basketball — meeting point / Treffpunkt for German and English fans) · Barcelona vs Real Sociedad Sat 19, 21:00 · Deportivo vs Real Madrid Sun 20, 21:00. …», en un `<p>` sin fecha de fin propia (solo la condición de compilación 13–20 dic), más el resumen semanal con `data-show-until="2026-12-20"`.
- `/es/partidos/`: «… Destacados: **Real Madrid vs FC Bayern Munich** mar 15, 20:45 …» (igual, sin fecha propia) y el resumen semanal con `data-show-until="2026-12-20"`.

### Después (en vivo, 16 dic 2026 08:18 Madrid, curl con UA de iPhone y `?nc=$RANDOM`)

HTML guardado en `/workspace/dubliners-fase2-2026-12-16/despues/`. Las cuatro páginas dan 200. Despliegue: `gh-pages` `c410206e` (16 dic 08:18 Madrid).

- `/`: «This week’s live sports (Mon 14–Sun 20 Dec, Madrid time), LIVE on our screens: LaLiga Barcelona–Real Sociedad Saturday 19 at 21:00 and Deportivo–Real Madrid Sunday 20 at 21:00. Full list on What’s On.»
- `/es/`: «Deporte en directo esta semana (lun 14–dom 20 dic, hora de Madrid), en directo en nuestras pantallas: LaLiga Barcelona–Real Sociedad sábado 19 a las 21:00 y Deportivo–Real Madrid domingo 20 a las 21:00. Lista completa en Partidos.»
- `/whats-on/`: «Highlights: Barcelona vs Real Sociedad Sat 19, 21:00 · Deportivo vs Real Madrid Sun 20, 21:00.» y el resumen semanal igual que en `/`.
- `/es/partidos/`: «Destacados: Barcelona vs Real Sociedad sáb 19, 21:00 · Deportivo vs Real Madrid dom 20, 21:00.» y el resumen semanal igual que en `/es/`.
- Los seis bloques llevan `data-week-summary`; cada partido va en `<span data-week-summary-item … data-show-until-ms="1797717600000">` (Barça–Real Sociedad) y `data-show-until-ms="1797804000000"` (Dépor–RM). `refreshWeekSummaries` está presente en las cuatro páginas.
- «Bayern» aparece **0 veces** en las cuatro páginas, también fuera del resumen: el rebuild del 16 dic ya no genera el banner del Bayern (`HomeBayernBasketball15Dec`, solo hasta el 15 dic), ni la fila del partido en la agenda, ni los enlaces a la guía del Bayern (tenían `data-show-until="2026-12-15"`).
- Palabras prohibidas: ninguna en los resúmenes ni en los destacados. En el texto visible de las cuatro páginas solo aparece «€», igual que antes (4/4/2/2 veces, bloque de la Noche de Chupitos ya existente); no se ha añadido nada.

## Causa

1. El texto del resumen y de los destacados estaba escrito a mano con los tres partidos de la semana, sin fecha de fin por partido.
2. El único control era por día: `data-show-until="2026-12-20"` en el resumen, y en los destacados solo la condición de compilación `todayKey >= '2026-12-13' && todayKey <= '2026-12-20'`. Ninguno de los dos quita un partido concreto cuando termina.
3. La fecha de compilación se quedó en el 15 dic porque el rebuild diario no se ejecuta (ver «Nota cron»), así que la condición de compilación seguía siendo verdadera y el HTML publicado conservaba el texto del 15.
4. Las comprobaciones del build (`check-event-jsonld`, `check-event-end-dates`, `check-stale-event-scheduled`) revisan JSON-LD, tarjetas y bloques con fecha, pero no el texto de los resúmenes.

## Corrección

- Se quita el Bayern del 15 de los seis textos (resumen en las cuatro páginas, Highlights y Destacados). Quedan **LaLiga Barcelona–Real Sociedad, sábado 19, 21:00** y **Deportivo–Real Madrid, domingo 20, 21:00**, con el mismo tono, redacción y enlaces («What’s On», «Partidos», «table above/below», «tabla de arriba/abajo»).
- La NFL J15 (19 dic 23:00; 20 dic 22:05 y 22:25) está en la agenda/tabla, pero no estaba en estos resúmenes; no se añade para no cambiar el contenido más allá de lo pedido.
- Nuevos ficheros: `src/lib/weekSummary.ts` (partidos citados, enlazados a su fixture) y `src/components/WeekSummaryMatches.astro` (pinta cada partido).

## Mecanismo

| Capa | Funcionamiento |
| --- | --- |
| Marcado | Cada partido citado va en `<span data-week-summary-item data-week-summary-key=… data-show-until-ms=…>`, con el final = `fixtureEndMs` (saque inicial + duración; fútbol 120 min). Barça–Real Sociedad: `1797717600000` (19 dic 23:00 Madrid). Dépor–RM: `1797804000000` (20 dic 23:00 Madrid). Los separadores van en `<span data-week-summary-sep>`. Cada bloque (resumen o Highlights/Destacados con su H2) lleva `data-week-summary`. |
| Cliente | `FixtureAntiStale` (ya cargado en todas las páginas) borra los `[data-show-until-ms]` vencidos. La nueva `refreshWeekSummaries()` reconstruye después los separadores entre los partidos que quedan (« · »; en el resumen, « and » / « y » antes del último) y elimina el bloque entero si no queda ningún partido. Se ejecuta al cargar, cada 60 s, al volver a la pestaña y en `pageshow`, así que funciona aunque la compilación se quede atrás. |
| Fecha | Los bloques mantienen o reciben `data-show-until="2026-12-20"` (los destacados no lo tenían). |
| Build | `liveWeekSummaryMatches()` no pinta los partidos terminados en `buildNow()` (`AGENDA_NOW`) y omite el bloque si no queda ninguno. |
| Comprobación | Nuevo `scripts/check-week-summary-stale.mjs`, añadido al final de `npm run build`. Falla si en `dist` de las cuatro páginas, a la hora de compilación: un partido del resumen tiene `data-show-until-ms` vencido o ausente; un bloque no tiene partidos; el texto del bloque nombra un fixture ya terminado; o un párrafo de resumen/Highlights/Destacados no está marcado con `data-week-summary`. También falla si un partido configurado no existe en `src/data/fixtures.ts`. |

### Pruebas del mecanismo (local, 16 dic 2026)

- `npm run build` hoy: OK (las cuatro comprobaciones, incluida la nueva).
- `dist` de hoy revisado con `AGENDA_NOW=2026-12-20T23:30+01:00`: la comprobación **falla** (16 avisos: Barça y Dépor terminados en las cuatro páginas).
- Rebuild con `AGENDA_NOW=2026-12-20T12:00+01:00`: Barça omitido, queda solo Dépor, sin separador suelto; comprobación OK.
- Rebuild con `AGENDA_NOW=2026-12-21T00:30+01:00`: ningún bloque de resumen en las cuatro páginas; comprobación OK.
- Reintroducir a mano «Real Madrid vs FC Bayern Munich» en Destacados de `/es/partidos/` y quitar `data-week-summary` del resumen de `/`: la comprobación **falla** (2 avisos).
- Quitar `data-show-until-ms` de un partido en `/es/`: la comprobación **falla**.
- Cliente: HTML compilado hoy, abierto con Chrome headless (sin interfaz, solo local) y el reloj simulado: 16 dic 08:30 → Barça y Dépor; 20 dic 12:00 y 22:59 → solo Dépor, sin separador suelto; 20 dic 23:00 y 23:30 → bloques eliminados en las cuatro páginas.
- `npm test`: 47/47 OK.

## Nota cron

`daily-gh-pages-madrid.yml` («Daily gh-pages rebuild (Madrid)», cron `0 5 * * *`) está **active**, pero tiene **0 ejecuciones con `event=schedule` en todo el historial** (242 ejecuciones, todas por push u otros eventos), comprobado el 16 dic 2026 hacia las 07:16 y a las 08:05, y de nuevo durante esta corrección. No se ha cambiado el cron ni el workflow, por orden del DG. Mientras siga así, la protección frente a una compilación atrasada depende del mecanismo en el navegador descrito arriba.

## PR / SHA

| | |
| --- | --- |
| PR | #228 (fusionada en `main`) |
| Commit de la rama | `e5067057` |
| SHA de fusión | `6d41f3088e6c776d09c2d03aad9ee608540bbc16` |
| Despliegue | workflow «Daily gh-pages rebuild (Madrid)» por push a `main`, run 49742424349, success |
| SHA `gh-pages` | `c410206e6bfde1affac3d995c1ea78ffdd9fe507` (16 dic 2026 08:18 Madrid) |

## Verificación LIVE

16 dic 2026, 08:18 Madrid. `curl -A "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) … Safari/604.1" "URL?nc=$RANDOM"`. La primera lectura, a las 08:18:29, todavía servía el HTML anterior porque Pages terminó de publicar a las 08:18:30; la segunda, a las 08:18:47, ya sirve el nuevo.

| URL | HTTP | Bloques de resumen | Bayern en resumen/destacados | Spans con `data-show-until-ms` | Bayern en toda la página |
| --- | --- | --- | --- | --- | --- |
| `/` | 200 | 1 | 0 | 2 | 0 |
| `/es/` | 200 | 1 | 0 | 2 | 0 |
| `/whats-on/` | 200 | 2 | 0 | 4 | 0 |
| `/es/partidos/` | 200 | 2 | 0 | 4 | 0 |

Resultado: **PASS** (pendiente de la verificación del DG antes de cerrar los issues). Nota: la comprobación es del HTML de origen con curl; el DG pidió verificarlo en el navegador renderizado, cosa que hará él. La prueba local del JS renderizado está en «Pruebas del mecanismo».
