# Registro · Noche de estudiantes del miércoles · 9 dic 2026

Cambio de alcance: la página **principal** es la de chupitos a 1 € (EN/ES). Las fichas de estudiantes internacionales quedan como apoyo, con edición ligera y enlace interno. Sin páginas nuevas, sin noindex, GA4 `G-FRDF0849P3` intacto. Maps en todas las páginas tocadas: `https://www.google.com/maps?cid=4384002297188950803` (ancla «Get directions» / «Cómo llegar»). H1 de ninguna página cambiado.

## Páginas principales

| URL | Title | Meta |
|---|---|---|
| `/wednesday-1-euro-shots-madrid/` | Wednesday student night near Puerta del Sol \| Dubliners Madrid | Wednesday student night at Dubliners, just off Puerta del Sol. Erasmus, study-abroad and international students in Madrid — €1 shots, 18+. Espoz y Mina 7, including 9 December. |
| `/es/miercoles-chupitos-1-euro/` | Noche de estudiantes del miércoles junto a Puerta del Sol \| Dubliners Madrid | Noche de estudiantes los miércoles en Dubliners, junto a Puerta del Sol. Erasmus y estudiantes internacionales — chupitos a 1 €, mayores de edad. Espoz y Mina 7, también el 9 de diciembre. |

H1 intactos: `Wednesday · €1 SHOTS` / `MIÉRCOLES · CHUPITOS A 1 €`. Bloque nuevo: noche de estudiantes junto a Sol, Erasmus / study abroad / estudiantes americanos, chupitos a 1 € (18+), CTA Request information / Pedir información, `dateModified` 2026-12-09.

## Páginas de apoyo (edición ligera)

| URL | Title (sin el title de miércoles) | Qué se tocó |
|---|---|---|
| `/international-students-pub-madrid/` | Erasmus Bar & Irish Pub Madrid near Sol \| Football in English \| Dubliners (igual que main) | Meta ligera (sin canales), enlace al miércoles, Get directions (cid), Request information. H1 igual. |
| `/es/estudiantes-internacionales/` | Bar Erasmus y pub irlandés en Madrid junto a Sol \| Fútbol \| Dubliners (igual que main) | Equivalente ES. H1 igual. |

Se revirtió el bloque largo de «Wednesday student night» que se había puesto en las fichas de estudiantes.

## Enlaces internos

| Desde | Hacia |
|---|---|
| Estudiantes EN/ES | Miércoles EN/ES |
| Miércoles EN/ES | Estudiantes EN/ES |

## Archivos

- `src/pages/wednesday-1-euro-shots-madrid/index.astro`
- `src/pages/es/miercoles-chupitos-1-euro/index.astro`
- `src/pages/international-students-pub-madrid/index.astro`
- `src/pages/es/estudiantes-internacionales/index.astro`
- `docs/organico/estudiantes-2026-12-09/REGISTRO.md`

## QA (build local · 9 dic 2026)

`npm run build` OK (316 páginas). Dist: titles de miércoles exactos, H1 sin cambio en las 4 URLs, Maps cid, robots `index,follow`, GA4 `G-FRDF0849P3`, 0 `maps/dir`. LIVE tras deploy a `gh-pages`.
