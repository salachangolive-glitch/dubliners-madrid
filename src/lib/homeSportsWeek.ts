/**
 * Home «Sports this week / Deportes esta semana» block — same agenda as Partidos / What’s On.
 * Window: kick-offs from now through 72h (Europe/Madrid), confirmed on screens only.
 */
import type { WeekdayEn } from '../data/hours';
import { OPENING_HOURS } from '../data/hours';
import {
  FIXTURES,
  buildNow,
  fixtureEndMs,
  fixtureStartMs,
  madridToday,
  sortFixturesSoonestFirst,
  sportLabel,
  sportLabelEs,
  type Fixture,
} from '../data/fixtures';

export const HOME_SPORTS_HORIZON_MS = 72 * 60 * 60 * 1000;

const WEEKDAY_FROM_KEY: WeekdayEn[] = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

function weekdayEnFromDateKey(dateKey: string): WeekdayEn {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return WEEKDAY_FROM_KEY[dt.getUTCDay()];
}

/** Hide only kick-offs after close in the 00:00–05:59 slice (previous night's service). */
export function fixtureKickoffBeforeClose(f: Fixture): boolean {
  const [hh, mm] = f.madridTime.split(':').map(Number);
  if (hh >= 6) return true;
  const kickMin = hh * 60 + mm;
  const [y, m, d] = f.dateKey.split('-').map(Number);
  const prev = new Date(Date.UTC(y, m - 1, d));
  prev.setUTCDate(prev.getUTCDate() - 1);
  const yy = prev.getUTCFullYear();
  const mo = String(prev.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(prev.getUTCDate()).padStart(2, '0');
  const serviceDateKey = `${yy}-${mo}-${dd}`;
  const day = weekdayEnFromDateKey(serviceDateKey);
  const row = OPENING_HOURS.find((x) => x.day === day);
  if (!row) return true;
  const closeMin = Number(row.closes.split(':')[0]) * 60 + Number(row.closes.split(':')[1]);
  return kickMin < closeMin;
}

function isWeekendDateKey(dateKey: string): boolean {
  const w = weekdayEnFromDateKey(dateKey);
  return w === 'Saturday' || w === 'Sunday';
}

export type HomeSportsDayGroup = {
  dateKey: string;
  isToday: boolean;
  rows: Fixture[];
};

export function homeSportsWeekGroups(now: Date = buildNow()): {
  todayKey: string;
  weekendTitle: boolean;
  groups: HomeSportsDayGroup[];
} {
  const todayKey = madridToday(now);
  const t = now.getTime();
  const horizon = t + HOME_SPORTS_HORIZON_MS;
  const live = sortFixturesSoonestFirst(FIXTURES).filter((f) => {
    if (f.hideFromAgenda || f.kind === 'event' || !f.confirmedOnScreens) return false;
    if (!fixtureKickoffBeforeClose(f)) return false;
    const start = fixtureStartMs(f);
    const end = fixtureEndMs(f);
    if (t >= end) return false;
    if (start > horizon) return false;
    return true;
  });
  const byDay = new Map<string, Fixture[]>();
  for (const f of live) {
    const list = byDay.get(f.dateKey) ?? [];
    list.push(f);
    byDay.set(f.dateKey, list);
  }
  const keys = [...byDay.keys()].sort((a, b) => {
    if (a === todayKey) return -1;
    if (b === todayKey) return 1;
    return a < b ? -1 : 1;
  });
  const groups: HomeSportsDayGroup[] = keys.map((dateKey) => ({
    dateKey,
    isToday: dateKey === todayKey,
    rows: byDay.get(dateKey) ?? [],
  }));
  return {
    todayKey,
    weekendTitle: isWeekendDateKey(todayKey),
    groups,
  };
}

export function homeSportsRowLabel(f: Fixture, es: boolean): string {
  const sport = es ? sportLabelEs(f.competition) : sportLabel(f.competition);
  const comp = f.competition;
  return sport === comp ? sport : `${sport} · ${comp}`;
}