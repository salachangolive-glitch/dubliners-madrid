# Dubliners · Google Ads · Noche de Chupitos, miércoles 16 dic 2026

Registro de los cambios en Google Ads para intensificar la Noche de Chupitos del miércoles 16 de diciembre de 2026 (cuenta 5133152884, campaña Dubliners Local · Sol 24216839645). Ejecución: bot Dubliners, con el conector «user-Google-ads» (`validate_mutate` y después `mutate`). Horas en hora de Madrid (CET).

## Qué se hizo
Orden del dueño, vía DG, de intensificar desde el 15 dic la Noche de Chupitos del miércoles 16 dic (público: Erasmus, estadounidenses y turistas en Madrid), enfocando en ella la campaña Local · Sol, con fecha de fin o vuelta verificada a lo normal el jueves 17 dic de madrugada.

| Elemento | Antes | Después |
|---|---|---|
| Geo | PROXIMITY 2504154928701, radio 3 km, «Calle de Espoz y Mina, 7, 28012 Madrid», punto 40.415765, -3.702122 | PROXIMITY 2515016033213, radio 5 km, misma dirección; Google geocodifica el mismo punto 40.415765, -3.702122. El de 3 km se quitó después de crear el de 5 km |
| Grupo temporal | no existía | 203489358632 «TEMP Noche Chupitos 16 dic (pausar 17 dic 02:00)», ENABLED, SEARCH_STANDARD, cpc de grupo 10000 micros (igual que el principal; la campaña usa MAXIMIZE_CONVERSIONS) |
| Anuncio de chupitos en el grupo principal 205054685932 «Irish Pub · Sol · Near Me» | — | **NO CREADO**: Google rechazó la creación ENABLED con `resourceCountLimitExceededError.RESOURCE_LIMIT` (el grupo ya tiene 3 RSA ENABLED, el máximo). En PAUSED pasaba la validación, pero la orden pedía ENABLED y prohibía cambiar otros anuncios |
| Anuncio de chupitos | — | RSA 834789164110 en el grupo 203489358632, ENABLED, URL final https://dublinersmadrid.es/wednesday-1-euro-shots-madrid/. A las 13:37: revisión en curso, aprobación UNKNOWN, sin temas de política |
| Keywords temporales (PHRASE) | — | 13 en el grupo 203489358632 (ver tabla) |
| Sitelink | «Live Sports Schedule» 433644798732 → /whats-on/ (sigue ENABLED) | Asset 448721217497 «Shots Night Wed 16 Dec» → https://dublinersmadrid.es/wednesday-1-euro-shots-madrid/, inicio 2026-12-15, fin 2026-12-16, vinculado a nivel campaña (ENABLED, PENDING, revisión en curso) |
| Keyword «student night sol» | ENABLED | Sin cambios (ver comprobación) |

### Keywords del grupo temporal 203489358632 (lectura 13:37)
| Keyword | criterion_id | Estado | Aprobación | Serving |
|---|---|---|---|---|
| erasmus party madrid | 2511772510773 | ENABLED | UNDER_REVIEW | ELIGIBLE |
| erasmus madrid wednesday | 2514310021389 | ENABLED | UNDER_REVIEW | RARELY_SERVED |
| things to do tonight madrid | 2514310021429 | ENABLED | UNDER_REVIEW | ELIGIBLE |
| nightlife madrid wednesday | 2514310021589 | ENABLED | UNDER_REVIEW | ELIGIBLE |
| irish bar near sol | 2514310021629 | ENABLED | UNDER_REVIEW | RARELY_SERVED |
| shots night madrid | 2514310021669 | ENABLED | UNDER_REVIEW | RARELY_SERVED |
| fiesta erasmus madrid | 2514310021829 | ENABLED | UNDER_REVIEW | ELIGIBLE |
| que hacer esta noche madrid | 2514310021869 | ENABLED | UNDER_REVIEW | ELIGIBLE |
| bar irlandes sol | 2527348638474 | ENABLED | UNDER_REVIEW | ELIGIBLE |
| american bar madrid | 583289537983 | ENABLED | UNDER_REVIEW | ELIGIBLE |
| pub for americans madrid | 2514310021909 | ENABLED | UNDER_REVIEW | RARELY_SERVED |
| erasmus bars madrid | 2570446286567 | ENABLED | UNDER_REVIEW | RARELY_SERVED |
| where to go tonight madrid | 2570446286607 | ENABLED | UNDER_REVIEW | RARELY_SERVED |

Omitidas por existir ya en la campaña: «erasmus night madrid» (200088974299, crit. 2500069914135), «irish pub madrid» (205054685932, crit. 451716921727), «pub near puerta del sol» (201931770918 pausado, crit. 2695713838752), «erasmus pub madrid» (201392851916 pausado, crit. 2504698373026). Ninguna keyword contiene «student»/«estudiante».

Texto del RSA 834789164110: sin «student/estudiantes», sin precios, marcas, reservas ni teléfono; «18+» / «+18» en las descripciones; «Shots Night Wed 16 Dec» fijado en la posición 1. Titulares extra: «Erasmus Wednesday by Sol», «Americans in Madrid? Meet Here», «US Travellers? Meet by Sol».

### Comprobación de «student night sol» (solo lectura, 15 dic ~13:37)
- Grupo 200088974299 «Erasmus · Wednesday» (ENABLED). Keyword PHRASE «student night sol», criterion 2500069914215, `customers/5133152884/adGroupCriteria/200088974299~2500069914215`.
- status ENABLED · approval_status **APPROVED** · disapproval_reasons: ninguno · system_serving_status RARELY_SERVED · primary_status NOT_ELIGIBLE (motivo AD_GROUP_CRITERION_RARELY_SERVED, es decir, poco volumen de búsqueda, no política).
- Anuncios del grupo: solo uno, RSA 823526129909 → https://dublinersmadrid.es/, ENABLED, policy_summary REVIEWED / **APPROVED**, sin temas de política, primary ELIGIBLE.
- **Resultado: Google no la marca LIMITED ni DISAPPROVED por alcohol ni por menores. No se tocó.**

## Quién y cuándo
- Quién: bot Dubliners, por orden del dueño vía DG (15 dic 2026, 13:29), con la corrección de política de alcohol (sin «student») y la ampliación de geo y keywords temporales (DG, 13:30), y la orden posterior de las 13:37 (comprobación de «student night sol» y keywords adicionales).
- Cuándo: 15/12/2026. Capturas previas ~13:31–13:32; creación del sitelink, geo de 5 km, grupo temporal, 11 keywords y RSA ~13:33; retirada del geo de 3 km justo después; keywords «erasmus bars madrid» y «where to go tonight madrid» ~13:38; relectura ~13:37–13:38.

## Evidencia
- Geo antes: único criterio PROXIMITY 2504154928701 (3 km). Sin LOCATION ni ubicaciones negativas. geo_target_type_setting PRESENCE / PRESENCE.
- Geo después (13:37): único criterio PROXIMITY 2515016033213 (5 km). geo_target_type_setting sin cambios.
- Campaña: ENABLED, MAXIMIZE_CONVERSIONS, presupuesto 5,00 €/día (15847076822), solo Búsqueda de Google. Sin cambios.
- Grupos: los 9 anteriores conservan su estado; se añade 203489358632 ENABLED.
- Anuncios de 205054685932: 823524038054, 829901130225 y 829901158488 siguen ENABLED / APPROVED.
- Destinos, curl -L con UA de iPhone, 13:37:
  - https://dublinersmadrid.es/wednesday-1-euro-shots-madrid/ → 200, index,follow, 0 localo.site. Título «Wednesday Erasmus & international night near Puerta del Sol | Dubliners Madrid». «student» solo aparece en la URL del enlace `/international-students-pub-madrid/`, no en texto visible.
  - https://dublinersmadrid.es/es/miercoles-chupitos-1-euro/ → 200, index,follow, 0 localo.site. Título «Noche Erasmus e internacional del miércoles junto a Puerta del Sol | Dubliners Madrid».
- Copias de trabajo en el box: `/workspace/dubliners-ads-chupitos-2026-12-16/` (ANTES.md, DESPUES.md, GEO-ANTES.json/.md, GEO-DESPUES.json/.md, REVERSION.md).

## Causa
- El anuncio no entró en el grupo principal porque Google limita a 3 los RSA activos por grupo y «Irish Pub · Sol · Near Me» ya tenía 3.
- A las 13:31 las páginas de destino aún decían «student night» / «noche de estudiantes»; un agente de Cursor las retituló después (PR #226), y a las 13:37 ya no hay ese texto visible.

## Mecanismo de reversión (jueves 17 dic 2026, 02:00, hora de Madrid) — NO EJECUTADO
1. Pausar el grupo 203489358632 (arrastra el RSA 834789164110 y las 13 keywords).
2. RSA de chupitos en el grupo principal: no existe; nada que pausar salvo que se cree antes.
3. Geo: crear primero la PROXIMITY de 3 km original (dirección «Calle de Espoz y Mina, 7, 28012 Madrid», radio 3 KILOMETERS; tendrá un ID nuevo), comprobar que da radio 3 y punto 40415765 / -3702122, y después quitar la 2515016033213.
4. Sitelink 448721217497: caduca solo por su end date 2026-12-16; comprobar el 17 dic que ya no es elegible.
5. «student night sol»: no se tocó, no hay nada que revertir.

Operaciones exactas en `/workspace/dubliners-ads-chupitos-2026-12-16/REVERSION.md`:
```json
{"customer_id":"5133152884","operations":[{"resource":"ad_group","update":{"resourceName":"customers/5133152884/adGroups/203489358632","status":"PAUSED"},"update_mask":"status"}]}
```
```json
{"customer_id":"5133152884","operations":[{"resource":"campaign_criterion","create":{"campaign":"customers/5133152884/campaigns/24216839645","proximity":{"radius":3,"radiusUnits":"KILOMETERS","address":{"streetAddress":"Calle de Espoz y Mina, 7, 28012 Madrid"}}}}]}
```
```json
{"customer_id":"5133152884","operations":[{"resource":"campaign_criterion","remove":"customers/5133152884/campaignCriteria/24216839645~2515016033213"}]}
```

No se ha tocado presupuesto, pujas, redes, programación, estado de la campaña, otros anuncios, negativas, recomendaciones ni otras campañas. La geo solo cambió por la ampliación autorizada de las 13:30.
