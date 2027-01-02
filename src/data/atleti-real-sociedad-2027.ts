/**
 * Atlético de Madrid v Real Sociedad — LaLiga EA Sports jornada 20.
 * Saturday 16 January 2027, 16:15 Europe/Madrid, Riyadh Air Metropolitano.
 * Rechecked 2 January 2027 on
 * https://www.laliga.com/laliga-easports/resultados/2026-27/jornada-20
 * (SAB 16.01.2027 16:15 Atlético de Madrid VS Real Sociedad).
 *
 * Meeting-point page for visiting Real Sociedad fans (ES). No owner confirmation
 * that Dubliners will show this match: do not promise screens or a live feed.
 *
 * Same page also notes Sunday 17 January 2027 Madrid ties from the same source:
 * Getafe CF v Athletic Club 14:00 Coliseum; Rayo Vallecano v Sevilla FC 18:30 Vallecas.
 */

export const ATLETI_RS_PATH = '/es/atletico-real-sociedad-punto-encuentro-sol-16-enero/';

/** Inclusive Madrid day of the last listed tie (Sunday 17). */
export const ATLETI_RS_UNTIL = '2027-01-17';
/** Hide sitemap + cards at the end of Sunday 17 January 2027 (Europe/Madrid). */
export const ATLETI_RS_ENDS_AT = '2027-01-18T00:00:00+01:00';

export const ATLETI_RS_KICKOFF_ISO = '2027-01-16T16:15:00+01:00';
export const ATLETI_RS_SOURCE =
  'https://www.laliga.com/laliga-easports/resultados/2026-27/jornada-20';

export const ATLETI_RS_CARD_EN = {
  href: ATLETI_RS_PATH,
  label: 'Atlético v Real Sociedad: visiting fans meeting point (ES)',
  note: 'LaLiga · Saturday 16 January, 16:15 Metropolitano',
  until: ATLETI_RS_UNTIL,
  endsAt: ATLETI_RS_ENDS_AT,
  hreflang: 'es',
} as const;

export const ATLETI_RS_CARD_ES = {
  href: ATLETI_RS_PATH,
  label: 'Atlético–Real Sociedad: punto de encuentro txuri-urdin',
  note: 'LaLiga · sábado 16 ene, 16:15 Metropolitano',
  until: ATLETI_RS_UNTIL,
  endsAt: ATLETI_RS_ENDS_AT,
} as const;
