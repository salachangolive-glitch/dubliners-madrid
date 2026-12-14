# Baseline T15 · 14 dic 2026, 13:10 Europe/Madrid

Fuente Localo organización **Bares** (solo lectura; no se han creado grids ni auditorías nuevas). GBP search terms e insights. Cortes: keywords grids 8–13 dic; métricas GBP 1–9 dic (Google retrasa 8–9; direcciones 0 el 8 y 9 = hueco de reporting, no caída comprobada).

Search Console: **no medido** (sin API). No inferir tráfico web desde scrape.

## Maps / Localo — posición orderedPlacePosition (punto de grid)

| Consulta | Dubliners | O’Connell’s | O’Reilly’s | Volumen Ahrefs |
|---|---|---|---|---|
| Irish pub Madrid | **5** (vis 45, −1) | 18 (vis 11) | 44 (vis 6) | 150 |
| irish bar madrid | 29 (vis 6) | **13** (vis 21, +5) | — | 150 |
| irish pub Sol | **3** (vis 91) | **1** (vis 99) | 4 (vis 64) | 0 |
| irish bar Puerta del Sol | — | **2** (vis 96) | — | — |
| sports bar Sol Madrid | 8 (vis 58, −4) | **4** (vis 70, +4) | 4 (vis 67, −5) | — |
| watch football Sol | **2** (vis 82, +8) | 6 (vis 59, +5) | 9 (vis 47) | — |
| watch football Madrid | — | — | 8 (vis 37, **−17**) | 0 |
| Erasmus Irish pub Sol | **2** (vis 100) | — | — | — |
| erasmus pub madrid | sin posición (vis 0) | — | — | — |
| Irish pub (genérico) | 29 (vis 11) | — | — | 900 |
| nfl bar madrid | sin posición (vis 0, −3) | — | — | 10 |
| sports bar near me | — | — | 42 (vis 6) | 3000 |
| terraza Sol / restaurante cerca de Sol | — | — | sin posición | 30 / 20 |

## GBP — términos de búsqueda (impresiones, no GSC)

Top sin marca (muestra Localo, top 20):

| Término | DUB | OC | OR |
|---|---|---|---|
| irish pub | 6929 | 7460 | 7027 |
| bar / bares | 5241 / 3768 | 14338 / 8542 | 20956 / 13813 |
| sports bar | 3026 | 4287 | 5456 |
| irish pub madrid | 1722 | 993 | — |
| irish pub near me | 679 | 794 | 793 |
| irish bar madrid | 679 | 711 | — |
| restaurantes | 6905 | 1618 | 15379 |

Marca: `dubliners` 3064; `o'connell st` 889; `o'reilly` 605.

## GBP — acciones 1–9 dic 2026 (suma de series Localo)

| Local | Impresiones Search (móvil+desktop) | Clics web | Cómo llegar | Llamadas |
|---|---|---|---|---|
| Dubliners | 1415 | 73 | 608 | 18 |
| O’Connell’s | 1458 | 54 | 294 | 29 |
| O’Reilly’s | 1202 | 26 | 117 | 12 |

«Cómo llegar» ≠ visitas físicas. Sin TPV ni pregunta de origen en sala.

## Web técnica (curl 14 dic 2026)

| Comprobación | Dubliners | O’Connell’s |
|---|---|---|
| Portada HTTP | 200 index,follow | 200 index, follow |
| Viewport | sí | sí |
| Canonical | `https://dublinersmadrid.es/` | `https://oconnellsmadrid.es` |
| JSON-LD | 2 bloques home | 4 bloques home |
| Maps CID GET DIRECTIONS | `4384002297188950803` | `10697659365903665225` (+ hermanas en footer) |
| robots.txt | Allow / + sitemap-index | Allow / + lista larga de rutas |
| Sitemap | sitemap-0.xml 200 | sitemap.xml 92 `<loc>` |
| Móvil (UA iPhone) | 200, ~70–150 ms | 200, ~100–180 ms |
| Evento caducado en HTML | Champions 9 dic aún en source (`hidden`) **hasta este deploy** | Bloque UCL ya `return null` en código prod; «9 December» puede quedar en noticias antiguas |

`/watch-football-madrid/` y `/ver-futbol-madrid/` → 200 noindex,follow hacia sports-bar (deliberado).
