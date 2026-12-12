/**
 * Investec Champions Cup round 2 — Friday 11 to Sunday 13 December 2026 (Madrid kick-offs).
 * Saturday Irish pair: local venue kick-off + winter conversion to Madrid (CET).
 * Sources: leinsterrugby.ie fixture/view/169 (17:30 Dublin → 18:30 Madrid);
 * munsterrugby.ie fixture/view/1440 (20:00 Bristol → 21:00 Madrid).
 * Revalidated 8 Dec 2026 (T−4): same kick-offs; epcrugby.com match 293335 lists 20:00 Ashton Gate.
 *
 * Full Round 2 weekend (T−3, 9 Dec 2026): ISO dates from epcrugby.com/champions-cup/matches
 * (match ids 293329–293340). Timestamps treated as UTC / UK winter time; Madrid = CET (UTC+1).
 * Leinster 293332 2026-12-12T17:30:00.000Z → 18:30 Madrid.
 * Munster 293335 2026-12-12T20:00:00.000Z → 21:00 Madrid.
 *
 * Revalidated 10 Dec 2026 (T−2): leinsterrugby.ie fixture/view/169 still 17:30 Laya Arena
 * (unix 1797096600 = 2026-12-12 17:30 London / 18:30 Madrid); munsterrugby.ie fixture/view/1440
 * still 20:00 Ashton Gate (unix 1797105600 = 20:00 London / 21:00 Madrid); epcrugby.com 293332
 * still “Sat, 12 Dec 2026 - 17:30” Laya Arena. Times unchanged.
 *
 * Revalidated 10 Dec 2026 (T−2, expats note): epcrugby.com match 293332 still
 * “Sat, 12 Dec 2026  - 17:30” Laya Arena; match 293335 still
 * “Sat, 12 Dec 2026  - 20:00” Ashton Gate. Madrid CET: 18:30 / 21:00. Unchanged.
 *
 * Revalidated 11 Dec 2026 (T−1): epcrugby.com 293332 still “Sat, 12 Dec 2026  - 17:30”
 * Laya Arena; 293335 still “Sat, 12 Dec 2026  - 20:00” Ashton Gate.
 * leinsterrugby.ie fixture/view/169 data-start-time=1797096600 (17:30 GMT → 18:30 Madrid);
 * munsterrugby.ie fixture/view/1440 data-start-time=1797105600 (20:00 GMT → 21:00 Madrid).
 * Times unchanged.
 *
 * Revalidated 11 Dec 2026 (T−1, Sale/Bristol travelling fans): HTML on
 * epcrugby.com 293332 still “Sat, 12 Dec 2026  - 17:30” Laya Arena;
 * 293335 still “Sat, 12 Dec 2026  - 20:00” Ashton Gate. Madrid CET: 18:30 / 21:00.
 * Markdown converters may show 12:30 / 15:00 (US Eastern); the raw HTML is local.
 * Times unchanged.
 *
 * Revalidated 12 Dec 2026 (T0, today at Sol): raw HTML on
 * epcrugby.com 293332 still “Sat, 12 Dec 2026  - 17:30” Laya Arena
 * (`2026-12-12T17:30:00.000Z`); 293335 still “Sat, 12 Dec 2026  - 20:00”
 * Ashton Gate (`2026-12-12T20:00:00.000Z`). Madrid CET: 18:30 / 21:00.
 * Markdown converters may show 12:30 / 15:00 (US Eastern); the raw HTML is local.
 * Times unchanged.
 */
export const CHAMPIONS_CUP_GUIDE_EN = '/leinster-munster-champions-cup-madrid/';
export const CHAMPIONS_CUP_GUIDE_ES = '/es/champions-cup-rugby-leinster-munster-madrid/';

export const CHAMPIONS_CUP_R2_DATE = '2026-12-12';

export const CHAMPIONS_CUP_R2_FIXTURES_URL = 'https://www.epcrugby.com/champions-cup/matches';
export const CHAMPIONS_CUP_R2_LEINSTER_URL = 'https://www.epcrugby.com/champions-cup/matches/293332';
export const CHAMPIONS_CUP_R2_MUNSTER_URL = 'https://www.epcrugby.com/champions-cup/matches/293335';

export const CHAMPIONS_CUP_R2_TIME_EN = '/leinster-munster-champions-cup-madrid/champions-cup-round-2-madrid-time/';
export const CHAMPIONS_CUP_R2_TIME_ES =
  '/es/champions-cup-rugby-leinster-munster-madrid/champions-cup-jornada-2-hora-madrid/';

export const CHAMPIONS_CUP_R2_XMAS_EN =
  '/leinster-munster-champions-cup-madrid/rugby-saturday-christmas-day-plan-sol/';
export const CHAMPIONS_CUP_R2_XMAS_ES =
  '/es/champions-cup-rugby-leinster-munster-madrid/sabado-rugby-navidad-plan-sol/';

export const CHAMPIONS_CUP_R2_EXPATS_EN =
  '/leinster-munster-champions-cup-madrid/irish-expats-madrid-champions-cup-saturday/';
export const CHAMPIONS_CUP_R2_EXPATS_ES =
  '/es/champions-cup-rugby-leinster-munster-madrid/irlandeses-en-madrid-champions-cup-sabado/';

export const CHAMPIONS_CUP_R2_TOMORROW_EN =
  '/leinster-munster-champions-cup-madrid/rugby-tomorrow-near-sol-quick-guide/';
export const CHAMPIONS_CUP_R2_TOMORROW_ES =
  '/es/champions-cup-rugby-leinster-munster-madrid/rugby-manana-junto-a-sol-guia-rapida/';

export const CHAMPIONS_CUP_R2_SALE_BRISTOL_EN =
  '/leinster-munster-champions-cup-madrid/sale-bristol-fans-madrid-saturday/';
export const CHAMPIONS_CUP_R2_SALE_BRISTOL_ES =
  '/es/champions-cup-rugby-leinster-munster-madrid/aficion-sale-bristol-madrid-sabado/';

export const CHAMPIONS_CUP_R2_TODAY_EN =
  '/leinster-munster-champions-cup-madrid/rugby-today-champions-cup-near-sol/';
export const CHAMPIONS_CUP_R2_TODAY_ES =
  '/es/champions-cup-rugby-leinster-munster-madrid/rugby-hoy-champions-cup-junto-a-sol/';

export const CHAMPIONS_CUP_R2_MATCHES = [
  {
    timeMadrid: '18:30',
    kickOffLocal: '17:30',
    venueEn: 'Laya Arena, Dublin',
    venueEs: 'Laya Arena, Dublín',
    en: 'Leinster v Sale Sharks',
    es: 'Leinster–Sale Sharks',
    highlight: true,
  },
  {
    timeMadrid: '21:00',
    kickOffLocal: '20:00',
    venueEn: 'Ashton Gate, Bristol',
    venueEs: 'Ashton Gate, Bristol',
    en: 'Bristol Bears v Munster',
    es: 'Bristol Bears–Munster',
    highlight: true,
  },
] as const;

export const CHAMPIONS_CUP_R2_WEEKEND = [
  {
    date: '2026-12-11',
    dayEn: 'Fri 11 Dec',
    dayEs: 'Vie 11 dic',
    timeMadrid: '21:00',
    kickOffLocal: '21:00',
    venueEn: 'Stade Jean Bouin, Paris',
    venueEs: 'Stade Jean Bouin, París',
    en: 'Stade Français Paris v Northampton Saints',
    es: 'Stade Français Paris–Northampton Saints',
    highlight: false,
    liveIrish: false,
  },
  {
    date: '2026-12-11',
    dayEn: 'Fri 11 Dec',
    dayEs: 'Vie 11 dic',
    timeMadrid: '21:00',
    kickOffLocal: '20:00',
    venueEn: 'Scotstoun Stadium, Glasgow',
    venueEs: 'Scotstoun Stadium, Glasgow',
    en: 'Glasgow Warriors v Section Paloise',
    es: 'Glasgow Warriors–Section Paloise',
    highlight: false,
    liveIrish: false,
  },
  {
    date: '2026-12-12',
    dayEn: 'Sat 12 Dec',
    dayEs: 'Sáb 12 dic',
    timeMadrid: '14:00',
    kickOffLocal: '15:00',
    venueEn: 'Ellis Park, Johannesburg',
    venueEs: 'Ellis Park, Johannesburgo',
    en: 'Lions v Stade Toulousain',
    es: 'Lions–Stade Toulousain',
    highlight: false,
    liveIrish: false,
  },
  {
    date: '2026-12-12',
    dayEn: 'Sat 12 Dec',
    dayEs: 'Sáb 12 dic',
    timeMadrid: '16:15',
    kickOffLocal: '15:15',
    venueEn: 'Mattioli Woods Welford Road, Leicester',
    venueEs: 'Mattioli Woods Welford Road, Leicester',
    en: 'Leicester Tigers v ASM Clermont Auvergne',
    es: 'Leicester Tigers–ASM Clermont Auvergne',
    highlight: false,
    liveIrish: false,
  },
  {
    date: '2026-12-12',
    dayEn: 'Sat 12 Dec',
    dayEs: 'Sáb 12 dic',
    timeMadrid: '16:15',
    kickOffLocal: '16:15',
    venueEn: 'Septeo Stadium, Montpellier',
    venueEs: 'Septeo Stadium, Montpellier',
    en: 'Montpellier Hérault Rugby v Vodacom Bulls',
    es: 'Montpellier Hérault Rugby–Vodacom Bulls',
    highlight: false,
    liveIrish: false,
  },
  {
    date: '2026-12-12',
    dayEn: 'Sat 12 Dec',
    dayEs: 'Sáb 12 dic',
    timeMadrid: '18:30',
    kickOffLocal: '17:30',
    venueEn: 'Laya Arena, Dublin',
    venueEs: 'Laya Arena, Dublín',
    en: 'Leinster Rugby v Sale Sharks',
    es: 'Leinster Rugby–Sale Sharks',
    highlight: true,
    liveIrish: true,
  },
  {
    date: '2026-12-12',
    dayEn: 'Sat 12 Dec',
    dayEs: 'Sáb 12 dic',
    timeMadrid: '18:30',
    kickOffLocal: '17:30',
    venueEn: 'StoneX Stadium, London',
    venueEs: 'StoneX Stadium, Londres',
    en: 'Saracens v Stade Rochelais',
    es: 'Saracens–Stade Rochelais',
    highlight: false,
    liveIrish: false,
  },
  {
    date: '2026-12-12',
    dayEn: 'Sat 12 Dec',
    dayEs: 'Sáb 12 dic',
    timeMadrid: '21:00',
    kickOffLocal: '20:00',
    venueEn: 'Ashton Gate, Bristol',
    venueEs: 'Ashton Gate, Bristol',
    en: 'Bristol Bears v Munster Rugby',
    es: 'Bristol Bears–Munster Rugby',
    highlight: true,
    liveIrish: true,
  },
  {
    date: '2026-12-12',
    dayEn: 'Sat 12 Dec',
    dayEs: 'Sáb 12 dic',
    timeMadrid: '21:00',
    kickOffLocal: '20:00',
    venueEn: 'Cardiff Arms Park, Cardiff',
    venueEs: 'Cardiff Arms Park, Cardiff',
    en: 'Cardiff Rugby v Bath Rugby',
    es: 'Cardiff Rugby–Bath Rugby',
    highlight: false,
    liveIrish: false,
  },
  {
    date: '2026-12-13',
    dayEn: 'Sun 13 Dec',
    dayEs: 'Dom 13 dic',
    timeMadrid: '14:00',
    kickOffLocal: '13:00',
    venueEn: 'Sandy Park, Exeter',
    venueEs: 'Sandy Park, Exeter',
    en: 'Exeter Chiefs v Connacht Rugby',
    es: 'Exeter Chiefs–Connacht Rugby',
    highlight: false,
    liveIrish: false,
  },
  {
    date: '2026-12-13',
    dayEn: 'Sun 13 Dec',
    dayEs: 'Dom 13 dic',
    timeMadrid: '16:15',
    kickOffLocal: '16:15',
    venueEn: 'Stade Chaban-Delmas, Bordeaux',
    venueEs: 'Stade Chaban-Delmas, Burdeos',
    en: 'Union Bordeaux Bègles v DHL Stormers',
    es: 'Union Bordeaux Bègles–DHL Stormers',
    highlight: false,
    liveIrish: false,
  },
  {
    date: '2026-12-13',
    dayEn: 'Sun 13 Dec',
    dayEs: 'Dom 13 dic',
    timeMadrid: '18:30',
    kickOffLocal: '18:30',
    venueEn: 'Plenitude Arena, Nanterre',
    venueEs: 'Plenitude Arena, Nanterre',
    en: 'Racing 92 v Gloucester Rugby',
    es: 'Racing 92–Gloucester Rugby',
    highlight: false,
    liveIrish: false,
  },
] as const;
