# Registro · Estudiantes internacionales · miércoles 9 dic 2026

Actualización de las URLs existentes (sin páginas nuevas, sin noindex, GA4 `G-FRDF0849P3` intacto). Objetivo: que las fichas de estudiantes contesten, en frases naturales, búsquedas como «study abroad Madrid», «American students in Madrid», «Erasmus Madrid», «student night near Puerta del Sol». Debe estar LIVE el miércoles 9 de diciembre de 2026.

## Qué no se tocó

- H1 de ambas páginas de estudiantes (siguen «Erasmus & international students pub near Sol» / «Pub Erasmus y estudiantes internacionales cerca de Sol»).
- URLs: `/international-students-pub-madrid/` y `/es/estudiantes-internacionales/`.
- Sitemap, robots `index,follow`, GA4.
- Portada EN/ES (ya enlazan a noches de estudiantes; no se añadió otro enlace).
- Colores, layout, componentes de marca.

## Title / meta (antes → después)

| Página | Title antes | Title después | Meta antes | Meta después |
|---|---|---|---|---|
| `/international-students-pub-madrid/` | Erasmus Bar & Irish Pub Madrid near Sol \| Football in English \| Dubliners | Wednesday student night near Puerta del Sol \| Dubliners | English-speaking Irish pub for Erasmus students and visitors by Puerta del Sol. Football on DAZN, Movistar and Premier Sports. Open daily from 12:00. | Wednesday student night at Dubliners, just off Puerta del Sol. Erasmus and study-abroad students in Madrid — Espoz y Mina 7, including 9 December. |
| `/es/estudiantes-internacionales/` | Bar Erasmus y pub irlandés en Madrid junto a Sol \| Fútbol \| Dubliners | Noche de estudiantes los miércoles cerca de Sol \| Dubliners | Pub irlandés con atención en inglés para Erasmus y turistas, junto a Sol. Fútbol en DAZN, Movistar y Premier Sports. Abierto desde las 12:00. | Todos los miércoles en Dubliners, junto a Puerta del Sol. Erasmus y estudiantes internacionales — Espoz y Mina 7, también el 9 de diciembre. |

## Contenido añadido / refrescado

- Sección clara: noche de estudiantes **todos los miércoles** en Dubliners, calle Espoz y Mina 7, junto a Puerta del Sol; incluye el **miércoles 9 de diciembre de 2026**.
- Para quién: Erasmus, estudiantes internacionales, study abroad / estudiantes americanos en Madrid (frases naturales, sin meter keywords en el H1).
- Chupitos a 1 € los miércoles, con nota 18+ / para mayores de edad y beber con responsabilidad. Sin otros precios ni marcas.
- Enlace de direcciones exactamente: `https://www.google.com/maps/dir/?api=1&destination=Dubliners+Madrid&destination_place_id=ChIJLdKNhYAoQg0RE6Nxotwa1zw` (ancla «Get directions on Google Maps» / «Cómo llegar en Google Maps»).
- CTA «Request information» → `/contact/#request-information` y «Pedir información» → `/es/contacto/#request-information`.
- FAQ y JSON-LD sin nombres de canales. `dateModified`: `2026-12-09` en el nodo WebPage.

## Enlaces internos

| Desde | Hacia | Ancla |
|---|---|---|
| `/international-students-pub-madrid/` | `/wednesday-1-euro-shots-madrid/` | Wednesday €1 shots |
| `/es/estudiantes-internacionales/` | `/es/miercoles-chupitos-1-euro/` | Miércoles chupitos a 1 € |
| `/wednesday-1-euro-shots-madrid/` | `/international-students-pub-madrid/` | international students pub (frase corta + LinkHub ya existente) |
| `/es/miercoles-chupitos-1-euro/` | `/es/estudiantes-internacionales/` | estudiantes internacionales (frase corta + LinkHub ya existente) |

## Archivos

- `src/pages/international-students-pub-madrid/index.astro`
- `src/pages/es/estudiantes-internacionales/index.astro`
- `src/pages/wednesday-1-euro-shots-madrid/index.astro`
- `src/pages/es/miercoles-chupitos-1-euro/index.astro`
- `docs/organico/estudiantes-2026-12-09/REGISTRO.md`

## QA (build local · 9 dic 2026)

`npm run build` OK (316 páginas, Event JSON-LD organizer check OK). Dist:

| URL dist | robots | GA4 | sitemap-0 | H1 | prohibidas |
|---|---|---|---|---|---|
| `/international-students-pub-madrid/` | index,follow | G-FRDF0849P3 | sí | sin cambio | 0 |
| `/es/estudiantes-internacionales/` | index,follow | G-FRDF0849P3 | sí | sin cambio | 0 |

Maps dir exacto, CTA Request information / Pedir información, `dateModified` 2026-12-09. LIVE se registra tras el deploy a `gh-pages`.
