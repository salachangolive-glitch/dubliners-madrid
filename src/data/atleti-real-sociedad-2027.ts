/**
 * Atlético de Madrid v Real Sociedad — LaLiga EA Sports jornada 20.
 * Saturday 16 January 2027, 16:15 Europe/Madrid, Riyadh Air Metropolitano.
 * Rechecked 2 January 2027 on
 * https://www.laliga.com/laliga-easports/resultados/2026-27/jornada-20
 * (SAB 16.01.2027 16:15 Atlético de Madrid VS Real Sociedad).
 *
 * Meeting-point pages (EN + ES) for visiting Real Sociedad fans. No owner
 * confirmation that Dubliners will show this match: do not promise a feed.
 *
 * Hide at match end (kick-off + 120 min). One Saturday meeting-point URL only.
 */

export const ATLETI_RS_EN_PATH = '/atletico-real-sociedad-meeting-point-sol-16-january/';
export const ATLETI_RS_ES_PATH = '/es/atletico-real-sociedad-punto-encuentro-sol-16-enero/';
export const ATLETI_RS_PATH = ATLETI_RS_ES_PATH;

/** Inclusive Madrid calendar day of the match (Saturday 16). */
export const ATLETI_RS_UNTIL = '2027-01-16';
/** Hide sitemap, cards and Event JSON-LD at the end of the match (Europe/Madrid). */
export const ATLETI_RS_ENDS_AT = '2027-01-16T18:15:00+01:00';

export const ATLETI_RS_KICKOFF_ISO = '2027-01-16T16:15:00+01:00';
export const ATLETI_RS_SOURCE =
  'https://www.laliga.com/laliga-easports/resultados/2026-27/jornada-20';

export const ATLETI_RS_CARD_EN = {
  href: ATLETI_RS_EN_PATH,
  label: 'Atlético v Real Sociedad: visiting fans meeting point',
  note: 'LaLiga · Saturday 16 January 2027, 16:15 Metropolitano',
  until: ATLETI_RS_UNTIL,
  endsAt: ATLETI_RS_ENDS_AT,
} as const;

export const ATLETI_RS_CARD_ES = {
  href: ATLETI_RS_ES_PATH,
  label: 'Atlético–Real Sociedad: punto de encuentro txuri-urdin',
  note: 'LaLiga · sábado 16 ene 2027, 16:15 Metropolitano',
  until: ATLETI_RS_UNTIL,
  endsAt: ATLETI_RS_ENDS_AT,
} as const;
