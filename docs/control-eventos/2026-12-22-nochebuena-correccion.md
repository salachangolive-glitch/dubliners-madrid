# Incidencia 22 dic 2026 — Nochebuena: «miércoles 24» y Dubliners anunciado abierto

- **Detectado por:** orden urgente (Nochebuena, jueves 24 de diciembre de 2026), martes 22 dic 2026 por la tarde CET.
- **Orden:** urgente, web `dublinersmadrid.es`, resolución la misma noche.
- **Corregido por:** agente Cursor (repo `salachangolive-glitch/dubliners-madrid`).
- **Cuándo (CET):** código y tests ~19:32 CET · rebase sobre `main` (tras #252) · merge **#253** 19:33:38 CET · deploy `daily-gh-pages-madrid.yml` run 275 19:33:42–19:34:06 CET · verificación LIVE ~19:35 CET · este registro a las 19:35 CET.
- **PR web (código + anti-regresión):** [#253](https://github.com/salachangolive-glitch/dubliners-madrid/pull/253) (squash en `main`). Precedente parcial: [#252](https://github.com/salachangolive-glitch/dubliners-madrid/pull/252) (día de la semana en artículos + flyer EN).
- **SHA `main` (merge #253):** `93ade8d8486456d3300106760cdcf2981f360faa`
- **SHA `gh-pages`:** `bd869d7826f940322226eaa4e509bbaba5185461` (`deploy: daily cron Madrid AGENDA_NOW`, push de #253).
- **`npm test`:** 101/101 PASS. `npm run build` Event JSON-LD / end-date / stale EventScheduled / week-summary / shots-next / **check-nochebuena-2026** OK.
- **Google Ads:** no se toca.

## 1. Qué falló (web)

El 24 de diciembre de 2026 es **jueves**, no miércoles. En origen, los artículos de Nochebuena y el flyer compacto de portada decían **Wednesday 24 December** / **Miércoles 24 de diciembre**. El flyer de portada recortaba el texto (`object-fit: cover` + `max-height`). La semana navideña y los horarios habituales de jueves podían leerse como si Dubliners abriera esa noche. Los CTAs de Nochebuena debían ir al pin de **O'Connell's (Calle de Espoz y Mina, 7)**, no al CID/place_id de Dubliners.

URLs de artículo **no** se cambiaron (el slug no lleva día de la semana; ya indexadas):

| URL | robots | notas |
|---|---|---|
| `/christmas-eve-oconnells-sol-24-december/` | `index,follow` | slug intacto |
| `/es/nochebuena-oconnells-sol-24-diciembre/` | `index,follow` | slug intacto |

## 2. Causa raíz

1. Copy de Nochebuena escrito con el día de la semana **equivocado** (miércoles) en artículos EN/ES, alt, titles, JSON-LD y texto del SVG compacto.
2. CSS del flyer compacto: `object-fit: cover` recortaba la franja 1200×280 en móvil (~375–390px) y recortaba el lettering.
3. Horario semanal de Dubliners (jueves 12:00–02:00) y copy de «abre desde las 12:00 hasta el 27 dic» **sin excepción explícita** para Nochebuena.
4. No había un chequeo de build/test que fallara si volvía «Wednesday 24 December» / «miércoles 24 de diciembre» o si un CTA de Nochebuena apuntaba al CID `4384002297188950803` / place_id `ChIJLdKNhYAoQg0RE6Nxotwa1zw` de Dubliners.

#252 (19:30:49 CET) corrigió el día de la semana en los artículos y una línea del flyer, pero dejó el flyer EN en `/es/`, `object-fit: cover`, sin `data-nochebuena-maps-cta`, sin nota de horario y sin tests.

## 3. Corrección y mecanismo anti-regresión

- Fuente canónica: `src/data/nochebuena-oconnells-2026.ts` — `NOCHEBUENA_DATE_EN = 'Thursday 24 December'`, `NOCHEBUENA_DATE_ES = 'jueves 24 de diciembre'`, apertura **18:00**, **O'Connell's único anunciado abierto**.
- Flyer de portada (`/` y `/es/`): copy localizado, «Dubliners is not open that night» / «Dubliners no abre esa noche», CTAs Maps + guía.
- CSS: `.home-nochebuena-flyer__img` y `.nochebuena-article-flyer__img` con `object-fit: contain` y `aspect-ratio` 1200/280 y 1200/675.
- `NochebuenaHoursNote` en footer, FAQ de horario, `/visit/`, `/es/visitar/`, `/whats-on/`, `/es/partidos/` y páginas de semana navideña.
- **Maps Nochebuena** (`NOCHEBUENA_MAPS`, `data-nochebuena-maps-cta="1"`): pin de O'Connell St usado en `oconnellsmadrid.es`. El resto de «Get directions» / «Cómo llegar» de Dubliners **no** se toca.

### Enlace exacto de Google Maps (O'Connell's, Nochebuena)

`https://www.google.com/maps/search/?api=1&query=O%27Connell+St+Calle+de+Espoz+y+Mina+7+28012+Madrid&query_place_id=ChIJLdKNhYAoQg0RSYjRwIO4dZQ`

Place id O'Connell's: `ChIJLdKNhYAoQg0RSYjRwIO4dZQ`. **No** CID Dubliners `4384002297188950803`. **No** place_id Dubliners `ChIJLdKNhYAoQg0RE6Nxotwa1zw`.

### Tests

- `npm test`: `scripts/nochebuena-2026.test.mjs` (0 «Wednesday 24 December» / «miércoles 24 de diciembre» en `src/`; Maps no Dubliners; flyer `contain`; copy bans en superficies de Nochebuena).
- `npm run build`: `scripts/check-nochebuena-2026.mjs` sobre `dist/` — falla si el weekday erróneo reaparece o si un CTA `data-nochebuena-maps-cta` apunta al CID/place_id de Dubliners.

## 4. URLs modificadas (código #253)

| URL pública | cambio |
|---|---|
| `/` | flyer localizado, Maps O'Connell's, nota de horario, tarjeta hub |
| `/es/` | igual en ES (`jueves 24 de diciembre`, «Cómo llegar») |
| `/whats-on/` | tarjeta + nota: O'Connell's único, Dubliners no abre |
| `/es/partidos/` | igual en ES |
| `/christmas-eve-oconnells-sol-24-december/` | jueves, flyer 1200×675 contain, Maps O'Connell's |
| `/es/nochebuena-oconnells-sol-24-diciembre/` | igual en ES |
| `/christmas-week-afternoon-drinks-sol/` | excepción Nochebuena + tarjeta |
| `/es/tardeo-copas-navidad-junto-sol/` | igual en ES |
| `/after-sol-christmas-lights-plans-december/` | enlace Nochebuena → O'Connell's |
| `/es/planes-despues-luces-navidad-sol-diciembre/` | igual en ES |
| `/visit/` | nota de horario Nochebuena |
| `/es/visitar/` | igual en ES |
| `/images/nochebuena-oconnells-2026-flyer-compact.svg` | «Thursday 24 December · From 18:00» |
| `/images/nochebuena-oconnells-2026-flyer.svg` | «JUEVES 24 DIC» / Thursday |

Slugs de artículo **intactos**. 23 dic (miércoles chupitos), 25 dic (NFL viernes) y 26 dic (Boxing Day sábado) ya eran coherentes; 0 partidos el 24.

## 5. Evidencia LIVE (22 dic 2026 ~19:35 CET)

Curl (UA iPhone, `?nc=`). HTTP **200**, `robots: index,follow`, GA4 **`G-FRDF0849P3`**, **0** `localo.site`, **0** «Wednesday 24 December», **0** «miércoles 24 de diciembre». Workflow [run 275](https://github.com/salachangolive-glitch/dubliners-madrid/actions/runs/51137446281) success.

| URL | HTTP | jueves/Thursday 24 | Maps O'Connell's | flyer |
|---|---|---|---|---|
| `/` | 200 | Thursday 24 December · From 18:00; Dubliners not open | `data-nochebuena-maps-cta` + place_id `…RSYjRwIO4dZQ` | compact.svg 200 |
| `/es/` | 200 | jueves 24 de diciembre · Desde las 18:00; Dubliners no abre | Cómo llegar → mismo pin | compact.svg 200 |
| `/whats-on/` | 200 | tarjeta «Christmas Eve at O'Connell's — Thursday 24 December»; nota horario | (CTA Maps en flyer/artículos, no en esta hub) | — |
| `/es/partidos/` | 200 | tarjeta «Nochebuena en O'Connell's — jueves 24 de diciembre» | igual | — |
| `/christmas-eve-oconnells-sol-24-december/` | 200 | H1 + JSON-LD Thursday 24 December; Dubliners not open | 2× CTA Maps O'Connell's | flyer.svg 200, `object-fit: contain` |
| `/es/nochebuena-oconnells-sol-24-diciembre/` | 200 | H1 + JSON-LD jueves 24 de diciembre; Dubliners no abre | 2× Cómo llegar O'Connell's | flyer.svg 200 |
| `/christmas-week-afternoon-drinks-sol/` | 200 | heading Christmas Eve Thursday 24 December | Directions de Dubliners **fuera** de Nochebuena (correcto) | — |
| `/es/tardeo-copas-navidad-junto-sol/` | 200 | Nochebuena jueves 24 de diciembre | igual | — |
| `/visit/` | 200 | nota: Dubliners not open Christmas Eve | Directions Dubliners (página visita, no Nochebuena) | — |
| `/es/visitar/` | 200 | nota Nochebuena | igual | — |
| `/after-sol-christmas-lights-plans-december/` | 200 | enlace a guía Nochebuena | — | — |
| `/es/planes-despues-luces-navidad-sol-diciembre/` | 200 | igual | — | — |

Flyers LIVE:

- `https://dublinersmadrid.es/images/nochebuena-oconnells-2026-flyer-compact.svg` → HTTP 200
- `https://dublinersmadrid.es/images/nochebuena-oconnells-2026-flyer.svg` → HTTP 200

CSS LIVE (`/_astro/BaseLayout.BKjyFglj.css`): `.home-nochebuena-flyer__img{aspect-ratio:1200/280;object-fit:contain}` y `.nochebuena-article-flyer__img{aspect-ratio:1200/675;object-fit:contain}`.

CTAs Nochebuena LIVE **no** contienen CID `4384002297188950803` ni place_id `ChIJLdKNhYAoQg0RE6Nxotwa1zw`. Canonical, `index,follow` y GA4 intactos. 0 `localo.site`. Google Ads no tocado.
