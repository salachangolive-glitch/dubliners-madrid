/**
 * Real Madrid v LASK — UEFA Champions League, league phase, matchday 7.
 * Estadio Santiago Bernabéu, Tuesday 19 January 2027, 21:00 Madrid (CET).
 * UEFA match API: https://match.uefa.com/v5/matches?matchId=2049661
 *   kickOffTime.dateTime 2027-01-19T20:00:00Z, utcOffsetInHours 1 → 21:00 CET.
 * LASK travel note (arrival 18 and 19 January; no operator named on the landings):
 *   https://www.lask.at/de/m/news/fanreisen-zu-den-cl-auswaertsspielen
 *
 * Landings: /lask-fans-madrid/ · /de/lask-fans-madrid/
 * After LASK_RETIRE_AFTER the Astro pages render RedirectStub (noindex) and
 * astro.config.mjs drops both URLs from the sitemap on the next build.
 */
export const LASK_RETIRE_AFTER = '2027-01-20';

export const LASK_FAN_PATHS = ['/lask-fans-madrid/', '/de/lask-fans-madrid/'] as const;

/** Walking directions to Dubliners (GBP place id). */
export const LASK_MAPS_DIR =
  'https://www.google.com/maps/dir/?api=1&destination=Dubliners+Madrid&destination_place_id=ChIJLdKNhYAoQg0RE6Nxotwa1zw';

export const OCONNELL_MAPS =
  'https://www.google.com/maps/search/?api=1&query=O%27Connell+St+Calle+de+Espoz+y+Mina+7+28012+Madrid&query_place_id=ChIJLdKNhYAoQg0RSYjRwIO4dZQ';

export const OREILLYS_MAPS =
  'https://www.google.com/maps/dir/?api=1&destination=O%27Reilly%27s+Restaurant+Bar+Madrid&destination_place_id=ChIJ_xTzj4AoQg0RVRz1eF0J3oA';
