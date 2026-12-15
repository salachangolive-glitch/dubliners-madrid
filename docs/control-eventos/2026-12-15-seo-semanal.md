# Control de eventos — 15 December 2026 (SEO semanal on-page)

Corte: **15 dic 2026**, hora de Madrid (CET). Pase semanal de on-page SEO (title, meta, schema.org JSON-LD, contenido secundario bajo el pliegue, enlaces internos). Sin cambios de H1, sin URLs nuevas, sin URLs borradas, sin noindex.

- **Who:** agente de Cursor por encargo de Dubliners (DG).
- **When:** 15 December 2026, Europe/Madrid.
- **Repo:** `salachangolive-glitch/dubliners-madrid`.
- **Fuente de posiciones:** Localo org Bares, ficha Dubliners `1wsao1c-3TWQN4izQcGURg` (consulta GraphQL `place.activePlaceKeywords`, 15 dic 2026).

## Localo (antes de este pase)

| Keyword | Posición orderedPlacePosition | Visibilidad actual → previa | Cambio vis. | Volumen Ahrefs | Grid |
|---|---|---|---|---|---|
| nfl bar madrid | **null** (fuera de mapa) | 0 → 3 | −3 | 10 | 8 dic 2026 |
| erasmus pub madrid | **null** (sin posición) | 0 → 0 | 0 | — | 8 dic 2026 |
| irish bar madrid | 29 | 6 → 5 | +1 | 150 | 8 dic 2026 |
| Irish pub | 44 | 9 → 11 | −2 | 900 | 14 dic 2026 |
| watch football Sol | 2 | 82 → 74 | +8 | — | 12 dic 2026 |
| sports bar Sol Madrid | 8 | 58 → 62 | −4 | — | 12 dic 2026 |
| Irish pub Madrid | 5 | 45 → 46 | −1 | 150 | 8 dic 2026 |

Contexto: `Erasmus Irish pub Sol` ya está en posición 2 / visibilidad 100 en `/international-students-pub-madrid/` — no se abre una URL competidora.

## Mapa keyword → página existente

| Keyword | Página destino | Por qué |
|---|---|---|
| nfl bar madrid | `/nfl-madrid/` (apoyo: `/where-to-watch-nfl-madrid/`, `/nfl-sunday-madrid-guide/`) | Title ya es `NFL bar Madrid`; las tres URLs ya rankeaban o apuntaban al término. No se duplica. |
| erasmus pub madrid | `/international-students-pub-madrid/` · `/es/estudiantes-internacionales/` | Página Erasmus/estudiantes existente. **No** se crea `/erasmus-pub-madrid/` (canibalizaría `Erasmus Irish pub Sol` en pos. 2). |
| irish bar madrid | `/irish-pub-near-plaza-mayor/` (+ sports-bar / visit) | Ganancias de visibilidad; se mantienen title y H1. |
| Irish pub / Irish pub Madrid | `/` · `/es/` | Title `Irish Pub Madrid` / `Pub irlandés Madrid` intactos (protege el ranking). |
| watch football Sol | `/sports-bar-madrid/` | `/watch-football-madrid/` es RedirectStub retirado. |
| sports bar Sol Madrid | `/sports-bar-madrid/` | Misma URL; title ahora nombra Sol. |

## Qué no se tocó

- H1 de ninguna página (incl. Erasmus: `Erasmus & international students pub near Sol` / `Pub Erasmus y estudiantes internacionales cerca de Sol` — el deploy script lo exige).
- Title, H1, meta y URL de portada EN/ES (`Irish Pub Madrid, less than a minute from Sol` / `Pub irlandés Madrid, a menos de un minuto de Sol`).
- Title y H1 de `/irish-pub-near-plaza-mayor/` y `/es/pub-irlandes-plaza-mayor/` (siguen `Irish pub Madrid` / `Pub irlandés Madrid`).
- Title de `/nfl-madrid/` (`NFL bar Madrid | Watch NFL Madrid near Puerta del Sol — Dubliners`).
- Ninguna URL nueva, ninguna URL borrada, ningún noindex.
- `sameAs` del BarOrPub (Instagram + GBP) sin cambios.
- GA4 `G-FRDF0849P3` intacto.
- CTA: Request information / Pedir información → `/contact/#request-information` (ES: `/es/contacto/#request-information`).
- Sin enlaces localo.site.
- Promo miércoles €1 shots 18+ intacta.

## Title / meta (antes → después)

| Página | Title antes | Title después | Meta (cambio) |
|---|---|---|---|
| `/international-students-pub-madrid/` | Erasmus Bar & Irish Pub Madrid near Sol \| Football in English \| Dubliners | **Erasmus pub Madrid \| Irish pub near Sol — Dubliners** | Ahora abre con `Erasmus pub Madrid by Puerta del Sol…` |
| `/es/estudiantes-internacionales/` | Bar Erasmus y pub irlandés en Madrid junto a Sol \| Fútbol \| Dubliners | **Pub Erasmus Madrid \| Pub irlandés junto a Sol — Dubliners** | Equivalente ES |
| `/sports-bar-madrid/` | Sports bar Madrid \| Irish bar near Puerta del Sol — Dubliners | **Sports bar Sol Madrid \| Watch football near Sol — Dubliners** | Combina `sports bar Sol Madrid` + `watch football near Sol` |
| `/es/bar-deportivo-madrid/` | Bar deportivo Madrid \| Bar irlandés cerca de Puerta del Sol — Dubliners | **Bar deportivo Sol Madrid \| Ver fútbol cerca de Sol — Dubliners** | Equivalente ES |
| `/nfl-madrid/`, `/es/nfl-madrid/`, `/where-to-watch-nfl-madrid/`, `/es/donde-ver-nfl-madrid/`, `/nfl-sunday-madrid-guide/`, `/es/guia-domingo-nfl-madrid/`, `/`, `/es/`, plaza mayor | — | **sin cambio de title** | Meta NFL/plaza mayor sin reescribir; portada protegida |

## Schema JSON-LD (BarOrPub)

BaseLayout admite `jsonLdServesCuisine` por página. `sameAs` no se toca.

| Páginas | alternateName extra | description | servesCuisine |
|---|---|---|---|
| `/nfl-madrid/`, `/where-to-watch-nfl-madrid/`, `/nfl-sunday-madrid-guide/` | NFL bar Madrid | (ya: NFL bar in Madrid / where to watch / Sunday guide) | Irish, Pub food |
| pares ES | Bar NFL Madrid | idem ES | Irish, Pub food |
| `/international-students-pub-madrid/` | Erasmus pub Madrid | Erasmus pub Madrid near Puerta del Sol… | Irish, Pub food |
| `/es/estudiantes-internacionales/` | Pub Erasmus Madrid | idem ES | Irish, Pub food |
| `/sports-bar-madrid/` | Irish bar Madrid, **Sports bar Sol Madrid** | Sports bar Sol Madrid… watch football near Sol | Irish, Pub food |
| `/es/bar-deportivo-madrid/` | Bar irlandés en Madrid, **Bar deportivo Sol Madrid** | idem ES | Irish, Pub food |
| plaza mayor / visit / portada | Irish bar Madrid / Irish pub Madrid (portada) | sin reescribir copy largo | Irish, Pub food |

FAQPage Erasmus: pregunta nueva `Is Dubliners an Erasmus pub in Madrid?` / `¿Dubliners es un pub Erasmus en Madrid?`.

Plaza Mayor: FAQ de canales de TV (DAZN / Movistar / Premier Sports) sustituida por «Do you show live sport?» / «¿Echáis deporte en directo?» — canales de TV están en la lista prohibida de este pase.

`/where-to-watch-nfl-madrid/` y ES: se quitó la mención a O’Connell’s y O’Reilly’s (otros bares). `dateModified` Article → 2026-12-15.

## Contenido secundario (bajo el pliegue)

| Página | Bloque |
|---|---|
| `/international-students-pub-madrid/` | H2 «Semester nights by Sol» — una mención natural de Erasmus pub Madrid + enlace a What’s On y sports bar Sol Madrid |
| `/es/estudiantes-internacionales/` | H2 «Noches de semestre junto a Sol» |
| `/nfl-madrid/` | Párrafo al hilo de pantallas del domingo → guía hora a hora |
| `/es/nfl-madrid/` | Equivalente ES |
| `/sports-bar-madrid/` | Tras consejos: watch football Sol-side / sports bar Sol Madrid / NFL bar Madrid / Erasmus pub Madrid |
| `/es/bar-deportivo-madrid/` | Equivalente ES |
| `/whats-on/`, `/es/partidos/` | Párrafo contextual bajo «Live sports» con los tres hubs |

## Enlaces internos (anclas naturales, sin stuffing)

| Desde | Hacia | Ancla |
|---|---|---|
| `/`, `/whats-on/`, `/visit/`, `/sports-bar-madrid/`, `/wednesday-1-euro-shots-madrid/`, `/irish-pub-near-plaza-mayor/`, `/if-you-asked-for-soccer-near-sol/` | `/international-students-pub-madrid/` | Erasmus pub Madrid |
| `/`, `/whats-on/`, `/visit/`, `/nfl-sunday-madrid-guide/`, `/where-to-watch-nfl-madrid/`, `/sports-bar-madrid/`, soccer | `/nfl-madrid/` | NFL bar Madrid |
| `/`, `/whats-on/`, `/nfl-madrid/`, `/where-to-watch-nfl-madrid/` | `/nfl-sunday-madrid-guide/` | NFL Sunday guide near Sol |
| `/`, `/whats-on/`, `/visit/`, `/nfl-madrid/`, soccer | `/sports-bar-madrid/` | Sports bar Sol Madrid |
| pares ES | pares ES | Bar NFL Madrid / Pub Erasmus Madrid / Bar deportivo Sol Madrid / Guía del domingo NFL |

CTA añadido en hero de `/nfl-madrid/` y `/where-to-watch-nfl-madrid/` (y ES): **Request information** / **Pedir información**.

## Por qué (por keyword)

- **nfl bar madrid (perdida):** title ya correcto; el fallo era señal de hub + guía domingo (recién evergreen, 15 dic) poco enlazada. Se refuerza internamente y se añade CTA + servesCuisine, sin rellenar el H1.
- **erasmus pub madrid (sin posición):** el title decía «Erasmus Bar», no «Erasmus pub». Se alinea title/meta/schema/FAQ/anclas a la query exacta en la URL que ya gana «Erasmus Irish pub Sol».
- **irish bar madrid (ganancia):** se mantiene title Plaza Mayor; se limpian canales de TV; anclas Irish bar Madrid desde sports-bar y What’s On.
- **Irish pub / Irish pub Madrid (proteger):** portada title/H1/meta no se tocan; schema `alternateName` `Irish pub Madrid` + servesCuisine.
- **watch football Sol (ganancia) + sports bar Sol Madrid (bajada leve):** un solo title en el hub de bar deportivo nombra ambos sin duplicar URL.

## Commits / PR / deploy

- PR: [#219](https://github.com/salachangolive-glitch/dubliners-madrid/pull/219)
- merge SHA `main`: `069447e0467358b95a63fbada3f522b95e800938`
- `gh-pages`: `1e719ef5` (`deploy: Pages from 069447e0`)
- Build: `astro build` + `check-event-jsonld` + `check-event-end-dates` + `check-stale-event-scheduled` OK. Deploy: `./scripts/deploy-gh-pages.sh`.

## QA LIVE · 15 dic 2026 ~12:31 Europe/Madrid

Curl anti-caché. UA: `Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1`. `?nc=1797334256`, `Cache-Control: no-cache`.

Palabras prohibidas del set de QA: oficial, official, best, mejor, projector, proyector, aforo, reservas, booking, reserve, walk-in, walk in, first come, orden de llegada, to be confirmed, por confirmar, localo.site, tel:, NFL House, Falcons House, Irish Rover.

Nota: la portada EN/ES incluye el flyer vigente de Nochebuena en O’Connell’s (contenido de negocio preexistente, 24 dic). Este pase no añade otros bares. El flyer queda fuera del set introducido aquí. El grep LIVE de ese set en las 20 URLs = 0.

| URL | HTTP | robots | GA4 | localo.site | JSON-LD BarOrPub | servesCuisine | title nueva/intacta | prohibidas |
|---|---|---|---|---|---|---|---|---|
| https://dublinersmadrid.es/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | Irish Pub Madrid… (intacta) | 0 |
| https://dublinersmadrid.es/es/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | Pub irlandés Madrid… (intacta) | 0 |
| https://dublinersmadrid.es/nfl-madrid/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | NFL bar Madrid… (intacta) | 0 |
| https://dublinersmadrid.es/es/nfl-madrid/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | Bar NFL Madrid… (intacta) | 0 |
| https://dublinersmadrid.es/where-to-watch-nfl-madrid/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | Where to watch NFL… (intacta) | 0 |
| https://dublinersmadrid.es/es/donde-ver-nfl-madrid/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | Dónde ver la NFL… (intacta) | 0 |
| https://dublinersmadrid.es/nfl-sunday-madrid-guide/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | NFL Sunday in Madrid… (intacta) | 0 |
| https://dublinersmadrid.es/es/guia-domingo-nfl-madrid/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | Domingo NFL en Madrid… (intacta) | 0 |
| https://dublinersmadrid.es/international-students-pub-madrid/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | Erasmus pub Madrid \| Irish pub near Sol — Dubliners | 0 |
| https://dublinersmadrid.es/es/estudiantes-internacionales/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | Pub Erasmus Madrid \| Pub irlandés junto a Sol — Dubliners | 0 |
| https://dublinersmadrid.es/sports-bar-madrid/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | Sports bar Sol Madrid \| Watch football near Sol — Dubliners | 0 |
| https://dublinersmadrid.es/es/bar-deportivo-madrid/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | Bar deportivo Sol Madrid \| Ver fútbol cerca de Sol — Dubliners | 0 |
| https://dublinersmadrid.es/irish-pub-near-plaza-mayor/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | Irish pub Madrid near Plaza Mayor… (intacta) | 0 |
| https://dublinersmadrid.es/es/pub-irlandes-plaza-mayor/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | Pub irlandés Madrid cerca de Plaza Mayor… (intacta) | 0 |
| https://dublinersmadrid.es/whats-on/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | — | intacta | 0 |
| https://dublinersmadrid.es/es/partidos/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | — | intacta | 0 |
| https://dublinersmadrid.es/visit/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | intacta | 0 |
| https://dublinersmadrid.es/es/visitar/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | sí | intacta | 0 |
| https://dublinersmadrid.es/wednesday-1-euro-shots-madrid/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | — | intacta | 0 |
| https://dublinersmadrid.es/es/miercoles-chupitos-1-euro/ | 200 | index,follow | G-FRDF0849P3 | 0 | sí | — | intacta | 0 |

JSON-LD: `BarOrPub` parseable; `sameAs` Instagram + Maps CID; `servesCuisine` = Irish, Pub food en hubs. H1 Erasmus y portada intactos. LIVE y QA OK.

## Restore · O’Connell’s y O’Reilly’s (mismo dueño)

El pase #219 sustituyó, en `/where-to-watch-nfl-madrid/` y `/es/donde-ver-nfl-madrid/`, la frase de las salas hermanas por indicaciones al neón verde. Esas menciones son del mismo dueño y estaban a propósito. Se restaura el wording exacto de `685e99ab` (antes de #219). Nada más.

EN: `Nearby on the same block: O’Connell’s (Espoz y Mina 7) and O’Reilly’s Restaurant Bar (Pasaje de Matheu 4).`

ES: `En el mismo tramo: O’Connell’s (Espoz y Mina 7) y O’Reilly’s Restaurant Bar (Pasaje de Matheu 4).`

- PR restore: [#223](https://github.com/salachangolive-glitch/dubliners-madrid/pull/223)
- merge SHA `main`: `4b35ba1dfac39c894f83d76429ef3d5aff3de579`
- `gh-pages`: `77ab7007` (`deploy: Pages from 4b35ba1d`)
- QA LIVE · 15 dic 2026 ~13:34 Europe/Madrid. UA iPhone Safari 17, `?nc=1797338073`, `Cache-Control: no-cache`. Last-Modified `Tue, 15 Dec 2026 12:32:47 GMT`.

| URL | HTTP | robots | menciones | localo.site |
|---|---|---|---|---|
| https://dublinersmadrid.es/where-to-watch-nfl-madrid/?nc=1797338073 | 200 | index,follow | `Nearby on the same block: O’Connell’s (Espoz y Mina 7) and O’Reilly’s Restaurant Bar (Pasaje de Matheu 4).` | 0 |
| https://dublinersmadrid.es/es/donde-ver-nfl-madrid/?nc=1797338073 | 200 | index,follow | `En el mismo tramo: O’Connell’s (Espoz y Mina 7) y O’Reilly’s Restaurant Bar (Pasaje de Matheu 4).` | 0 |
