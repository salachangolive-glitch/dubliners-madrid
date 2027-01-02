# Registro de artículos · Champions Cup rugby R4 (sáb 16 ene 2027)

Hora en Europa/Madrid. Hub EN + ES (T−20). No se borra ni desindexa la Ronda 3.

| Fecha publicación | T | Tema | Idioma | URL LIVE | Commit |
|---|---|---|---|---|---|
| 2026-12-27 | T−20 | Hub punto de encuentro Champions Cup R4 — Munster sáb 16 ene 18:30 y Leinster sáb 16 ene 21:00 | EN | https://dublinersmadrid.es/champions-cup-round-4-leinster-munster-madrid/ | `82e87563` (merge `608a6ede`, PR [#286](https://github.com/salachangolive-glitch/dubliners-madrid/pull/286), gh-pages `db1a4960`) |
| 2026-12-27 | T−20 | Misma hub | ES | https://dublinersmadrid.es/es/champions-cup-ronda-4-leinster-munster-madrid/ | `82e87563` |
| 2027-01-02 | T−14 | Primera pieza T−14..T−8: sábado 16 ene, doble sesión Munster–Gloucester 18:30 y Leicester–Leinster 21:00, ambos EN DIRECTO en pantallas grandes junto a Sol | EN | https://dublinersmadrid.es/champions-cup-round-4-leinster-munster-madrid/saturday-double-bill-near-sol/ | `d5ee4517` (squash merge `2cbfa69c`, PR [#308](https://github.com/salachangolive-glitch/dubliners-madrid/pull/308), gh-pages `29ded53d`) |
| 2027-01-02 | T−14 | Misma pieza — doble sesión del sábado junto a Sol | ES | https://dublinersmadrid.es/es/champions-cup-ronda-4-leinster-munster-madrid/doble-sesion-sabado-junto-a-sol/ | `d5ee4517` |

Temas/slugs ya usados (no repetir):

- champions-cup-round-4-leinster-munster-madrid (hub EN)
- champions-cup-ronda-4-leinster-munster-madrid (hub ES)
- saturday-double-bill-near-sol
- doble-sesion-sabado-junto-a-sol

## Ficha revalidada · 2 ene 2027 (T−14)

HTML crudo epcrugby.com:

- **Sábado 16 de enero de 2027, 18:30 hora de Madrid** — Munster Rugby vs Gloucester Rugby. Match 293360, HTML «Sat, 16 Jan 2027 - 17:30». https://www.epcrugby.com/champions-cup/matches/293360
- **Sábado 16 de enero de 2027, 21:00 hora de Madrid** — Leicester Tigers vs Leinster Rugby. Match 293356, HTML «Sat, 16 Jan 2027 - 20:00». https://www.epcrugby.com/champions-cup/matches/293356

Sin cambio de hora. Emisión: ambos **LIVE on our big screens** / **en directo en nuestras pantallas grandes**. Caducidad de esta pieza: `until: "2027-01-16"`, `endsAt: "2027-01-16T23:59:00+01:00"`. Hub no retirada.

## QA LIVE · 2 ene 2027, 12:18 (Europa/Madrid)

Commit de contenido: `d5ee4517`. Merge a `main`: `2cbfa69c` (PR [#308](https://github.com/salachangolive-glitch/dubliners-madrid/pull/308), MERGED, squash). Publicación `gh-pages` LIVE: `29ded53d`. Horarios revalidados: Munster vs Gloucester sáb 16 ene 2027 **18:30** Madrid (EPCR 293360, HTML «Sat, 16 Jan 2027 - 17:30»); Leicester Tigers vs Leinster Rugby sáb 16 ene 2027 **21:00** Madrid (EPCR 293356, HTML «Sat, 16 Jan 2027 - 20:00»).

Curl anti-caché (UA iPhone, `?nc=$RANDOM`, `Cache-Control: no-cache`): las 2 URLs nuevas + las 2 hubs responden 200, `robots=index,follow` (sin noindex), GA4 `G-FRDF0849P3`, 0 `localo.site`, 0 palabras prohibidas. Horas 18:30 y 21:00 presentes. CTA Maps con `ChIJLdKNhYAoQg0RE6Nxotwa1zw`. Sitemap-0 incluye ambas URLs. Enlaces recíprocos hub ↔ pieza.

| URL | HTTP | noindex | GA4 | localo.site | prohibidas |
|---|---|---|---|---|---|
| https://dublinersmadrid.es/champions-cup-round-4-leinster-munster-madrid/saturday-double-bill-near-sol/ | 200 | no | sí | 0 | 0 |
| https://dublinersmadrid.es/es/champions-cup-ronda-4-leinster-munster-madrid/doble-sesion-sabado-junto-a-sol/ | 200 | no | sí | 0 | 0 |
| https://dublinersmadrid.es/champions-cup-round-4-leinster-munster-madrid/ | 200 | no | sí | 0 | 0 |
| https://dublinersmadrid.es/es/champions-cup-ronda-4-leinster-munster-madrid/ | 200 | no | sí | 0 | 0 |

LIVE y QA OK.

## Ficha verificada · 27 dic 2026 (T−20)

- **Sábado 16 de enero de 2027, 18:30 hora de Madrid** — Munster Rugby vs Gloucester Rugby, Pool 3, Round 4, Thomond Park (Limerick). epcrugby.com match 293360, `datetime="2027-01-16T17:30:00.000Z"`, HTML «Sat, 16 Jan 2027 - 17:30». Fuente: https://www.epcrugby.com/champions-cup/clubs/munster-rugby/fixtures-results · https://www.epcrugby.com/champions-cup/matches/293360
- **Sábado 16 de enero de 2027, 21:00 hora de Madrid** — Leicester Tigers vs Leinster Rugby, Pool 1, Round 4, Mattioli Woods Welford Road (Leicester). epcrugby.com match 293356, `datetime="2027-01-16T20:00:00.000Z"`, HTML «Sat, 16 Jan 2027 - 20:00». Fuente: https://www.epcrugby.com/champions-cup/clubs/leinster/fixtures-results · https://www.epcrugby.com/champions-cup/matches/293356

Emisión: ambos **LIVE on our big screens** / **en directo en nuestras pantallas grandes**.

Tarjetas What’s On / Partidos / portada: `until: "2027-01-16"`, `endsAt: "2027-01-16T23:59:00+01:00"`. Agenda `AGENDA_BOARD_THROUGH` ya cubría 2027-01-21; filas LIVE añadidas para el 16 ene.

## QA LIVE · 27 dic 2026, 12:24 (Europa/Madrid)

Commit de contenido: `82e87563`. Merge a `main`: `608a6ede` (PR [#286](https://github.com/salachangolive-glitch/dubliners-madrid/pull/286), MERGED). Publicación `gh-pages` LIVE: `db1a4960` (`deploy: Pages from 82e87563 (PR #286 Champions Cup R4 Leinster Munster hubs)`). Horarios revalidados en epcrugby.com (HTML Munster 293360 «Sat, 16 Jan 2027 - 17:30» Thomond Park, `2027-01-16T17:30:00.000Z`; Leinster 293356 «Sat, 16 Jan 2027 - 20:00» Mattioli Woods Welford Road, `2027-01-16T20:00:00.000Z`) → 18:30 / 21:00 Madrid.

Curl anti-caché (UA iPhone, `?nc=$RANDOM`, `Cache-Control: no-cache`): las 2 URLs nuevas responden 200, `robots=index,follow` (sin noindex), GA4 `G-FRDF0849P3`, 0 `localo.site`, 0 palabras prohibidas (oficial, official, best, mejor, proyector, projector, Beamer, aforo/capacidad, reservas, reservations, book, walk-in, orden de llegada). Horas 18:30 y 21:00 presentes. CTA Maps con `ChIJLdKNhYAoQg0RE6Nxotwa1zw`. Sitemap-0 incluye ambas URLs. Ronda 3 sigue en sitemap.

| URL | HTTP | noindex | GA4 | localo.site | prohibidas |
|---|---|---|---|---|---|
| https://dublinersmadrid.es/champions-cup-round-4-leinster-munster-madrid/ | 200 | no | sí | 0 | 0 |
| https://dublinersmadrid.es/es/champions-cup-ronda-4-leinster-munster-madrid/ | 200 | no | sí | 0 | 0 |

LIVE y QA OK.
