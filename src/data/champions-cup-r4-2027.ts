/**
 * Investec Champions Cup round 4 — Irish provinces, Saturday 16 January 2027.
 * Kick-offs Europe/Madrid (CET, UTC+1). Rechecked 27 December 2026 on epcrugby.com:
 * - match 293360 Munster Rugby v Gloucester Rugby, Pool 3, Thomond Park,
 *   datetime 2027-01-16T17:30:00.000Z, HTML “Sat, 16 Jan 2027 - 17:30” → 18:30 Madrid.
 * - match 293356 Leicester Tigers v Leinster Rugby, Pool 1, Mattioli Woods Welford Road,
 *   datetime 2027-01-16T20:00:00.000Z, HTML “Sat, 16 Jan 2027 - 20:00” → 21:00 Madrid.
 * Both matches LIVE on our big screens at Dubliners (owner brief 27 Dec 2026).
 * Rechecked 2 January 2027 (T−14): same HTML «Sat, 16 Jan 2027 - 17:30» / «Sat, 16 Jan 2027 - 20:00».
 */

export const CHAMPIONS_CUP_R4_GUIDE_EN = '/champions-cup-round-4-leinster-munster-madrid/';
export const CHAMPIONS_CUP_R4_GUIDE_ES = '/es/champions-cup-ronda-4-leinster-munster-madrid/';

/** T−14 reinforcement (2 Jan 2027): Saturday 16 Jan double bill LIVE near Sol. */
export const CHAMPIONS_CUP_R4_DOUBLE_EN =
  '/champions-cup-round-4-leinster-munster-madrid/saturday-double-bill-near-sol/';
export const CHAMPIONS_CUP_R4_DOUBLE_ES =
  '/es/champions-cup-ronda-4-leinster-munster-madrid/doble-sesion-sabado-junto-a-sol/';

/** Hide What’s On / Partidos / home cards after the Saturday double session. */
export const CHAMPIONS_CUP_R4_UNTIL = '2027-01-16';
export const CHAMPIONS_CUP_R4_ENDS_AT = '2027-01-16T23:59:00+01:00';

export const CHAMPIONS_CUP_R4_LEINSTER_URL =
  'https://www.epcrugby.com/champions-cup/clubs/leinster/fixtures-results';
export const CHAMPIONS_CUP_R4_MUNSTER_URL =
  'https://www.epcrugby.com/champions-cup/clubs/munster-rugby/fixtures-results';

export const CHAMPIONS_CUP_R4_MAPS_DIR =
  'https://www.google.com/maps/dir/?api=1&destination=Dubliners+Madrid&destination_place_id=ChIJLdKNhYAoQg0RE6Nxotwa1zw';

export const CHAMPIONS_CUP_R4_LINK = {
  href: CHAMPIONS_CUP_R4_GUIDE_EN,
  hrefEs: CHAMPIONS_CUP_R4_GUIDE_ES,
  labelEn: 'Champions Cup Round 4: Leinster and Munster near Sol',
  labelEs: 'Champions Cup ronda 4: Leinster y Munster junto a Sol',
} as const;

export const CHAMPIONS_CUP_R4_CARD_EN = {
  href: CHAMPIONS_CUP_R4_GUIDE_EN,
  label: 'Champions Cup Round 4: Leinster and Munster',
  note: 'Sat 16 Jan 18:30 · 21:00 · LIVE on our big screens',
  until: CHAMPIONS_CUP_R4_UNTIL,
  endsAt: CHAMPIONS_CUP_R4_ENDS_AT,
} as const;

export const CHAMPIONS_CUP_R4_CARD_ES = {
  href: CHAMPIONS_CUP_R4_GUIDE_ES,
  label: 'Champions Cup ronda 4: Leinster y Munster',
  note: 'Sáb 16 ene 18:30 · 21:00 · en directo en nuestras pantallas grandes',
  until: CHAMPIONS_CUP_R4_UNTIL,
  endsAt: CHAMPIONS_CUP_R4_ENDS_AT,
} as const;

export const CHAMPIONS_CUP_R4_MATCHES = [
  {
    dateKey: '2027-01-16',
    dayEn: 'Saturday 16 January 2027',
    dayEs: 'Sábado 16 de enero de 2027',
    whenLabelEn: 'Sat 16 Jan',
    whenLabelEs: 'Sáb 16 ene',
    timeMadrid: '18:30',
    kickOffLocal: '17:30',
    startDate: '2027-01-16T18:30:00+01:00',
    endDate: '2027-01-16T20:30:00+01:00',
    venueEn: 'Thomond Park, Limerick',
    venueEs: 'Thomond Park, Limerick',
    poolEn: 'Pool 3',
    poolEs: 'Grupo 3',
    en: 'Munster Rugby v Gloucester Rugby',
    es: 'Munster Rugby–Gloucester Rugby',
    homeEn: 'Munster Rugby',
    awayEn: 'Gloucester Rugby',
    homeEs: 'Munster Rugby',
    awayEs: 'Gloucester Rugby',
    epcrId: '293360',
    sourceUrl: CHAMPIONS_CUP_R4_MUNSTER_URL,
  },
  {
    dateKey: '2027-01-16',
    dayEn: 'Saturday 16 January 2027',
    dayEs: 'Sábado 16 de enero de 2027',
    whenLabelEn: 'Sat 16 Jan',
    whenLabelEs: 'Sáb 16 ene',
    timeMadrid: '21:00',
    kickOffLocal: '20:00',
    startDate: '2027-01-16T21:00:00+01:00',
    endDate: '2027-01-16T23:00:00+01:00',
    venueEn: 'Mattioli Woods Welford Road, Leicester',
    venueEs: 'Mattioli Woods Welford Road, Leicester',
    poolEn: 'Pool 1',
    poolEs: 'Grupo 1',
    en: 'Leicester Tigers v Leinster Rugby',
    es: 'Leicester Tigers–Leinster Rugby',
    homeEn: 'Leicester Tigers',
    awayEn: 'Leinster Rugby',
    homeEs: 'Leicester Tigers',
    awayEs: 'Leinster Rugby',
    epcrId: '293356',
    sourceUrl: CHAMPIONS_CUP_R4_LEINSTER_URL,
  },
] as const;
