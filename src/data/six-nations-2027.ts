/**
 * Men’s Six Nations 2027 — 15 matches, 5 Feb–13 Mar (Europe/Madrid).
 * Kick-offs copied 2 December 2026 from the Six Nations 2027 Madrid brief / FIXTURES.md
 * (15/15 verified). Do not invent times. Madrid is the figure we publish.
 *
 * GMT and stadium-local clocks: winter conversion from those Madrid times
 * (CET through Super Saturday; UK/Ireland/Scotland/Wales venues = GMT;
 * France/Italy venues = CET = Madrid).
 *
 * Landings: /six-nations-madrid/ · /es/seis-naciones-madrid/
 * After SIX_NATIONS_RETIRE_AFTER the Astro pages render RedirectStub and
 * astro.config.mjs drops both URLs from the sitemap on the next build.
 */
export const SIX_NATIONS_GUIDE_EN = '/six-nations-madrid/';
export const SIX_NATIONS_GUIDE_ES = '/es/seis-naciones-madrid/';

/** Day after Super Saturday (Sat 13 Mar 2027). Pages retire when Madrid date is after this. */
export const SIX_NATIONS_RETIRE_AFTER = '2027-03-14';
/** Hide What’s On / Partidos cards at Madrid midnight after Super Saturday. */
export const SIX_NATIONS_ENDS_AT = '2027-03-14T00:00:00+01:00';

export const SIX_NATIONS_FAN_PATHS = [SIX_NATIONS_GUIDE_EN, SIX_NATIONS_GUIDE_ES] as const;

export const SIX_NATIONS_LINK = {
  href: SIX_NATIONS_GUIDE_EN,
  hrefEs: SIX_NATIONS_GUIDE_ES,
  labelEn: 'Six Nations 2027 in Madrid',
  labelEs: 'Seis Naciones 2027 en Madrid',
} as const;

/** Walking directions to Dubliners (GBP place id) — same CTA as LASK. */
export const SIX_NATIONS_MAPS_DIR =
  'https://www.google.com/maps/dir/?api=1&destination=Dubliners+Madrid&destination_place_id=ChIJLdKNhYAoQg0RE6Nxotwa1zw';

export const OCONNELL_MAPS =
  'https://www.google.com/maps/search/?api=1&query=O%27Connell+St+Calle+de+Espoz+y+Mina+7+28012+Madrid&query_place_id=ChIJLdKNhYAoQg0RSYjRwIO4dZQ';

export const OREILLYS_MAPS =
  'https://www.google.com/maps/dir/?api=1&destination=O%27Reilly%27s+Restaurant+Bar+Madrid&destination_place_id=ChIJ_xTzj4AoQg0RVRz1eF0J3oA';

export type SixNationsRound = 1 | 2 | 3 | 4 | 5;

export type SixNationsMatch = {
  round: SixNationsRound;
  dateKey: string;
  whenLabelEn: string;
  whenLabelEs: string;
  homeEn: string;
  homeEs: string;
  awayEn: string;
  awayEs: string;
  venueEn: string;
  venueEs: string;
  timeGmt: string;
  timeLocal: string;
  timeMadrid: string;
  tagEn?: string;
  tagEs?: string;
};

export const ROUND_META: Record<
  SixNationsRound,
  { headingEn: string; headingEs: string; restNoteEn?: string; restNoteEs?: string }
> = {
  1: { headingEn: 'Round 1', headingEs: 'Ronda 1' },
  2: { headingEn: 'Round 2', headingEs: 'Ronda 2' },
  3: {
    headingEn: 'Round 3',
    headingEs: 'Ronda 3',
    restNoteEn: 'Rest week after round 3; the championship resumes on 5 March.',
    restNoteEs: 'Semana de descanso después de la 3.ª; el torneo reanuda el 5 de marzo.',
  },
  4: { headingEn: 'Round 4', headingEs: 'Ronda 4' },
  5: {
    headingEn: 'Round 5 — Super Saturday, Sat 13 Mar',
    headingEs: 'Ronda 5 — Super Saturday, sáb 13 mar',
  },
};

export const SIX_NATIONS_2027: SixNationsMatch[] = [
  {
    round: 1,
    dateKey: '2027-02-05',
    whenLabelEn: 'Fri 5 Feb',
    whenLabelEs: 'Vie 5 feb',
    homeEn: 'Ireland',
    homeEs: 'Irlanda',
    awayEn: 'England',
    awayEs: 'Inglaterra',
    venueEn: 'Aviva Stadium, Dublin',
    venueEs: 'Aviva Stadium, Dublín',
    timeGmt: '20:10',
    timeLocal: '20:10',
    timeMadrid: '21:10',
  },
  {
    round: 1,
    dateKey: '2027-02-06',
    whenLabelEn: 'Sat 6 Feb',
    whenLabelEs: 'Sáb 6 feb',
    homeEn: 'Scotland',
    homeEs: 'Escocia',
    awayEn: 'Italy',
    awayEs: 'Italia',
    venueEn: 'Scottish Gas Murrayfield, Edinburgh',
    venueEs: 'Scottish Gas Murrayfield, Edimburgo',
    timeGmt: '14:10',
    timeLocal: '14:10',
    timeMadrid: '15:10',
  },
  {
    round: 1,
    dateKey: '2027-02-06',
    whenLabelEn: 'Sat 6 Feb',
    whenLabelEs: 'Sáb 6 feb',
    homeEn: 'France',
    homeEs: 'Francia',
    awayEn: 'Wales',
    awayEs: 'Gales',
    venueEn: 'Stade de France, Saint-Denis',
    venueEs: 'Stade de France, Saint-Denis',
    timeGmt: '16:40',
    timeLocal: '17:40',
    timeMadrid: '17:40',
  },
  {
    round: 2,
    dateKey: '2027-02-13',
    whenLabelEn: 'Sat 13 Feb',
    whenLabelEs: 'Sáb 13 feb',
    homeEn: 'Italy',
    homeEs: 'Italia',
    awayEn: 'Ireland',
    awayEs: 'Irlanda',
    venueEn: 'Stadio Olimpico, Rome',
    venueEs: 'Stadio Olimpico, Roma',
    timeGmt: '14:10',
    timeLocal: '15:10',
    timeMadrid: '15:10',
  },
  {
    round: 2,
    dateKey: '2027-02-13',
    whenLabelEn: 'Sat 13 Feb',
    whenLabelEs: 'Sáb 13 feb',
    homeEn: 'Scotland',
    homeEs: 'Escocia',
    awayEn: 'Wales',
    awayEs: 'Gales',
    venueEn: 'Scottish Gas Murrayfield, Edinburgh',
    venueEs: 'Scottish Gas Murrayfield, Edimburgo',
    timeGmt: '16:40',
    timeLocal: '16:40',
    timeMadrid: '17:40',
  },
  {
    round: 2,
    dateKey: '2027-02-14',
    whenLabelEn: 'Sun 14 Feb',
    whenLabelEs: 'Dom 14 feb',
    homeEn: 'England',
    homeEs: 'Inglaterra',
    awayEn: 'France',
    awayEs: 'Francia',
    venueEn: 'Allianz Stadium, Twickenham',
    venueEs: 'Allianz Stadium, Twickenham',
    timeGmt: '15:10',
    timeLocal: '15:10',
    timeMadrid: '16:10',
  },
  {
    round: 3,
    dateKey: '2027-02-20',
    whenLabelEn: 'Sat 20 Feb',
    whenLabelEs: 'Sáb 20 feb',
    homeEn: 'Wales',
    homeEs: 'Gales',
    awayEn: 'Ireland',
    awayEs: 'Irlanda',
    venueEn: 'Principality Stadium, Cardiff',
    venueEs: 'Principality Stadium, Cardiff',
    timeGmt: '14:10',
    timeLocal: '14:10',
    timeMadrid: '15:10',
  },
  {
    round: 3,
    dateKey: '2027-02-20',
    whenLabelEn: 'Sat 20 Feb',
    whenLabelEs: 'Sáb 20 feb',
    homeEn: 'England',
    homeEs: 'Inglaterra',
    awayEn: 'Italy',
    awayEs: 'Italia',
    venueEn: 'Allianz Stadium, Twickenham',
    venueEs: 'Allianz Stadium, Twickenham',
    timeGmt: '16:40',
    timeLocal: '16:40',
    timeMadrid: '17:40',
  },
  {
    round: 3,
    dateKey: '2027-02-21',
    whenLabelEn: 'Sun 21 Feb',
    whenLabelEs: 'Dom 21 feb',
    homeEn: 'France',
    homeEs: 'Francia',
    awayEn: 'Scotland',
    awayEs: 'Escocia',
    venueEn: 'Stade de France, Saint-Denis',
    venueEs: 'Stade de France, Saint-Denis',
    timeGmt: '15:10',
    timeLocal: '16:10',
    timeMadrid: '16:10',
  },
  {
    round: 4,
    dateKey: '2027-03-05',
    whenLabelEn: 'Fri 5 Mar',
    whenLabelEs: 'Vie 5 mar',
    homeEn: 'Scotland',
    homeEs: 'Escocia',
    awayEn: 'Ireland',
    awayEs: 'Irlanda',
    venueEn: 'Scottish Gas Murrayfield, Edinburgh',
    venueEs: 'Scottish Gas Murrayfield, Edimburgo',
    timeGmt: '20:10',
    timeLocal: '20:10',
    timeMadrid: '21:10',
  },
  {
    round: 4,
    dateKey: '2027-03-06',
    whenLabelEn: 'Sat 6 Mar',
    whenLabelEs: 'Sáb 6 mar',
    homeEn: 'Italy',
    homeEs: 'Italia',
    awayEn: 'France',
    awayEs: 'Francia',
    venueEn: 'Stadio Olimpico, Rome',
    venueEs: 'Stadio Olimpico, Roma',
    timeGmt: '14:10',
    timeLocal: '15:10',
    timeMadrid: '15:10',
  },
  {
    round: 4,
    dateKey: '2027-03-06',
    whenLabelEn: 'Sat 6 Mar',
    whenLabelEs: 'Sáb 6 mar',
    homeEn: 'Wales',
    homeEs: 'Gales',
    awayEn: 'England',
    awayEs: 'Inglaterra',
    venueEn: 'Principality Stadium, Cardiff',
    venueEs: 'Principality Stadium, Cardiff',
    timeGmt: '16:40',
    timeLocal: '16:40',
    timeMadrid: '17:40',
  },
  {
    round: 5,
    dateKey: '2027-03-13',
    whenLabelEn: 'Sat 13 Mar',
    whenLabelEs: 'Sáb 13 mar',
    homeEn: 'Italy',
    homeEs: 'Italia',
    awayEn: 'Wales',
    awayEs: 'Gales',
    venueEn: 'Stadio Olimpico, Rome',
    venueEs: 'Stadio Olimpico, Roma',
    timeGmt: '14:10',
    timeLocal: '15:10',
    timeMadrid: '15:10',
  },
  {
    round: 5,
    dateKey: '2027-03-13',
    whenLabelEn: 'Sat 13 Mar',
    whenLabelEs: 'Sáb 13 mar',
    homeEn: 'England',
    homeEs: 'Inglaterra',
    awayEn: 'Scotland',
    awayEs: 'Escocia',
    venueEn: 'Allianz Stadium, Twickenham',
    venueEs: 'Allianz Stadium, Twickenham',
    timeGmt: '16:40',
    timeLocal: '16:40',
    timeMadrid: '17:40',
    tagEn: 'Calcutta Cup',
    tagEs: 'Calcutta Cup',
  },
  {
    round: 5,
    dateKey: '2027-03-13',
    whenLabelEn: 'Sat 13 Mar',
    whenLabelEs: 'Sáb 13 mar',
    homeEn: 'Ireland',
    homeEs: 'Irlanda',
    awayEn: 'France',
    awayEs: 'Francia',
    venueEn: 'Aviva Stadium, Dublin',
    venueEs: 'Aviva Stadium, Dublín',
    timeGmt: '20:10',
    timeLocal: '20:10',
    timeMadrid: '21:10',
  },
];

if (SIX_NATIONS_2027.length !== 15) {
  throw new Error('Men’s Six Nations 2027 must list 15 matches');
}

export function teamsEn(m: SixNationsMatch): string {
  return `${m.homeEn} v ${m.awayEn}`;
}

export function teamsEs(m: SixNationsMatch): string {
  return `${m.homeEs}–${m.awayEs}`;
}

export function sixNationsRounds(): {
  round: SixNationsRound;
  headingEn: string;
  headingEs: string;
  restNoteEn?: string;
  restNoteEs?: string;
  matches: SixNationsMatch[];
}[] {
  return ([1, 2, 3, 4, 5] as SixNationsRound[]).map((round) => ({
    round,
    ...ROUND_META[round],
    matches: SIX_NATIONS_2027.filter((m) => m.round === round),
  }));
}
