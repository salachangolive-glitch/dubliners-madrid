/**
 * Weekly summary / «Highlights · Destacados» lines (fase 2 Bayern, 16 Dec 2026).
 * Each cited match is tied to its fixture in src/data/fixtures.ts; it disappears at
 * fixtureEndMs (kick-off + duration), the same rule the agenda board uses.
 * - Build: matches already finished at buildNow() (AGENDA_NOW) are not rendered.
 * - Client: each match is a <span data-week-summary-item data-show-until-ms>; FixtureAntiStale
 *   removes it when now >= end, fixes separators and removes the whole block if none remain.
 * The build check scripts/check-week-summary-stale.mjs fails if a rendered summary cites a
 * finished match or a cited match is not wrapped with its end instant.
 */
import { FIXTURES, buildNow, fixtureEndMs, type Fixture } from '../data/fixtures';

export type WeekSummaryId = 'summary' | 'highlights';
export type WeekSummaryLang = 'en' | 'es';

export type WeekSummaryMatch = {
  key: string;
  dateKey: string;
  madridTime: string;
  /** teams as stored in FIXTURES (EN) */
  teams: string;
  html: Record<WeekSummaryId, Record<WeekSummaryLang, string>>;
};

/** Week Mon 14 – Sun 20 Dec 2026. Bayern (Tue 15) is intentionally not listed: played. */
export const WEEK_SUMMARY_MATCHES: WeekSummaryMatch[] = [
  {
    key: 'barca-real-sociedad-19-dec',
    dateKey: '2026-12-19',
    madridTime: '21:00',
    teams: 'Barcelona vs Real Sociedad',
    html: {
      summary: {
        en: 'LaLiga <strong>Barcelona–Real Sociedad</strong> Saturday 19 at 21:00',
        es: 'LaLiga <strong>Barcelona–Real Sociedad</strong> sábado 19 a las 21:00',
      },
      highlights: {
        en: '<strong>Barcelona vs Real Sociedad</strong> Sat 19, 21:00',
        es: '<strong>Barcelona vs Real Sociedad</strong> sáb 19, 21:00',
      },
    },
  },
  {
    key: 'depor-real-madrid-20-dec',
    dateKey: '2026-12-20',
    madridTime: '21:00',
    teams: 'Deportivo vs Real Madrid',
    html: {
      summary: {
        en: '<strong>Deportivo–Real Madrid</strong> Sunday 20 at 21:00',
        es: '<strong>Deportivo–Real Madrid</strong> domingo 20 a las 21:00',
      },
      highlights: {
        en: '<strong>Deportivo vs Real Madrid</strong> Sun 20, 21:00',
        es: '<strong>Deportivo vs Real Madrid</strong> dom 20, 21:00',
      },
    },
  },
];

export function findWeekSummaryFixture(m: WeekSummaryMatch): Fixture | undefined {
  return FIXTURES.find(
    (f) => f.dateKey === m.dateKey && f.madridTime === m.madridTime && f.teams === m.teams,
  );
}

export type RenderedWeekSummaryMatch = WeekSummaryMatch & { endMs: number; fixtureFound: boolean };

/** Matches still to be played at build time. Unknown fixture → kept with end 0 so the check fails loudly. */
export function liveWeekSummaryMatches(now: Date = buildNow()): RenderedWeekSummaryMatch[] {
  const t = now.getTime();
  const out: RenderedWeekSummaryMatch[] = [];
  for (const m of WEEK_SUMMARY_MATCHES) {
    const f = findWeekSummaryFixture(m);
    if (!f) {
      out.push({ ...m, endMs: 0, fixtureFound: false });
      continue;
    }
    const endMs = fixtureEndMs(f);
    if (t >= endMs) continue;
    out.push({ ...m, endMs, fixtureFound: true });
  }
  return out;
}

/** Separator before item i (0-based) of n. summary: « · » then « and / y »; highlights: « · ». */
export function weekSummarySeparator(
  id: WeekSummaryId,
  lang: WeekSummaryLang,
  i: number,
  n: number,
): string {
  if (i === 0) return '';
  if (id === 'summary' && i === n - 1) return lang === 'es' ? ' y ' : ' and ';
  return ' · ';
}
