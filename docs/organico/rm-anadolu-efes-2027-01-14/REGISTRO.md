# Registro de artículos · Real Madrid–Anadolu Efes (baloncesto, 14 ene 2027)

Para que las siguientes ejecuciones no repitan tema ni slug. Hora en Europa/Madrid. Hub **solo en inglés** (sin ES, sin turco).

| Fecha publicación | T | Tema | Idioma | URL LIVE | Commit |
|---|---|---|---|---|---|
| 2026-12-25 (T−20) | T−20 | Hub punto de encuentro / meeting point (dirección, horario, mapa, CTA Maps, Sol → Movistar Arena, antes y después). LIVE on our screens. Sin grupos organizados ni quedadas de peñas. | EN | https://dublinersmadrid.es/anadolu-efes-fans-madrid/ | `7513720d` (merge `8d2bdb6b`, PR [#274](https://github.com/salachangolive-glitch/dubliners-madrid/pull/274), gh-pages `428f4ee2`) |
| 2026-12-31 (T−14) | T−14 | Refuerzo: ver el partido EN DIRECTO en la pantalla grande de Dubliners, junto a Sol. Ángulo «if you're in Madrid for the game»; meeting point antes y después. Enlaza a la hub para el trayecto Sol → Movistar Arena. Sin grupos organizados ni quedadas de peñas. | EN | https://dublinersmadrid.es/real-madrid-anadolu-efes-watch-madrid-sol/ | Pendiente merge / QA LIVE (esta rama) |

Temas/slugs ya usados (no repetir):

- hubs `/anadolu-efes-fans-madrid/` (EN only)
- watch LIVE `/real-madrid-anadolu-efes-watch-madrid-sol/` (EN only)

## Ficha verificada · 24–25 dic 2026 (T−20)

- **Jueves 14 de enero de 2027, 20:45 hora de Madrid** (CET, UTC+1) — Real Madrid vs Anadolu Efes, EuroLeague 2026–27 Regular Season Round 23, Movistar Arena (Madrid).
- api-live.euroleague.net game **E2026_224**, `confirmedHour=true`.
- movistararena.es/programacion/ — 14 ENE 2027 20:45h.

Emisión en Dubliners: **LIVE on our screens** / **en directo en nuestras pantallas** (nunca «por confirmar»).

Tarjetas What’s On / Partidos: `until: "2027-01-14"`, `endsAt: "2027-01-15T00:00:00+01:00"`. Agenda `AGENDA_BOARD_THROUGH` ya 2027-01-21; `fixtureEndMs` oculta la fila tras tip-off + 120 min.

## QA LIVE · 25 dic 2026, 12:20 (Europa/Madrid)

Commit de contenido: `7513720d`. Merge a `main`: `8d2bdb6b` (PR [#274](https://github.com/salachangolive-glitch/dubliners-madrid/pull/274), MERGED). Publicación `gh-pages` LIVE: `428f4ee2` (`deploy: Pages from 8d2bdb6b (PR #274 Anadolu Efes basketball meeting point EN)`). Fecha/hora del partido verificada: api-live.euroleague.net game E2026_224 `confirmedHour=true`; movistararena.es/programacion/ 14 ENE 2027 20:45h; Round 23; MAD vs Anadolu Efes; Movistar Arena. Pages `status: completed` `conclusion: success`; workflow `pages-build-deployment` 51776782209 (success).

Curl anti-caché a las 12:20 (Europa/Madrid, UA iPhone, `?nc=$RANDOM`, `Cache-Control: no-cache`): la URL nueva responde 200, `robots=index,follow` (sin noindex), GA4 `G-FRDF0849P3`, 0 `localo.site`, 0 palabras prohibidas (oficial, official, best, mejor, proyector, projector, Beamer, aforo/capacidad, canal/channel, reservas, reservations, book, walk-in, orden de llegada). 0 texto turco. Sitemap-0 incluye la URL. Enlazada desde What’s On (EN) y Partidos (ES → página EN), con `until`/`endsAt` 14–15 ene 2027; fila de agenda `fixtureEndMs` tras 20:45 + 120 min. Maps CTA con `ChIJLdKNhYAoQg0RE6Nxotwa1zw`. `20:45` presente.

| URL | HTTP | noindex | GA4 | localo.site | prohibidas |
|---|---|---|---|---|---|
| https://dublinersmadrid.es/anadolu-efes-fans-madrid/ | 200 | no | sí | 0 | 0 |
| https://dublinersmadrid.es/whats-on/ | 200 | no | sí | 0 | (agenda; enlaza la hub EN) |

LIVE y QA OK.
