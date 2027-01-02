/**
 * Investec Champions Cup round 3 — Irish provinces, Sat 9–Sun 10 January 2027.
 * Kick-offs Europe/Madrid (CET, UTC+1). Rechecked 22 December 2026 on epcrugby.com:
 * - match 293342 Leinster Rugby v Section Paloise, Pool 1, Laya Arena,
 *   datetime 2027-01-09T17:30:00.000Z, HTML “Sat, 9 Jan 2027 - 17:30” → 18:30 Madrid.
 * - match 293352 Union Bordeaux Bègles v Munster Rugby, Pool 3, Stade Chaban-Delmas,
 *   datetime 2027-01-10T15:15:00.000Z → 16:15 Madrid (same Z→CET conversion as Round 2).
 * Both matches LIVE on our big screens at Dubliners (owner brief 22 Dec 2026).
 * Rechecked 30 December 2026 (T−10) and 2 January 2027 (T−7): same datetimes
 * (293342 17:30Z → 18:30 Madrid; 293352 15:15Z → 16:15 Madrid).
 * HTML «Sat, 9 Jan 2027 - 17:30» / «Sun, 10 Jan 2027 - 15:15».
 */

export const CHAMPIONS_CUP_R3_GUIDE_EN = '/champions-cup-round-3-leinster-munster-madrid/';
export const CHAMPIONS_CUP_R3_GUIDE_ES = '/es/champions-cup-ronda-3-leinster-munster-madrid/';

/** T−14 reinforcement (26 Dec 2026): Leinster v Pau Saturday meeting point. */
export const CHAMPIONS_CUP_R3_LEINSTER_PAU_EN =
  '/champions-cup-round-3-leinster-munster-madrid/leinster-pau-saturday-meeting-point/';
export const CHAMPIONS_CUP_R3_LEINSTER_PAU_ES =
  '/es/champions-cup-ronda-3-leinster-munster-madrid/leinster-pau-sabado-punto-de-encuentro/';

/** T−13 reinforcement (28 Dec 2026): Bordeaux v Munster Sunday meeting point. */
export const CHAMPIONS_CUP_R3_BORDEAUX_MUNSTER_EN =
  '/champions-cup-round-3-leinster-munster-madrid/bordeaux-munster-sunday-meeting-point/';
export const CHAMPIONS_CUP_R3_BORDEAUX_MUNSTER_ES =
  '/es/champions-cup-ronda-3-leinster-munster-madrid/burdeos-munster-domingo-punto-de-encuentro/';

/** T−10 reinforcement (30 Dec 2026): full weekend guide (Saturday + Sunday). */
export const CHAMPIONS_CUP_R3_WEEKEND_EN =
  '/champions-cup-round-3-leinster-munster-madrid/rugby-weekend-9-10-january-sol/';
export const CHAMPIONS_CUP_R3_WEEKEND_ES =
  '/es/champions-cup-ronda-3-leinster-munster-madrid/fin-de-semana-rugby-9-10-enero-sol/';

/** T−7 reinforcement (2 Jan 2027): one week to both LIVE kick-offs near Sol. */
export const CHAMPIONS_CUP_R3_WEEK_OUT_EN =
  '/champions-cup-round-3-leinster-munster-madrid/one-week-to-irish-rugby-weekend-sol/';
export const CHAMPIONS_CUP_R3_WEEK_OUT_ES =
  '/es/champions-cup-ronda-3-leinster-munster-madrid/una-semana-para-el-rugby-irlandes-sol/';

/** Hide What’s On / Partidos / home cards after the Sunday match day. */
export const CHAMPIONS_CUP_R3_UNTIL = '2027-01-10';
export const CHAMPIONS_CUP_R3_ENDS_AT = '2027-01-10T23:59:00+01:00';

export const CHAMPIONS_CUP_R3_LEINSTER_URL =
  'https://www.epcrugby.com/champions-cup/clubs/leinster/fixtures-results';
export const CHAMPIONS_CUP_R3_MUNSTER_URL =
  'https://www.epcrugby.com/champions-cup/clubs/munster-rugby/fixtures-results';

export const CHAMPIONS_CUP_R3_MAPS_DIR =
  'https://www.google.com/maps/dir/?api=1&destination=Dubliners+Madrid&destination_place_id=ChIJLdKNhYAoQg0RE6Nxotwa1zw';

export const CHAMPIONS_CUP_R3_LINK = {
  href: CHAMPIONS_CUP_R3_GUIDE_EN,
  hrefEs: CHAMPIONS_CUP_R3_GUIDE_ES,
  labelEn: 'Champions Cup Round 3: Leinster and Munster near Sol',
  labelEs: 'Champions Cup ronda 3: Leinster y Munster junto a Sol',
} as const;

export const CHAMPIONS_CUP_R3_CARD_EN = {
  href: CHAMPIONS_CUP_R3_GUIDE_EN,
  label: 'Champions Cup Round 3: Leinster and Munster',
  note: 'Sat 9 Jan 18:30 · Sun 10 Jan 16:15 · LIVE on our big screens',
  until: CHAMPIONS_CUP_R3_UNTIL,
  endsAt: CHAMPIONS_CUP_R3_ENDS_AT,
} as const;

export const CHAMPIONS_CUP_R3_CARD_ES = {
  href: CHAMPIONS_CUP_R3_GUIDE_ES,
  label: 'Champions Cup ronda 3: Leinster y Munster',
  note: 'Sáb 9 ene 18:30 · dom 10 ene 16:15 · en directo en nuestras pantallas grandes',
  until: CHAMPIONS_CUP_R3_UNTIL,
  endsAt: CHAMPIONS_CUP_R3_ENDS_AT,
} as const;

export const CHAMPIONS_CUP_R3_MATCHES = [
  {
    dateKey: '2027-01-09',
    dayEn: 'Saturday 9 January 2027',
    dayEs: 'Sábado 9 de enero de 2027',
    whenLabelEn: 'Sat 9 Jan',
    whenLabelEs: 'Sáb 9 ene',
    timeMadrid: '18:30',
    kickOffLocal: '17:30',
    startDate: '2027-01-09T18:30:00+01:00',
    endDate: '2027-01-09T20:30:00+01:00',
    venueEn: 'Laya Arena, Dublin',
    venueEs: 'Laya Arena, Dublín',
    poolEn: 'Pool 1',
    poolEs: 'Grupo 1',
    en: 'Leinster Rugby v Section Paloise (Pau)',
    es: 'Leinster Rugby–Section Paloise (Pau)',
    homeEn: 'Leinster Rugby',
    awayEn: 'Section Paloise',
    homeEs: 'Leinster Rugby',
    awayEs: 'Section Paloise',
    epcrId: '293342',
    sourceUrl: CHAMPIONS_CUP_R3_LEINSTER_URL,
  },
  {
    dateKey: '2027-01-10',
    dayEn: 'Sunday 10 January 2027',
    dayEs: 'Domingo 10 de enero de 2027',
    whenLabelEn: 'Sun 10 Jan',
    whenLabelEs: 'Dom 10 ene',
    timeMadrid: '16:15',
    kickOffLocal: '15:15',
    startDate: '2027-01-10T16:15:00+01:00',
    endDate: '2027-01-10T18:15:00+01:00',
    venueEn: 'Stade Chaban-Delmas, Bordeaux',
    venueEs: 'Stade Chaban-Delmas, Burdeos',
    poolEn: 'Pool 3',
    poolEs: 'Grupo 3',
    en: 'Union Bordeaux Bègles v Munster Rugby',
    es: 'Union Bordeaux Bègles–Munster Rugby',
    homeEn: 'Union Bordeaux Bègles',
    awayEn: 'Munster Rugby',
    homeEs: 'Union Bordeaux Bègles',
    awayEs: 'Munster Rugby',
    epcrId: '293352',
    sourceUrl: CHAMPIONS_CUP_R3_MUNSTER_URL,
  },
] as const;
