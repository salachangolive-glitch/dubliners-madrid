# Registro de agenda · Dubliners Madrid

Log of weekly LIVE sports board publishes (`src/data/fixtures.ts` → `/whats-on/`, `/es/partidos/`, homepage EN/ES).

| Fecha (Madrid) | Semana en pantalla | PR | Merge (main) | gh-pages | QA LIVE |
|---|---|---|---|---|---|
| 13 Dec 2026 | Mon 14–Sun 20 Dec 2026 · highlights RM–Bayern Tue 15 20:45, Barça–Real Sociedad Sat 19 21:00, Deportivo–RM Sun 20 21:00 · no NFL/NBA/darts/Mon 21 | [#192](https://github.com/salachangolive-glitch/dubliners-madrid/pull/192) | `ca6764be3006fb600dcb1d6d75ee78b9cc5d4ba1` | `ab96669648af4783ff0f2c9962af86605ce1078e` | Curl iPhone UA + `?nc=$RANDOM` + `Cache-Control: no-cache`: `/`, `/es/`, `/whats-on/`, `/es/partidos/` HTTP 200, `robots=index,follow`, GA4 `G-FRDF0849P3`, 0 `localo.site`, 0 banned (oficial/official, best/mejor, proyector/projector/Beamer, aforo, reservas/booking, walk-in, orden de llegada, Movistar, DAZN, La 1, TV3, por confirmar). Spot-check OK: Mon 14 Espanyol–Celta, Tue 15 RM–Bayern 20:45, Sat 19 Barcelona–Real Sociedad 21:00, Sun 20 Deportivo–Real Madrid 21:00. 0 “Tue 8” / “mar 8”. H1s unchanged. |
