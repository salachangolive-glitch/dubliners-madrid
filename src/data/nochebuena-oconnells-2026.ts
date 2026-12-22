/**
 * Nochebuena / Christmas Eve 2026 — single venue O'Connell's (Espoz y Mina 7).
 * Owner P0 11 Dec 2026 23:20 Europe/Madrid. Dubliners team joins O'Connell's; do not
 * publish a separate Dubliners door for 24 Dec. Maps pin aligned with oconnellsmadrid.es.
 *
 * 24 December 2026 is Thursday (jueves), not Wednesday.
 */

export const NOCHEBUENA_DATE_KEY = '2026-12-24';
export const NOCHEBUENA_OPEN_TIME = '18:00';

/** 24 December 2026 weekday — Thursday / jueves. */
export const NOCHEBUENA_WEEKDAY_EN = 'Thursday';
export const NOCHEBUENA_WEEKDAY_ES = 'jueves';
export const NOCHEBUENA_DATE_EN = 'Thursday 24 December';
export const NOCHEBUENA_DATE_ES = 'Jueves 24 de diciembre';
export const NOCHEBUENA_DATE_EN_SHORT = 'Thu 24 Dec';
export const NOCHEBUENA_DATE_ES_SHORT = 'jue 24 dic';

/** Home flyer visible from publish through end of Christmas Eve (Madrid). */
export const NOCHEBUENA_HOME_SHOW_FROM = '2026-12-11';
export const NOCHEBUENA_HOME_SHOW_UNTIL = '2026-12-24';
/** Hide hub cards after O'Connell's Thursday close (03:00 Madrid, 25 Dec). */
export const NOCHEBUENA_ENDS_AT = '2026-12-25T03:00:00+01:00';

export const NOCHEBUENA_GUIDE_EN = '/christmas-eve-oconnells-sol-24-december/';
export const NOCHEBUENA_GUIDE_ES = '/es/nochebuena-oconnells-sol-24-diciembre/';

export const NOCHEBUENA_FLYER_IMAGE = '/images/nochebuena-oconnells-2026-flyer.svg';
/** Compact home banner (Ovidio 12 Dec 2026). */
export const NOCHEBUENA_FLYER_IMAGE_COMPACT = '/images/nochebuena-oconnells-2026-flyer-compact.svg';

export const OCONNELL_ADDRESS = 'Calle de Espoz y Mina 7, 28012 Madrid';

/**
 * Exact Google Maps pin used on oconnellsmadrid.es for O'Connell St / O'Connell's
 * at Calle de Espoz y Mina 7. Must NOT be Dubliners CID 4384002297188950803 or
 * Dubliners place_id ChIJLdKNhYAoQg0RE6Nxotwa1zw.
 */
export const NOCHEBUENA_MAPS =
  'https://www.google.com/maps/search/?api=1&query=O%27Connell+St+Calle+de+Espoz+y+Mina+7+28012+Madrid&query_place_id=ChIJLdKNhYAoQg0RSYjRwIO4dZQ';

export const NOCHEBUENA_CARD_EN = {
  href: NOCHEBUENA_GUIDE_EN,
  label: "Christmas Eve at O'Connell's — Thursday 24 December",
  note: 'From 18:00 · Espoz y Mina 7 · O\'Connell\'s only',
  until: NOCHEBUENA_HOME_SHOW_UNTIL,
  endsAt: NOCHEBUENA_ENDS_AT,
} as const;

export const NOCHEBUENA_CARD_ES = {
  href: NOCHEBUENA_GUIDE_ES,
  label: "Nochebuena en O'Connell's — Jueves 24 de diciembre",
  note: 'Desde las 18:00 · Espoz y Mina 7 · solo O\'Connell\'s',
  until: NOCHEBUENA_HOME_SHOW_UNTIL,
  endsAt: NOCHEBUENA_ENDS_AT,
} as const;
