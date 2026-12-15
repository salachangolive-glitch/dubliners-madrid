# Control de eventos — 16 December 2026 (Noche de Chupitos / Shots Night)

Promo of **Wednesday 16 December 2026** Shots Night on dublinersmadrid.es. Audience: Erasmus, Americans and travellers in Madrid. Alcohol-ad copy: no `students` / `estudiantes` in the new featured block or new date line; shots landings retitled Erasmus & international night.

- **Who:** owner via DG 15 Dec 13:29 (Cursor cloud agent).
- **When:** 15 December 2026, Europe/Madrid (CET). Logged under the event date 16 Dec.
- **Repo:** `salachangolive-glitch/dubliners-madrid`.
- **URLs (unchanged Ads destinations):** `/wednesday-1-euro-shots-madrid/` · `/es/miercoles-chupitos-1-euro/`.

Evidence UA: `Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1` with `?nc=<unix>`.

---

## What

1. Featured bilingual block on `/`, `/es/`, `/whats-on/`, `/es/partidos/` (EN copy on EN pages, ES on ES). Compact card **after** H1 + lead so the H1 is not pushed down on mobile. Site colours: dark green (`--bg-elev` / `#1a2218`), gold (`--accent-2` / `#c9a227`), cream (`--text` / `#f3efe6`).
2. Hide at **Thursday 17 December 2026 02:00 Europe/Madrid** = `2026-12-17T02:00:00+01:00` = `2026-12-17T01:00:00Z` = **`data-show-until-ms="1797469200000"`**. Client: existing `FixtureAntiStale`. Build: `isShotsNight16DecLive(buildNow())` omits the HTML so a rebuild after 02:00 does not render it. `check-event-end-dates` (incl. What’s On / Partidos dist) and `check-stale-event-scheduled` must pass.
3. Shots pages: secondary next-Wednesday line (not the H1) with auto date + same Thursday-02:00 hide. After expiry the next rebuild shows the following Wednesday.
4. DG follow-up: on the two Ads landings, replace every `student night` / `noche de estudiantes` (title, meta, OG via title+description, H2, body). H1 stays `Wednesday · €1 SHOTS` / `MIÉRCOLES · CHUPITOS A 1 €` (no student wording). Visible **18+** / **+18** on the badge at the top. Paths unchanged.

### Featured copy (new)

| Lang | Text |
| --- | --- |
| EN | Wednesday 16 December: Shots Night at Dubliners, by Puerta del Sol. Erasmus, Americans and travellers in Madrid, this is your midweek night out in the centre. 18+. Button → `/wednesday-1-euro-shots-madrid/` |
| ES | Miércoles 16 de diciembre: Noche de Chupitos en Dubliners, junto a Puerta del Sol. Erasmus, americanos y viajeros en Madrid: tu noche de mitad de semana en el centro. +18. Button → `/es/miercoles-chupitos-1-euro/` |

No prices, beer brands, reservations/booking, phone, capacity, official, best/mejor, TV channels, or heavy-drinking claims in **new** text. CTA on shots pages remains Request information / Pedir información → `/contact/#request-information`. GA4 `G-FRDF0849P3` unchanged. No localo.site.

---

## End mechanism

| Layer | What |
| --- | --- |
| (a) Build | `SHOTS_NIGHT_16_DEC_UNTIL_MS = 1797469200000`. `HomeShotsNight16Dec` returns null when `buildNow() >=` that instant (`AGENDA_NOW` on deploy). |
| (b) Client | `data-show-until-ms="1797469200000"` on the featured `<section>`; `FixtureAntiStale` hides/removes the node when `now >=` that ms. |
| (c) Shots date line | `nextWednesdayShotsNight()` labels this Wednesday until Thu 02:00, then the next Wednesday. Each occurrence has its own `data-show-until-ms`. |
| (d) Checks | `npm run build` → `check-event-jsonld` + `check-event-end-dates` + `check-stale-event-scheduled`. Dist homepages + What’s On / Partidos must not keep a past `data-show-until-ms`. |

Verified locally with `AGENDA_NOW=2026-12-17T02:00:00+01:00`: count=0 `shots-night-16dec` and count=0 `1797469200000` on the four promo pages and both shots pages; both checks OK.

---

## PR / SHA

| | |
| --- | --- |
| PR | [#226](https://github.com/salachangolive-glitch/dubliners-madrid/pull/226) (merged) |
| Merge SHA | `c4c635900c9f7fa6d1cd6598aec2ad0747098045` |
| `data-show-until-ms` | **1797469200000** (`2026-12-17T02:00:00+01:00`) |
| Deploy | `./scripts/deploy-gh-pages.sh` from that SHA (`AGENDA_NOW=2026-12-15T13:36:39+01:00`) |

---

## LIVE curl QA

UA: iPhone Safari 17. `?nc=1797338248`. 15 Dec 2026 ~13:37 Europe/Madrid.

| URL | HTTP | robots | GA4 | localo.site | featured `data-show-until-ms=1797469200000` | notes |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 200 | index,follow | G-FRDF0849P3 | 0 | yes (after H1) | EN copy; 18+ |
| `/es/` | 200 | index,follow | G-FRDF0849P3 | 0 | yes (after H1) | ES copy; +18 |
| `/whats-on/` | 200 | index,follow | G-FRDF0849P3 | 0 | yes (after H1) | EN copy |
| `/es/partidos/` | 200 | index,follow | G-FRDF0849P3 | 0 | yes (after H1) | ES copy |
| `/wednesday-1-euro-shots-madrid/` | 200 | index,follow | G-FRDF0849P3 | 0 | date line yes | title/OG Erasmus & international night; badge `Every Wednesday · 18+`; `student night` = 0 |
| `/es/miercoles-chupitos-1-euro/` | 200 | index,follow | G-FRDF0849P3 | 0 | date line yes | title/OG Noche Erasmus e internacional; badge `Todos los miércoles · +18`; `noche de estudiantes` = 0 |

H1 is still above the featured card on all four promo pages (block_index > h1_index). New featured copy has 0 `students` / `estudiantes`, 0 prices, 0 localo.site. CTA Request information / Pedir información unchanged.

Shots landings: 0 `student night` / `noche de estudiantes` in title, meta, OG, H1, H2, body. Remaining `student` / `estudiantes` strings are **only** existing hub hrefs to `/international-students-pub-madrid/` (EN, ×2) and `/es/estudiantes-internacionales/` (ES, ×2) — Ads landing URLs themselves unchanged; those slugs were left as existing links (not student-night wording).
