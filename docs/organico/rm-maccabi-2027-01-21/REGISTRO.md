# Registro de artículos · Real Madrid–Maccabi Tel Aviv (baloncesto, 21 ene 2027)

Para que las siguientes ejecuciones no repitan tema ni slug. Hora en Europa/Madrid. Hub **solo en inglés** (sin ES, sin hebreo).

| Fecha publicación | T | Tema | Idioma | URL LIVE | Commit |
|---|---|---|---|---|---|
| 2026-12-31 (T−21) | T−21 | Hub punto de encuentro / meeting point (dirección, horario jueves ya publicado, mapa, CTA Maps, Sol → Movistar Arena, antes y después). LIVE on our screens. Sin grupos organizados ni quedadas de peñas. | EN | https://dublinersmadrid.es/maccabi-basketball-fans-madrid/ | `047dcaa2` (merge `bcae4779`, PR [#301](https://github.com/salachangolive-glitch/dubliners-madrid/pull/301), gh-pages `5cfbb1f4`) |

Temas/slugs ya usados (no repetir):

- hubs `/maccabi-basketball-fans-madrid/` (EN only)

## Ficha verificada · 31 dic 2026 (T−21)

- **Jueves 21 de enero de 2027, 20:45 hora de Madrid** (CET, UTC+1) — Real Madrid vs Maccabi Rapyd Tel Aviv, EuroLeague 2026–27 Regular Season Round 24, Movistar Arena (Madrid).
- api-live.euroleague.net `v2/competitions/E/seasons/E2026/games/236` identifier **E2026_236**, `localDate=2027-01-21T20:45:00`, `utcDate=2027-01-21T19:45:00Z`, `confirmedDate=true`, `confirmedHour=true`, `gameStatus=Confirmed`.
- Venue MOVISTAR ARENA, address Avenida de Felipe II 1, 28009, Madrid.

Emisión en Dubliners: **LIVE on our screens** / **en directo en nuestras pantallas** (nunca «por confirmar»).

Tarjetas What’s On / Partidos: `until: "2027-01-21"`, `endsAt: "2027-01-22T00:00:00+01:00"`. Agenda `AGENDA_BOARD_THROUGH` ya 2027-01-21; `fixtureEndMs` oculta la fila tras tip-off + 120 min. Página indexable (sin noindex). Fila de agenda `dateKey` 2027-01-21 enlazada EN y ES → página EN; hora **20:45** sin cambio.

## QA LIVE · 31 dic 2026, 12:16 (Europa/Madrid)

Commit de contenido: `047dcaa2`. Merge a `main`: `bcae4779` (PR [#301](https://github.com/salachangolive-glitch/dubliners-madrid/pull/301), MERGED). Publicación `gh-pages` LIVE: `5cfbb1f4` (`deploy: Pages from bcae4779 (PR #301 Anadolu Efes watch LIVE + Maccabi hub EN)`). Fecha/hora del partido verificada: api-live.euroleague.net `v2/competitions/E/seasons/E2026/games/236` identifier E2026_236 `localDate=2027-01-21T20:45:00` (20:45 hora de Madrid, **sin cambio**); utc `2027-01-21T19:45:00Z`; `confirmedDate=true`; `confirmedHour=true`; Confirmed; MOVISTAR ARENA; Round 24; MAD vs Maccabi Rapyd Tel Aviv.

Curl anti-caché a las 12:16 (Europa/Madrid, UA iPhone, `?nc=$RANDOM`, `Cache-Control: no-cache`): la URL nueva responde 200, `robots=index,follow` (sin noindex), GA4 `G-FRDF0849P3`, 0 `localo.site`, 0 palabras prohibidas (oficial, official, best, mejor, proyector, projector, Beamer, aforo/capacidad, canal/channel, reservas, reservations, book, walk-in, orden de llegada). 0 texto hebreo. Sitemap-0 incluye la URL. Enlazada desde What’s On (EN) y Partidos (ES → página EN), con `until`/`endsAt` 21–22 ene 2027; fila de agenda `dateKey` 2027-01-21 hora 20:45; `fixtureEndMs` tras 20:45 + 120 min. Maps CTA con `ChIJLdKNhYAoQg0RE6Nxotwa1zw`. `20:45` presente. Página indexable (no se desindexa).

| URL | HTTP | noindex | GA4 | localo.site | prohibidas |
|---|---|---|---|---|---|
| https://dublinersmadrid.es/maccabi-basketball-fans-madrid/ | 200 | no | sí | 0 | 0 |
| https://dublinersmadrid.es/whats-on/ | 200 | no | sí | 0 | (agenda; enlaza la hub EN) |
| https://dublinersmadrid.es/es/partidos/ | 200 | no | sí | 0 | (agenda ES → hub EN) |

LIVE y QA OK.
