# Control de eventos — 15 December 2026 (NFL Sunday guide evergreen)

Corte: **15 dic 2026**, hora de Madrid (CET). Auditoría de solo lectura del resto de páginas de evento; cambio aplicado solo a las dos guías NFL.

- **Who:** agente de Cursor por encargo de Dubliners (DG).
- **When:** 15 December 2026, ~08:10 Europe/Madrid (CET).
- **Repo:** `salachangolive-glitch/dubliners-madrid`.
- **No tocado (otro agente en paralelo):** portada `/` y `/es/` (bloque Today/Hoy), What’s On `/whats-on/` y `/es/partidos/`, `FixtureAntiStale`, `.github/workflows`.

Evidencia UA: `Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1` con `?nc=<unix>`.

---

## 1) Qué falló

URLs:

- `https://dublinersmadrid.es/nfl-sunday-madrid-guide/`
- `https://dublinersmadrid.es/es/guia-domingo-nfl-madrid/`

Tras el fin de semana Bengals–Falcons (8 nov 2026) las dos URLs se convirtieron en archivo `PastWeekendArchive`, se metieron en `NFL_PAST_PAGES` y salieron del sitemap con **`noindex,follow`**. Title, meta, og/twitter, H1 y cuerpo seguían fechando **8 Nov / 8 nov** y el 7–8 noviembre 2026 como si ese domingo fuera el tema vigente. No había JSON-LD `Event` (el archivo no emite Event); el fallo era copy + robots.

La URL, el canonical y los hreflang se mantuvieron (correcto). No había redirección ni 410.

---

## 2) Quién lo corrigió y cuándo

Agente de Cursor por encargo de Dubliners, 15 dic 2026 (hora de Madrid).

**Cambio (mismas URLs, sin redirect, sin noindex, sin borrar):**

- Páginas reescritas como guía evergreen: ver la NFL en directo en Dubliners, Espoz y Mina 7, junto a Sol, **cualquier domingo de temporada**.
- JSON-LD: `BarOrPub` (layout) + `Article` + `FAQPage`. Sin `Event` / `SportsEvent`.
- `robots`: default **`index,follow`**.
- Sacadas de `NFL_PAST_PAGES` (vuelven al sitemap).
- CTA: Request information / Pedir información → `/contact/#request-information` (ES: `/es/contacto/#request-information`) + Cómo llegar → `https://www.google.com/maps?cid=4384002297188950803`.
- Copy: `big screen` / `pantalla grande`; `cold beer` / `cerveza`. Sin official/best/projector/aforo/reserva/walk-in/teléfono/precios/marcas de cerveza/canales de TV/por confirmar/otros bares. H1 sin keyword stuffing.

---

## 3) Evidencia curl ANTES (live)

`nc=1797318426`, UA iPhone, 15 dic 2026.

### `/nfl-sunday-madrid-guide/?nc=1797318426`

```
HTTP/2 200
<title>NFL Sunday in Madrid, 8 Nov: Hour-by-Hour Guide | Dubliners
<meta name="robots" content="noindex,follow">
<meta name="description" content="Archive. NFL Sunday in Madrid: an hour-by-hour guide to 8 November. Saturday 7 and Sunday 8 November 2026 have passed. Sunday NFL: Watch NFL Madrid. This week: What’s On.">
<link rel="canonical" href="https://dublinersmadrid.es/nfl-sunday-madrid-guide/">
hreflang en + es + x-default (mismas URLs)
<h1>NFL Sunday in Madrid: an hour-by-hour guide to 8 November</h1>
count 8 Nov = 14
count 8 nov = 0
G-FRDF0849P3 = 1
localo.site = 0
EventScheduled = 0
```

### `/es/guia-domingo-nfl-madrid/?nc=1797318426`

```
HTTP/2 200
<title>Domingo NFL en Madrid, 8 nov: guía hora a hora | Dubliners
<meta name="robots" content="noindex,follow">
<meta name="description" content="Archivo. Domingo NFL en Madrid: guía hora a hora del 8 de noviembre. El sábado 7 y el domingo 8 de noviembre de 2026 ya pasaron. NFL los domingos: Ver NFL en Madrid. Esta semana: Partidos.">
<link rel="canonical" href="https://dublinersmadrid.es/es/guia-domingo-nfl-madrid/">
hreflang en + es + x-default (mismas URLs)
<h1>Domingo NFL en Madrid: guía hora a hora del 8 de noviembre</h1>
count 8 Nov = 0
count 8 nov = 3
G-FRDF0849P3 = 1
localo.site = 0
EventScheduled = 0
```

---

## 4) Evidencia curl DESPUÉS (live)

`./scripts/deploy-gh-pages.sh` published `main` `b8da6ca95f007210904e3fa07373161447b32115` (merge of PR #211). Same iPhone UA, `?nc=1797318663`, 15 dic 2026 ~08:11 Europe/Madrid.

| URL | HTTP | robots | GA4 | localo.site | 8 Nov / 8 nov |
| --- | --- | --- | --- | --- | --- |
| `/nfl-sunday-madrid-guide/` | 200 | index,follow | G-FRDF0849P3 | 0 | 0 / 0 |
| `/es/guia-domingo-nfl-madrid/` | 200 | index,follow | G-FRDF0849P3 | 0 | 0 / 0 |

Canonical and hreflang unchanged. Title EN: `NFL Sunday in Madrid | Hour-by-hour guide near Sol — Dubliners`. Title ES: `Domingo NFL en Madrid | Guía hora a hora junto a Sol — Dubliners`. H1 EN: `Sunday NFL in Madrid, near Sol`. H1 ES: `Domingo NFL en Madrid, junto a Sol`. `EventScheduled` = 0. `noindex` = 0.

```
HTTP/2 200  https://dublinersmadrid.es/nfl-sunday-madrid-guide/?nc=1797318663
<title>NFL Sunday in Madrid | Hour-by-hour guide near Sol — Dubliners
<meta name="robots" content="index,follow">
<h1>Sunday NFL in Madrid, near Sol</h1>
count 8 Nov=0  8 nov=0  G-FRDF0849P3=1  localo.site=0

HTTP/2 200  https://dublinersmadrid.es/es/guia-domingo-nfl-madrid/?nc=1797318663
<title>Domingo NFL en Madrid | Guía hora a hora junto a Sol — Dubliners
<meta name="robots" content="index,follow">
<h1>Domingo NFL en Madrid, junto a Sol</h1>
count 8 Nov=0  8 nov=0  G-FRDF0849P3=1  localo.site=0
```

---

## 5) Auditoría SOLO LECTURA — otras páginas de evento

Alcance: `src/pages` EN, ES, DE, CA, NL, NO, LT. **No hay páginas FR, IT ni PT.** No se ha cambiado ninguna de estas URLs.

Corte de caducidad: evento **terminado antes del 15 dic 2026**. Siguen vigentes (no listadas como caducadas): Bayern baloncesto 15 dic 20:45, Zaragoza–Barcelona Copa 15 dic 21:00, Nochebuena 24 dic, LASK ene 2027, Seis Naciones 2027, luces de Navidad en Sol (temporada desde 21 nov, aún en curso). Portada y What’s On fuera de esta tabla (otro agente).

### A) JSON-LD `SportsEvent` + `EventScheduled` + `startDate` &lt; 2026-12-15

Estas páginas **presentan el evento como vigente** en schema (y casi siempre en title/H1/meta/cuerpo).

| URL | Fecha caducada | Dónde | Propuesta |
|---|---|---|---|
| `/arsenal-real-madrid-champions-wednesday-9-december-sol/` | 2026-12-09T21:00+01:00 | JSON-LD EventScheduled + title/H1/meta/cuerpo | crónica |
| `/es/arsenal-real-madrid-champions-miercoles-9-diciembre-sol/` | 2026-12-09T21:00+01:00 | idem | crónica |
| `/barcelona-manchester-city-champions-tuesday-8-december-sol/` | 2026-12-08T21:00+01:00 | idem | crónica |
| `/es/barcelona-manchester-city-champions-martes-8-diciembre-sol/` | 2026-12-08T21:00+01:00 | idem | crónica |
| `/chelsea-liverpool-saturday-lunchtime-sol-5-december/` | 2026-12-05T13:30+01:00 | idem | crónica |
| `/es/chelsea-liverpool-sabado-mediodia-sol-5-diciembre/` | 2026-12-05T13:30+01:00 | idem | crónica |
| `/crystal-palace-manchester-united-sunday-evening-sol-13-december/` | 2026-12-13T20:00+01:00 | idem | crónica |
| `/es/crystal-palace-manchester-united-domingo-noche-sol-13-diciembre/` | 2026-12-13T20:00+01:00 | idem | crónica |
| `/elche-sevilla-friday-night-laliga-sol-11-december/` | 2026-12-11T21:00+01:00 | idem | crónica |
| `/es/elche-sevilla-viernes-noche-laliga-sol-11-diciembre/` | 2026-12-11T21:00+01:00 | idem | crónica |
| `/espanyol-celta-monday-night-laliga-sol-14-december/` | 2026-12-14T21:00+01:00 | idem | crónica |
| `/es/espanyol-celta-lunes-noche-laliga-sol-14-diciembre/` | 2026-12-14T21:00+01:00 | idem | crónica |
| `/liverpool-leeds-saturday-afternoon-sol-12-december/` | 2026-12-12T16:00+01:00 | idem | crónica |
| `/es/liverpool-leeds-sabado-tarde-sol-12-diciembre/` | 2026-12-12T16:00+01:00 | idem | crónica |
| `/manchester-city-chelsea-saturday-evening-sol-12-december/` | 2026-12-12T18:30+01:00 | idem | crónica |
| `/es/manchester-city-chelsea-sabado-tarde-sol-12-diciembre/` | 2026-12-12T18:30+01:00 | idem | crónica |
| `/sevilla-malaga-monday-night-laliga-sol-7-december/` | 2026-12-07T21:00+01:00 | idem | crónica |
| `/es/sevilla-malaga-lunes-noche-laliga-sol-7-diciembre/` | 2026-12-07T21:00+01:00 | idem | crónica |
| `/tottenham-arsenal-sunday-6-december-sol/` | 2026-12-06T17:30+01:00 | idem | crónica |
| `/es/tottenham-arsenal-domingo-6-diciembre-sol/` | 2026-12-06T17:30+01:00 | idem | crónica |
| `/ca/getafe-escaldes-punt-trobada-coliseum/` | 2026-12-10T18:45+01:00 | idem | crónica |
| `/czechia-spain-nations-league-thursday-sol/` | 2026-11-12T20:45+01:00 | idem | crónica |
| `/es/republica-checa-espana-nations-league-jueves-sol/` | 2026-11-12T20:45+01:00 | idem | crónica |
| `/england-fans-madrid/` | 2026-11-15T20:45+01:00 | idem | crónica |
| `/bayern-fans-madrid/` | 2026-11-03T21:00+01:00 | idem | crónica |
| `/rm-fem-inter-wednesday-madrid/` | 2026-11-18T18:45+01:00 | idem | crónica |
| `/es/rm-fem-inter-miercoles-madrid/` | 2026-11-18T18:45+01:00 | idem | crónica |
| `/ireland-rugby-madrid/` | 2026-11-27T21:10+01:00 | JSON-LD EventScheduled (Ireland v Australia) pese a copy past-tense de Tests | crónica (quitar Event) |
| `/es/rugby-irlanda-madrid/` | 2026-11-27T21:10+01:00 | idem | crónica |
| `/irish-double-saturday-madrid/` | 2026-11-21T17:40+01:00 | JSON-LD EventScheduled | crónica |
| `/irish-rugby-fans-madrid-saturday-21-nov/` | 2026-11-21 (varios saques) | JSON-LD EventScheduled | crónica |
| `/es/rugby-irlanda-21-noviembre-puerta-del-sol/` | 2026-11-21 | JSON-LD EventScheduled | crónica |
| `/ireland-south-africa-madrid/` | 2026-11-21 (fixture) | JSON-LD EventScheduled (startDate dinámico) | crónica |
| `/rugby-nations-finals-weekend-madrid/` | 2026-11-27 / 28 / 29 | JSON-LD EventScheduled (array por jornada) | crónica |
| `/es/rugby-nations-finals-fin-de-semana-sol/` | 2026-11-27 / 28 / 29 | idem | crónica |
| `/leinster-munster-champions-cup-madrid/` | 2026-12-12 (CHAMPIONS_CUP_R2_DATE) | JSON-LD EventScheduled | crónica |
| `/es/champions-cup-rugby-leinster-munster-madrid/` | 2026-12-12 | JSON-LD EventScheduled | crónica |
| `/psv-fans-madrid/` | 2026-11-24T21:00+01:00 | JSON-LD EventScheduled + title/H1/meta/cuerpo | **nada — DG: mantener publicada e indexable** |
| `/es/aficionados-psv-madrid/` | 2026-11-24T21:00+01:00 | idem | **nada — DG: mantener publicada e indexable** |
| `/nl/psv-fans-madrid/` | 2026-11-24T21:00+01:00 | idem | **nada — DG: mantener publicada e indexable** |
| `/viking-fans-madrid/` | 2026-11-25T21:00+01:00 | idem | **nada — DG: mantener publicada e indexable** |
| `/es/aficionados-viking-madrid/` | 2026-11-25T21:00+01:00 | idem | **nada — DG: mantener publicada e indexable** |
| `/no/viking-fans-madrid/` | 2026-11-25T21:00+01:00 | idem | **nada — DG: mantener publicada e indexable** |
| `/zalgiris-fans-madrid/` | 2026-11-25T20:45+01:00 | idem | **nada — DG: mantener publicada e indexable** |
| `/es/aficionados-zalgiris-madrid/` | 2026-11-25T20:45+01:00 | idem | **nada — DG: mantener publicada e indexable** |
| `/lt/zalgiris-fans-madrid/` | 2026-11-25T20:45+01:00 | idem | **nada — DG: mantener publicada e indexable** |

### B) Title / H1 / meta / cuerpo en presente, sin Event JSON-LD (o no parseado)

| URL | Fecha caducada | Dónde | Propuesta |
|---|---|---|---|
| `/de/bayern-fans-madrid/` | 3 Nov 2026, 21:00 | title, H1, lead, FAQ «LIVE» / «Kommt früh» | crónica |
| `/de/bayern-fans-madrid/` hijas (`ankunft-in-madrid`, `atletico-bayern-wo-schauen`, `duell-geschichte`, `fussball-wochenende`, `halloween-vor-dem-spiel`, `leinwand-und-essen`, `praktische-tipps`, `spieltag-live`, `spieltag-plan`) | 3 Nov 2026 | cuerpo/H1 en presente del mismo partido | crónica (hub DE) |
| `/bayern-fans-madrid/where-to-watch-atletico-bayern/` | 3 Nov | title/H1/cuerpo | crónica |
| `/bayern-fans-madrid/practical-tips/` | 3 Nov | title/cuerpo | crónica |
| `/bayern-fans-madrid/rivalry-history/` | 3 Nov | title/cuerpo | crónica |
| `/es/donde-ver-atletico-bayern-madrid/` | 3 nov | title/H1/cuerpo | crónica |
| `/es/aficion-osasuna-madrid-bernabeu-copa-majadahonda-diciembre/` | dom 13 dic 2026 (Bernabéu); mié 16 Copa aún vigente | title/meta nombran dom 13 como vigente | crónica parcial (quitar dom 13; dejar mié 16) |
| `/es/domingo-13-diciembre-laliga-visitantes-punto-encuentro-sol/` | 13 dic 2026 | title/H1/article (Atlético–Valencia y RM–Osasuna) | crónica |
| `/thanksgiving-madrid/` | 26 nov 2026 | title/H1/meta «is Thanksgiving» + FAQ 2026 | evergreen anual (actualizar `TG` en 2027) |
| `/es/thanksgiving-madrid/` | 26 nov 2026 | idem ES | evergreen anual |
| `/es/champions-cup-rugby-leinster-munster-madrid/munster-bristol-sabado-punto-de-encuentro/` | 12 dic 2026 | title/cuerpo sábado 12 | crónica |
| `/es/champions-cup-rugby-leinster-munster-madrid/provincias-irlandesas-sabado-12-diciembre/` | 12 dic 2026 | title/cuerpo | crónica |
| `/leinster-munster-champions-cup-madrid/` hijas EN si las hay | 12 dic 2026 | title/cuerpo | crónica |

Halloween `/halloween-madrid-2026/` y `/es/halloween-madrid-2026/`: meta ya en pasado («took place» / «la fiesta fue»); H1 genérico. **Propuesta: nada** (ya crónica en description).

### C) Archivo 7–8 Nov (`PastWeekendArchive`) — no se cambian

Cuerpo y meta dicen «Archive / Archivo» y que el fin de semana **ya pasó**. Title/H1 a menudo siguen con «8 Nov». HTTP 200.

- **44 URLs en `NFL_PAST_PAGES`:** `noindex,follow`, fuera del sitemap. **Propuesta: nada** (ya crónica + noindex). Lista: `/4-bars-one-fan-weekend/`, `/after-madrid-game-continue-four-open-doors/`, `/afternoon-evening-nfl-sol-8-nov/`, `/already-in-sol-during-madrid-game-four-open-doors/`, `/before-after-bengals-falcons-sol/`, `/bengals-falcons-split-two-doors-espoz-mina-7/`, `/espoz-mina-7-two-doors-split-premier-then-nfl/`, `/international-nfl-fans-near-sol/`, `/late-nfl-on-now-2205-2225-four-open-sol-doors/`, `/nfl-fans-madrid-this-saturday/`, `/nfl-madrid-four-sister-bars/`, `/nfl-on-now-1900-then-hop-atleti-2100/`, `/nfl-sunday-madrid-1-november/`, `/nfl-visitors-sol-atletico-barcelona/`, `/nfl-weekend-madrid-screens-only/`, `/pick-sunday-nfl-clock-sol/`, `/redzone-sunday-sol-dubliners/`, `/stay-after-atleti-2100-late-nfl-2205-2225/`, `/sunday-lunch-then-screens-sol/`, `/sunday-nfl-near-sol-8-nov/`, `/sunday-nfl-slate-stay-in-sol/`, `/sunday-sports-sol/`, `/two-streets-all-day-premier-nfl-atleti/`, y pares ES (`/es/aficionados-nfl-internacionales-sol/` … `/es/ya-en-sol-durante-madrid-game-cuatro-puertas-abiertas/`).
- **76 URLs archivo index,follow** (no están en `NFL_PAST_PAGES`): title/H1 fechados; cuerpo ya pasado. **Propuesta: nada** (cuerpo ya archivo) **o retitle crónica** si se quiere que el SERP no parezca vigente. Lista: `/after-tonight-sunday-starts-victoria-6/`, `/after-valencia-late-sol/`, `/atleti-barca-kickoff-now-four-open-sol-doors/`, `/atletico-barcelona-sol-8-nov/`, `/atocha-cercanias-one-stop-into-sol-doors-before-1400/`, `/barajas-small-hours-into-sol-until-1400/`, `/brighton-ipswich-1500-sol-skip-liverpool-chelsea-united/`, `/callao-preciados-shop-south-sol-doors-before-1400/`, `/english-football-1500-sol-8-nov/`, `/english-tourists-saturday-hours-until-premier/`, `/evening-metro-gran-via-sevilla-to-open-sol-doors/`, `/fifteen-hours-sol-until-four-corner-1400/`, `/first-metro-into-sol-sunday-station-to-door/`, `/four-corner-opens-sunday-1400/`, `/from-bernabeu-exit-to-four-sol-doors/`, `/from-sol-hotel-first-sunday-street-victoria-6/`, `/gather-sol-atletico-barcelona-sunday/`, `/glass-arcade-matheu-4-first-pint-before-sunday-kickoff/`, `/hop-two-streets-last-pint-after-derby/`, `/last-hour-before-four-corner-1400/`, `/last-metro-cercanias-out-of-sol-after-2300/`, `/man-utd-villa-sol-8-nov/`, `/meetup-1800-pasaje-matheu-espoz-mina/`, `/meetup-over-hold-espoz-mina-2100/`, `/oreillys-table-three-hours-until-victoria-6-1400/`, `/plaza-mayor-arcade-downhill-sol-doors-before-1400/`, `/premier-league-sunday-sol-8-nov/`, `/saturday-in-sol-today/`, `/saturday-night-sol-valencia-real-madrid/`, `/saturday-sunday-sol-four-bars/`, `/sol-metro-2100-which-saturday-door/`, `/standing-in-sol-square-last-metres-to-1900-doors/`, `/stay-after-united-villa-1730-four-open-doors/`, `/tirso-anton-martin-north-sol-doors-before-1400/`, `/tonight-valencia-then-sunday-sol/`, `/wake-sol-sunday-premier-block-which-door/`, `/walk-sol-four-sister-bars/`, `/which-sister-bar-sunday-sol/`, y pares ES (`/es/andar-sol-cuatro-bares-hermanos/` … `/es/turistas-ingleses-horas-sabado-hasta-premier/`).

### D) Stubs noindex (Oktoberfest, Leipzig, El Clásico, etc.)

**Propuesta: nada.** Ya `RedirectStub` / noindex. No se listan como evento vigente.

---

## 6) Deploy

Tras merge a `main`: `git pull` → `npm run build` → `./scripts/deploy-gh-pages.sh`. QA live en la sección 4.
