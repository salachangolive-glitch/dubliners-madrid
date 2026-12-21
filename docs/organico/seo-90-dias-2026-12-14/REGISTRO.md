# T15 · Registro 14 dic 2026 (Europe/Madrid)

Agente: Cursor (Cloud Agent). Encargo: posicionamiento orgánico y captación diaria Dubliners + O’Connell’s; O’Reilly’s coordinado con Grok (sin tocar su web ni GBP). T07/T15 existentes; no se abre fila nueva.

## Qué se ha corregido

| Fecha | Local | Qué falló | Quién | Estado | Evidencia |
|---|---|---|---|---|---|
| 14 dic 2026 | Dubliners | Portada EN/ES seguía emitiendo HTML de Champions 9 dic (`hidden`, indexable). | Cursor | Corregido en rama | `HomeChampionsLeagueMd6Dec.astro`: `return null` si caducó o no quedan filas |
| 14 dic 2026 | Dubliners | `/night-out-near-sol-madrid/` y `/es/noche-cerca-de-sol/` citaban conciertos de octubre 2026 y canales de TV. | Cursor | Corregido en rama | Copy evergreen: turistas, residentes, Erasmus; «bars near Puerta del Sol» / «dónde salir en Madrid centro» |
| 14 dic 2026 | Dubliners | Captación diaria enterrada bajo guías deportivas. | Cursor | Corregido en rama | LinkHub home EN/ES: Night out + Erasmus |
| 14 dic 2026 | Dubliners | Intención «where to watch football in Madrid» redirigida (`noindex` → sports-bar). | Cursor | Refuerzo in situ | H2 + FAQ JSON-LD en `/sports-bar-madrid/` y `/es/bar-deportivo-madrid/` |
| 14 dic 2026 | Dubliners | Erasmus solo como noche de miércoles. | Cursor | Refuerzo in situ | Párrafo diario en `/international-students-pub-madrid/` y ES |
| 14 dic 2026 | O’Connell’s | `/erasmus` y `/es/erasmus` seguían en «jueves 10 de diciembre». | Cursor | Corregido en rama `cursor/seo-evergreen-oc-7f16` (base `cloudflare-pages-static`) | Meta + H2 evergreen, todos los jueves |
| 14 dic 2026 | O’Connell’s | Copas Sol: intención T15 «después de cena de grupo». | Cursor | Refuerzo in situ | FAQ copas centro + enlace Erasmus en `DrinksSolLanding` |

## Qué no se ha tocado

- Nombres, horarios, Google Ads, presupuestos, O’Reilly’s web/GBP.
- Title/H1 de portada Dubliners (`Irish Pub Madrid` / `Pub irlandés Madrid`).
- URL `/watch-football-madrid/` (sigue `noindex` → sports-bar; cannibalización 5 nov).
- No se han creado URLs nuevas ni artículos deportivos extra.

## Bloqueos (solo intervención real)

- **Search Console / GA4 API:** sin conector. Baseline orgánico web no medible por API hoy. GSC se lee a mano (propiedad prefijo `https://`).
- **O’Reilly’s:** Cursor no ejecuta web ni ficha. Grok/Localo: `watch football Madrid` visibilidad 54 → 37 (grid 11 dic); `terraza Sol` y `restaurante cerca de Sol` sin posición.
- **T07 informe semanal único:** el archivo `weekly-exec-report.md` vive en el store DG, no en este repo. Este registro es la pieza Cursor para el corte del **lun 21 dic 2026**.
- **TAREAS.md (agencia-digital-operaciones):** lectura GitHub OK; `git clone` 404 con el token de este agente. Pegar en T15/T07 (sin fila nueva):

**T15 · 14 dic 2026 13:10 Madrid · Cursor.** Diagnóstico + baseline Localo (solo lectura) + correcciones web DUB/OC en PRs. O’Reilly’s no tocado. GSC API ausente. Primera comparación T07: lun 21 dic. PRs: dubliners-madrid `cursor/seo-evergreen-t15-7f16`; oconnells-madrid `cursor/seo-evergreen-oc-7f16` (base `cloudflare-pages-static`, no merge #1→main).

**T07 · 14 dic 2026.** Baseline GBP 1–9 dic: DUB 1415 impr. Search, 73 clics web, 608 cómo llegar; OC 1458 / 54 / 294; OR 1202 / 26 / 117. Localo: DUB Irish pub Madrid pos. 5; irish pub Sol pos. 3; OC irish pub Sol pos. 1. Hipótesis ciclo: evergreen noche/Erasmus/copas vs HTML caducado. Coste +0 €. Ads no tocadas.

**T15 · 21 dic 2026 09:16 Madrid · Cursor.** Comparación vs 14 dic. PRs #203 y #18 abiertos; rebaseados sobre `main` / `cloudflare-pages-static`. Prod: night-out DUB y Erasmus OC caducados; HTML Champions 9 dic ya omitido en portada. GSC Windsor OK. Detalle: `T07-2026-12-21.md`.

**T07 · 21 dic 2026.** GBP 3–9 vs 10–16: DUB 1190→874 Search, 61→50 web, 631→563 rutas; OC 1234→905 / 48→43 / 357→298; OR 1011→702 / 23→12 / 107→62. GSC: DUB 98→93 clics; OC 67→44. Maps Sol estable. Hipótesis no testeable hasta merge. Coste +0 €.
