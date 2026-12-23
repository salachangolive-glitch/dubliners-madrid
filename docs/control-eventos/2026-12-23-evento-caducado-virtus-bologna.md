# Control eventos · 23 dic 2026 · Evento caducado Virtus Bologna vs Real Madrid

## Qué falló
El 23 dic 2026 a las 07:56 CET (control del DG con curl), `https://dublinersmadrid.es/` mostraba `Today · Tue 22 Dec 20:30 Virtus Bologna vs Real Madrid Basketball · EuroLeague` y `/es/partidos/` mostraba `Hoy cerca de Sol mar 22 dic 20:30 Virtus Bologna vs Real Madrid` (evento ya terminado).

## Causa raíz
`.github/workflows/daily-gh-pages-madrid.yml` se dispara con `cron: '0 5 * * *'` (minuto :00). GitHub Actions encola los cron de minuto :00 con retrasos de horas: el 22 dic saltó a las 12:20:01Z (13:20 CET) en vez de 05:00Z, y el 23 dic a las 06:56Z (07:56 CET) aún no había saltado. Sin rebuild, el HTML estático conserva el evento del día anterior como «Hoy».

## Quién y cuándo
Dubliners (bot), 23 dic 2026, 07:57 CET: disparo manual `gh workflow run daily-gh-pages-madrid.yml`.

- Run `Daily gh-pages rebuild (Madrid)`: [51271000830](https://github.com/salachangolive-glitch/dubliners-madrid/actions/runs/51271000830) — success (06:57:49Z = 07:57 CET)
- Run `pages build and deployment`: [51271060128](https://github.com/salachangolive-glitch/dubliners-madrid/actions/runs/51271060128) — success (06:58:11Z = 07:58 CET)
- SHA `gh-pages`: `09707ca06853e51b11528f05803449c553b608d4`

## Evidencia LIVE (curl, 23 dic 2026 07:59 CET)
| URL | HTTP | Virtus Bologna | Tue 22 Dec | mar 22 dic | localo.site | GA4 G-FRDF0849P3 | Nochebuena jue 24 / Thu 24 Dec |
|---|---|---|---|---|---|---|---|
| / | 200 | 0 | 0 | 0 | 0 | 1 | 6 (O'Connell's presente) |
| /es/ | 200 | 0 | 0 | 0 | 0 | 1 | 1 (O'Connell's presente) |
| /whats-on/ | 200 | 0 | 0 | 0 | 0 | 1 | 4 |
| /es/partidos/ | 200 | 0 | 0 | 0 | 0 | 1 | 1 |

0 menciones a «miércoles/Wednesday 24».

## Issue #79 (popovidio22-a11y/agencia-digital-operaciones)
Abierto por el control diario el 22 dic 14:09 CET con fecha `2026-12-05` y fragmento `mar 5 ene 20:30 Arsenal vs Brentford`. Es un **falso positivo**: el partido es el martes 5 de enero de 2027 (futuro); el detector interpretó «5 ene» como 2026-12-05. En LIVE hoy hay 0 eventos con fecha anterior al 23 dic en /es/partidos/. Recomendación: corregir el parser del control (mes «ene» → enero y año siguiente).

## Google Ads
0 cambios (no se pausó ni editó nada; el rebuild web lo resolvió).

## Mecanismo preventivo
Añadir un disparo diario fiable fuera del minuto :00 de GitHub Actions (p. ej. cron en minuto no redondo como `17 4 * * *` + segundo cron de respaldo, o trigger externo vía n8n/`workflow_dispatch` a las 05:05 CET), y que el control diario dispare el rebuild si detecta «Hoy» con fecha pasada.
