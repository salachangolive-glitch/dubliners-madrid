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
import { FIXTURES, buildNow, fixtureEndMs, madridToday, madridWeekEnd, type Fixture } from '../data/fixtures';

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

/** Monday YYYY-MM-DD of the Madrid week containing `dateKey` (week starts Monday). */
function madridWeekStart(dateKey: string): string {
  const end = madridWeekEnd(dateKey);
  const [y, m, d] = end.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() - 6);
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

/** Named matches for weekly summary / Highlights. Filtered to the current Madrid week. */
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
  {
    key: 'euroleague-rm-dubai-29-dec',
    dateKey: '2026-12-29',
    madridTime: '21:00',
    teams: 'Real Madrid vs Dubai Basketball',
    html: {
      summary: {
        en: 'EuroLeague <strong>Real Madrid vs Dubai Basketball</strong> Tuesday 29 December at 21:00',
        es: 'EuroLeague <strong>Real Madrid vs Dubai Basketball</strong> martes 29 de diciembre a las 21:00',
      },
      highlights: {
        en: '<strong>Real Madrid vs Dubai Basketball</strong> Tue 29 Dec, 21:00',
        es: '<strong>Real Madrid vs Dubai Basketball</strong> mar 29 dic, 21:00',
      },
    },
  },
  {
    key: 'laliga-rayo-atletico-2-jan',
    dateKey: '2027-01-02',
    madridTime: '14:00',
    teams: 'Rayo Vallecano vs Atlético de Madrid',
    html: {
      summary: {
        en: '<strong>Rayo Vallecano–Atlético de Madrid</strong> Saturday 2 January at 14:00',
        es: '<strong>Rayo Vallecano–Atlético de Madrid</strong> sábado 2 de enero a las 14:00',
      },
      highlights: {
        en: '<strong>Rayo Vallecano vs Atlético de Madrid</strong> Sat 2 Jan, 14:00',
        es: '<strong>Rayo Vallecano vs Atlético de Madrid</strong> sáb 2 ene, 14:00',
      },
    },
  },
  {
    key: 'laliga-rm-getafe-3-jan',
    dateKey: '2027-01-03',
    madridTime: '16:15',
    teams: 'Real Madrid vs Getafe',
    html: {
      summary: {
        en: '<strong>Real Madrid–Getafe</strong> Sunday 3 January at 16:15',
        es: '<strong>Real Madrid–Getafe</strong> domingo 3 de enero a las 16:15',
      },
      highlights: {
        en: '<strong>Real Madrid vs Getafe</strong> Sun 3 Jan, 16:15',
        es: '<strong>Real Madrid vs Getafe</strong> dom 3 ene, 16:15',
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
  const todayKey = madridToday(now);
  const weekEnd = madridWeekEnd(todayKey);
  const weekStart = madridWeekStart(todayKey);
  const out: RenderedWeekSummaryMatch[] = [];
  for (const m of WEEK_SUMMARY_MATCHES) {
    if (m.dateKey < weekStart || m.dateKey > weekEnd) continue;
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
