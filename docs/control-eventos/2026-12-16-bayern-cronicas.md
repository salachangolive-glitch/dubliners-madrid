# Control de eventos — 16 dic 2026 · Fase 2 Bayern: crónicas de las páginas de la afición del Bayern

Repo: `salachangolive-glitch/dubliners-madrid`. Alcance: las 58 páginas `.astro` bajo `src/pages` con «bayern» en la ruta (`find src/pages -ipath '*bayern*'`): `/bayern-fans-madrid/` y subpáginas EN, `/de/bayern-fans-madrid/` y subpáginas DE, `/es/donde-ver-atletico-bayern-madrid/`, `/bayern-basketball-fans-madrid/` y subpáginas EN, `/de/bayern-basketball-fans-madrid/` y subpáginas DE, `/es/aficionados-bayern-baloncesto-madrid/` y subpáginas ES.
Misma URL, canonical, hreflang e `index,follow` en todas. Sin noindex, sin redirecciones, sin borrar páginas.
No tocado: Google Ads, portada `/` y `/es/`, `/whats-on/`, `/es/partidos/` (corregidas hoy en PR #228), `.github/workflows` y el cron. Tampoco `scripts/agenda-today.test.mjs`.

## Qué falló

Las páginas de la afición del Bayern seguían presentando como próximos partidos ya jugados:
- Atlético–Bayern (Champions League, martes 3 nov 2026, 21:00).
- Real Madrid–FC Bayern München (EuroLeague, martes 15 dic 2026, 20:45), terminado el 15 dic por la noche.

En vivo, el 16 dic a las 10:02 (hora de Madrid), los títulos seguían en presente o en futuro («Bayern Basketball Fans in Madrid: Meeting Point, 15 Dec», «Arriving Monday?…», «…LIVE…»). Los textos usaban «tonight», «today», «tomorrow», «preview», «mañana», «morgen», «LIVE», etc. Además, 4 páginas llevaban un `SportsEvent` con `EventScheduled` ya caducado: `/bayern-basketball-fans-madrid/`, `/de/bayern-basketball-fans-madrid/`, `/es/aficionados-bayern-baloncesto-madrid/` y `/bayern-fans-madrid/`.

## Quién y cuándo

| Cuándo (hora de Madrid) | Quién | Qué |
| --- | --- | --- |
| 15 dic 2026, 08:13 | DG | Ordena la fase 2: pasar a crónica las páginas de la afición del Bayern ya jugadas. |
| 16 dic 2026, 08:08 | DG | Autoriza hacer la fase 2 con la CLI de `gh`, porque los agentes cloud de Cursor no están en el plan. |
| 16 dic 2026, ~10:05 | DG / comprobación previa | Lectura de la API de Google Ads 5133152884 (solo lectura). |
| 16 dic 2026, 10:02 en adelante | Dubliners | Con la CLI de `gh`, por encargo del DG: captura el ANTES, pasa las 58 páginas a crónica, quita Bayern de la allowlist, compila, prueba, registra, abre PR, fusiona, despliega y verifica en vivo con curl. |

## Comprobación previa de Google Ads (solo lectura, 16 dic 2026 ~10:05)

En la cuenta 5133152884, ningún anuncio, keyword ni sitelink **activo** de Dubliners apunta a páginas del Bayern. El único sitelink a una página del Bayern de Dubliners es el asset 444616925735 → `https://dublinersmadrid.es/de/bayern-basketball-fans-madrid/`. Está enlazado solo en la campaña «Bayern Treffpunkt Madrid 2026-12», que está PAUSED/ENDED. No se ha tocado Google Ads.

## Evidencia ANTES (en vivo, 16 dic 2026 10:02 Madrid, curl con UA de iPhone y `?nc=1797411757`)

Las 58 URL dan 200, `index,follow`, canonical = la propia URL, GA4 `G-FRDF0849P3` presente, 0 `localo.site` y sin meta refresh. `EventScheduled` aparece 1 vez en cada una de las 4 páginas citadas arriba y 0 en las demás. HTML guardado en `/workspace/bayern-cronicas-2026-12-16/antes/`.

| URL | HTTP | title | EventScheduled | robots | canonical | GA4 | localo.site |
| --- | --- | --- | --- | --- | --- | --- | --- |
| /bayern-basketball-fans-madrid/ | 200 | Bayern Basketball Fans in Madrid: Meeting Point, 15 Dec \| Dubliners | 1 | index,follow | /bayern-basketball-fans-madrid/ | sí | 0 |
| /bayern-basketball-fans-madrid/after-the-game-back-to-sol/ | 200 | After the game: back to Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/after-the-game-back-to-sol/ | sí | 0 |
| /bayern-basketball-fans-madrid/arriving-monday-first-evening-near-sol/ | 200 | Arriving Monday? Your first evening in Madrid near Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/arriving-monday-first-evening-near-sol/ | sí | 0 |
| /bayern-basketball-fans-madrid/arriving-on-matchday-airport-to-sol/ | 200 | Arriving on match day: from Barajas airport to Sol before 20:45 \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/arriving-on-matchday-airport-to-sol/ | sí | 0 |
| /bayern-basketball-fans-madrid/bayern-fans-pre-game-meeting-point-sol/ | 200 | Bayern Fans Pre-Game Meeting Point at Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/bayern-fans-pre-game-meeting-point-sol/ | sí | 0 |
| /bayern-basketball-fans-madrid/euroleague-preview-real-madrid-bayern/ | 200 | EuroLeague preview: Real Madrid v Bayern — what’s at stake, LIVE by Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/euroleague-preview-real-madrid-bayern/ | sí | 0 |
| /bayern-basketball-fans-madrid/madrid-weekend-before-the-game/ | 200 | Arriving early? Your Madrid weekend before Real Madrid v Bayern \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/madrid-weekend-before-the-game/ | sí | 0 |
| /bayern-basketball-fans-madrid/matchday-madrid-december-plan/ | 200 | Matchday in Madrid in December: a Tuesday plan around Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/matchday-madrid-december-plan/ | sí | 0 |
| /bayern-basketball-fans-madrid/matchday-tomorrow-tuesday-from-sol/ | 200 | Matchday tomorrow: Tuesday hour by hour from Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/matchday-tomorrow-tuesday-from-sol/ | sí | 0 |
| /bayern-basketball-fans-madrid/no-ticket-watch-live-near-sol/ | 200 | No ticket? Watch Real Madrid–Bayern LIVE near Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/no-ticket-watch-live-near-sol/ | sí | 0 |
| /bayern-basketball-fans-madrid/sol-to-movistar-arena-public-transport/ | 200 | From Sol to the Movistar Arena on public transport \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/sol-to-movistar-arena-public-transport/ | sí | 0 |
| /bayern-basketball-fans-madrid/wednesday-last-morning-near-sol/ | 200 | Staying Wednesday? Last morning near Sol before you head home \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/wednesday-last-morning-near-sol/ | sí | 0 |
| /bayern-basketball-fans-madrid/what-to-know-before-the-game/ | 200 | Bayern Fans Madrid Kneipe: Monday 14 December Night \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/what-to-know-before-the-game/ | sí | 0 |
| /bayern-fans-madrid/ | 200 | Bayern Fans in Madrid: Where to Watch Atlético v Bayern \| Dubliners | 1 | index,follow | /bayern-fans-madrid/ | sí | 0 |
| /bayern-fans-madrid/arriving-in-madrid/ | 200 | Arriving in Madrid: Bayern Fans, Start at Sol \| Dubliners | 0 | index,follow | /bayern-fans-madrid/arriving-in-madrid/ | sí | 0 |
| /bayern-fans-madrid/football-weekend/ | 200 | Arrived Early? Bayern v Dortmund & the Weekend LIVE near Sol \| Dubliners | 0 | index,follow | /bayern-fans-madrid/football-weekend/ | sí | 0 |
| /bayern-fans-madrid/halloween-before-the-match/ | 200 | Halloween in Madrid with Bayern Fans: Der Klassiker, then Costumes \| Dubliners | 0 | index,follow | /bayern-fans-madrid/halloween-before-the-match/ | sí | 0 |
| /bayern-fans-madrid/match-day-live/ | 200 | Match Day: Atlético v Bayern Today, 21:00 LIVE near Sol \| Dubliners | 0 | index,follow | /bayern-fans-madrid/match-day-live/ | sí | 0 |
| /bayern-fans-madrid/match-day-plan/ | 200 | Atlético v Bayern: One Week to Go, Your Match-Day Plan \| Dubliners | 0 | index,follow | /bayern-fans-madrid/match-day-plan/ | sí | 0 |
| /bayern-fans-madrid/practical-tips/ | 200 | 5 Tips for Your Madrid Trip: Atlético v Bayern, 3 Nov \| Dubliners | 0 | index,follow | /bayern-fans-madrid/practical-tips/ | sí | 0 |
| /bayern-fans-madrid/rivalry-history/ | 200 | Atlético v Bayern: 1974, 2016 and Now 3 November \| Dubliners | 0 | index,follow | /bayern-fans-madrid/rivalry-history/ | sí | 0 |
| /bayern-fans-madrid/screens-and-food/ | 200 | Atlético v Bayern on Our Screens + Food Near Sol \| Dubliners | 0 | index,follow | /bayern-fans-madrid/screens-and-food/ | sí | 0 |
| /bayern-fans-madrid/where-to-watch-atletico-bayern/ | 200 | Where to Watch Atlético v Bayern in Madrid: Meeting Point by Sol \| Dubliners | 0 | index,follow | /bayern-fans-madrid/where-to-watch-atletico-bayern/ | sí | 0 |
| /de/bayern-basketball-fans-madrid/ | 200 | Bayern-Basketball-Fans in Madrid: Treffpunkt, 15. Dez. \| Dubliners | 1 | index,follow | /de/bayern-basketball-fans-madrid/ | sí | 0 |
| /de/bayern-basketball-fans-madrid/ankunft-am-montag-erster-abend-an-der-sol/ | 200 | Ankunft am Montag? Euer erster Abend an der Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/ankunft-am-montag-erster-abend-an-der-sol/ | sí | 0 |
| /de/bayern-basketball-fans-madrid/ankunft-am-spieltag-vom-flughafen-zur-sol/ | 200 | Ankunft am Spieltag: vom Flughafen zur Sol vor 20:45 \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/ankunft-am-spieltag-vom-flughafen-zur-sol/ | sí | 0 |
| /de/bayern-basketball-fans-madrid/euroleague-vorschau-real-madrid-bayern/ | 200 | EuroLeague-Vorschau: Real Madrid gegen Bayern, LIVE an der Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/euroleague-vorschau-real-madrid-bayern/ | sí | 0 |
| /de/bayern-basketball-fans-madrid/kein-ticket-live-nahe-sol/ | 200 | Kein Ticket? Real Madrid gegen Bayern live nahe der Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/kein-ticket-live-nahe-sol/ | sí | 0 |
| /de/bayern-basketball-fans-madrid/mittwoch-letzter-vormittag-an-der-sol/ | 200 | Bleibt ihr am Mittwoch? Letzter Vormittag an der Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/mittwoch-letzter-vormittag-an-der-sol/ | sí | 0 |
| /de/bayern-basketball-fans-madrid/morgen-ist-spieltag-dienstag-ab-sol/ | 200 | Morgen ist Spieltag: Dienstag Stunde für Stunde von der Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/morgen-ist-spieltag-dienstag-ab-sol/ | sí | 0 |
| /de/bayern-basketball-fans-madrid/nach-dem-spiel-zurueck-nach-sol/ | 200 | Nach dem Spiel: zurück zur Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/nach-dem-spiel-zurueck-nach-sol/ | sí | 0 |
| /de/bayern-basketball-fans-madrid/spieltag-in-madrid-im-dezember/ | 200 | Spieltag in Madrid im Dezember: Dienstagsplan rund um die Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/spieltag-in-madrid-im-dezember/ | sí | 0 |
| /de/bayern-basketball-fans-madrid/von-der-sol-zur-movistar-arena/ | 200 | Von der Sol zur Movistar Arena mit öffentlichen Verkehrsmitteln \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/von-der-sol-zur-movistar-arena/ | sí | 0 |
| /de/bayern-basketball-fans-madrid/vor-dem-spiel-wochenende-in-madrid/ | 200 | Kommt ihr früher? Wochenende in Madrid vor Real Madrid gegen Bayern \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/vor-dem-spiel-wochenende-in-madrid/ | sí | 0 |
| /de/bayern-basketball-fans-madrid/was-ihr-vor-dem-spiel-wissen-muesst/ | 200 | Bayern Fans Madrid Kneipe: Montagabend, 14. Dezember \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/was-ihr-vor-dem-spiel-wissen-muesst/ | sí | 0 |
| /de/bayern-fans-madrid/ | 200 | Bayern-Fans in Madrid: Atlético–Bayern LIVE an der Puerta del Sol \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/ | sí | 0 |
| /de/bayern-fans-madrid/ankunft-in-madrid/ | 200 | Ankunft in Madrid: Bayern-Fans, euer Startpunkt an der Sol \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/ankunft-in-madrid/ | sí | 0 |
| /de/bayern-fans-madrid/atletico-bayern-wo-schauen/ | 200 | Atlético–Bayern: Wo schauen in Madrid? Treffpunkt an der Sol \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/atletico-bayern-wo-schauen/ | sí | 0 |
| /de/bayern-fans-madrid/duell-geschichte/ | 200 | Atlético–Bayern: 1974, 2016 und jetzt der 3. November \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/duell-geschichte/ | sí | 0 |
| /de/bayern-fans-madrid/fussball-wochenende/ | 200 | Früh angereist? Bayern–Dortmund & das Wochenende LIVE an der Sol \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/fussball-wochenende/ | sí | 0 |
| /de/bayern-fans-madrid/halloween-vor-dem-spiel/ | 200 | Halloween in Madrid mit Bayern-Fans: erst der Klassiker, dann Kostüme \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/halloween-vor-dem-spiel/ | sí | 0 |
| /de/bayern-fans-madrid/leinwand-und-essen/ | 200 | Atlético–Bayern auf unseren Bildschirmen + Essen an der Sol \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/leinwand-und-essen/ | sí | 0 |
| /de/bayern-fans-madrid/praktische-tipps/ | 200 | 5 Tipps für euren Madrid-Trip: Atlético–Bayern, 3. Nov. \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/praktische-tipps/ | sí | 0 |
| /de/bayern-fans-madrid/spieltag-live/ | 200 | Spieltag: Atlético–Bayern heute, 21:00 Uhr LIVE an der Sol \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/spieltag-live/ | sí | 0 |
| /de/bayern-fans-madrid/spieltag-plan/ | 200 | Atlético–Bayern: Noch eine Woche – euer Spieltag-Plan \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/spieltag-plan/ | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/ | 200 | Aficionados del Bayern de baloncesto en Madrid: punto de encuentro, 15 dic \| Dubliners | 1 | index,follow | /es/aficionados-bayern-baloncesto-madrid/ | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/de-sol-al-movistar-arena/ | 200 | De Sol al Movistar Arena en transporte público \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/de-sol-al-movistar-arena/ | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/despues-del-partido-de-vuelta-a-sol/ | 200 | Después del partido: de vuelta a Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/despues-del-partido-de-vuelta-a-sol/ | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/dia-de-partido-madrid-diciembre/ | 200 | Día de partido en Madrid en diciembre: plan de martes alrededor de Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/dia-de-partido-madrid-diciembre/ | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/fin-de-semana-en-madrid-antes-del-partido/ | 200 | ¿Llegas antes? Fin de semana en Madrid antes del Real Madrid–Bayern \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/fin-de-semana-en-madrid-antes-del-partido/ | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/llegas-el-dia-del-partido-del-aeropuerto-a-sol/ | 200 | ¿Llegas el día del partido? Del aeropuerto a Sol antes de las 20:45 \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/llegas-el-dia-del-partido-del-aeropuerto-a-sol/ | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/llegas-el-lunes-primera-tarde-junto-a-sol/ | 200 | ¿Llegas el lunes? Tu primera tarde junto a Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/llegas-el-lunes-primera-tarde-junto-a-sol/ | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/manana-dia-de-partido-martes-desde-sol/ | 200 | Mañana, día de partido: el martes hora a hora desde Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/manana-dia-de-partido-martes-desde-sol/ | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/miercoles-ultima-manana-junto-a-sol/ | 200 | ¿Te quedas el miércoles? Última mañana junto a Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/miercoles-ultima-manana-junto-a-sol/ | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/previa-euroleague-real-madrid-bayern/ | 200 | Previa EuroLeague: Real Madrid–Bayern, qué hay en juego y en directo junto a Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/previa-euroleague-real-madrid-bayern/ | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/punto-de-encuentro-bayern-baloncesto-sol/ | 200 | Punto de encuentro Bayern baloncesto en Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/punto-de-encuentro-bayern-baloncesto-sol/ | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/sin-entrada-en-directo-junto-a-sol/ | 200 | ¿Sin entrada? Real Madrid–Bayern en directo junto a Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/sin-entrada-en-directo-junto-a-sol/ | sí | 0 |
| /es/donde-ver-atletico-bayern-madrid/ | 200 | Dónde ver el Atlético–Bayern en Madrid: junto a Sol \| Dubliners | 0 | index,follow | /es/donde-ver-atletico-bayern-madrid/ | sí | 0 |

## Corrección

- **Title, meta description, og/twitter, H1 y entradilla en pasado** en las 58 páginas: EN «Played:», DE «Gespielt:», ES «Ya se jugó:». El `headline` del `Article` del JSON-LD pasa a ser el nuevo H1. og y twitter toman el title y la description de la página.
- **Cuerpo y enlaces** reescritos en pasado donde presentaban el partido como próximo o vigente («tonight», «today», «tomorrow», «preview», «LIVE», «mañana», «morgen», «Vorschau», «Previa», «Noch eine Woche», etc.), incluidas las preguntas y respuestas del FAQ visible y del FAQPage, y los textos de los enlaces entre idiomas. No se ha añadido ningún marcador: el repo no tiene un resultado verificado del Atlético–Bayern del 3 nov ni del RM–Bayern de baloncesto del 15 dic. Los marcadores históricos de 1974 y 2016 de las páginas de rivalidad se mantienen tal cual.
- **JSON-LD:** se elimina el nodo `SportsEvent` de las 4 páginas que lo tenían (`extraJsonLd={[faqLd]}`). Se elimina en vez de dejarlo sin `EventScheduled` porque, si se recibiera un evento pasado, `BaseLayout` pondría el aviso automático y el prefijo «Played:». En las páginas DE eso saldría en inglés, porque `looksChronicled` no reconoce «Gespielt» y el aviso solo tiene versión EN/ES.
- **Enlace discreto:** componente `ChronicleCta` (el mismo del 15 dic) en las 58 páginas, justo después de la entradilla: «Get directions» / «Request information» (→ `/contact/#request-information`) y «What’s next at the pub: What’s On» / «Lo próximo en el pub: Partidos». Se añade la variante DE: «Route zu uns» / «Informationen anfordern» y «Was als Nächstes im Pub läuft: What’s On (auf Englisch).». La salida EN/ES del componente no cambia.

## Causa

1. Las páginas se escribieron como guías previas al partido y no se pasaron a crónica cuando terminó cada partido.
2. Las páginas del Bayern estaban en la allowlist de `scripts/lib/past-event-jsonld.mjs` «hasta la fase 2»: `isPastEventJsonLdAllowlisted()` devolvía true para cualquier ruta con «bayern» (`isBayernPath`). Por eso `filterLiveExtraJsonLd` no quitaba su `SportsEvent` caducado y `check-stale-event-scheduled` no lo revisaba.

## Mecanismo

- En `scripts/lib/past-event-jsonld.mjs`, `isPastEventJsonLdAllowlisted()` ya solo consulta `PAST_EVENT_JSONLD_ALLOWLIST`: las 9 rutas de PSV, Viking y Žalgiris (EN/ES/nl/no/lt), sin cambios. `isBayernPath` sigue definida pero ya no da allowlist; `rg` confirma que no se usa en ningún otro sitio.
- Efecto: si una página del Bayern vuelve a recibir por `extraJsonLd` un `Event`/`SportsEvent` pasado, se descarta en la compilación. Si un `EventScheduled` caducado llega a `dist` por otra vía, `scripts/check-stale-event-scheduled.mjs` (dentro de `npm run build`) hace fallar el build.
- Comentarios actualizados en la lib y en `scripts/check-stale-event-scheduled.mjs`.
- Tests de `scripts/past-event-jsonld.test.mjs`: «keeps Bayern basketball until phase 2» pasa a «drops past Bayern basketball SportsEvent since phase 2». Se añade «drops past Bayern football SportsEvent since phase 2». «allowlists Žalgiris LT and Bayern ES» pasa a «allowlists PSV, Viking and Žalgiris, but no longer Bayern (phase 2)»: las 9 rutas PSV/Viking/Žalgiris siguen `true` y 8 rutas Bayern (fútbol y baloncesto, EN/DE/ES) pasan a `false`.

### Prueba del mecanismo (local, 16 dic 2026 ~10:11)

- Se añade a mano un `<script type="application/ld+json">` con un `SportsEvent` «TEST stale» (`startDate` 2026-12-15T20:45+01:00, `EventScheduled`, con organizer) en `/de/bayern-basketball-fans-madrid/`:
  - Con la lib nueva: `npm run build` **falla** (exit 1): «Stale EventScheduled JSON-LD … de/bayern-basketball-fans-madrid/index.html: TEST stale».
  - Con la lib de `main` (Bayern en la allowlist): el build pasa (exit 0).
- Si el evento se reintroduce por `extraJsonLd`, con la lib nueva se descarta en la compilación. En ese caso `BaseLayout` añadiría el aviso de crónica y el prefijo «Played:».
- Después se restauran la página y la lib; no queda nada de «TEST» en `dist`.

## Build y tests

- `npm run build` en `main` antes de empezar: OK (las 4 comprobaciones). `npm test`: 48/48.
- `npm run build` tras el cambio: OK. Salida: «Event JSON-LD organizer check OK», «Event end-date check OK», «Stale EventScheduled check OK», «check-week-summary-stale: OK».
- `npm test` (`node --experimental-strip-types --test scripts/*.test.mjs`): 48/48, 0 fallos.
- `dist/` de las 58 páginas: 0 `EventScheduled`, `index,follow`, sin meta refresh, GA4 presente, 0 `localo.site`, `ChronicleCta` presente, title, description y entradilla empiezan por «Played:» / «Gespielt:» / «Ya se jugó:». canonical y hreflang son idénticos al `dist` compilado desde `main`.
- El resto de páginas de `dist/` es idéntico byte a byte al `dist` de `main`: no hay cambios fuera del alcance.
- Normas de texto: ninguna palabra prohibida en las líneas añadidas (oficial/official, best, mejor, proyector/projector/Beamer, aforo, reservas/walk in/book, marcas o precios de cerveza, localo.site, bares ajenos).

## DESPUÉS (en vivo, 16 dic 2026 10:16 Madrid, curl con UA de iPhone y `?nc=1797412563`)

Despliegue: `./scripts/deploy-gh-pages.sh` publicó `main` `04faa29d7870dab934e97970316209bdaebf583a` en `gh-pages` `c1af72d37d7203bf79db35af7455c5193bd2867b` (last-modified `Wed, 16 Dec 2026 09:15:34 GMT` = 10:15 Madrid). HTML guardado en `/workspace/bayern-cronicas-2026-12-16/despues/`.

Resultado: las 58 URL dan 200, `index,follow`, canonical y hreflang iguales que ANTES, GA4 `G-FRDF0849P3` presente, 0 `localo.site`, 0 `EventScheduled`, sin meta refresh, title en pasado y `ChronicleCta` presente en las 58.

| URL | HTTP | title | EventScheduled | robots | canonical | hreflang | GA4 | localo.site |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| /bayern-basketball-fans-madrid/ | 200 | Played: Bayern Basketball Fans in Madrid — Meeting Point, 15 Dec \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/ (= antes) | igual | sí | 0 |
| /bayern-basketball-fans-madrid/after-the-game-back-to-sol/ | 200 | Played: After the game — back to Sol, Real Madrid v Bayern 15 Dec \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/after-the-game-back-to-sol/ (= antes) | igual | sí | 0 |
| /bayern-basketball-fans-madrid/arriving-monday-first-evening-near-sol/ | 200 | Played: Arriving on Monday — first evening in Madrid near Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/arriving-monday-first-evening-near-sol/ (= antes) | igual | sí | 0 |
| /bayern-basketball-fans-madrid/arriving-on-matchday-airport-to-sol/ | 200 | Played: Arriving on match day — from Barajas airport to Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/arriving-on-matchday-airport-to-sol/ (= antes) | igual | sí | 0 |
| /bayern-basketball-fans-madrid/bayern-fans-pre-game-meeting-point-sol/ | 200 | Played: Bayern Fans Pre-Game Meeting Point at Sol, 15 Dec \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/bayern-fans-pre-game-meeting-point-sol/ (= antes) | igual | sí | 0 |
| /bayern-basketball-fans-madrid/euroleague-preview-real-madrid-bayern/ | 200 | Played: EuroLeague — Real Madrid v Bayern, what was at stake, shown by Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/euroleague-preview-real-madrid-bayern/ (= antes) | igual | sí | 0 |
| /bayern-basketball-fans-madrid/madrid-weekend-before-the-game/ | 200 | Played: The Madrid weekend before Real Madrid v Bayern, near Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/madrid-weekend-before-the-game/ (= antes) | igual | sí | 0 |
| /bayern-basketball-fans-madrid/matchday-madrid-december-plan/ | 200 | Played: Matchday in Madrid in December — a Tuesday plan around Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/matchday-madrid-december-plan/ (= antes) | igual | sí | 0 |
| /bayern-basketball-fans-madrid/matchday-tomorrow-tuesday-from-sol/ | 200 | Played: Matchday, Tuesday 15 Dec — hour by hour from Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/matchday-tomorrow-tuesday-from-sol/ (= antes) | igual | sí | 0 |
| /bayern-basketball-fans-madrid/no-ticket-watch-live-near-sol/ | 200 | Played: No ticket? Real Madrid–Bayern was shown near Sol \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/no-ticket-watch-live-near-sol/ (= antes) | igual | sí | 0 |
| /bayern-basketball-fans-madrid/sol-to-movistar-arena-public-transport/ | 200 | Played: From Sol to the Movistar Arena on public transport \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/sol-to-movistar-arena-public-transport/ (= antes) | igual | sí | 0 |
| /bayern-basketball-fans-madrid/wednesday-last-morning-near-sol/ | 200 | Played: Staying Wednesday — last morning near Sol before heading home \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/wednesday-last-morning-near-sol/ (= antes) | igual | sí | 0 |
| /bayern-basketball-fans-madrid/what-to-know-before-the-game/ | 200 | Played: Bayern Fans Madrid Kneipe — Monday 14 December Night \| Dubliners | 0 | index,follow | /bayern-basketball-fans-madrid/what-to-know-before-the-game/ (= antes) | igual | sí | 0 |
| /bayern-fans-madrid/ | 200 | Played: Bayern Fans in Madrid — Atlético v Bayern, 3 Nov, shown by Sol \| Dubliners | 0 | index,follow | /bayern-fans-madrid/ (= antes) | igual | sí | 0 |
| /bayern-fans-madrid/arriving-in-madrid/ | 200 | Played: Arriving in Madrid — Bayern Fans, Start at Sol \| Dubliners | 0 | index,follow | /bayern-fans-madrid/arriving-in-madrid/ (= antes) | igual | sí | 0 |
| /bayern-fans-madrid/football-weekend/ | 200 | Played: The Weekend before Atlético v Bayern — Bayern v Dortmund shown near Sol \| Dubliners | 0 | index,follow | /bayern-fans-madrid/football-weekend/ (= antes) | igual | sí | 0 |
| /bayern-fans-madrid/halloween-before-the-match/ | 200 | Played: Halloween in Madrid with Bayern Fans — Der Klassiker, then Costumes \| Dubliners | 0 | index,follow | /bayern-fans-madrid/halloween-before-the-match/ (= antes) | igual | sí | 0 |
| /bayern-fans-madrid/match-day-live/ | 200 | Played: Match Day — Atlético v Bayern, 3 Nov, 21:00, shown near Sol \| Dubliners | 0 | index,follow | /bayern-fans-madrid/match-day-live/ (= antes) | igual | sí | 0 |
| /bayern-fans-madrid/match-day-plan/ | 200 | Played: Atlético v Bayern — the Match-Day Plan, 3 Nov \| Dubliners | 0 | index,follow | /bayern-fans-madrid/match-day-plan/ (= antes) | igual | sí | 0 |
| /bayern-fans-madrid/practical-tips/ | 200 | Played: 5 Tips for the Madrid Trip — Atlético v Bayern, 3 Nov \| Dubliners | 0 | index,follow | /bayern-fans-madrid/practical-tips/ (= antes) | igual | sí | 0 |
| /bayern-fans-madrid/rivalry-history/ | 200 | Played: Atlético v Bayern — 1974, 2016 and 3 November \| Dubliners | 0 | index,follow | /bayern-fans-madrid/rivalry-history/ (= antes) | igual | sí | 0 |
| /bayern-fans-madrid/screens-and-food/ | 200 | Played: Atlético v Bayern on Our Screens + Food Near Sol \| Dubliners | 0 | index,follow | /bayern-fans-madrid/screens-and-food/ (= antes) | igual | sí | 0 |
| /bayern-fans-madrid/where-to-watch-atletico-bayern/ | 200 | Played: Where Atlético v Bayern Was Shown in Madrid — Meeting Point by Sol \| Dubliners | 0 | index,follow | /bayern-fans-madrid/where-to-watch-atletico-bayern/ (= antes) | igual | sí | 0 |
| /de/bayern-basketball-fans-madrid/ | 200 | Gespielt: Bayern-Basketball-Fans in Madrid — Treffpunkt, 15. Dez. \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/ (= antes) | igual | sí | 0 |
| /de/bayern-basketball-fans-madrid/ankunft-am-montag-erster-abend-an-der-sol/ | 200 | Gespielt: Ankunft am Montag — erster Abend an der Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/ankunft-am-montag-erster-abend-an-der-sol/ (= antes) | igual | sí | 0 |
| /de/bayern-basketball-fans-madrid/ankunft-am-spieltag-vom-flughafen-zur-sol/ | 200 | Gespielt: Ankunft am Spieltag — vom Flughafen zur Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/ankunft-am-spieltag-vom-flughafen-zur-sol/ (= antes) | igual | sí | 0 |
| /de/bayern-basketball-fans-madrid/euroleague-vorschau-real-madrid-bayern/ | 200 | Gespielt: EuroLeague — Real Madrid gegen Bayern, was auf dem Spiel stand, an der Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/euroleague-vorschau-real-madrid-bayern/ (= antes) | igual | sí | 0 |
| /de/bayern-basketball-fans-madrid/kein-ticket-live-nahe-sol/ | 200 | Gespielt: Kein Ticket? Real Madrid gegen Bayern lief nahe der Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/kein-ticket-live-nahe-sol/ (= antes) | igual | sí | 0 |
| /de/bayern-basketball-fans-madrid/mittwoch-letzter-vormittag-an-der-sol/ | 200 | Gespielt: Am Mittwoch geblieben — letzter Vormittag an der Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/mittwoch-letzter-vormittag-an-der-sol/ (= antes) | igual | sí | 0 |
| /de/bayern-basketball-fans-madrid/morgen-ist-spieltag-dienstag-ab-sol/ | 200 | Gespielt: Spieltag, Dienstag 15. Dez. — Stunde für Stunde von der Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/morgen-ist-spieltag-dienstag-ab-sol/ (= antes) | igual | sí | 0 |
| /de/bayern-basketball-fans-madrid/nach-dem-spiel-zurueck-nach-sol/ | 200 | Gespielt: Nach dem Spiel — zurück zur Sol, Real Madrid gegen Bayern 15. Dez. \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/nach-dem-spiel-zurueck-nach-sol/ (= antes) | igual | sí | 0 |
| /de/bayern-basketball-fans-madrid/spieltag-in-madrid-im-dezember/ | 200 | Gespielt: Spieltag in Madrid im Dezember — Dienstagsplan rund um die Sol \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/spieltag-in-madrid-im-dezember/ (= antes) | igual | sí | 0 |
| /de/bayern-basketball-fans-madrid/von-der-sol-zur-movistar-arena/ | 200 | Gespielt: Von der Sol zur Movistar Arena mit öffentlichen Verkehrsmitteln \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/von-der-sol-zur-movistar-arena/ (= antes) | igual | sí | 0 |
| /de/bayern-basketball-fans-madrid/vor-dem-spiel-wochenende-in-madrid/ | 200 | Gespielt: Das Wochenende in Madrid vor Real Madrid gegen Bayern \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/vor-dem-spiel-wochenende-in-madrid/ (= antes) | igual | sí | 0 |
| /de/bayern-basketball-fans-madrid/was-ihr-vor-dem-spiel-wissen-muesst/ | 200 | Gespielt: Bayern Fans Madrid Kneipe — Montagabend, 14. Dezember \| Dubliners | 0 | index,follow | /de/bayern-basketball-fans-madrid/was-ihr-vor-dem-spiel-wissen-muesst/ (= antes) | igual | sí | 0 |
| /de/bayern-fans-madrid/ | 200 | Gespielt: Bayern-Fans in Madrid — Atlético–Bayern, 3. Nov., an der Puerta del Sol \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/ (= antes) | igual | sí | 0 |
| /de/bayern-fans-madrid/ankunft-in-madrid/ | 200 | Gespielt: Ankunft in Madrid — Bayern-Fans, Startpunkt an der Sol \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/ankunft-in-madrid/ (= antes) | igual | sí | 0 |
| /de/bayern-fans-madrid/atletico-bayern-wo-schauen/ | 200 | Gespielt: Atlético–Bayern — wo es in Madrid lief, Treffpunkt an der Sol \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/atletico-bayern-wo-schauen/ (= antes) | igual | sí | 0 |
| /de/bayern-fans-madrid/duell-geschichte/ | 200 | Gespielt: Atlético–Bayern — 1974, 2016 und der 3. November \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/duell-geschichte/ (= antes) | igual | sí | 0 |
| /de/bayern-fans-madrid/fussball-wochenende/ | 200 | Gespielt: Das Wochenende vor Atlético–Bayern — Bayern–Dortmund an der Sol \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/fussball-wochenende/ (= antes) | igual | sí | 0 |
| /de/bayern-fans-madrid/halloween-vor-dem-spiel/ | 200 | Gespielt: Halloween in Madrid mit Bayern-Fans — erst der Klassiker, dann Kostüme \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/halloween-vor-dem-spiel/ (= antes) | igual | sí | 0 |
| /de/bayern-fans-madrid/leinwand-und-essen/ | 200 | Gespielt: Atlético–Bayern auf unseren Bildschirmen + Essen an der Sol \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/leinwand-und-essen/ (= antes) | igual | sí | 0 |
| /de/bayern-fans-madrid/praktische-tipps/ | 200 | Gespielt: 5 Tipps für den Madrid-Trip — Atlético–Bayern, 3. Nov. \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/praktische-tipps/ (= antes) | igual | sí | 0 |
| /de/bayern-fans-madrid/spieltag-live/ | 200 | Gespielt: Spieltag — Atlético–Bayern, 3. Nov., 21:00 Uhr an der Sol \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/spieltag-live/ (= antes) | igual | sí | 0 |
| /de/bayern-fans-madrid/spieltag-plan/ | 200 | Gespielt: Atlético–Bayern — der Spieltag-Plan, 3. November \| Dubliners | 0 | index,follow | /de/bayern-fans-madrid/spieltag-plan/ (= antes) | igual | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/ | 200 | Ya se jugó: Aficionados del Bayern de baloncesto en Madrid — punto de encuentro, 15 dic \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/ (= antes) | igual | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/de-sol-al-movistar-arena/ | 200 | Ya se jugó: De Sol al Movistar Arena en transporte público \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/de-sol-al-movistar-arena/ (= antes) | igual | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/despues-del-partido-de-vuelta-a-sol/ | 200 | Ya se jugó: Después del partido — de vuelta a Sol, Real Madrid–Bayern 15 dic \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/despues-del-partido-de-vuelta-a-sol/ (= antes) | igual | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/dia-de-partido-madrid-diciembre/ | 200 | Ya se jugó: Día de partido en Madrid en diciembre — plan de martes alrededor de Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/dia-de-partido-madrid-diciembre/ (= antes) | igual | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/fin-de-semana-en-madrid-antes-del-partido/ | 200 | Ya se jugó: El fin de semana en Madrid antes del Real Madrid–Bayern \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/fin-de-semana-en-madrid-antes-del-partido/ (= antes) | igual | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/llegas-el-dia-del-partido-del-aeropuerto-a-sol/ | 200 | Ya se jugó: Llegar el día del partido — del aeropuerto a Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/llegas-el-dia-del-partido-del-aeropuerto-a-sol/ (= antes) | igual | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/llegas-el-lunes-primera-tarde-junto-a-sol/ | 200 | Ya se jugó: Llegar el lunes — primera tarde junto a Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/llegas-el-lunes-primera-tarde-junto-a-sol/ (= antes) | igual | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/manana-dia-de-partido-martes-desde-sol/ | 200 | Ya se jugó: Día de partido, martes 15 dic — hora a hora desde Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/manana-dia-de-partido-martes-desde-sol/ (= antes) | igual | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/miercoles-ultima-manana-junto-a-sol/ | 200 | Ya se jugó: Quedarse el miércoles — última mañana junto a Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/miercoles-ultima-manana-junto-a-sol/ (= antes) | igual | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/previa-euroleague-real-madrid-bayern/ | 200 | Ya se jugó: EuroLeague, Real Madrid–Bayern — qué había en juego, junto a Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/previa-euroleague-real-madrid-bayern/ (= antes) | igual | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/punto-de-encuentro-bayern-baloncesto-sol/ | 200 | Ya se jugó: Punto de encuentro Bayern baloncesto en Sol, 15 dic \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/punto-de-encuentro-bayern-baloncesto-sol/ (= antes) | igual | sí | 0 |
| /es/aficionados-bayern-baloncesto-madrid/sin-entrada-en-directo-junto-a-sol/ | 200 | Ya se jugó: Sin entrada — Real Madrid–Bayern se vio junto a Sol \| Dubliners | 0 | index,follow | /es/aficionados-bayern-baloncesto-madrid/sin-entrada-en-directo-junto-a-sol/ (= antes) | igual | sí | 0 |
| /es/donde-ver-atletico-bayern-madrid/ | 200 | Ya se jugó: Dónde se vio el Atlético–Bayern en Madrid, junto a Sol \| Dubliners | 0 | index,follow | /es/donde-ver-atletico-bayern-madrid/ (= antes) | igual | sí | 0 |

### Páginas de referencia (en vivo, antes y después del despliegue)

| URL | HTTP | title | EventScheduled | robots | HTML idéntico antes/después |
| --- | --- | --- | --- | --- | --- |
| / | 200 | Irish Pub Madrid, less than a minute from Sol — Dubliners | 0 | index,follow | sí |
| /es/ | 200 | Pub irlandés Madrid, a menos de un minuto de Sol — Dubliners | 0 | index,follow | sí |
| /whats-on/ | 200 | What's On: live sport at an Irish pub & sports bar near Sol | 15 (agenda futura, sin Bayern) | index,follow | sí |
| /es/partidos/ | 200 | Partidos: deporte en directo en un pub irlandés y bar deportivo cerca de Sol | 15 (agenda futura, sin Bayern) | index,follow | sí |
| /psv-fans-madrid/ | 200 | PSV Fans in Madrid: Real Madrid v PSV, 24 Nov \| Dubliners | 1 (PSV sigue en la allowlist) | index,follow | sí |
| /es/aficionados-psv-madrid/ | 200 | Aficionados del PSV en Madrid: Real Madrid–PSV \| Dubliners | 1 (PSV sigue en la allowlist) | index,follow | sí |

«Bayern» aparece 0 veces en las cuatro páginas de portada/agenda. PSV conserva lo que tenía (su `SportsEvent` con `EventScheduled`, permitido por la allowlist).

## PR / SHA

- PR #230: https://github.com/salachangolive-glitch/dubliners-madrid/pull/230 — commit `a97f5f52`, merge en `main` `04faa29d7870dab934e97970316209bdaebf583a`.
- Despliegue: `gh-pages` `c1af72d37d7203bf79db35af7455c5193bd2867b`.
- Este registro con los SHA del despliegue y la verificación LIVE va en un PR aparte, como #229.
