# Registro de artículos · Rugby Nations Championship, finales (27–29 nov 2026)

Para que las siguientes ejecuciones no repitan tema ni slug. Hora en Europa/Madrid.

| Fecha publicación | T | Tema | Idioma | URL LIVE | Commit |
|---|---|---|---|---|---|
| 2026-11-25 18:16 | T−2 | «Ireland v Australia on Friday night near Sol: your plan for the rugby weekend»: 6 partidos en hora de Madrid, a qué hora llegar, cómo llegar desde Sol, punto de encuentro IE/AU, CTA Maps | EN | https://dublinersmadrid.es/rugby-nations-finals-weekend-madrid/ireland-australia-friday-night-plan/ | `5a5f0a46` (PR #101, merge `20c2206b`, gh-pages `a8cb0e5a`) |
| 2026-11-25 18:16 | T−2 | «Irlanda–Australia el viernes junto a Sol: plan del fin de semana de rugby» | ES | https://dublinersmadrid.es/es/rugby-nations-finals-fin-de-semana-sol/irlanda-australia-viernes-plan/ | `5a5f0a46` |
| 2026-11-26 12:00 | T−1 | «England v New Zealand on Saturday near Sol: your plan for the rugby weekend» | EN | https://dublinersmadrid.es/rugby-nations-finals-weekend-madrid/england-new-zealand-saturday-plan/ | `5cf6cde` (PR #113, gh-pages `65a913f`) |
| 2026-11-26 12:00 | T−1 | «Inglaterra–Nueva Zelanda el sábado junto a Sol: plan del fin de semana de rugby» | ES | https://dublinersmadrid.es/es/rugby-nations-finals-fin-de-semana-sol/inglaterra-nueva-zelanda-sabado-plan/ | `5cf6cde` |
| 2026-11-26 18:00 | T−1 | «France v South Africa final on Sunday near Sol: your plan for the rugby weekend» | EN | https://dublinersmadrid.es/rugby-nations-finals-weekend-madrid/france-south-africa-final-sunday-plan/ | `5cf6cde` |
| 2026-11-26 18:00 | T−1 | «Final Francia–Sudáfrica el domingo junto a Sol: plan del fin de semana de rugby» | ES | https://dublinersmadrid.es/es/rugby-nations-finals-fin-de-semana-sol/final-francia-sudafrica-domingo-plan/ | `5cf6cde` |
| 2026-11-27 08:00 | T0 | «Today near Sol: Friday finals — Italy v Fiji and Ireland v Australia» | EN | https://dublinersmadrid.es/rugby-nations-finals-weekend-madrid/friday-finals-today-near-sol/ | `a34ce38` (PR #116, gh-pages `3060f70`) |
| 2026-11-27 08:00 | T0 | «Hoy junto a Sol: finales del viernes — Italia–Fiyi e Irlanda–Australia» | ES | https://dublinersmadrid.es/es/rugby-nations-finals-fin-de-semana-sol/viernes-finales-hoy-junto-sol/ | `a34ce38` |
| 2026-11-28 08:00 | T0 | «Today near Sol: Saturday finals — Wales v Japan and England v New Zealand» | EN | https://dublinersmadrid.es/rugby-nations-finals-weekend-madrid/saturday-finals-today-near-sol/ | `d783d1e` (PR #122, gh-pages `1fc9fd7`) |
| 2026-11-28 08:00 | T0 | «Hoy junto a Sol: finales del sábado — Gales–Japón e Inglaterra–Nueva Zelanda» | ES | https://dublinersmadrid.es/es/rugby-nations-finals-fin-de-semana-sol/sabado-finales-hoy-junto-sol/ | `d783d1e` |
| 2026-11-29 08:00 | T0 | «Today near Sol: Sunday finals — Scotland v Argentina and France v South Africa final» | EN | https://dublinersmadrid.es/rugby-nations-finals-weekend-madrid/sunday-finals-today-near-sol/ | `35f0165` (PR #124, gh-pages `20b9931`) |
| 2026-11-29 08:00 | T0 | «Hoy junto a Sol: finales del domingo — Escocia–Argentina y final Francia–Sudáfrica» | ES | https://dublinersmadrid.es/es/rugby-nations-finals-fin-de-semana-sol/domingo-finales-hoy-junto-sol/ | `35f0165` |

La hub EN y la ES enlazan cada artículo desde su LinkHub (mismo commit que el batch). **Serie T0 Today (vie–dom 27–29 nov) cerrada con este par.**

Temas/slugs ya usados (no repetir):
- ireland-australia-friday-night-plan
- irlanda-australia-viernes-plan
- england-new-zealand-saturday-plan
- inglaterra-nueva-zelanda-sabado-plan
- france-south-africa-final-sunday-plan
- final-francia-sudafrica-domingo-plan
- friday-finals-today-near-sol
- viernes-finales-hoy-junto-sol
- saturday-finals-today-near-sol
- sabado-finales-hoy-junto-sol
- sunday-finals-today-near-sol
- domingo-finales-hoy-junto-sol
- hubs `/rugby-nations-finals-weekend-madrid/`, `/es/rugby-nations-finals-fin-de-semana-sol/` (anteriores)

## QA LIVE · 25 nov 2026, 18:16 (Europa/Madrid)

Deploy `./scripts/deploy-gh-pages.sh` desde `main` en `20c2206b` → gh-pages `a8cb0e5a`. El build de Pages (creado 18:15:55, `built` a las 18:16:20, 25 s) salió a la primera, sin rebuild. Build local previo correcto (267 páginas, las dos URLs nuevas están en el sitemap).

Curl anti-caché (no-cache + query única):

| URL | HTTP | noindex | GA4 G-FRDF0849P3 | localo.site | prohibidas | enlace al artículo |
|---|---|---|---|---|---|---|
| /rugby-nations-finals-weekend-madrid/ireland-australia-friday-night-plan/ | 200 | no (index,follow) | sí | 0 | 0 | — |
| /es/rugby-nations-finals-fin-de-semana-sol/irlanda-australia-viernes-plan/ | 200 | no | sí | 0 | 0 | — |
| /rugby-nations-finals-weekend-madrid/ (hub EN) | 200 | no | sí | 0 | 0 | sí |
| /es/rugby-nations-finals-fin-de-semana-sol/ (hub ES) | 200 | no | sí | 0 | 0 | sí |

Prohibidas comprobadas: oficial, official, best, mejor, proyector, projector, aforo, capacidad, capacity; sin canales, marcas, precios ni otros bares en el texto. Nota: el teléfono del pub (+34 915 32 79 56) aparece solo en el pie y el JSON-LD comunes a todo el sitio (BaseLayout), no en el texto del artículo.
