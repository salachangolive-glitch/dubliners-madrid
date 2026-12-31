# Registro de artículos · Real Madrid–Maccabi Tel Aviv (baloncesto, 21 ene 2027)

Para que las siguientes ejecuciones no repitan tema ni slug. Hora en Europa/Madrid. Hub **solo en inglés** (sin ES, sin hebreo).

| Fecha publicación | T | Tema | Idioma | URL LIVE | Commit |
|---|---|---|---|---|---|
| 2026-12-31 (T−21) | T−21 | Hub punto de encuentro / meeting point (dirección, horario jueves ya publicado, mapa, CTA Maps, Sol → Movistar Arena, antes y después). LIVE on our screens. Sin grupos organizados ni quedadas de peñas. | EN | https://dublinersmadrid.es/maccabi-basketball-fans-madrid/ | Pendiente merge / QA LIVE (esta rama) |

Temas/slugs ya usados (no repetir):

- hubs `/maccabi-basketball-fans-madrid/` (EN only)

## Ficha verificada · 31 dic 2026 (T−21)

- **Jueves 21 de enero de 2027, 20:45 hora de Madrid** (CET, UTC+1) — Real Madrid vs Maccabi Rapyd Tel Aviv, EuroLeague 2026–27 Regular Season Round 24, Movistar Arena (Madrid).
- api-live.euroleague.net `v2/competitions/E/seasons/E2026/games/236` identifier **E2026_236**, `localDate=2027-01-21T20:45:00`, `utcDate=2027-01-21T19:45:00Z`, `confirmedDate=true`, `confirmedHour=true`, `gameStatus=Confirmed`.
- Venue MOVISTAR ARENA, address Avenida de Felipe II 1, 28009, Madrid.

Emisión en Dubliners: **LIVE on our screens** / **en directo en nuestras pantallas** (nunca «por confirmar»).

Tarjetas What’s On / Partidos: `until: "2027-01-21"`, `endsAt: "2027-01-22T00:00:00+01:00"`. Agenda `AGENDA_BOARD_THROUGH` ya 2027-01-21; `fixtureEndMs` oculta la fila tras tip-off + 120 min. Página indexable (sin noindex). Fila de agenda `dateKey` 2027-01-21 enlazada EN y ES → página EN; hora **20:45** sin cambio.

## QA LIVE · 31 dic 2026

Pendiente merge a `main`, deploy `gh-pages` y curl anti-caché.
