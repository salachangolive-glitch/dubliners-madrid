# Registro · FITUR 2027 Madrid — pub irlandés junto a Sol

Borrador para publicar hacia el **6 de enero de 2027**. Página nueva dedicada (intención de búsqueda: FITUR 2027 Madrid, after FITUR drinks near Sol, FITUR afterwork Madrid, bar near Sol after FITUR). No se extendió una URL existente: no había ficha FITUR en el repo. EN primario + par ES. Sin noindex, sin borrar URLs, GA4 `G-FRDF0849P3` intacto. Maps cid `https://www.google.com/maps?cid=4384002297188950803`. Horario desde `src/data/hours.ts`. JSON-LD `WebPage` con `dateModified` (sin `Event` de FITUR).

## Páginas nuevas

| URL | Title | Meta | H1 |
|---|---|---|---|
| `/fitur-2027-madrid-irish-pub-sol/` | FITUR 2027 Madrid: Irish pub near Sol after IFEMA \| Dubliners | After FITUR at IFEMA, meet at Dubliners — an English-speaking Irish pub by Puerta del Sol. 20–24 January 2027. Live sport listed on What’s On. | Meet after FITUR at an Irish pub next to Puerta del Sol |
| `/es/fitur-2027-madrid-pub-irlandes-sol/` | FITUR 2027 Madrid: pub irlandés junto a Sol después de IFEMA \| Dubliners | Después de FITUR en IFEMA, queda en Dubliners — pub irlandés en inglés junto a Puerta del Sol. 20–24 de enero de 2027. Deporte en Partidos. | Después de FITUR, un pub irlandés junto a Puerta del Sol |

hreflang: EN ↔ ES. Sitemap: automático (`@astrojs/sitemap`).

## Enlaces internos

| Desde | Hacia |
|---|---|
| `/visit/` | `/fitur-2027-madrid-irish-pub-sol/` (`data-show-until="2027-01-25"`) |
| `/es/visitar/` | `/es/fitur-2027-madrid-pub-irlandes-sol/` (`data-show-until="2027-01-25"`) |
| Página FITUR EN | `/whats-on/`, `/visit/`, `/contact/#request-information`, Maps cid |
| Página FITUR ES | `/es/partidos/`, `/es/visitar/`, `/es/contacto/#request-information`, Maps cid |

## GBP

Textos en `docs/organico/fitur-2027/GBP-POSTS.md` (post 1 ~6–8 ene; post 2 ~19–22 ene; EN y ES; botón a la página nueva).

## Archivos

- `src/pages/fitur-2027-madrid-irish-pub-sol/index.astro`
- `src/pages/es/fitur-2027-madrid-pub-irlandes-sol/index.astro`
- `src/i18n.ts` (par hreflang)
- `src/pages/visit/index.astro`
- `src/pages/es/visitar/index.astro`
- `docs/organico/fitur-2027/GBP-POSTS.md`
- `docs/organico/fitur-2027/REGISTRO.md`

## QA (build local · 9 dic 2026)

`npm run build` OK (320 páginas + `check-event-jsonld` OK). Dist:

| URL | robots | GA4 | Maps cid | noindex | Event JSON-LD | sitemap |
|---|---|---|---|---|---|---|
| `/fitur-2027-madrid-irish-pub-sol/` | index,follow | G-FRDF0849P3 | sí | no | no (WebPage + FAQPage + BarOrPub) | sí |
| `/es/fitur-2027-madrid-pub-irlandes-sol/` | index,follow | G-FRDF0849P3 | sí | no | no (WebPage + FAQPage + BarOrPub) | sí |

hreflang EN↔ES + x-default EN. CTA «Get directions» / «Cómo llegar» → cid `4384002297188950803`. Contacto «Request information» → `/contact/#request-information`; «Pedir información» → `/es/contacto/#request-information`. Horario FAQ alineado con estudiantes internacionales / `hours.ts`. 0 palabras prohibidas en las páginas nuevas. `dateModified` 2026-12-09. Enlaces desde `/visit/` y `/es/visitar/`.
