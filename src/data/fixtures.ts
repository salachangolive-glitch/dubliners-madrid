/**
 * Kick-offs Europe/Madrid. Curated commercially important fixtures only.
 * confirmedOnScreens = Radar Confirmed + kick-off inside opening hours (src/data/hours.ts).
 * Not a TV-rights inference on its own. Owner permanent 8 Oct 2026: Dubliners has
 * DAZN + Movistar + Premier Sports.
 * - Rows with dateKey < 2026-10-13 (incl. Mon 12 Levante–Sevilla + Coventry–Newcastle) RETIRED 13 Oct (morning block).
 * - Tue 13 UCL J2 rows (Atlético–Man Utd, Galatasaray–Barcelona, Arsenal–Lille, Villarreal–Napoli) RETIRED 14 Oct (morning block).
 * - Wed 14 UCL J2 rows (LASK–Liverpool, Feyenoord–Como, Roma–Real Madrid, Man City–PSG, Betis–Porto, Aston Villa–Fenerbahçe) RETIRED 15 Oct (morning block).
 * - Thu 15 UEL/UECL rows (Craiova–Getafe, Brighton–Žalgiris, USG–Real Sociedad, Celta–Juventus, Lyon–Crystal Palace, Torreense–Sunderland, Bournemouth–Sturm Graz, Benfica–Celtic, Marseille–Olympiacos) RETIRED 16 Oct (morning block).
 * - UCL J2 Wed 14 LASK–Liverpool 18:45, Roma–Real Madrid, Man City–PSG, Betis–Porto,
 *   Aston Villa–Fenerbahçe 21:00 (Movistar Liga de Campeones; Roma–RM movistarplus.es ficha).
 * - UEL J2 Thu 15 USG–Real Sociedad 18:45, Celta–Juventus 21:00 (movistarplus.es fichas 11 Oct).
 * - Conference: Thu 15 Craiova–Getafe 18:45; Thu 22 Getafe–Lugano 18:45 (M+ LDC).
 * - LaLiga J9 Fri 16 Deportivo–Levante 21:00 (LALIGA TV M+ — corrected 13 Oct per movistar.es guide), Sat 17 Espanyol–Atlético 14:00 DAZN,
 *   Betis–Barcelona 18:30 DAZN, Valencia–Athletic 21:00 M+, Sun 18 Real Madrid–Sevilla 21:00 M+,
 *   Mon 19 Getafe–Rayo 21:00 DAZN.
 * (continued log)
 * - Premier MW7 times premierleague.com/en/news/4688862; channel DAZN (all Premier League in
 *   Spain on DAZN): Sat 17 Everton–Chelsea 13:30, Brentford–Liverpool 16:00, Man City–Ipswich
 *   16:00, Newcastle–Villa 18:30; Sun 18 Leeds–Man Utd 15:00, Forest–Arsenal 17:30;
 *   Mon 19 Tottenham–Coventry 21:00 (Radar 2026-10-12-profundo Confirmed, DAZN) ADDED 12 Oct.
 * - UCL: Wed 21 Real Madrid–Leipzig 21:00 Movistar Plus+.
 * - 17 Oct: LaLiga J10 (23–26 Oct, laliga.com: UTC times → Madrid, CEST until 25 Oct 03:00 then CET) and Copa del Rey R1
 *   (27–29 Oct, rfef.es «hora peninsular», 56 ties) ADDED per owner rule (all matches inside opening hours). Source Radar
 *   2026-10-17-j10-copa. Channel only «DAZN» / «Movistar LALIGA»; Thu 29 Copa rows NO channel (pending).
 * - 17 Oct (morning block): Premier League MW8 ADDED (premierleague.com/en/news/4688862 + 4705445: Liverpool–Brighton moved to
 *   Sun 25 14:00 GMT, confirmed liverpoolfc.com): Sat 24 Villa–Man City 13:30, Arsenal–Everton 16:00, Chelsea–Spurs 18:30 (BST+1);
 *   Sun 25 Palace–Newcastle, Liverpool–Brighton, Man Utd–Bournemouth 15:00 (GMT+1 = CET). Channel DAZN (as MW7).
 * - 17 Oct: NFL Week 7 Sun 25 Oct ADDED — owner confirmed via DG 16 Oct Dubliners shows 14:30, 18:00, 21:05, 21:25 slots.
 *   nfl.com/schedules/2026/by-week/week-7 UTC 13:30Z/17:00Z/20:05Z/20:25Z → CET (UTC+1, Madrid already on winter time).
 *   SNF Chiefs–Seahawks 01:20 Mon and MNF Cowboys–Eagles 01:15 Tue OMITTED (not confirmed; would run past close 02:00).
 * - 17 Oct (DG decision): URC Leinster–Munster Sat 24 Oct 19:00 Madrid (18:00 IST, avivastadium.ie + RTÉ/Sky), NO channel.
 * - 24 Oct (morning): Fri 23 rows (Ipswich–Forest, Alavés–Málaga, 4 URC/Premiership, Bulls–Bucks) + 01:00 Sat 24 NBA (5) RETIRED.
 * - 21 Oct (morning): Tue 20 rows (UCL J3 Tue, NBA, Deep Purple) + 01:00 Wed 21 NBA/NHL RETIRED.
 * - 20 Oct (morning): Mon 19 Getafe–Rayo, Tottenham–Coventry + NHL 01:00 Tue 20 (Ducks–Rangers, Avalanche–Flyers) RETIRED.
 * - 18 Oct: rows dateKey <= 2026-10-17 RETIRED (morning). NFL Sun 18 Oct (nfl.com 2026 week 6, ET+6 → CEST; Away vs Home like other NFL rows) ADDED,
 *   11 games, no channel; Cowboys at Packers 02:20 Mon EXCLUDED (Sunday close 02:00).
 * - 18 Oct (DG P1, Radar 2026-10-18-escocia): watch-with-other-fans rows, NO channel: Bulls–Ulster 24/10 13:45, Motherwell–Hearts 25/10 15:00,
 *   Stormers–Ulster + Rangers–Aberdeen (Premier Sports Cup SF) + Munster–Sharks 31/10, Hearts–Hibernian (SF) + Liverpool–Arsenal 1/11.
 *   Sources: spfl.co.uk, rangers.co.uk, ulster.rugby, munsterrugby.ie/sharksrugby.co.za, premierleague.com. Celtic–Celta note added.
 *   Sky-only / no-TV Scottish games NOT listed (Celtic–Hearts, Hibernian–Celtic, Hearts–Rangers, Falkirk–Celtic, Rangers–St Johnstone).
 * - 18 Oct: NFL Sun 1 Nov (nfl.com 2026 week 8 + ESPN UTC; US EST from 1 Nov → ET+6): 8 games 19:00, Chargers–Rams 22:05,
 *   Chiefs–Broncos + Patriots–Dolphins 22:25. No international game that week. Eagles at Commanders SNF 02:20 Mon EXCLUDED (Sun close 02:00).
 * - 18 Oct audit 19–25 Oct: + UCL MD3 (4 missing), UEL (12), UECL (17, no channel) from match.uefa.com; + Premier MW8 (4 missing);
 *   + URC R4 (6) + Premiership Rugby R4 (5); + F1 US GP quali/race; + NFL SNF Mon 26 01:20; + MLB World Series G1/G2 (02:00 Fri/Sat night);
 *   + NBA (ESPN API, nba.com cross-check) and NHL (api-web.nhle.com) games starting inside opening hours.
 * - 18 Oct fixes: movistarplus.es guide confirms M+ Liga de Campeones for the 4 new UCL rows and 11/12 new UEL rows;
 *   Plzeň–Levski not in the guide -> channel removed. Ospreys–Dragons 19:00 UK (ospreysrugby.com + dragonsrfc.wales) = 20:00 Madrid.
 *   MLB WS G1/G2 8:00 PM ET confirmed on mlb.com/postseason.
 * - 18 Oct (morning block): + Premier Sun 18 Bournemouth–Sunderland + Brighton–Palace 14:00 BST = 15:00 Madrid (premierleague.com/en/news/4688862,
 *   moved to Sunday for UEL); + MLB ALCS G5 Rays at Guardians 21:08Z = 23:08 (statsapi.mlb.com); + NHL CBJ at MIN 22:00Z = 00:00 Mon
 *   (Sunday night, inside 01:00 cut-off; api-web.nhle.com). CAR at CGY 02:00 and ALCS G6 02:08 Tue EXCLUDED (cut-off).
 * - 18 Oct DG cut-off rule: a match must start ≥1 h before that night's close (Sun–Thu 02:00, Fri–Sat 02:30; 00:00–05:59
 *   belongs to the previous night) -> removed later starts (incl. MLB WS G1/G2 and NFL SNF Mon 26 01:20).
 *   + M+ Liga de Campeones channels on 6 UECL rows (movistarplus.es guide).
 * - OMIT (Tentative / not verified):  *   URC 23–24 Oct except Leinster–Munster, NFL London Game Pass, NFL Sun 18, NCAA, UCL J3
 *   20–21 Oct (except RM–Leipzig), low-demand Premier/LaLiga rows, NBA.
 * - NFL Week 9 Sun 8 Nov (nfl.com/schedules/2026/by-week/week-9, ET+6h): owner confirmed via DG 13 Oct
 *   all Sunday NFL games live. Bucs–Bears 02:20 Mon OMITTED (after Sunday close 02:00).
 * - Owner permanent 13 Oct (via DG): ALL sport is live (UCL, UEL, UECL incl.); RedZone confirmed by owner via DG 13 Oct for Sun 8 Nov (from 19:00, within hours).
 * - 4 Nov (morning): Rennes–Olympiacos (was Thu 5 18:45) REMOVED: Radar UEFA JSON (evidencia-2026-11-02/profunda/uefa-14.json) gives Wed 4 16:30 → mismatch, flagged to DG.
 * - 5 Nov (morning): Wed 4 rows RETIRED (9 UCL MD4 + EuroLeague RM–Panathinaikos).
 * - 4 Nov (morning): Tue 3 rows (9 UCL MD4 incl. Atlético–Bayern) RETIRED. Wed 4 (9 UCL) + Thu 5 Getafe–Brighton 21:00 re-checked vs Radar horarios-oficiales-2026-11-04-05 (UEFA API): OK.
 * - 3 Nov (morning): Mon 2 rows (Newcastle–Everton, Deportivo–Osasuna) RETIRED. Wed 4 UCL (9) + Thu 5 Getafe–Brighton 21:00 re-checked vs Radar horarios-oficiales-2026-11-04-05 (UEFA API): OK.
 * - 2 Nov (morning): FA Cup R1 (7 rows, 6–8 Nov, thefa.com TV picks via Radar agenda-semana-2026-11-02, CONFIRMADA) ADDED, no channel.
 * - 2 Nov (morning): 63 played rows Sat 31 Oct / Sun 1 Nov (incl. NFL week 8, Liverpool–Arsenal, Hearts–Hibernian) RETIRED.
 * - 15 Oct: Brighton–Kauno Žalgiris 21:00 Madrid RETIRED 16 Oct (morning block).
 * - Fri 16 LaLiga Deportivo–Levante RETIRED 17 Oct (DG P0). Weekend 17–18 Oct times re-verified 17 Oct: laliga.com broadcast table (J9) + premierleague.com/en/news/4688862 (BST+1 = Madrid).
 * - Getafe–Brighton Thu 5 Nov 21:00 (Getafe CF official site via DG; UEFA fixture list). Fontaines D.C. kind:event.
 * - 13 Oct Radar ligero (movistar.es official guides): UCL J2–J3 + UEL J2–J3 = «Movistar Liga de Campeones»
 *   (no dial); LaLiga J9 channels LALIGA TV M+ / DAZN LALIGA; added missing rows. LaLiga J10 channel PENDING.
 * - 15 Oct: Bournemouth–Sturm Graz corrected 18:45 → 21:00 (uefa.com MD2 briefing: 21:00 CET unless stated; SK Sturm site 21:00; BBC 20:00 UK).
 * - 19 Oct (DG 12:32): UCL MD4 3–4 Nov ADDED from match.uefa.com (competitionId=1, seasonYear=2027; UTC → CET, Madrid UTC+1):
 *   18 matches, NO channel (movistarplus.es guide for 3–4 Nov not published yet). Atlético–Bayern (Estadio Metropolitano)
 *   = watch with other fans + link /de/bayern-fans-madrid/. + Mon 2 Nov Premier MW9 Newcastle–Everton 20:00 GMT
 *   (premierleague.com API) and LaLiga J11 Deportivo–Osasuna 20:00 UTC (laliga.com resultados/2026-27/jornada-11), both 21:00, NO channel.
 * - 19 Oct (DG): + LaLiga J11 30 Oct–1 Nov (laliga.com resultados/2026-27/jornada-11, UTC → CET); + UEL (18) and UECL (17) Thu 5 Nov
 *   (match.uefa.com competitionId 14 / 2019); + Premier MW9 31 Oct and MW10 6–8 Nov (premierleague.com API, GMT+1);
 *   + URC R5 (glasgowwarriors.org, cardiffrugby.wales, scarlets.wales, dragonsrfc.wales, connachtrugby.ie + BBC), Premiership R5
 *   (leicestertigers.com, exeterchiefs.co.uk, salesharks.com), Nations Championship R4 (nationschampionshiprugby.com, scottishrugby.org,
 *   englandrugby.com). NO channel (Movistar Plus+ guide published only to 25 Oct; DAZN guide not verified).
 * - 19 Oct (DG 14:21): + LaLiga J12 6–8 Nov (laliga.com resultados/2026-27/jornada-12); + Top 14 J8/J9 31 Oct–8 Nov (top14.lnr.fr, French time = Madrid);
 *   + WXV USA–England 30 Oct 22:15 and South Africa–Ireland 31 Oct 14:00, + Nations Cup Spain–Uruguay 7 Nov 16:00 (World Rugby match API, UTC+1).
 * 29 Oct (DG, Radar DU4): Ireland–Argentina 6 Nov 21:10 note «Irish rugby Friday night» (irishrugby.ie 20:10 Irish time).
 *   NZ–France 07:10 and Japan–Wales 08:00 (31 Oct) EXCLUDED (before 12:00 opening). NO channel.
 * - 19 Oct (DG 14:35): + Sat 31 Oct Saracens–Newcastle 16:00, Northampton–Gloucester 18:30 (Premiership), Benetton–Edinburgh 16:00 (URC):
 *   World Rugby match API (15:00Z / 17:30Z / 15:00Z → +1). NO channel.
 * - 23 Oct (morning): Thu 22 rows (UEL/UECL J3 incl. Getafe–Lugano, Fontaines D.C.) + 01:00 Fri 23 NBA/NHL RETIRED (43).
 * - 23 Oct (owner via DG 09:42): Halloween party at Dubliners Sat 31 Oct from 19:00 (costumes, decorations, music) ADDED as kind:'event'.
 *   Not in SportsEvent JSON-LD (filter = confirmed Premier/Champions only). approxDurationMin only keeps the row visible on the board.
 * - 25 Oct (AGENDA-26OCT-DUB, Radar agenda-semana-2026-10-26.md «PARTIDOS VERIFICADOS» only): Sat 24 + Sat-night (25 Oct <12:00) rows RETIRED;
 *   Copa del Rey R1 rows REMOVED except Sporting Hortaleza–Sevilla (Radar: rest NO VERIFICADO, ESPN only) → Movistar Plus+ (movistarplus.es ficha 4414084);
 *   channels from Radar on LaLiga J11 + Premier MW9; + EuroLeague Real Madrid–Fenerbahçe Thu 29 20:45 (EuroLeague feed); + NHL Fri 30 23:00, Sat 31 (6),
 *   Sun 1 (3) + Mon 2 00:00 (api-web.nhle.com); + F1 Mexico quali Sat 31 22:00 / race Sun 1 21:00 (formula1.com); + NFL RedZone Sun 1 from 19:00.
 *   EXCLUDED (cut-off ≥1 h before close): MNF Tue 27 01:15, TNF Fri 30 01:15, MLB World Series 01:00 (G3–G7), NHL starts ≥01:00, SNF Mon 2 02:20.
 *   Sat 31 = Halloween from 19:00 is the main event (DG 25 Oct 08:39): that day's matches are listed as screenings only, no separate promotion.
 * - 25 Oct (THANKSGIVING-DUB, Radar R-21 club websites): + Thu 26 Nov NFL Bears–Lions 19:00, Eagles–Cowboys 22:30 → /thanksgiving-madrid/.
 *   Chiefs–Bills Fri 27 02:20 EXCLUDED (Thu close 02:00).
 * - 25 Oct (DG, AGENDA-26OCT-DUB-RUGBY): 24 rugby/Premier Sports Cup rows 30 Oct–1 Nov re-verified on competition/club sites (log in
 *   /workspace/dubliners-agenda-2026-10-26/QA-2026-10-25.md), all unchanged. Harlequins–Saracens 25 Oct REMOVED (kick-off time not on a primary source).
 * Opening hours: see src/data/hours.ts (master source).
 * Screen claim ONLY when confirmedOnScreens === true. Never from TV-rights alone.
 * - 26 Oct (DG LUNES-26, visiting fans; Radar fichas 5 bis): + EuroLeague RM–Panathinaikos Wed 4 Nov 20:45, RM–Crvena Zvezda Thu 12 Nov 21:00,
 *   RM–Žalgiris Kaunas Wed 25 Nov 20:45 (movistararena.es); + Spain–Chile World Rugby Nations Cup Sat 14 Nov 17:00 (ferugby.es, Butarque);
 *   + UCL MD5 Atlético–Viking FK Wed 25 Nov 21:00 (UEFA API) → /viking-fans-madrid/. NO channel on new rows. Getafe–Brighton row linked to
 *   /brighton-fans-madrid/. Note: Radar's agenda said Crvena Zvezda and Panathinaikos were already listed — they were not (added now).
 * - 26 Oct (DG follow-up 16:11, AGENDA 27–28 Oct + 9–23 Nov; 80 rows, NO channel; per-row log in /workspace/dubliners-agenda-2026-10-26/FUENTES.md):
 *   Copa del Rey R1 Recreativo–Rayo, Trival Valderas–Leganés, Navalcarnero–Betis (rfef.es horarios, hora peninsular); EFL Cup R16 + DFB-Pokal R2
 *   (BBC Sport fixtures, UK +1, cross-checked ESPN); UWCL MD 28 Oct / 10–19 Nov (match.uefa.com competitionId=28, UTC+1); NBA (ESPN) / NHL
 *   (api-web.nhle.com) starts ≤00:30; Nations Championship 13–21 Nov + Spain–Samoa (World Rugby match API, UTC+1); NFL W10/W11 Sun 15/22 Nov
 *   (nfl.com by-week + ESPN; Patriots–Lions in Munich); Premier League 21–23 Nov (premierleague.com news 4725574, GMT+1); LaLiga J13 20–23 Nov
 *   (laliga.com horarios J13, UTC+1). EXCLUDED: NBA/NHL ≥01:00, SNF/TNF/MNF 02:15–02:20, other Copa ties (not selected), MLB (no season).
 * - 27 Oct (morning block): rows dateKey <= 2026-10-26 RETIRED (33 rows: Sun 25 + Mon 26 Oct, all played).
 * - 28 Oct (morning block): rows dateKey <= 2026-10-27 RETIRED (3 rows: Tue 27 Oct, all played).
 * - 28 Oct (DG, owner order, AUDITORIA agenda 29 Oct–8 Nov): + EFL Cup R16 Everton–Newcastle Thu 29 20:45 (evertonfc.com / newcastleunited.com 19:45 GMT);
 *   + F1 Mexico FP1 Fri 30 19:30 / FP2 23:00 (formula1.com timetable 12:30/16:00 local, UTC-6); + F1 São Paulo quali Sat 7 Nov 19:00 / race Sun 8 18:00
 *   (formula1.com 15:00/14:00 local, UTC-3); + Bundesliga MD8 Bayern–Dortmund Sat 31 18:30 CET (bundesliga.com, datencenter.dfb.de). NO channel.
 * - 29 Oct (morning block): rows dateKey <= 2026-10-28 + Wed-night rows 00:00–00:30 Thu 29 (NBA/NHL) RETIRED (19 rows, all played).
 * - 7 Nov (morning): Fri 6 rows RETIRED (5: Oxford City–Leicester, Everton–Coventry, Ireland–Argentina, Sevilla–Alavés, F1 FP2).
 * - 6 Nov (morning): Thu 5 rows RETIRED (35: Getafe–Brighton + UEL/UECL J3).
 * - 6 Nov (afternoon): Spain–Chile note — venue confirmed Estadio Ontime Butarque (Radar/FERugby).
 * - 9 Nov (agenda lock Mon 9–Sun 15): board for 10–15 Nov is the approved subset only. No broadcast without verified in-pub channel (owner 9 Nov). Removed Austria–Ireland; removed UWCL rows without channel; removed ATP Finals Sun 15. Channels: Spain–England La 1; Spain–Chile + Ireland–Fiji Movistar Plus; RM–Zvezda Movistar+ Baloncesto; Czechia–Spain La 1. NFL Sun 15 kept. Premier Sat 21 / Sun 22: Newcastle–Arsenal + Liverpool–United DAZN (Radar 9 Nov).
 * - 12 Nov (owner standing rule via DG 15:08): ALL sport events listed ≥7 days ahead, times from league/federation sources; channel NOT required (9 Nov no-channel exclusion annulled). 66 rows added 12–22 Nov.
 * - 26 Nov (morning block): played rows dateKey <= 2026-11-25 RETIRED (Radar 2026-11-26-ligero) except Ireland–Fiji + Ireland–South Africa (landing pages read them); added 2–12 Dec rows from Radar (FUENTES-PARTIDOS-COMPARTIDAS 24–26 Nov). All major sport LIVE incl. NFL + basketball (owner 26 Nov 11:13).
 * - 16 Nov (agenda lock Mon 16–Sun 22): board is the approved subset only. Played rows (dateKey ≤ 2026-11-15) RETIRED except Ireland–Fiji (landing). Removed ATP, NFL this week, F1, extra rugby / other UWCL / EuroLeague / MotoGP. RM Fem–Inter (Wed 18, 18:45, UWCL) published, no channel. Austria–Ireland not published. Channel DAZN only on Newcastle–Arsenal and Liverpool–United.
 * - 17 Nov (DG): UCL MD5 RM–PSV (Tue 24) + Atlético–Viking (Wed 25) on the fixture board through 25 Nov (not only Looking ahead). Mon 23 rows on board when in range.
 * - 22 Nov (agenda lock Mon 23–Sun 29): board through 29 Nov. Played 16–21 Nov football/UNL/UWCL RETIRED; Sat 21 rugby kept (landing + removable home block). Sun 22 leftover kept, DAZN stripped. Named UCL MD5 / UEL-UECL J5 / Premier / LaLiga / rugby 23–29 ADDED, NO channel. Thanksgiving NFL + RM–Žalgiris kept. Unnamed «resto» and Celtic (no opponent) not invented.
 * - 22 Nov (home/away, Nations Championship match centre API https://nationschampionshiprugby.com/api/match-centre/fixtures + HTML https://nationschampionshiprugby.com/en/match-centre/fixtures): FIJ–ITA Fri 16:40Z, IRE–AUS Fri 20:10Z, WAL–JPN Sat 13:10Z, ENG–NZL Sat 16:40Z, SCO–ARG Sun 13:10Z, RSA–FRA Sun 16:40Z. Madrid CET +1. Named rows restored; generic Sun 29 time-slot labels replaced. NO channel.
 * - 23 Nov (DG): home/away per laliga.com J14 (Radar): Levante–Racing (Fri 27) and Betis–Rayo (Sat 28). RM–Žalgiris: broadcast NOT confirmed →
 *   confirmedOnScreens false + «To be confirmed / por confirmar». Sat 21 rugby rows RETIRED (Ireland v South Africa kept, unlinked, as data for its archive page).
 *   Final written France v South Africa / Francia–Sudáfrica (owner rule).
 * - 26 Nov (DG): LaLiga J16 Sun 13 Dec — Atlético de Madrid–Valencia 14:00, Real Madrid–Osasuna 21:00 (LaLiga jornada 16;
 *   realmadrid.com 23 Nov 2026 + laliga.com; FUENTES-PARTIDOS-COMPARTIDAS.md not in agencia-digital-operaciones main/PR15).
 *   Thanksgiving NFL (nfl.com REG11): Thu 26 Bears–Lions 19:00, Eagles–Cowboys 22:30; Fri 27 02:20 Chiefs–Bills (Madrid). Thu games LIVE on board; Chiefs–Bills hideFromAgenda (kick-off after close 02:00, owner 26 Nov).
 * - 27 Nov (DG 09:45): MotoGP Valencia Tissot Sprint Sat 28 15:00 + GP race Sun 29 14:00 (motogp.com/en/news/2026/11/25/time-schedule-motul-grand-prix-of-valencia/1268060, Ricardo Tormo local = Madrid CET); F1 Qatar GP race Sun 29 17:00 (formula1.com/en/racing/2026/qatar Race startDate 16:00 UTC). NO channel. Board drop: agendaAt() via fixtureEndMs (MotoGP 120 min, F1 150 min); after Mon 30 dateKey < todayKey removes from upcoming.
 * - 25 Nov (owner via DG): Ads is football-only; other events go organic. + EuroLeague Real Madrid–FC Bayern Munich
 *   basketball Tue 15 Dec 20:45 Movistar Arena (feed E2026_166, 19:45Z, confirmedDate/Time; realmadrid.com match page).
 *   confirmedOnScreens true (owner 24 Nov 20:24). Meeting point + LIVE at Dubliners; links /bayern-basketball-fans-madrid/.
 * - 27 Nov (DG 12:06): Copa Libertadores final Palmeiras–Estudiantes de La Plata Sat 28 21:00 Madrid (17:00 Montevideo,
 *   Estadio Centenario; conmebol.com 25 Nov + afa.com.ar agenda). LIVE alongside Real Madrid–Alavés. 165 min covers extra
 *   time + penalties; board drop via fixtureEndMs. NO channel.
 * - 28 Nov (owner): UCLA–USC college football Sat 28 21:30 Madrid LIVE (uclabruins.com + usctrojans.com 2026 schedules:
 *   Sat Nov 28 12:30 PM PST, Rose Bowl, Pasadena). 225 min → ends ~01:15, before 02:00 close. NO channel.
 * - 30 Nov (morning block): played rows dateKey < 2026-11-30 RETIRED except Ireland–Fiji + Ireland–South Africa (landing pages read them). Added from Radar (FUENTES-PARTIDOS-COMPARTIDAS, SEMANA-2026-11-25, 2026-11-23-profundo): Athletic–Real Madrid Sun 6 Dec 16:15 (laliga.com J15); F1 Abu Dhabi Sun 6 Dec 14:00 (formula1.com 13:00Z). Other 2–15 Dec rows already on the board, verified against the same sources; left unchanged.
 * - 1 Dec (T59): LaLiga J23 Real Sociedad–Real Madrid brought forward to Wed 2 Dec 19:00 Madrid, Anoeta. LIVE on screens. NO channel. Not the Barça–Atlético 21:30 homepage block.
 * - 2 Dec (DG radar): Getafe–Inter Escaldes Thu 10 Dec 18:45 Coliseum (uefa.com MD5; laliga.com 17:45 noted) → /ca/getafe-escaldes-punt-trobada-coliseum/ + ES summary; + RM–Valencia Basket Thu 17 Dec 20:45 EuroLeague MD18 (euroleague.net) → meeting point URLs; home PIN LaLiga J16 + Munster + UECL.
 * - 2 Dec 2026: Men’s Six Nations 2027 (15 matches, 5 Feb–13 Mar) ADDED. Times verified
 *   2 Dec 2026 (Europe/Madrid); sources in the Six Nations 2027 Madrid brief / FIXTURES.md.
 *   All 15 LIVE on screens. Do not extend AGENDA_BOARD_THROUGH for these rows in this change.
 * - 6 Dec (weekly board Mon 7–Sun 13): published THIS WEEK’S LIVE SPORTS from Radar
 *   (laliga.com, match.uefa.com, euroleague feed, premierleague pulselive). All LIVE on screens.
 *   Highlights: Barcelona–Man City Tue 8 21:00; Arsenal–Real Madrid Wed 9 21:00 (top);
 *   PSV–Atlético Wed 9 21:00; Paris Basketball–RM Thu 10 20:45; Atlético–Valencia Sun 13 14:00;
 *   RM–Osasuna Sun 13 21:00. No NFL (outside hours / week 14), Copa, NBA, NHL, no new Champions Cup rugby.
 *   Played rows dateKey < 2026-12-06 RETIRED except Ireland–South Africa (landing pages read it).
 *   Champions Cup Leinster–Sale + Bristol–Munster Sat 12 left on the board. AGENDA_BOARD_THROUGH unchanged.
 * - 8 Dec (morning block): played 6 Dec (Abu Dhabi GP 14:00, Athletic–RM 16:15, Tottenham–Arsenal 17:30,
 *   Atlético–Betis 21:00) + Sevilla–Málaga Mon 7 21:00 RETIRED. Ireland–South Africa 21 Nov kept (landing pages).
 *   NFL Week 14 Sun 13 Dec ADDED from nfl.com/schedules/2026/by-week/week-14 (Radar 8 Dec, Madrid times):
 *   9 games 19:00, Raiders–Chargers 22:05, Seahawks–Giants + 49ers–Rams 22:25. LIVE on screens. NO channel.
 *   OMITTED (after close / start not ≥1 h before close): Patriots–Vikings 02:15 Fri 11 (Thu night),
 *   Packers–Bills 02:20 Mon 14, Jaguars–Steelers 02:15 Tue 15. AGENDA_BOARD_THROUGH unchanged (17 Dec).
 * - 9 Dec (DG): + EFL Cup (Carabao Cup) QF Manchester City–Bradford City Tue 15 21:00 and Liverpool–Bournemouth
 *   Wed 16 21:00 Madrid (efl.com QF schedule: 8pm UK = 20:00 GMT); + Copa del Rey R32 Real Ávila–Real Madrid
 *   Thu 17 21:00 Madrid (rfef.es dieciseisavos horarios + realmadrid.com 4 Dec 2026). LIVE on screens. NO channel.
 * - 9 Dec (evening): Barcelona–Man City Tue 8 21:00 hideFromAgenda (played); fan EN/ES pages stay indexable.
 * - 10 Dec (morning): Arsenal–RM + PSV–Atlético Wed 9 21:00 hideFromAgenda (played); fan Arsenal EN/ES stay indexable.
 * - 10 Dec (22:07 Ovidio): UCL MD6 home video/list off from 10 Dec 00:00; hideFromAgenda played MD6 (8–9 Dec) + Thu 10 18:45; Getafe band uses fixtureEndMs.
 * - 13 Dec (weekly board Mon 14–Sun 20): published THIS WEEK’S LIVE SPORTS from the
 *   verified list only (LaLiga, Copa del Rey R32, Premier, EuroLeague, Conference MD6).
 *   All listed LIVE on screens. Highlights: Real Madrid–Bayern Munich Tue 15 20:45
 *   (EuroLeague basketball, meeting point / Treffpunkt); Barcelona–Real Sociedad
 *   Sat 19 21:00; Deportivo–Real Madrid Sun 20 21:00. No NFL (outside hours / week 15
 *   unverified), NBA, darts, or Mon 21. Played rows dateKey 2026-12-08–13 hideFromAgenda
 *   except Ireland–South Africa (landing pages). EFL Cup QF (Man City–Bradford,
 *   Liverpool–Bournemouth) hideFromAgenda (not on this week’s list). Existing
 *   Real Ávila–RM, RM–Bayern, RM–Valencia Basket, Rayo Majadahonda–Osasuna kept.
 * - 17 Dec (daily 08:00): EN+ES LIVE pair Real Ávila–Real Madrid Thu 21:00 Copa (realmadrid.com 20:00Z);
 *   hideFromAgenda played Tue 15 Bayern + Zaragoza; drop Bayern home PIN.
 * - 18 Dec (daily 08:00): hideFromAgenda played Thu 17 Real Ávila–RM; EN+ES daily stays indexable.
 *   No new daily: Fri 18 has no board row; Sat–Sun highlights already on /live-sport-weekend-18-21-december-sol/.
 * - 19 Dec (daily 08:00): hideFromAgenda played Wed 16 Copa + Thu 17 Copa/Conference/EuroLeague RM–Valencia;
 *   no new EN+ES article (lookalike of weekend hub, college Sat 19, Christmas guides). Redeploy AGENDA_NOW Sat 19 08:00.
 * - 20 Dec (daily 08:00): hideFromAgenda all played Sat 19 (incl. NCAA meeting point + Liverpool–Tottenham);
 *   college EN+ES hubs stay indexable. Redeploy AGENDA_NOW Sun 20 08:00 — static HTML must not keep Sat names (curl).
 *   No new article; Rayo–Málaga / Getafe–Levante guides already live.
 * - 21 Dec (daily 08:00): hideFromAgenda all played Sun 20 (Rayo–Málaga, Getafe–Levante, Deportivo–RM, NFL slate);
 *   week summary Mon 21–Sun 27 (NFL Christmas + Boxing Day fixtures from board). Redeploy AGENDA_NOW Mon 21 08:00.
 *   No new article — Christmas / Boxing Day guides already live.
 * - 21 Dec (verified Boxing Day add): Sat 26 16:00 Premier LIVE — Everton–Sunderland, Fulham–Brighton,
 *   Ipswich–Brentford, Tottenham–Bournemouth; Sat 26 22:30 NFL Bengals–Colts LIVE. NO channel.
 *   Duration gates: football 120 min, NFL 210 min (fixtureEndMs). Weekend 18–21 Dec hubs expire
 *   2026-12-22T00:00:00+01:00 (data-show-until=2026-12-21); archive copy after that instant.
 * - 22 Dec (daily 08:00): + EuroLeague Virtus Bologna v Real Madrid Tue 22 20:30 Madrid → in-situ EN/ES
 *   (api-live.euroleague.net v2 …/games/185 E2026_185; realmadrid.com match page). Redeploy AGENDA_NOW Tue 22 08:00
 *   drops weekend 18–21 hub from home link hubs; Sun 20 rows stay hideFromAgenda (no Mon 21 board fixtures).
 * - 23 Dec (daily 08:00): hideFromAgenda played Tue 22 Virtus–RM; drop Virtus home PIN. EN+ES in-situ stay indexable.
 *   No new article (lookalike: Christmas week, NFL 25, Boxing Day 26, Nochebuena). Redeploy AGENDA_NOW Wed 23 08:00.
 * - 24 Dec (site + main): NFL Christmas home videoflyer; agenda NFL W17 + Jan EuroLeague/UEFA rows; Wed €1 hours fix.
 *   gh-pages build 24 Dec ~12:30 CET kept Nochebuena in static HTML until the 25 Dec Madrid-dated rebuild.
 * - 25 Dec (bloque mañana): Chiefs vs Chargers Sun 3 Jan 02:00 was hideFromAgenda (old ≥1 h before close). Reversed 27 Dec: Saturday night close 02:30, so 02:00 Sunday is inside hours (fixtureKickoffBeforeClose). Broncos vs Patriots Mon 4 Jan 02:20 stays off (Sunday close 02:00).
 * - 25 Dec (daily 08:00): Redeploy AGENDA_NOW Fri 25 08:00 — Nochebuena flyer, hours note and hub cards off EN+ES home
 *   and /whats-on/ + /es/partidos/ (Christmas Eve guides stay indexable). No new article (NFL 25 + Boxing Day 26 hubs).
 *   No extra hideFromAgenda at 08:00 (Virtus off 23 Dec; NFL Christmas games today). Plaza Mayor Ads landings skip expired note (main).
 * - 25 Dec (follow-up): LinkHub «Christmas week afternoon drinks» notes — drop Thu 24 / O'Connell copy on EN+ES home + agenda.
 * - 26 Dec (daily 08:00): hideFromAgenda played Fri 25 NFL Christmas (Packers–Bears, Bills–Broncos); drop Packers home PIN.
 *   NFL Christmas / Boxing Day hubs stay indexable. No new article (Boxing Day 26 + NFL 25 guides live). Redeploy AGENDA_NOW Sat 26 08:00.
 * - 27 Dec (daily 08:00): hideFromAgenda all played Sat 26 Boxing Day (Premier + Bengals–Colts); drop Hull home PIN.
 *   Boxing Day hub stays indexable. Sun 27 Premier/NFL on board. No new article (lookalike). Redeploy AGENDA_NOW Sun 27 08:00.
 * - 28 Dec (daily 08:00): hideFromAgenda all played Sun 27 (Premier inc. Palace–Arsenal + NFL Titans/Raiders, 49ers–Chiefs).
 *   Drop Mon 21–Sun 27 week-summary blocks at build. No new article (lookalike; MW18/Tue agenda + hubs live). Redeploy AGENDA_NOW Mon 28 08:00.
 * - 29 Dec (daily 08:00): Sun 27 rows already hideFromAgenda (28 Dec daily). No Mon 28 board fixtures; no Giants–Lions row on the board.
 *   Everton–Man City Tue 29 21:15 stays until finished. No new article (lookalike: MW18 hub, Dubai, Bordeaux R3). Redeploy AGENDA_NOW Tue 29 08:00.
 * - 30 Dec (daily 08:00): hideFromAgenda all played Tue 29 (MW18: Hull–Leeds, Spurs–Brighton, Everton–Man City + RM–Dubai Basketball).
 *   EN+ES home: no Everton–City banner/video/card (72h block + fixture cards); Dubai LinkHub off agenda. MW18 hub + Dubai guide stay indexable.
 *   Wed 30 MW18 slate on board. No new article (lookalike). Redeploy AGENDA_NOW Wed 30 08:00.
 * - 31 Dec (daily 08:00): hideFromAgenda all played Wed 30 MW18 (Coventry–Brentford through Ipswich–Chelsea).
 *   EN+ES home «Sports this week» + fixture cards off Wed 30 rows; /whats-on/ + /es/partidos/ refreshed.
 *   MW18 hub stays indexable. NYE guide already on home — no second Nochevieja article. Redeploy AGENDA_NOW Thu 31 08:00.
 * - 1 Jan (daily 08:00): Wed 30 rows stay hideFromAgenda on main (same as open PR #299; not merged). Leeds–Everton Fri 1 21:00
 *   on EN+ES home and agenda; MW19–20 board through AGENDA_BOARD_THROUGH. NYE promo off listings → open PR #303 (not merged here).
 *   No new article (lookalike: Leeds–Everton on agenda + NYE guides). Redeploy AGENDA_NOW Fri 1 08:00.
 * - 25 Dec (T−20): EuroLeague RM–Anadolu Efes Thu 14 Jan 2027 20:45 →
 *   /anadolu-efes-fans-madrid/ (EN only). Rechecked 24–25 Dec 2026: api-live.euroleague.net
 *   game E2026_224, confirmedHour=true; movistararena.es/programacion/ 14 ENE 2027 20:45h.
 *   Round 23, MAD vs EFS, MOVISTAR ARENA. LinkHub endsAt 2027-01-15T00:00:00+01:00
 *   (fixtureEndMs hides the row after tip-off + 120 min).
 * - 31 Dec (T−14): EuroLeague RM–Anadolu Efes watch LIVE near Sol →
 *   /real-madrid-anadolu-efes-watch-madrid-sol/ (EN only). Rechecked 31 Dec 2026:
 *   api-live.euroleague.net E2026_224 localDate 2027-01-14T20:45:00, utc 19:45Z,
 *   confirmedDate+confirmedHour true. Hub stays /anadolu-efes-fans-madrid/.
 * - 31 Dec (T−21): EuroLeague RM–Maccabi Rapyd Tel Aviv Thu 21 Jan 2027 20:45 →
 *   /maccabi-basketball-fans-madrid/ (EN only). Rechecked 31 Dec 2026:
 *   api-live.euroleague.net E2026_236 localDate 2027-01-21T20:45:00, utc 19:45Z,
 *   confirmedDate+confirmedHour true. LinkHub endsAt 2027-01-22T00:00:00+01:00
 *   (fixtureEndMs hides the row after tip-off + 120 min). Hora 20:45 unchanged.
 * - 18 Dec (owner 19:34 Madrid): NCAA Sat 19 Tennessee–Iowa 18:00 + Texas–Boise State 21:30 — meeting point only
 *   (meetingPointOnly, no confirmedOnScreens) → EN/ES hub pages; visible on home from Fri 18 evening.
 * - 22 Dec (Radar DG 09:07): Verified live Virtus/NFL/Boxing/Dubai/Olympiacos (no Virtus republication). MW18 Tue 29–Wed 30 Dec from fantasy.premierleague.com/api/fixtures/ (event 18) → EN+ES hub /premier-league-tuesday-wednesday-29-30-december-sol/; agenda drop 2026-12-31 01:00 LinkHub endsAt. LaLiga J18 Sat 2 Sun 3 Jan Rayo–Atlético 14:00 + RM–Getafe 16:15 (laliga.com jornada-18 NEXT_DATA). Copa octavos RFEF 22 Dec noticias octavos horarios + realmadrid.com calendario (Europa 21:00) — EN+ES meeting point /copa-del-rey-round-of-16-january-meeting-point-sol/; agenda only for Jan 6–7 other ties. MW19–MW20 agenda only (FPL events 19–20). AGENDA_BOARD_THROUGH stays 2027-01-07.
 * - 15 Dec (Radar DG 09:10): Christmas NFL J16 (Packers–Bears / Bills–Broncos Fri 25; Titans–Raiders / 49ers–Chiefs Sun 27 late — DG times; Sun 27 19:00 slot omitted). Premier Boxing Day from fantasy.premierleague.com/api/fixtures (Villa–Leeds, Hull–Liverpool, Newcastle–City, Coventry–Chelsea, Man Utd–Forest, Palace–Arsenal; no invented 16:00 block). + EuroLeague RM–Dubai Basketball Tue 29 21:00 → /dubai-basketball-fans-madrid/ (EN). AGENDA_BOARD_THROUGH 2026-12-29. RM–Bayern Tue 15 20:45 verified on board only (no new Bayern daily).
 *   AGENDA_BOARD_THROUGH → 2026-12-20.
 * - 15 Dec (DG board omission): NFL Week 15 LIVE on screens — Sat 19 Seahawks–Eagles 23:00;
 *   Sun 20 Jets–Cardinals 22:05, Cowboys–Rams + Broncos–Raiders 22:25 (Europe/Madrid, UTC+1).
 *   Same nickname vs format as Week 14 / Christmas NFL rows. NO channel. Omitted from the
 *   13 Dec weekly board («week 15 unverified»). NFL duration 210 min (~3h30) → fixtureEndMs.
 * - 17 Dec (T−21): + EuroLeague RM–Olympiacos Piraeus Thu 7 Jan 2027 20:45 →
 *   /olympiacos-basketball-fans-madrid/ (EN only). Rechecked api-live.euroleague.net
 *   v2/competitions/E/seasons/E2026/games/210: localDate 2027-01-07T20:45:00, utc 19:45Z,
 *   confirmedDate+confirmedHour true, Confirmed, Round 21, MAD vs OLY, MOVISTAR ARENA.
 *   AGENDA_BOARD_THROUGH → 2027-01-07 (fixtureEndMs hides the row after tip-off + 120 min).
 * - 22 Dec (T−18/T−19): + Champions Cup Round 3 Irish provinces — Leinster v Section Paloise
 *   Sat 9 Jan 18:30 Madrid (epcrugby.com 293342, 2027-01-09T17:30:00.000Z, Laya Arena);
 *   Union Bordeaux Bègles v Munster Sun 10 Jan 16:15 Madrid (293352, 2027-01-10T15:15:00.000Z,
 *   Stade Chaban-Delmas). LIVE on our big screens. Hubs EN/ES
 *   /champions-cup-round-3-leinster-munster-madrid/ · /es/champions-cup-ronda-3-leinster-munster-madrid/.
 *   AGENDA_BOARD_THROUGH → 2027-01-10.
 * - 27 Dec (T−20): + Champions Cup Round 4 Irish provinces — Munster v Gloucester
 *   Sat 16 Jan 18:30 Madrid (epcrugby.com 293360, 2027-01-16T17:30:00.000Z, Thomond Park);
 *   Leicester Tigers v Leinster Sat 16 Jan 21:00 Madrid (293356, 2027-01-16T20:00:00.000Z,
 *   Mattioli Woods Welford Road). LIVE on our big screens. Hubs EN/ES
 *   /champions-cup-round-4-leinster-munster-madrid/ · /es/champions-cup-ronda-4-leinster-munster-madrid/.
 *   AGENDA_BOARD_THROUGH already 2027-01-21.
 * - 27 Dec (week Mon 28 Dec 2026–Sun 3 Jan 2027): complete Radar board — remaining
 *   LaLiga J18 (Levante–Valencia, Real Sociedad–Osasuna, Villarreal–Sevilla,
 *   Málaga–Elche, Racing–Athletic, Celta–Deportivo); Liga Endesa J16 Real Madrid–
 *   Laguna Tenerife Sat 2 21:00; NFL J17 rest of Sunday 3 Jan (19:00 slate,
 *   Raiders–Cardinals 22:05, Lions–Bears 22:25) + Chiefs vs Chargers 02:00 back
 *   on the board (Saturday night close 02:30). Broncos vs Patriots Mon 4 02:20
 *   stays off (Sunday close 02:00). NO channel. No NHL, NBA, San Silvestre, darts.
 * No invented fixtures / TV channels.
 */

import type { WeekdayEn } from './hours';
import { OPENING_HOURS } from './hours';
import { dublinersOrganizer, dublinersPubLocation } from './schema-event';
import { SIX_NATIONS_2027, SIX_NATIONS_LINK } from './six-nations-2027';
import { CHAMPIONS_CUP_R3_LINK } from './champions-cup-r3-2027';
import { CHAMPIONS_CUP_R4_LINK } from './champions-cup-r4-2027';

export type Fixture = {
  dateKey: string; // YYYY-MM-DD Madrid calendar day of kickoff
  whenLabel: string;
  competition: string;
  teams: string;
  madridTime: string; // HH:mm 24h Europe/Madrid
  /** Optional override of the standard sport duration (minutes). Normally unset. */
  approxDurationMin?: number;
  /** Explicit venue confirmation; only these rows may claim the match is on screens. */
  confirmedOnScreens?: boolean;
  /** Optional short per-row note (EN / ES). Rendered only on that row. */
  noteEn?: string;
  noteEs?: string;
  /** 'event' = non-sport city event (e.g. concert elsewhere). Never shown as LIVE on screens. */
  kind?: 'sport' | 'event';
  /** Optional Spanish title / subtitle for kind:'event' rows (ES board). */
  teamsEs?: string;
  competitionEs?: string;
  /** Broadcaster name as published by the operator (no dial numbers). */
  channel?: string;
  /** Exact UTC instant (ISO, e.g. 2026-10-25T00:00:00Z) for wall times that are ambiguous at the DST change (25 Oct 02:00–02:59). */
  startUtc?: string;
  /** Optional per-row internal link (site path, e.g. a fans page). Rendered after the note. */
  link?: { href: string; labelEn: string; labelEs: string; hreflang?: string; hrefEs?: string };
  /** Row kept in FIXTURES but omitted from What’s On / Partidos (e.g. kick-off after close). */
  hideFromAgenda?: boolean;
  /** Fan meeting point at Dubliners — on agenda and home without LIVE / screen claim. */
  meetingPointOnly?: boolean;
};

/** Agenda hide instant is fixtureEndMs (kick-off + duration). One-off cards use timedEvents.endsAt. */

export const FIXTURES: Fixture[] = [
  // Landing pages still read this played row (not on the Dec board).
{
    dateKey: '2026-11-21',
    whenLabel: 'Sat 21 Nov',
    competition: 'Rugby Nations Championship',
    teams: 'Ireland vs South Africa',
    madridTime: '17:40',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens. Full Saturday slate on the guide below.',
    noteEs: 'En directo en nuestras pantallas. Cartel del sábado en la guía de abajo.',
  },
{
    dateKey: '2026-12-08',
    whenLabel: 'Tue 8 Dec',
    competition: 'UEFA Champions League',
    teams: 'Villarreal vs Sabah',
    madridTime: '18:45',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-08',
    whenLabel: 'Tue 8 Dec',
    competition: 'UEFA Champions League',
    teams: 'Viking vs Feyenoord',
    madridTime: '18:45',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-08',
    whenLabel: 'Tue 8 Dec',
    competition: 'UEFA Champions League',
    teams: 'Barcelona vs Manchester City',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Highlight. UEFA Champions League at Spotify Camp Nou, 21:00 CET. LIVE on our screens.',
    noteEs: 'Destacado. Champions League en el Spotify Camp Nou, 21:00 CET. En directo en nuestras pantallas.',
    link: {
      href: '/barcelona-manchester-city-champions-tuesday-8-december-sol/',
      hrefEs: '/es/barcelona-manchester-city-champions-martes-8-diciembre-sol/',
      labelEn: 'Barcelona v Man City: Tuesday fan guide near Sol',
      labelEs: 'Barcelona–Man City: guía del martes junto a Sol',
      hreflang: 'en',
    },
  },
{
    dateKey: '2026-12-08',
    whenLabel: 'Tue 8 Dec',
    competition: 'UEFA Champions League',
    teams: 'Bayern München vs Slavia Praha',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
 noteEn: 'UEFA Champions League, 21:00 CET. LIVE on our screens.',
 noteEs: 'Champions League, 21:00 CET. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-08',
    whenLabel: 'Tue 8 Dec',
    competition: 'UEFA Champions League',
    teams: 'Roma vs Sporting',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-08',
    whenLabel: 'Tue 8 Dec',
    competition: 'UEFA Champions League',
    teams: 'Aston Villa vs Paris Saint-Germain',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-08',
    whenLabel: 'Tue 8 Dec',
    competition: 'UEFA Champions League',
    teams: 'Manchester United vs RB Leipzig',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
 noteEn: 'UEFA Champions League, 21:00 CET. LIVE on our screens.',
 noteEs: 'Champions League, 21:00 CET. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-08',
    whenLabel: 'Tue 8 Dec',
    competition: 'UEFA Champions League',
    teams: 'Napoli vs Club Brugge',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-08',
    whenLabel: 'Tue 8 Dec',
    competition: 'UEFA Champions League',
    teams: 'AEK vs Galatasaray',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-09',
    whenLabel: 'Wed 9 Dec',
    competition: 'UEFA Champions League',
    teams: 'Real Betis vs Como',
    madridTime: '18:45',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-09',
    whenLabel: 'Wed 9 Dec',
    competition: 'UEFA Champions League',
    teams: 'Arsenal vs Real Madrid',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Top highlight. UEFA Champions League at Arsenal Stadium, 21:00 CET. LIVE on our screens.',
    noteEs: 'Destacado de la semana. Champions League en el Emirates, 21:00 CET. En directo en nuestras pantallas.',
    link: {
      href: '/arsenal-real-madrid-champions-wednesday-9-december-sol/',
      hrefEs: '/es/arsenal-real-madrid-champions-miercoles-9-diciembre-sol/',
      labelEn: 'Arsenal v Real Madrid: Wednesday Champions guide near Sol',
      labelEs: 'Arsenal–Real Madrid: guía del miércoles junto a Sol',
      hreflang: 'en',
    },
  },
{
    dateKey: '2026-12-09',
    whenLabel: 'Wed 9 Dec',
    competition: 'UEFA Champions League',
    teams: 'PSV Eindhoven vs Atlético de Madrid',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Highlight. UEFA Champions League, 21:00 CET. LIVE on our screens.',
    noteEs: 'Destacado. Champions League, 21:00 CET. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-09',
    whenLabel: 'Wed 9 Dec',
    competition: 'UEFA Champions League',
    teams: 'Liverpool vs Porto',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
 noteEn: 'UEFA Champions League, 21:00 CET. LIVE on our screens.',
 noteEs: 'Champions League, 21:00 CET. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-09',
    whenLabel: 'Wed 9 Dec',
    competition: 'UEFA Champions League',
    teams: 'Borussia Dortmund vs Inter',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-09',
    whenLabel: 'Wed 9 Dec',
    competition: 'UEFA Champions League',
    teams: 'Stuttgart vs Lille',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-09',
    whenLabel: 'Wed 9 Dec',
    competition: 'UEFA Champions League',
    teams: 'LASK vs Fenerbahçe',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-09',
    whenLabel: 'Wed 9 Dec',
    competition: 'UEFA Champions League',
    teams: 'Lens vs Bodø/Glimt',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-10',
    whenLabel: 'Thu 10 Dec',
    competition: 'UEFA Conference League',
    teams: 'Getafe vs Inter Club d’Escaldes',
    madridTime: '18:45',
    confirmedOnScreens: true,
    hideFromAgenda: true,
 noteEn: 'UEFA Conference League matchday 5 at the Coliseum, Getafe, 18:45 Madrid. LIVE on our screens; meeting point before and after at Dubliners by Puerta del Sol.',
 noteEs: 'Conference League, jornada 5 en el Coliseum de Getafe, 18:45 Madrid. En directo en nuestras pantallas; punto de encuentro antes y después en Dubliners junto a Sol.',
    link: {
      href: '/ca/getafe-escaldes-punt-trobada-coliseum/',
      hrefEs: '/es/getafe-escaldes-punto-encuentro-coliseum/',
      labelEn: 'Getafe v Inter Escaldes: meeting point (CA · ES)',
      labelEs: 'Getafe–Inter Escaldes: punto de encuentro (CA · ES)',
    },
  },
{
    dateKey: '2026-12-10',
    whenLabel: 'Thu 10 Dec',
    competition: 'UEFA Europa League',
    teams: 'Real Sociedad vs Torreense',
    madridTime: '18:45',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-10',
    whenLabel: 'Thu 10 Dec',
    competition: 'UEFA Europa League',
    teams: 'Brighton vs Monaco',
    madridTime: '18:45',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-10',
    whenLabel: 'Thu 10 Dec',
    competition: 'UEFA Europa League',
    teams: 'Milan vs Sunderland',
    madridTime: '18:45',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-10',
    whenLabel: 'Thu 10 Dec',
    competition: 'UEFA Europa League',
    teams: 'Celta vs Marseille',
    madridTime: '18:45',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-10',
    whenLabel: 'Thu 10 Dec',
    competition: 'EuroLeague',
    teams: 'Paris Basketball vs Real Madrid',
    madridTime: '20:45',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Highlight. EuroLeague basketball, 20:45 Madrid. LIVE on our screens.',
    noteEs: 'Destacado. Baloncesto EuroLeague, 20:45 Madrid. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-11',
    whenLabel: 'Fri 11 Dec',
    competition: 'LaLiga',
    teams: 'Elche vs Sevilla',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/elche-sevilla-friday-night-laliga-sol-11-december/',
      hrefEs: '/es/elche-sevilla-viernes-noche-laliga-sol-11-diciembre/',
      labelEn: 'Elche v Sevilla: Friday night LaLiga near Sol',
      labelEs: 'Elche–Sevilla: viernes noche LaLiga junto a Sol',
      hreflang: 'en',
    },
  },
{
    dateKey: '2026-12-12',
    whenLabel: 'Sat 12 Dec',
    competition: 'LaLiga',
    teams: 'Levante vs Alavés',
    madridTime: '14:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-12',
    whenLabel: 'Sat 12 Dec',
    competition: 'Premier League',
    teams: 'Liverpool vs Leeds',
    madridTime: '16:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/liverpool-leeds-saturday-afternoon-sol-12-december/',
      hrefEs: '/es/liverpool-leeds-sabado-tarde-sol-12-diciembre/',
      labelEn: 'Liverpool v Leeds: Saturday afternoon near Sol',
      labelEs: 'Liverpool–Leeds: sábado por la tarde junto a Sol',
      hreflang: 'en',
    },
  },
{
    dateKey: '2026-12-12',
    whenLabel: 'Sat 12 Dec',
    competition: 'Premier League',
    teams: 'Fulham vs Brentford',
    madridTime: '16:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-12',
    whenLabel: 'Sat 12 Dec',
    competition: 'Premier League',
    teams: 'Ipswich vs Newcastle United',
    madridTime: '16:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-12',
    whenLabel: 'Sat 12 Dec',
    competition: 'LaLiga',
    teams: 'Villarreal vs Rayo',
    madridTime: '16:15',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-12',
    whenLabel: 'Sat 12 Dec',
    competition: 'LaLiga',
    teams: 'Málaga vs Barcelona',
    madridTime: '18:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-12',
    whenLabel: 'Sat 12 Dec',
    competition: 'Premier League',
    teams: 'Manchester City vs Chelsea',
    madridTime: '18:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/manchester-city-chelsea-saturday-evening-sol-12-december/',
      hrefEs: '/es/manchester-city-chelsea-sabado-tarde-sol-12-diciembre/',
      labelEn: 'Man City v Chelsea: Saturday evening near Sol',
      labelEs: 'Man City–Chelsea: sábado tarde junto a Sol',
      hreflang: 'en',
    },
  },
{
    dateKey: '2026-12-12',
    whenLabel: 'Sat 12 Dec',
    competition: 'Champions Cup rugby',
    teams: 'Leinster vs Sale Sharks',
    madridTime: '18:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-12',
    whenLabel: 'Sat 12 Dec',
    competition: 'LaLiga',
    teams: 'Real Betis vs Racing',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-12',
    whenLabel: 'Sat 12 Dec',
    competition: 'Champions Cup rugby',
    teams: 'Bristol Bears vs Munster',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'LaLiga',
    teams: 'Atlético de Madrid vs Valencia',
    madridTime: '14:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Highlight. LIVE on our screens. LaLiga matchday 16.',
    noteEs: 'Destacado. En directo en nuestras pantallas. Jornada 16 de LaLiga.',
    link: {
      href: '/es/domingo-13-diciembre-laliga-visitantes-punto-encuentro-sol/',
      hrefEs: '/es/domingo-13-diciembre-laliga-visitantes-punto-encuentro-sol/',
      labelEn: 'Sunday 13 Dec LaLiga: visiting fans meeting point (ES)',
      labelEs: 'Domingo 13 dic: punto de encuentro afición visitante',
    },
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'Premier League',
    teams: 'Arsenal vs Bournemouth',
    madridTime: '15:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'Premier League',
    teams: 'Brighton vs Everton',
    madridTime: '15:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'Premier League',
    teams: 'Sunderland vs Forest',
    madridTime: '15:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'LaLiga',
    teams: 'Deportivo vs Athletic Club',
    madridTime: '16:15',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'Premier League',
    teams: 'Coventry vs Aston Villa',
    madridTime: '17:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'LaLiga',
    teams: 'Real Sociedad vs Getafe',
    madridTime: '18:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'NFL',
    teams: 'Ravens vs Buccaneers',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'NFL',
    teams: 'Panthers vs Saints',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'NFL',
    teams: 'Browns vs Falcons',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'NFL',
    teams: 'Lions vs Titans',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'NFL',
    teams: 'Dolphins vs Bears',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'NFL',
    teams: 'Jets vs Broncos',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'NFL',
    teams: 'Eagles vs Colts',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'NFL',
    teams: 'Commanders vs Texans',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'NFL',
    teams: 'Bengals vs Chiefs',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'Premier League',
    teams: 'Crystal Palace vs Manchester United',
    madridTime: '20:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/crystal-palace-manchester-united-sunday-evening-sol-13-december/',
      hrefEs: '/es/crystal-palace-manchester-united-domingo-noche-sol-13-diciembre/',
      labelEn: 'Palace v Man United: Sunday evening near Sol',
      labelEs: 'Palace–Man United: domingo noche junto a Sol',
      hreflang: 'en',
    },
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'LaLiga',
    teams: 'Real Madrid vs Osasuna',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Highlight. LIVE on our screens. LaLiga matchday 16.',
    noteEs: 'Destacado. En directo en nuestras pantallas. Jornada 16 de LaLiga.',
    link: {
      href: '/es/aficion-osasuna-madrid-bernabeu-copa-majadahonda-diciembre/',
      hrefEs: '/es/aficion-osasuna-madrid-bernabeu-copa-majadahonda-diciembre/',
      labelEn: 'Osasuna fans in Madrid: Bernabéu & Copa Majadahonda (ES)',
      labelEs: 'Afición del Osasuna en Madrid: Bernabéu y Copa Majadahonda',
      hreflang: 'es',
    },
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'NFL',
    teams: 'Raiders vs Chargers',
    madridTime: '22:05',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'NFL',
    teams: 'Seahawks vs Giants',
    madridTime: '22:25',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-13',
    whenLabel: 'Sun 13 Dec',
    competition: 'NFL',
    teams: '49ers vs Rams',
    madridTime: '22:25',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-16',
    whenLabel: 'Wed 16 Dec',
    competition: 'Copa del Rey',
    teams: 'CF Rayo Majadahonda vs CA Osasuna',
    teamsEs: 'CF Rayo Majadahonda vs CA Osasuna',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
 noteEn: 'Copa del Rey round of 32, Miniestadio Cerro del Espino, Majadahonda, 21:00 Madrid. LIVE on our screens.',
 noteEs: 'Copa del Rey, dieciseisavos, Cerro del Espino (Majadahonda), 21:00 Madrid. En directo en nuestras pantallas.',
    link: {
      href: '/es/aficion-osasuna-madrid-bernabeu-copa-majadahonda-diciembre/',
      hrefEs: '/es/aficion-osasuna-madrid-bernabeu-copa-majadahonda-diciembre/',
      labelEn: 'Osasuna fans in Madrid: Bernabéu & Copa Majadahonda (ES)',
      labelEs: 'Afición del Osasuna en Madrid: Bernabéu y Copa Majadahonda',
      hreflang: 'es',
    },
  },
{
    dateKey: '2026-12-15',
    whenLabel: 'Tue 15 Dec',
    competition: 'EuroLeague',
    teams: 'Real Madrid vs FC Bayern Munich',
    madridTime: '20:45',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Highlight. EuroLeague basketball, 20:45 Madrid. LIVE on our screens at Dubliners; meeting point / Treffpunkt for German and English fans by Puerta del Sol.',
    noteEs: 'Destacado. Baloncesto EuroLeague, 20:45 Madrid. En directo en nuestras pantallas en Dubliners; punto de encuentro / Treffpunkt para afición alemana e inglesa junto a Puerta del Sol.',
    link: {
      href: '/bayern-basketball-fans-madrid/',
      hrefEs: '/es/aficionados-bayern-baloncesto-madrid/',
      labelEn: 'Bayern basketball fans in Madrid: meeting point (EN · ES · DE)',
      labelEs: 'Aficionados del Bayern de baloncesto en Madrid: punto de encuentro',
      hreflang: 'en',
    },
  },
{
    dateKey: '2026-12-17',
    whenLabel: 'Thu 17 Dec',
    competition: 'EuroLeague',
    teams: 'Real Madrid vs Valencia Basket',
    teamsEs: 'Real Madrid vs Valencia Basket',
    madridTime: '20:45',
    confirmedOnScreens: true,
    hideFromAgenda: true,
 noteEn: 'EuroLeague basketball, 20:45 Madrid. LIVE on our screens at Dubliners; meeting point before and after near Puerta del Sol.',
 noteEs: 'Baloncesto EuroLeague, 20:45 hora de Madrid. En directo en nuestras pantallas en Dubliners; punto de encuentro antes y después junto a Sol.',
    link: {
      href: '/rm-valencia-basket-meeting-point-sol/',
      hrefEs: '/es/rm-valencia-basket-punto-encuentro-sol/',
      labelEn: 'Real Madrid v Valencia Basket: meeting point (EN · ES)',
      labelEs: 'Real Madrid–Valencia Basket: punto de encuentro',
      hreflang: 'en',
    },
  },
{
    dateKey: '2026-12-15',
    whenLabel: 'Tue 15 Dec',
    competition: 'EFL Cup',
    teams: 'Manchester City vs Bradford City',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
 noteEn: 'Carabao Cup quarter-final, 21:00 Madrid. LIVE on our screens.',
 noteEs: 'Cuartos de final de la Carabao Cup, 21:00 Madrid. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-16',
    whenLabel: 'Wed 16 Dec',
    competition: 'EFL Cup',
    teams: 'Liverpool vs Bournemouth',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
 noteEn: 'Carabao Cup quarter-final, 21:00 Madrid. LIVE on our screens.',
 noteEs: 'Cuartos de final de la Carabao Cup, 21:00 Madrid. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-17',
    whenLabel: 'Thu 17 Dec',
    competition: 'Copa del Rey',
    teams: 'Real Ávila vs Real Madrid',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
 noteEn: 'Copa del Rey round of 32, Estadio Adolfo Suárez, Ávila, 21:00 Madrid. LIVE on our screens.',
 noteEs: 'Copa del Rey, dieciseisavos, Estadio Adolfo Suárez (Ávila), 21:00 Madrid. En directo en nuestras pantallas.',
    link: {
      href: '/real-avila-real-madrid-thursday-night-copa-sol-17-december/',
      hrefEs: '/es/real-avila-real-madrid-jueves-noche-copa-sol-17-diciembre/',
      labelEn: 'Real Ávila v Real Madrid: Thursday Copa night near Sol',
      labelEs: 'Real Ávila–Real Madrid: jueves noche Copa junto a Sol',
      hreflang: 'en',
    },
  },

  // Mon 14–Sun 20 Dec 2026 — THIS WEEK’S LIVE SPORTS (verified list only).
{
    dateKey: '2026-12-14',
    whenLabel: 'Mon 14 Dec',
    competition: 'LaLiga',
    teams: 'Espanyol vs Celta',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/espanyol-celta-monday-night-laliga-sol-14-december/',
      hrefEs: '/es/espanyol-celta-lunes-noche-laliga-sol-14-diciembre/',
      labelEn: 'Espanyol v Celta: Monday night LaLiga near Sol',
      labelEs: 'Espanyol–Celta: lunes noche LaLiga junto a Sol',
      hreflang: 'en',
    },
  },
{
    dateKey: '2026-12-14',
    whenLabel: 'Mon 14 Dec',
    competition: 'Premier League',
    teams: 'Hull City vs Tottenham',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-15',
    whenLabel: 'Tue 15 Dec',
    competition: 'Copa del Rey',
    teams: 'Zamora vs Real Betis',
    madridTime: '19:00',
    confirmedOnScreens: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-15',
    whenLabel: 'Tue 15 Dec',
    competition: 'Copa del Rey',
    teams: 'CE Europa vs Málaga',
    madridTime: '19:00',
    confirmedOnScreens: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-15',
    whenLabel: 'Tue 15 Dec',
    competition: 'Copa del Rey',
    teams: 'Antequera vs Villarreal',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-15',
    whenLabel: 'Tue 15 Dec',
    competition: 'Copa del Rey',
    teams: 'Cartagena vs Sevilla',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-15',
    whenLabel: 'Tue 15 Dec',
    competition: 'Copa del Rey',
    teams: 'Real Zaragoza vs FC Barcelona',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
    link: {
      href: '/real-zaragoza-barcelona-tuesday-night-copa-sol-15-december/',
      hrefEs: '/es/real-zaragoza-barcelona-martes-noche-copa-sol-15-diciembre/',
      labelEn: 'Zaragoza v Barcelona: Tuesday night Copa near Sol',
      labelEs: 'Zaragoza–Barcelona: martes noche Copa junto a Sol',
      hreflang: 'en',
    },
  },
{
    dateKey: '2026-12-16',
    whenLabel: 'Wed 16 Dec',
    competition: 'Copa del Rey',
    teams: 'Girona vs Alavés',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-16',
    whenLabel: 'Wed 16 Dec',
    competition: 'Copa del Rey',
    teams: 'Castellón vs Albacete',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-16',
    whenLabel: 'Wed 16 Dec',
    competition: 'Copa del Rey',
    teams: 'Reus vs Real Sociedad',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-16',
    whenLabel: 'Wed 16 Dec',
    competition: 'Copa del Rey',
    teams: 'Arosa vs Atlético de Madrid',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-16',
    whenLabel: 'Wed 16 Dec',
    competition: 'Copa del Rey',
    teams: 'Mirandés vs Deportivo',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-16',
    whenLabel: 'Wed 16 Dec',
    competition: 'Copa del Rey',
    teams: 'Sant Andreu vs Valencia',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-17',
    whenLabel: 'Thu 17 Dec',
    competition: 'Copa del Rey',
    teams: 'Cádiz vs Sporting',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-17',
    whenLabel: 'Thu 17 Dec',
    competition: 'Copa del Rey',
    teams: 'Andorra vs Tenerife',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-17',
    whenLabel: 'Thu 17 Dec',
    competition: 'Copa del Rey',
    teams: 'Granada vs Athletic Club',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Copa del Rey round of 32. LIVE on our screens.',
    noteEs: 'Copa del Rey, dieciseisavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-17',
    whenLabel: 'Thu 17 Dec',
    competition: 'UEFA Conference League',
    teams: 'Ajax vs Getafe',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'UEFA Conference League matchday 6. LIVE on our screens.',
    noteEs: 'Conference League, jornada 6. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-17',
    whenLabel: 'Thu 17 Dec',
    competition: 'UEFA Conference League',
    teams: 'Panathinaikos vs Brighton',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'UEFA Conference League matchday 6. LIVE on our screens.',
    noteEs: 'Conference League, jornada 6. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-19',
    whenLabel: 'Sat 19 Dec',
    competition: 'NCAA College Football',
    teams: 'Tennessee vs Iowa',
    madridTime: '18:00',
    meetingPointOnly: true,
    hideFromAgenda: true,
    noteEn: 'Saturday 19 December 2026, 18:00 Madrid. Fan meeting point before and after at Dubliners by Puerta del Sol. We do not name a TV channel.',
    noteEs: 'Sábado 19 de diciembre de 2026, 18:00 Madrid. Punto de encuentro de aficionados antes y después en Dubliners junto a Sol. No nombramos cadena de televisión.',
    link: {
      href: '/college-football-saturday-19-december-meeting-point-sol/',
      hrefEs: '/es/futbol-americano-universitario-sabado-19-diciembre-punto-encuentro-sol/',
      labelEn: 'College football Saturday 19 December: meeting point',
      labelEs: 'Fútbol americano universitario sábado 19 dic: punto de encuentro',
    },
  },
{
    dateKey: '2026-12-19',
    whenLabel: 'Sat 19 Dec',
    competition: 'NCAA College Football',
    teams: 'Texas vs Boise State',
    madridTime: '21:30',
    meetingPointOnly: true,
    hideFromAgenda: true,
    noteEn: 'Saturday 19 December 2026, 21:30 Madrid. Fan meeting point before and after at Dubliners by Puerta del Sol. We do not name a TV channel.',
    noteEs: 'Sábado 19 de diciembre de 2026, 21:30 Madrid. Punto de encuentro de aficionados antes y después en Dubliners junto a Sol. No nombramos cadena de televisión.',
    link: {
      href: '/college-football-saturday-19-december-meeting-point-sol/',
      hrefEs: '/es/futbol-americano-universitario-sabado-19-diciembre-punto-encuentro-sol/',
      labelEn: 'College football Saturday 19 December: meeting point',
      labelEs: 'Fútbol americano universitario sábado 19 dic: punto de encuentro',
    },
  },
{
    dateKey: '2026-12-19',
    whenLabel: 'Sat 19 Dec',
    competition: 'Premier League',
    teams: 'Brentford vs Newcastle United',
    madridTime: '13:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-19',
    whenLabel: 'Sat 19 Dec',
    competition: 'LaLiga',
    teams: 'Sevilla vs Racing',
    madridTime: '14:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-19',
    whenLabel: 'Sat 19 Dec',
    competition: 'Premier League',
    teams: 'Bournemouth vs Coventry',
    madridTime: '16:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-19',
    whenLabel: 'Sat 19 Dec',
    competition: 'Premier League',
    teams: 'Leeds vs Fulham',
    madridTime: '16:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-19',
    whenLabel: 'Sat 19 Dec',
    competition: 'Premier League',
    teams: 'Manchester City vs Hull City',
    madridTime: '16:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-19',
    whenLabel: 'Sat 19 Dec',
    competition: 'LaLiga',
    teams: 'Valencia vs Espanyol',
    madridTime: '16:15',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-19',
    whenLabel: 'Sat 19 Dec',
    competition: 'Premier League',
    teams: 'Liverpool vs Tottenham',
    madridTime: '18:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-19',
    whenLabel: 'Sat 19 Dec',
    competition: 'LaLiga',
    teams: 'Osasuna vs Villarreal',
    madridTime: '18:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-19',
    whenLabel: 'Sat 19 Dec',
    competition: 'LaLiga',
    teams: 'Barcelona vs Real Sociedad',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Highlight. LIVE on our screens.',
    noteEs: 'Destacado. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-19',
    whenLabel: 'Sat 19 Dec',
    competition: 'NFL',
    teams: 'Seahawks vs Eagles',
    madridTime: '23:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-20',
    whenLabel: 'Sun 20 Dec',
    competition: 'LaLiga',
    teams: 'Rayo vs Málaga',
    madridTime: '14:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/es/rayo-malaga-aficion-malaguena-vallecas-20-diciembre/',
      hrefEs: '/es/rayo-malaga-aficion-malaguena-vallecas-20-diciembre/',
      labelEn: 'Rayo v Málaga: Malaga fans meeting point (ES)',
      labelEs: 'Rayo–Málaga: punto de encuentro afición malagueña',
      hreflang: 'es',
    },
  },
{
    dateKey: '2026-12-20',
    whenLabel: 'Sun 20 Dec',
    competition: 'Premier League',
    teams: 'Brighton vs Ipswich',
    madridTime: '15:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-20',
    whenLabel: 'Sun 20 Dec',
    competition: 'Premier League',
    teams: 'Forest vs Everton',
    madridTime: '15:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-20',
    whenLabel: 'Sun 20 Dec',
    competition: 'Premier League',
    teams: 'Sunderland vs Crystal Palace',
    madridTime: '15:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-20',
    whenLabel: 'Sun 20 Dec',
    competition: 'LaLiga',
    teams: 'Celta vs Atlético de Madrid',
    madridTime: '16:15',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-20',
    whenLabel: 'Sun 20 Dec',
    competition: 'Premier League',
    teams: 'Arsenal vs Manchester United',
    madridTime: '17:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-20',
    whenLabel: 'Sun 20 Dec',
    competition: 'LaLiga',
    teams: 'Alavés vs Elche',
    madridTime: '18:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-20',
    whenLabel: 'Sun 20 Dec',
    competition: 'LaLiga',
    teams: 'Getafe vs Levante',
    madridTime: '18:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/es/getafe-levante-aficion-levantinista-coliseum-20-diciembre/',
      hrefEs: '/es/getafe-levante-aficion-levantinista-coliseum-20-diciembre/',
      labelEn: 'Getafe v Levante: Levante fans meeting point (ES)',
      labelEs: 'Getafe–Levante: punto de encuentro afición levantinista',
      hreflang: 'es',
    },
  },
{
    dateKey: '2026-12-20',
    whenLabel: 'Sun 20 Dec',
    competition: 'LaLiga',
    teams: 'Deportivo vs Real Madrid',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Highlight. LIVE on our screens.',
    noteEs: 'Destacado. En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-20',
    whenLabel: 'Sun 20 Dec',
    competition: 'NFL',
    teams: 'Jets vs Cardinals',
    madridTime: '22:05',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-20',
    whenLabel: 'Sun 20 Dec',
    competition: 'NFL',
    teams: 'Cowboys vs Rams',
    madridTime: '22:25',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-20',
    whenLabel: 'Sun 20 Dec',
    competition: 'NFL',
    teams: 'Broncos vs Raiders',
    madridTime: '22:25',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-22',
    whenLabel: 'Tue 22 Dec',
    competition: 'EuroLeague',
    teams: 'Virtus Bologna vs Real Madrid',
    teamsEs: 'Virtus Bologna vs Real Madrid',
    madridTime: '20:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'Highlight. EuroLeague basketball, round 19, away in Bologna, 20:30 Madrid. LIVE on our screens at Dubliners by Puerta del Sol.',
    noteEs: 'Destacado. Baloncesto EuroLeague, jornada 19, fuera en Bolonia, 20:30 Madrid. En directo en nuestras pantallas en Dubliners junto a Sol.',
    link: {
      href: '/virtus-bologna-real-madrid-tuesday-night-sol-22-december/',
      hrefEs: '/es/virtus-bologna-real-madrid-martes-noche-sol-22-diciembre/',
      labelEn: 'Virtus v Real Madrid, 22 Dec — guide near Sol',
      labelEs: 'Virtus–Real Madrid 22 dic — guía junto a Sol',
    },
  },

  // Christmas / Boxing Day window — Radar DG 15 Dec 2026, 09:10 Madrid.
  // Premier times cross-checked fantasy.premierleague.com/api/fixtures/ (kickoff UTC → +1h Madrid, 15 Dec 2026).
  // NFL times from DG briefing (nfl.com/schedules/2026/REG/16 client-rendered; Packers–Bears / Bills–Broncos / late Sun slots only).
  // Sunday 27 Dec 19:00 slot omitted (fixture not named in DG brief).
{
    dateKey: '2026-12-25',
    whenLabel: 'Fri 25 Dec',
    competition: 'NFL',
    teams: 'Chicago Bears vs Green Bay Packers',
    teamsEs: 'Chicago Bears vs Green Bay Packers',
    madridTime: '19:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/nfl-christmas-day-friday-25-december-sol/',
      hrefEs: '/es/nfl-navidad-viernes-25-diciembre-sol/',
      labelEn: 'NFL Christmas Day near Sol',
      labelEs: 'NFL Navidad junto a Sol',
    },
  },
{
    dateKey: '2026-12-25',
    whenLabel: 'Fri 25 Dec',
    competition: 'NFL',
    teams: 'Bills vs Broncos',
    madridTime: '22:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-26',
    whenLabel: 'Sat 26 Dec',
    competition: 'Premier League',
    teams: 'Aston Villa vs Leeds',
    madridTime: '13:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/premier-league-boxing-day-saturday-26-december-sol/',
      hrefEs: '/es/premier-boxing-day-sabado-26-diciembre-sol/',
      labelEn: 'Premier Boxing Day near Sol',
      labelEs: 'Premier Boxing Day junto a Sol',
    },
  },
{
    dateKey: '2026-12-26',
    whenLabel: 'Sat 26 Dec',
    competition: 'Premier League',
    teams: 'Everton vs Sunderland',
    madridTime: '16:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/premier-league-boxing-day-saturday-26-december-sol/',
      hrefEs: '/es/premier-boxing-day-sabado-26-diciembre-sol/',
      labelEn: 'Premier Boxing Day near Sol',
      labelEs: 'Premier Boxing Day junto a Sol',
    },
  },
{
    dateKey: '2026-12-26',
    whenLabel: 'Sat 26 Dec',
    competition: 'Premier League',
    teams: 'Fulham vs Brighton',
    madridTime: '16:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-26',
    whenLabel: 'Sat 26 Dec',
    competition: 'Premier League',
    teams: 'Ipswich vs Brentford',
    madridTime: '16:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-26',
    whenLabel: 'Sat 26 Dec',
    competition: 'Premier League',
    teams: 'Tottenham vs Bournemouth',
    madridTime: '16:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-26',
    whenLabel: 'Sat 26 Dec',
    competition: 'Premier League',
    teams: 'Hull City vs Liverpool',
    madridTime: '18:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-26',
    whenLabel: 'Sat 26 Dec',
    competition: 'Premier League',
    teams: 'Newcastle vs Manchester City',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-26',
    whenLabel: 'Sat 26 Dec',
    competition: 'NFL',
    teams: 'Bengals vs Colts',
    madridTime: '22:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/premier-league-boxing-day-saturday-26-december-sol/',
      hrefEs: '/es/premier-boxing-day-sabado-26-diciembre-sol/',
      labelEn: 'Boxing Day screens near Sol',
      labelEs: 'Pantallas Boxing Day junto a Sol',
    },
  },
{
    dateKey: '2026-12-27',
    whenLabel: 'Sun 27 Dec',
    competition: 'Premier League',
    teams: 'Coventry City vs Chelsea',
    madridTime: '15:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-27',
    whenLabel: 'Sun 27 Dec',
    competition: 'Premier League',
    teams: 'Manchester United vs Nottingham Forest',
    madridTime: '17:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-27',
    whenLabel: 'Sun 27 Dec',
    competition: 'Premier League',
    teams: 'Crystal Palace vs Arsenal',
    madridTime: '20:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-27',
    whenLabel: 'Sun 27 Dec',
    competition: 'NFL',
    teams: 'Titans vs Raiders',
    madridTime: '22:05',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-27',
    whenLabel: 'Sun 27 Dec',
    competition: 'NFL',
    teams: '49ers vs Chiefs',
    madridTime: '22:25',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },

  // Premier MW18 Tue 29 – Wed 30 Dec — Radar 22 Dec 2026 (FPL event 18 → Madrid CET).
  // Hub: /premier-league-tuesday-wednesday-29-30-december-sol/ — LinkHub endsAt 2026-12-31T01:00:00+01:00.
{
    dateKey: '2026-12-29',
    whenLabel: 'Tue 29 Dec',
    competition: 'Premier League',
    teams: 'Hull City vs Leeds',
    madridTime: '20:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/premier-league-tuesday-wednesday-29-30-december-sol/',
      hrefEs: '/es/premier-martes-miercoles-29-30-diciembre-sol/',
      labelEn: 'Premier midweek 29–30 December near Sol',
      labelEs: 'Premier martes–miércoles 29–30 diciembre junto a Sol',
    },
  },
{
    dateKey: '2026-12-29',
    whenLabel: 'Tue 29 Dec',
    competition: 'Premier League',
    teams: 'Tottenham vs Brighton',
    madridTime: '20:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-29',
    whenLabel: 'Tue 29 Dec',
    competition: 'Premier League',
    teams: 'Everton vs Manchester City',
    madridTime: '21:15',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-30',
    whenLabel: 'Wed 30 Dec',
    competition: 'Premier League',
    teams: 'Coventry City vs Brentford',
    madridTime: '20:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
    link: {
      href: '/premier-league-tuesday-wednesday-29-30-december-sol/',
      hrefEs: '/es/premier-martes-miercoles-29-30-diciembre-sol/',
      labelEn: 'Premier midweek 29–30 December near Sol',
      labelEs: 'Premier martes–miércoles 29–30 diciembre junto a Sol',
    },
  },
{
    dateKey: '2026-12-30',
    whenLabel: 'Wed 30 Dec',
    competition: 'Premier League',
    teams: 'Crystal Palace vs Bournemouth',
    madridTime: '20:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-30',
    whenLabel: 'Wed 30 Dec',
    competition: 'Premier League',
    teams: 'Fulham vs Arsenal',
    madridTime: '20:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-30',
    whenLabel: 'Wed 30 Dec',
    competition: 'Premier League',
    teams: 'Manchester United vs Sunderland',
    madridTime: '20:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-30',
    whenLabel: 'Wed 30 Dec',
    competition: 'Premier League',
    teams: 'Newcastle vs Nottingham Forest',
    madridTime: '20:30',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-30',
    whenLabel: 'Wed 30 Dec',
    competition: 'Premier League',
    teams: 'Aston Villa vs Liverpool',
    madridTime: '21:15',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2026-12-30',
    whenLabel: 'Wed 30 Dec',
    competition: 'Premier League',
    teams: 'Ipswich Town vs Chelsea',
    madridTime: '21:15',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },

  // Premier MW19 Fri 1 – Sun 3 Jan 2027 — agenda only (FPL event 19).
{
    dateKey: '2027-01-01',
    whenLabel: 'Fri 1 Jan',
    competition: 'Premier League',
    teams: 'Leeds vs Everton',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'Premier League',
    teams: 'Brighton vs Manchester United',
    madridTime: '13:30',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'Premier League',
    teams: 'Arsenal vs Ipswich Town',
    madridTime: '16:00',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'Premier League',
    teams: 'Brentford vs Crystal Palace',
    madridTime: '16:00',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'Premier League',
    teams: 'Liverpool vs Coventry City',
    madridTime: '16:00',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'Premier League',
    teams: 'Nottingham Forest vs Fulham',
    madridTime: '16:00',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'Premier League',
    teams: 'Sunderland vs Hull City',
    madridTime: '16:00',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'Premier League',
    teams: 'Bournemouth vs Aston Villa',
    madridTime: '18:30',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'Premier League',
    teams: 'Chelsea vs Newcastle',
    madridTime: '15:00',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'Premier League',
    teams: 'Manchester City vs Tottenham',
    madridTime: '17:30',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },

  // LaLiga J18 Sat 2 – Sun 3 Jan — laliga.com resultados/2026-27/jornada-18 (22 Dec 2026 + Radar 27 Dec). Agenda only.
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'LaLiga',
    teams: 'Rayo Vallecano vs Atlético de Madrid',
    madridTime: '14:00',
    confirmedOnScreens: true,
    noteEn: 'LaLiga matchday 18, 14:00 Madrid. LIVE on our screens.',
    noteEs: 'LaLiga jornada 18, 14:00 Madrid. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'LaLiga',
    teams: 'Levante vs Valencia',
    madridTime: '16:15',
    confirmedOnScreens: true,
    noteEn: 'LaLiga matchday 18, 16:15 Madrid. LIVE on our screens.',
    noteEs: 'LaLiga jornada 18, 16:15 Madrid. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'LaLiga',
    teams: 'Real Sociedad vs Osasuna',
    madridTime: '18:30',
    confirmedOnScreens: true,
    noteEn: 'LaLiga matchday 18, 18:30 Madrid. LIVE on our screens.',
    noteEs: 'LaLiga jornada 18, 18:30 Madrid. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'LaLiga',
    teams: 'Espanyol vs Barcelona',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'LaLiga matchday 18, 21:00 Madrid. LIVE on our screens.',
    noteEs: 'LaLiga jornada 18, 21:00 Madrid. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'LaLiga',
    teams: 'Villarreal vs Sevilla',
    madridTime: '14:00',
    confirmedOnScreens: true,
    noteEn: 'LaLiga matchday 18, 14:00 Madrid. LIVE on our screens.',
    noteEs: 'LaLiga jornada 18, 14:00 Madrid. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'LaLiga',
    teams: 'Real Madrid vs Getafe',
    madridTime: '16:15',
    confirmedOnScreens: true,
    noteEn: 'LaLiga matchday 18, 16:15 Madrid. LIVE on our screens.',
    noteEs: 'LaLiga jornada 18, 16:15 Madrid. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'LaLiga',
    teams: 'Málaga vs Elche',
    madridTime: '18:30',
    confirmedOnScreens: true,
    noteEn: 'LaLiga matchday 18, 18:30 Madrid. LIVE on our screens.',
    noteEs: 'LaLiga jornada 18, 18:30 Madrid. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'LaLiga',
    teams: 'Racing vs Athletic',
    madridTime: '18:30',
    confirmedOnScreens: true,
    noteEn: 'LaLiga matchday 18, 18:30 Madrid. LIVE on our screens.',
    noteEs: 'LaLiga jornada 18, 18:30 Madrid. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'LaLiga',
    teams: 'Celta vs Deportivo',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'LaLiga matchday 18, 21:00 Madrid. LIVE on our screens.',
    noteEs: 'LaLiga jornada 18, 21:00 Madrid. En directo en nuestras pantallas.',
  },

  // Liga Endesa J16 Sat 2 Jan — Radar 27 Dec 2026. Agenda only. NO channel.
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'Liga Endesa',
    teams: 'Real Madrid vs Laguna Tenerife',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'Liga Endesa matchday 16, 21:00 Madrid. LIVE on our screens.',
    noteEs: 'Liga Endesa jornada 16, 21:00 Madrid. En directo en nuestras pantallas.',
  },

  // Premier MW20 Tue 5 – Thu 7 Jan — agenda only (FPL event 20).
{
    dateKey: '2027-01-05',
    whenLabel: 'Tue 5 Jan',
    competition: 'Premier League',
    teams: 'Arsenal vs Brentford',
    madridTime: '20:30',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-05',
    whenLabel: 'Tue 5 Jan',
    competition: 'Premier League',
    teams: 'Brighton vs Bournemouth',
    madridTime: '20:30',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-05',
    whenLabel: 'Tue 5 Jan',
    competition: 'Premier League',
    teams: 'Everton vs Aston Villa',
    madridTime: '20:30',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-05',
    whenLabel: 'Tue 5 Jan',
    competition: 'Premier League',
    teams: 'Nottingham Forest vs Hull City',
    madridTime: '20:30',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-05',
    whenLabel: 'Tue 5 Jan',
    competition: 'Premier League',
    teams: 'Sunderland vs Liverpool',
    madridTime: '21:15',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-06',
    whenLabel: 'Wed 6 Jan',
    competition: 'Premier League',
    teams: 'Crystal Palace vs Chelsea',
    madridTime: '20:30',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-06',
    whenLabel: 'Wed 6 Jan',
    competition: 'Premier League',
    teams: 'Fulham vs Tottenham',
    madridTime: '20:30',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-06',
    whenLabel: 'Wed 6 Jan',
    competition: 'Premier League',
    teams: 'Ipswich Town vs Coventry City',
    madridTime: '20:30',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-06',
    whenLabel: 'Wed 6 Jan',
    competition: 'Premier League',
    teams: 'Leeds vs Manchester City',
    madridTime: '21:15',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-07',
    whenLabel: 'Thu 7 Jan',
    competition: 'Premier League',
    teams: 'Manchester United vs Newcastle',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'LIVE on our screens.',
    noteEs: 'En directo en nuestras pantallas.',
  },

  // Copa del Rey round of 16 — RFEF noticias octavos horarios (22 Dec 2026). Meeting-point hub for Madrid ties.
{
    dateKey: '2027-01-05',
    whenLabel: 'Tue 5 Jan',
    competition: 'Copa del Rey',
    teams: 'CF Rayo Majadahonda vs Atlético de Madrid',
    teamsEs: 'CF Rayo Majadahonda vs Atlético de Madrid',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'Copa del Rey round of 16, Cerro del Espino, Majadahonda. LIVE on our screens at Dubliners near Sol.',
    noteEs: 'Copa del Rey, octavos, Cerro del Espino (Majadahonda). En directo en nuestras pantallas en Dubliners junto a Sol.',
    link: {
      href: '/copa-del-rey-round-of-16-january-meeting-point-sol/',
      hrefEs: '/es/copa-rey-octavos-enero-punto-encuentro-sol/',
      labelEn: 'Copa del Rey round of 16 — meeting point near Sol',
      labelEs: 'Copa del Rey octavos — punto de encuentro junto a Sol',
    },
  },
{
    dateKey: '2027-01-06',
    whenLabel: 'Wed 6 Jan',
    competition: 'Copa del Rey',
    teams: 'Antequera CF vs Real Sociedad',
    madridTime: '16:30',
    confirmedOnScreens: true,
    noteEn: 'Copa del Rey round of 16. LIVE on our screens.',
    noteEs: 'Copa del Rey, octavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-06',
    whenLabel: 'Wed 6 Jan',
    competition: 'Copa del Rey',
    teams: 'Athletic Club vs RC Deportivo',
    madridTime: '18:45',
    confirmedOnScreens: true,
    noteEn: 'Copa del Rey round of 16. LIVE on our screens.',
    noteEs: 'Copa del Rey, octavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-06',
    whenLabel: 'Wed 6 Jan',
    competition: 'Copa del Rey',
    teams: 'CE Europa vs Real Madrid',
    teamsEs: 'CE Europa vs Real Madrid',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'Copa del Rey round of 16, Nou Sardenya, Barcelona. LIVE on our screens at Dubliners near Sol.',
    noteEs: 'Copa del Rey, octavos, Nou Sardenya (Barcelona). En directo en nuestras pantallas en Dubliners junto a Sol.',
    link: {
      href: '/copa-del-rey-round-of-16-january-meeting-point-sol/',
      hrefEs: '/es/copa-rey-octavos-enero-punto-encuentro-sol/',
      labelEn: 'Copa del Rey round of 16 — meeting point near Sol',
      labelEs: 'Copa del Rey octavos — punto de encuentro junto a Sol',
    },
  },
{
    dateKey: '2027-01-07',
    whenLabel: 'Thu 7 Jan',
    competition: 'Copa del Rey',
    teams: 'CD Castellón vs Real Betis',
    madridTime: '19:00',
    confirmedOnScreens: true,
    noteEn: 'Copa del Rey round of 16. LIVE on our screens.',
    noteEs: 'Copa del Rey, octavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-07',
    whenLabel: 'Thu 7 Jan',
    competition: 'Copa del Rey',
    teams: 'CD Tenerife vs Sevilla',
    madridTime: '20:00',
    confirmedOnScreens: true,
    noteEn: 'Copa del Rey round of 16; 19:00 Canarias = 20:00 Madrid. LIVE on our screens.',
    noteEs: 'Copa del Rey, octavos; 19:00 Canarias = 20:00 Madrid. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-07',
    whenLabel: 'Thu 7 Jan',
    competition: 'Copa del Rey',
    teams: 'Valencia vs Deportivo Alavés',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'Copa del Rey round of 16. LIVE on our screens.',
    noteEs: 'Copa del Rey, octavos. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-07',
    whenLabel: 'Thu 7 Jan',
    competition: 'Copa del Rey',
    teams: 'Real Sporting vs FC Barcelona',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'Copa del Rey round of 16, El Molinón. LIVE on our screens.',
    noteEs: 'Copa del Rey, octavos, El Molinón. En directo en nuestras pantallas.',
  },

{
    dateKey: '2026-12-29',
    whenLabel: 'Tue 29 Dec',
    competition: 'EuroLeague',
    teams: 'Real Madrid vs Dubai Basketball',
    madridTime: '21:00',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'EuroLeague basketball, 21:00 Madrid, Movistar Arena. LIVE on our screens at Dubliners; meeting point near Puerta del Sol.',
    noteEs: 'Baloncesto EuroLeague, 21:00 Madrid, Movistar Arena. En directo en nuestras pantallas en Dubliners; punto de encuentro junto a Sol.',
    link: {
      href: '/dubai-basketball-fans-madrid/',
      hrefEs: '/dubai-basketball-fans-madrid/',
      labelEn: 'Dubai Basketball fans in Madrid: meeting point (EN)',
      labelEs: 'Afición Dubai Basketball en Madrid: punto de encuentro (EN)',
      hreflang: 'en',
    },
  },
{
    dateKey: '2027-01-07',
    whenLabel: 'Thu 7 Jan',
    competition: 'EuroLeague',
    teams: 'Real Madrid vs Olympiacos Piraeus',
    madridTime: '20:45',
    confirmedOnScreens: true,
    noteEn: 'EuroLeague basketball, Regular Season Round 21, 20:45 Madrid, Movistar Arena. LIVE on our screens at Dubliners; meeting point near Puerta del Sol, less than a minute from Sol.',
    noteEs: 'Baloncesto EuroLeague, temporada regular jornada 21, 20:45 Madrid, Movistar Arena. En directo en nuestras pantallas en Dubliners; punto de encuentro junto a Sol.',
    link: {
      href: '/olympiacos-basketball-fans-madrid/',
      hrefEs: '/olympiacos-basketball-fans-madrid/',
      labelEn: 'Olympiacos basketball fans in Madrid: meeting point (EN)',
      labelEs: 'Afición Olympiacos en Madrid: punto de encuentro (EN)',
      hreflang: 'en',
    },
  },

{
    dateKey: '2027-01-09',
    whenLabel: 'Sat 9 Jan',
    competition: 'Champions Cup rugby',
    teams: 'Leinster Rugby vs Section Paloise',
    madridTime: '18:30',
    confirmedOnScreens: true,
    noteEn: 'Champions Cup Round 3, Pool 1, Laya Arena. LIVE on our big screens at Dubliners; meeting point near Puerta del Sol, less than a minute from Sol.',
    noteEs: 'Champions Cup ronda 3, grupo 1, Laya Arena. En directo en nuestras pantallas grandes en Dubliners; punto de encuentro junto a Sol.',
    link: CHAMPIONS_CUP_R3_LINK,
  },
{
    dateKey: '2027-01-10',
    whenLabel: 'Sun 10 Jan',
    competition: 'Champions Cup rugby',
    teams: 'Union Bordeaux Bègles vs Munster Rugby',
    madridTime: '16:15',
    confirmedOnScreens: true,
    noteEn: 'Champions Cup Round 3, Pool 3, Stade Chaban-Delmas. LIVE on our big screens at Dubliners; meeting point near Puerta del Sol, less than a minute from Sol.',
    noteEs: 'Champions Cup ronda 3, grupo 3, Stade Chaban-Delmas. En directo en nuestras pantallas grandes en Dubliners; punto de encuentro junto a Sol.',
    link: CHAMPIONS_CUP_R3_LINK,
  },

  // NFL Week 17 — nfl.com/schedules/2026/by-week/week-17 via Radar 24 Dec 2026 + 27 Dec. Eagles–49ers Sun 3 Jan 22:25. Chiefs–Chargers Sun 3 02:00 on the board (Saturday night close 02:30). Broncos–Patriots Mon 4 02:20 off (Sunday close 02:00). NO channel.
{
    dateKey: '2027-01-02',
    whenLabel: 'Sat 2 Jan',
    competition: 'NFL',
    teams: 'Commanders vs Jaguars',
    madridTime: '22:30',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'NFL',
    teams: 'Chiefs vs Chargers',
    madridTime: '02:00',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'NFL',
    teams: 'Rams vs Buccaneers',
    madridTime: '19:00',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'NFL',
    teams: 'Saints vs Falcons',
    madridTime: '19:00',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'NFL',
    teams: 'Seahawks vs Panthers',
    madridTime: '19:00',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'NFL',
    teams: 'Colts vs Browns',
    madridTime: '19:00',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'NFL',
    teams: 'Giants vs Cowboys',
    madridTime: '19:00',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'NFL',
    teams: 'Bills vs Dolphins',
    madridTime: '19:00',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'NFL',
    teams: 'Vikings vs Jets',
    madridTime: '19:00',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'NFL',
    teams: 'Steelers vs Titans',
    madridTime: '19:00',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'NFL',
    teams: 'Raiders vs Cardinals',
    madridTime: '22:05',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'NFL',
    teams: 'Eagles vs 49ers',
    madridTime: '22:25',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-03',
    whenLabel: 'Sun 3 Jan',
    competition: 'NFL',
    teams: 'Lions vs Bears',
    madridTime: '22:25',
    confirmedOnScreens: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
{
    dateKey: '2027-01-04',
    whenLabel: 'Mon 4 Jan',
    competition: 'NFL',
    teams: 'Broncos vs Patriots',
    madridTime: '02:20',
    confirmedOnScreens: true,
    hideFromAgenda: true,
    noteEn: 'NFL Week 17. LIVE on our screens.',
    noteEs: 'NFL jornada 17. En directo en nuestras pantallas.',
  },
  // EuroLeague / UEFA January 2027 — api-live.euroleague.net E2026_224 (Thu 14 Jan 20:45) and E2026_236 (Thu 21 Jan 20:45), confirmedHour; LASK UEFA match 2049661 Tue 19 Jan 21:00. NO channel.
{
    dateKey: '2027-01-14',
    whenLabel: 'Thu 14 Jan',
    competition: 'EuroLeague',
    teams: 'Real Madrid vs Anadolu Efes',
    madridTime: '20:45',
    confirmedOnScreens: true,
    noteEn: 'EuroLeague basketball, Regular Season Round 23, 20:45 Madrid, Movistar Arena. LIVE on our screens at Dubliners; meeting point near Puerta del Sol, less than a minute from Sol.',
    noteEs: 'Baloncesto EuroLeague, temporada regular jornada 23, 20:45 Madrid, Movistar Arena. En directo en nuestras pantallas en Dubliners; punto de encuentro junto a Sol.',
    link: {
      href: '/anadolu-efes-fans-madrid/',
      hrefEs: '/anadolu-efes-fans-madrid/',
      labelEn: 'Anadolu Efes basketball fans in Madrid: meeting point (EN)',
      labelEs: 'Afición Anadolu Efes en Madrid: punto de encuentro (EN)',
      hreflang: 'en',
    },
  },
{
    dateKey: '2027-01-16',
    whenLabel: 'Sat 16 Jan',
    competition: 'Champions Cup rugby',
    teams: 'Munster Rugby vs Gloucester Rugby',
    madridTime: '18:30',
    confirmedOnScreens: true,
    noteEn: 'Champions Cup Round 4, Pool 3, Thomond Park. LIVE on our big screens at Dubliners; meeting point near Puerta del Sol, less than a minute from Sol.',
    noteEs: 'Champions Cup ronda 4, grupo 3, Thomond Park. En directo en nuestras pantallas grandes en Dubliners; punto de encuentro junto a Sol.',
    link: CHAMPIONS_CUP_R4_LINK,
  },
{
    dateKey: '2027-01-16',
    whenLabel: 'Sat 16 Jan',
    competition: 'Champions Cup rugby',
    teams: 'Leicester Tigers vs Leinster Rugby',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'Champions Cup Round 4, Pool 1, Mattioli Woods Welford Road. LIVE on our big screens at Dubliners; meeting point near Puerta del Sol, less than a minute from Sol.',
    noteEs: 'Champions Cup ronda 4, grupo 1, Mattioli Woods Welford Road. En directo en nuestras pantallas grandes en Dubliners; punto de encuentro junto a Sol.',
    link: CHAMPIONS_CUP_R4_LINK,
  },
{
    dateKey: '2027-01-19',
    whenLabel: 'Tue 19 Jan',
    competition: 'UEFA Champions League',
    teams: 'Real Madrid vs LASK',
    madridTime: '21:00',
    confirmedOnScreens: true,
    noteEn: 'UEFA Champions League, league phase, 21:00 Madrid, Santiago Bernabéu. LIVE on our screens at Dubliners; meeting point near Puerta del Sol.',
    noteEs: 'UEFA Champions League, fase liga, 21:00 Madrid, Santiago Bernabéu. En directo en nuestras pantallas en Dubliners; punto de encuentro junto a Sol.',
    link: {
      href: '/lask-fans-madrid/',
      hrefEs: '/lask-fans-madrid/',
      labelEn: 'LASK fans in Madrid: meeting point (EN)',
      labelEs: 'Afición LASK en Madrid: punto de encuentro (EN)',
      hreflang: 'en',
    },
  },
{
    dateKey: '2027-01-21',
    whenLabel: 'Thu 21 Jan',
    competition: 'EuroLeague',
    teams: 'Real Madrid vs Maccabi Tel Aviv',
    madridTime: '20:45',
    confirmedOnScreens: true,
    noteEn: 'EuroLeague basketball, Regular Season Round 24, 20:45 Madrid, Movistar Arena. LIVE on our screens at Dubliners; meeting point near Puerta del Sol, less than a minute from Sol.',
    noteEs: 'Baloncesto EuroLeague, temporada regular jornada 24, 20:45 Madrid, Movistar Arena. En directo en nuestras pantallas en Dubliners; punto de encuentro junto a Sol.',
    link: {
      href: '/maccabi-basketball-fans-madrid/',
      hrefEs: '/maccabi-basketball-fans-madrid/',
      labelEn: 'Maccabi basketball fans in Madrid: meeting point (EN)',
      labelEs: 'Afición Maccabi en Madrid: punto de encuentro (EN)',
      hreflang: 'en',
    },
  },
  // Men’s Six Nations 2027 — 15 rows. Times verified 2 Dec 2026 (brief / FIXTURES.md).
  // Kept off the December board: do not raise AGENDA_BOARD_THROUGH for these dates here.
  ...SIX_NATIONS_2027.map((m) => ({
    dateKey: m.dateKey,
    whenLabel: m.whenLabelEn,
    competition: "Men's Six Nations",
    competitionEs: 'Seis Naciones masculino',
    teams: `${m.homeEn} vs ${m.awayEn}`,
    teamsEs: `${m.homeEs} vs ${m.awayEs}`,
    madridTime: m.timeMadrid,
    confirmedOnScreens: true as const,
    noteEn: `${m.venueEn}. LIVE on our screens.`,
    noteEs: `${m.venueEs}. En directo en nuestras pantallas.`,
    link: SIX_NATIONS_LINK,
  })),
];

/** Human sport label for board rows (presentation only — does not change gates). */
export function sportLabel(competition: string): string {
  const c = competition.toLowerCase();
  if (c.startsWith('concert')) return 'Event';
  if (c.includes('nfl')) return 'NFL';
  if (c.includes('ncaa')) return 'College football';
  if (c.includes('nba')) return 'NBA';
  if (c.includes('nhl')) return 'NHL';
  if (c.includes('mlb')) return 'MLB';
  if (c.includes('euroleague') || c.includes('liga endesa')) return 'Basketball';
  if (c.includes('formula') || c === 'f1') return 'Formula 1';
  if (c.includes('motogp')) return 'MotoGP';
  if (c.includes('rugby') || c.includes('urc') || c.includes('six nations') || c.includes('top 14') || c.includes('wxv')) return 'Rugby';
  if (c.includes('tennis') || c.includes('atp') || c.includes('wta') || c.includes('masters')) {
    return 'Tennis';
  }
  return 'Football';
}

/** Spanish sport label for Partidos board. */
export function sportLabelEs(competition: string): string {
  const en = sportLabel(competition);
  if (en === 'Football') return 'Fútbol';
  if (en === 'Formula 1') return 'Fórmula 1';
  if (en === 'MotoGP') return 'MotoGP';
  if (en === 'Tennis') return 'Tenis';
  if (en === 'Event') return 'Evento';
  if (en === 'Basketball') return 'Baloncesto';
  if (en === 'College football') return 'Fútbol americano universitario';
  return en; // NFL, NBA, Rugby
}

/** Today's calendar date YYYY-MM-DD in Europe/Madrid. */
export function madridToday(d: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
}

/** Sunday YYYY-MM-DD of the Madrid week containing `dateKey` (week starts Monday). */
export function madridWeekEnd(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  const dow = dt.getUTCDay();
  const add = dow === 0 ? 0 : 7 - dow;
  dt.setUTCDate(dt.getUTCDate() + add);
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

/** Madrid local wall-clock HH:mm (24h). Returns null if Intl fails (fail closed). */
export function madridNowHm(d: Date = new Date()): string | null {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Madrid',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(d);
    const hour = parts.find((p) => p.type === 'hour')?.value;
    const minute = parts.find((p) => p.type === 'minute')?.value;
    if (!hour || !minute) return null;
    return `${hour.padStart(2, '0')}:${minute.padStart(2, '0')}`;
  } catch {
    return null;
  }
}

/** Standard duration per sport (minutes) used to decide when a fixture has finished. */
export const SPORT_DURATION_MIN: Record<string, number> = {
  Football: 120, // 90' + half-time + stoppage
  Rugby: 120,
  NFL: 210, // ~3h30
  'College football': 225,
  'Formula 1': 150, // ~2h30
  MotoGP: 120,
  NBA: 150,
  NHL: 150,
  MLB: 210,
  Basketball: 120,
  Tennis: 180, // best-of-3/5 varies; 3h is a conservative default
};
/** Any other sport: 3h (documented default). */
export const DEFAULT_DURATION_MIN = 180;

export function fixtureDurationMin(f: Fixture): number {
  if (f.approxDurationMin && f.approxDurationMin > 0) return f.approxDurationMin;
  return SPORT_DURATION_MIN[sportLabel(f.competition)] ?? DEFAULT_DURATION_MIN;
}

/** Offset (ms) of Europe/Madrid vs UTC at a given instant. */
function madridOffsetMs(epochMs: number): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(new Date(epochMs));
  const g = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute'), g('second'));
  return asUtc - Math.floor(epochMs / 1000) * 1000;
}

/** Epoch ms of a Madrid wall-clock time (handles CET/CEST). */
export function madridWallToEpoch(dateKey: string, hm: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  const [hh, mm] = hm.split(':').map(Number);
  const naive = Date.UTC(y, m - 1, d, hh, mm);
  let t = naive - madridOffsetMs(naive);
  t = naive - madridOffsetMs(t);
  return t;
}

/** ISO 8601 with the correct Madrid offset for that day (+02:00 CEST / +01:00 CET). */
export function madridIsoWithOffset(dateKey: string, hm: string): string {
  const epoch = madridWallToEpoch(dateKey, hm);
  const offMin = Math.round(madridOffsetMs(epoch) / 60_000);
  const sign = offMin >= 0 ? '+' : '-';
  const a = Math.abs(offMin);
  const off = `${sign}${String(Math.floor(a / 60)).padStart(2, '0')}:${String(a % 60).padStart(2, '0')}`;
  return `${dateKey}T${hm}:00${off}`;
}

/** ISO 8601 (Europe/Madrid offset) for an epoch instant — used as SportsEvent endDate. */
export function madridIsoFromEpoch(epochMs: number): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(new Date(epochMs));
  const g = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const dateKey = `${g('year')}-${g('month')}-${g('day')}`;
  const hm = `${g('hour')}:${g('minute')}`;
  return madridIsoWithOffset(dateKey, hm);
}

export function fixtureStartMs(f: Fixture): number {
  if (f.startUtc) return Date.parse(f.startUtc);
  return madridWallToEpoch(f.dateKey, f.madridTime);
}
export function fixtureEndMs(f: Fixture): number {
  return fixtureStartMs(f) + fixtureDurationMin(f) * 60_000;
}

/** Soonest first: dateKey then madridTime. Stable for same-slot ties (array order). */
export function sortFixturesSoonestFirst(list: Fixture[]): Fixture[] {
  return [...list].sort((a, b) => {
    if (a.dateKey !== b.dateKey) return a.dateKey < b.dateKey ? -1 : 1;
    if (a.madridTime !== b.madridTime) return a.madridTime < b.madridTime ? -1 : 1;
    return 0;
  });
}

const WEEKDAY_FROM_DATE_KEY: WeekdayEn[] = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function weekdayEnFromDateKey(dateKey: string): WeekdayEn {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return WEEKDAY_FROM_DATE_KEY[dt.getUTCDay()];
}

/**
 * Hide kick-offs in the 00:00–05:59 slice that start at or after the previous
 * service day’s close (Sun–Thu 02:00, Fri–Sat 02:30). Saturday night runs until
 * 02:30, so Sunday 02:00 is in hours; Sunday night closes 02:00, so Monday 02:20 is out.
 */
export function fixtureKickoffBeforeClose(f: Fixture): boolean {
  const [hh, mm] = f.madridTime.split(':').map(Number);
  if (hh >= 6) return true;
  const kickMin = hh * 60 + mm;
  const [y, m, d] = f.dateKey.split('-').map(Number);
  const prev = new Date(Date.UTC(y, m - 1, d));
  prev.setUTCDate(prev.getUTCDate() - 1);
  const yy = prev.getUTCFullYear();
  const mo = String(prev.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(prev.getUTCDate()).padStart(2, '0');
  const serviceDateKey = `${yy}-${mo}-${dd}`;
  const day = weekdayEnFromDateKey(serviceDateKey);
  const row = OPENING_HOURS.find((x) => x.day === day);
  if (!row) return true;
  const closeMin = Number(row.closes.split(':')[0]) * 60 + Number(row.closes.split(':')[1]);
  return kickMin < closeMin;
}

/**
 * SINGLE agenda rule for EN + ES, Today/Hoy + Upcoming/Próximos (Europe/Madrid).
 * - finished (now >= start + sport duration) → hidden everywhere
 * - TODAY: kickoff on today's Madrid date, or already started and not finished
 *   (covers late games that run past midnight)
 * - UPCOMING: kickoff on a later Madrid date, still inside this week (through Sunday)
 * Board may extend through Sunday 29 Nov 2026 (owner agenda lock 23–29 Nov).
 * The client script (FixtureAntiStale) hides finished rows; the board HTML only includes this week.
 */

/** Latest Madrid calendar day on the fixture board (extends through Sun 10 Jan 2027 Champions Cup R3 Munster). */
/** 24 Dec 2026: extended to Thu 21 Jan 2027 so RM–Anadolu Efes (14 Jan), RM–LASK (19 Jan) and RM–Maccabi (21 Jan) show on the agenda. Six Nations rows start 5 Feb. */
const AGENDA_BOARD_THROUGH = '2027-01-21';

function agendaBoardEndKey(weekEnd: string): string {
  return weekEnd < AGENDA_BOARD_THROUGH ? AGENDA_BOARD_THROUGH : weekEnd;
}
/** Home EN/ES PSV eve video band — owner 23 Nov 2026; off after Tue 24 Nov 17:00 Europe/Madrid. */
export const PSV_HOME_VIDEO_UNTIL_ISO = '2026-11-24T17:00:00+01:00';

export function psvHomeVideoActive(now: Date = buildNow()): boolean {
  return now.getTime() < new Date(PSV_HOME_VIDEO_UNTIL_ISO).getTime();
}

export function buildNow(): Date {
  // AGENDA_NOW=ISO — deploy sets Europe/Madrid local now so “today” is the Madrid calendar date,
  // not the runner’s UTC date. Tests: AGENDA_NOW=2026-10-09T20:50:00+02:00 npm run build
  const v = typeof process !== 'undefined' ? process.env?.AGENDA_NOW : undefined;
  return v ? new Date(v) : new Date();
}

export function agendaAt(now: Date = buildNow()): { todayKey: string; today: Fixture[]; upcoming: Fixture[]; weekEnd: string } {
  const todayKey = madridToday(now);
  const weekEnd = agendaBoardEndKey(madridWeekEnd(todayKey));
  const t = now.getTime();
  const live = sortFixturesSoonestFirst(FIXTURES).filter(
    (f) =>
      t < fixtureEndMs(f) &&
      f.dateKey <= weekEnd &&
      !f.hideFromAgenda &&
      fixtureKickoffBeforeClose(f),
  );
  const today = live.filter((f) => f.dateKey === todayKey || (f.dateKey < todayKey && fixtureStartMs(f) <= t));
  const upcoming = live.filter((f) => f.dateKey > todayKey);
  return { todayKey, today, upcoming, weekEnd };
}

/** True if the fixture has not finished yet at `now`. */
export function isCurrentFixture(f: Fixture, now: Date = new Date()): boolean {
  return now.getTime() < fixtureEndMs(f);
}

/** Build-time: today’s not-finished fixtures. */
export function fixturesForToday(now: Date = new Date()): Fixture[] {
  return agendaAt(now).today;
}

/** Build-time: today (not finished) + upcoming. */
export function fixturesForWeek(now: Date = new Date()): Fixture[] {
  const a = agendaAt(now);
  return [...a.today, ...a.upcoming];
}

/** Premier League or UEFA Champions League competition (SEO SportsEvent filter). */
export function isPremierOrChampions(competition: string): boolean {
  const c = competition.toLowerCase();
  return c.includes('premier league') || c.includes('champions league');
}

/**
 * SportsEvent JSON-LD for Confirmed Premier / Champions fixtures still current this week.
 * Location = Dubliners Irish Pub, Espoz y Mina 7, Sol, Madrid. Kick-off Europe/Madrid (offset per date: CEST/CET).
 */
export function sportsEventsJsonLd(
  fixtures: Fixture[],
  opts: { pageUrl: string; lang?: 'en' | 'es' },
): Record<string, unknown>[] {
  const lang = opts.lang ?? 'en';
  const venue = dublinersPubLocation();
  return fixtures
    .filter((f) => f.confirmedOnScreens && isPremierOrChampions(f.competition))
    .map((f) => {
      const parts = f.teams.split(' vs ');
      const description =
        lang === 'es'
          ? `Ver ${f.teams} (${f.competition}) en pantallas en Dubliners, pub irlandés en Sol, Espoz y Mina 7, Madrid.`
          : `Watch ${f.teams} (${f.competition}) on screens at Dubliners Irish Pub near Sol, Espoz y Mina 7, Madrid.`;
      const ev: Record<string, unknown> = {
        '@context': 'https://schema.org',
        '@type': 'SportsEvent',
        name: `${f.teams} — ${f.competition}`,
        description,
        startDate: f.startUtc ? `${f.dateKey}T${f.madridTime}:00+02:00` : madridIsoWithOffset(f.dateKey, f.madridTime),
        endDate: madridIsoFromEpoch(fixtureEndMs(f)),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: venue,
        organizer: dublinersOrganizer(),
        url: opts.pageUrl,
      };
      if (parts.length === 2) {
        ev.homeTeam = { '@type': 'SportsTeam', name: parts[0].trim() };
        ev.awayTeam = { '@type': 'SportsTeam', name: parts[1].trim() };
      }
      return ev;
    });
}

/**
 * @deprecated Build-time snapshot only — do not treat as runtime “today”.
 * Prefer madridToday() / fixturesForToday() / fixturesForWeek(), plus client anti-stale.
 */
export const PREVIEW_TODAY = madridToday();
