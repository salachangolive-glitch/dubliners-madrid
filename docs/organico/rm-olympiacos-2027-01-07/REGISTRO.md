# Registro de artículos · Real Madrid–Olympiacos Piraeus (baloncesto, 7 ene 2027)

Para que las siguientes ejecuciones no repitan tema ni slug. Hora en Europa/Madrid. Hub **solo en inglés** (sin ES, sin griego).

| Fecha publicación | T | Tema | Idioma | URL LIVE | Commit |
|---|---|---|---|---|---|
| 2026-12-17 (T−21) | T−21 | Hub punto de encuentro / meeting point (dirección, horario, mapa, CTA Maps, Sol → Movistar Arena, antes y después). LIVE on our screens. Sin grupos organizados ni quedadas de peñas. | EN | https://dublinersmadrid.es/olympiacos-basketball-fans-madrid/ | `07315fe9` (merge `12bf20c3`, PR [#235](https://github.com/salachangolive-glitch/dubliners-madrid/pull/235), gh-pages `00cf7664`) |

Temas/slugs ya usados (no repetir):

- hubs `/olympiacos-basketball-fans-madrid/` (EN only)

## QA LIVE · 17 dic 2026, 12:19 (Europa/Madrid)

Commit de contenido: `07315fe9`. Merge a `main`: `12bf20c3` (PR [#235](https://github.com/salachangolive-glitch/dubliners-madrid/pull/235), MERGED). Publicación `gh-pages` LIVE: `00cf7664` (`deploy: Pages from 12bf20c3 (PR #235 Olympiacos basketball meeting point EN)`). Fecha/hora del partido verificada: api-live.euroleague.net `v2/competitions/E/seasons/E2026/games/210` identifier E2026_210 `localDate=2027-01-07T20:45:00` (20:45 hora de Madrid, sin cambio); utc `2027-01-07T19:45:00Z`; `confirmedDate=true`; `confirmedHour=true`; Confirmed; stadiumname MOVISTAR ARENA; address Avenida de Felipe II 1, 28009, Madrid; Round 21; MAD vs OLY. Pages `status: built`; workflow `pages-build-deployment` 50040527741 (success).

Curl anti-caché a las 12:19 (Europa/Madrid): la URL nueva responde 200, `robots=index,follow` (sin noindex), GA4 `G-FRDF0849P3`, 0 `localo.site`, 0 palabras prohibidas (oficial, official, best, mejor, proyector, projector, Beamer, aforo/capacidad, canal/channel, reservas, reservations, book, walk-in, orden de llegada). 0 texto griego. Sitemap-0 incluye la URL. Enlazada desde What’s On (EN) y Partidos (ES → página EN), con `until`/`endsAt` 7–8 ene 2027; fila de agenda `fixtureEndMs` tras 20:45 + 120 min.

| URL | HTTP | noindex | GA4 | localo.site | prohibidas |
|---|---|---|---|---|---|
| https://dublinersmadrid.es/olympiacos-basketball-fans-madrid/ | 200 | no | sí | 0 | 0 |
| https://dublinersmadrid.es/whats-on/ | 200 | no | sí | 0 | (agenda; enlaza la hub EN) |

LIVE y QA OK.
