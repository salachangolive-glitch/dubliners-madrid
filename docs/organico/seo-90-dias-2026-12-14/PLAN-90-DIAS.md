# Plan 90 días · captación orgánica sin gasto extra

Periodo: **14 dic 2026 – 14 mar 2027**. Primera revisión: **lun 21 dic 2026** (T07 existente). Coste incremental: **0 €**. Ads: solo lectura (T07 Windsor/DG). O’Reilly’s: Grok + Localo.

Objetivo: más visibilidad sin marca, más «Cómo llegar», más clientes reales. No más artículos por el hecho de publicar.

## Hipótesis de este ciclo (14–21 dic)

Reforzar URLs evergreen ya indexadas (noche/Sol, Erasmus, copas, sports-bar) y quitar HTML caducado de portada aumenta clics sin marca y reduce ruido de eventos muertos, sin abrir slugs nuevos.

Indicadores: Localo visibilidad de `irish pub Madrid`, `irish pub Sol`, `erasmus pub madrid`; GBP impresiones `irish pub` / `bares` / `irish pub near me`; direcciones. GSC cuando haya lectura manual.

Decisión 21 dic: repetir refuerzo in situ / ajustar / no abrir URLs nuevas.

## Semanas 1–2 (14–28 dic) · hygiene + diario

1. Fusionar y desplegar este PR Dubliners; cherry-pick/merge OC a `cloudflare-pages-static` (no fusionar PR #1 a main).
2. Grok/Localo: un post GBP diario por local **no solo deporte** (Sol, Erasmus, copas, terraza OR) con foto real del bar anunciado. Cursor deja paste O’Reilly’s si Grok lo pide; no publica.
3. Quitar destacados de eventos ya terminados en cada deploy (regla `return null`, no solo `hidden`).
4. Navidad / Nochevieja: reutilizar URLs vivas (`plaza-mayor-december…`, NYE Sol, Nochebuena OC). No duplicar.

## Semanas 3–6 (29 dic – 25 ene) · turistas + FITUR

1. Dubliners PR #167 FITUR: **no fusionar hasta ~6 ene 2027** (ya en draft).
2. Una pieza útil por local cada 7 días máximo, reutilizando URL si cubre la intención. Temas: Sol peatonal, visitantes IFEMA, Erasmus enero, afterwork centro.
3. GSC (lectura humana): páginas con impresiones y CTR bajo → title/meta in situ. No crear gemelas.
4. O’Reilly’s: Grok recupera `watch football Madrid` y cubre comida/terraza (T15 13/12). Cursor no deriva el trabajo.

## Semanas 7–13 (26 ene – 14 mar) · residentes y universidad

1. Semana universitaria / Erasmus segundo semestre: reforzar `/international-students-pub-madrid/` y `/erasmus` OC; GBP jueves/miércoles chupitos.
2. Six Nations (retirada Dubliners 14 mar): una landing por local ya prevista; no mass-publish.
3. Auditoría de thin/dated: páginas de un solo partido anterior a T−7 → `data-show-until` o RedirectStub. No borrar URLs indexadas sin 301.
4. Medición mensual: Localo mismos keywords; GBP mismos 7 días equivalentes; GSC si hay acceso.

## Cadencia (no informes paralelos)

| Día | Qué | Quién |
|---|---|---|
| Lunes &lt; 11:00 Madrid | T07: baseline vs semana anterior | Cursor rellena; Grok junta; ChatGPT verifica |
| Diario | Agenda live, Maps CID, caducidad portada | Cursor webs DUB/OC |
| Diario | 1 GBP/bar con foto real | Grok/Localo |
| Al caducar un evento | Quitar destacado; la URL guía puede quedar | Cursor |

## Prohibido en este plan

Gastar, cambiar Ads, cambiar nombres u horarios, reseñas falsas, artículos repetidos, tocar O’Reilly’s desde Cursor, lanzar grids Localo extra, pedir permisos ya concedidos.
