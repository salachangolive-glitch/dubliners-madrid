/**
 * Hide-after instants for one-off event cards, banners and LinkHub rows.
 * Static GitHub Pages only updates HTML on rebuild; client FixtureAntiStale
 * also hides/removes [data-show-until] / [data-show-until-ms] that have passed.
 *
 * endsAt = ISO 8601 with Europe/Madrid offset (+01:00 CET / +02:00 CEST).
 * until  = YYYY-MM-DD inclusive Madrid calendar day (hides at next midnight).
 *
 * Overnight one-offs (NYE, late screens): pass the event *night* to
 * overnightEventHide(), not the morning-after date from a "31 Dec → 1 Jan"
 * label. `until` is inclusive, so using 1 Jan keeps the card live all of
 * New Year’s Day.
 *
 * Pass `buildNow()` from fixtures.ts at build time so AGENDA_NOW is honoured.
 */

export type TimedHide = {
  /** ISO hide instant, Europe/Madrid offset required. */
  endsAt?: string;
  /** Inclusive Madrid calendar day YYYY-MM-DD (legacy). */
  until?: string;
};

const ENDS_AT_ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})$/;

export function endsAtMs(endsAt: string): number {
  if (!endsAt || !ENDS_AT_ISO.test(endsAt)) {
    throw new Error(`Invalid endsAt ISO (Europe/Madrid offset required): ${endsAt}`);
  }
  const t = Date.parse(endsAt);
  if (!Number.isFinite(t)) {
    throw new Error(`Invalid endsAt ISO (Europe/Madrid offset required): ${endsAt}`);
  }
  return t;
}

function madridOffsetMs(epochMs: number): number {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(new Date(epochMs));
  const g = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute'), g('second'));
  return asUtc - Math.floor(epochMs / 1000) * 1000;
}

function madridIsoAtMidnight(ymd: string): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const [hh, mm] = [0, 0];
  const naive = Date.UTC(y, m - 1, d, hh, mm);
  let t = naive - madridOffsetMs(naive);
  t = naive - madridOffsetMs(t);
  const offMin = Math.round(madridOffsetMs(t) / 60_000);
  const sign = offMin >= 0 ? '+' : '-';
  const a = Math.abs(offMin);
  const off = `${sign}${String(Math.floor(a / 60)).padStart(2, '0')}:${String(a % 60).padStart(2, '0')}`;
  return `${ymd}T00:00:00${off}`;
}

/** Inclusive until date → hide at the following Madrid midnight. */
export function madridDateInclusiveEndIso(ymd: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd)) {
    throw new Error(`Invalid until date YYYY-MM-DD: ${ymd}`);
  }
  const [y, m, d] = ymd.split('-').map(Number);
  const next = new Date(Date.UTC(y, m - 1, d + 1));
  const ny = next.getUTCFullYear();
  const nm = String(next.getUTCMonth() + 1).padStart(2, '0');
  const nd = String(next.getUTCDate()).padStart(2, '0');
  return madridIsoAtMidnight(`${ny}-${nm}-${nd}`);
}

/**
 * Overnight one-off: hide at Madrid midnight after the event night.
 * Do not pass the morning-after date from an "A → B" display range — `until`
 * is inclusive, so that would keep the card live all of day B.
 */
export function overnightEventHide(eventNightYmd: string): { until: string; endsAt: string } {
  return {
    until: eventNightYmd,
    endsAt: madridDateInclusiveEndIso(eventNightYmd),
  };
}

export function hideMsFromItem(item: TimedHide): number | null {
  if (item.endsAt) return endsAtMs(item.endsAt);
  if (item.until) return endsAtMs(madridDateInclusiveEndIso(item.until));
  return null;
}

/** Madrid calendar YYYY-MM-DD for an instant. */
export function madridYmd(d: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
}

/**
 * Inclusive until day for [data-show-until="YYYY-MM-DD"].
 * Prefer the explicit `until`; otherwise last Madrid day the item is live
 * (one millisecond before endsAt / derived hide instant).
 */
export function showUntilDay(item: TimedHide): string | undefined {
  if (item.until) return item.until;
  const ms = hideMsFromItem(item);
  if (ms == null) return undefined;
  return madridYmd(new Date(ms - 1));
}

/** True when the announcement should still appear at `now`. */
export function isTimedEventLive(item: TimedHide, now: Date = new Date()): boolean {
  const hide = hideMsFromItem(item);
  if (hide == null) return true;
  return now.getTime() < hide;
}
