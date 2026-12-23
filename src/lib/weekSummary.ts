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

/** Week Mon 21 – Sun 27 Dec 2026 — fixtures named in src/data/fixtures.ts only. */
export const WEEK_SUMMARY_MATCHES: WeekSummaryMatch[] = [
  {
    key: 'nfl-packers-bears-25-dec',
    dateKey: '2026-12-25',
    madridTime: '19:00',
    teams: 'Chicago Bears vs Green Bay Packers',
    html: {
      summary: {
        en: 'NFL <strong>Chicago Bears vs Green Bay Packers</strong> Friday 25 December 2026 at 19:00 CET',
        es: 'NFL <strong>Chicago Bears vs Green Bay Packers</strong> viernes 25 de diciembre de 2026 a las 19:00 CET',
      },
      highlights: {
        en: '<strong>Chicago Bears vs Green Bay Packers</strong> Fri 25 Dec 2026, 19:00 CET',
        es: '<strong>Chicago Bears vs Green Bay Packers</strong> vie 25 dic 2026, 19:00 CET',
      },
    },
  },
  {
    key: 'boxing-hull-liverpool-26-dec',
    dateKey: '2026-12-26',
    madridTime: '18:30',
    teams: 'Hull City vs Liverpool',
    html: {
      summary: {
        en: '<strong>Hull City–Liverpool</strong> Boxing Day Saturday 26 at 18:30',
        es: '<strong>Hull City–Liverpool</strong> Boxing Day sábado 26 a las 18:30',
      },
      highlights: {
        en: '<strong>Hull City vs Liverpool</strong> Sat 26 Dec, 18:30',
        es: '<strong>Hull City vs Liverpool</strong> sáb 26 dic, 18:30',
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
