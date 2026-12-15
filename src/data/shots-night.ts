/**
 * Wednesday Shots Night — 16 December 2026 promo + evergreen next-Wednesday date.
 * Hide at Thursday 02:00 Europe/Madrid after that Wednesday.
 * 16 Dec window: 2026-12-17T02:00:00+01:00 = 2026-12-17T01:00:00Z = 1797469200000.
 */

export const SHOTS_NIGHT_16_DEC_ENDS_AT = '2026-12-17T02:00:00+01:00';
export const SHOTS_NIGHT_16_DEC_UNTIL_MS = 1_797_469_200_000;

const EN_WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const ES_WD = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const EN_MO = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const ES_MO = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

function madridToday(d: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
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

function madridWallToEpoch(dateKey: string, hm: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  const [hh, mm] = hm.split(':').map(Number);
  const naive = Date.UTC(y, m - 1, d, hh, mm);
  let t = naive - madridOffsetMs(naive);
  t = naive - madridOffsetMs(t);
  return t;
}

function madridIsoWithOffset(dateKey: string, hm: string): string {
  const epoch = madridWallToEpoch(dateKey, hm);
  const offMin = Math.round(madridOffsetMs(epoch) / 60_000);
  const sign = offMin >= 0 ? '+' : '-';
  const a = Math.abs(offMin);
  const off = `${sign}${String(Math.floor(a / 60)).padStart(2, '0')}:${String(a % 60).padStart(2, '0')}`;
  return `${dateKey}T${hm}:00${off}`;
}

function addDaysYmd(ymd: string, days: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function weekdayUtcYmd(ymd: string): number {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function formatShotsNightDateEn(ymd: string): string {
  const [, m, d] = ymd.split('-').map(Number);
  return `${EN_WD[weekdayUtcYmd(ymd)]} ${d} ${EN_MO[m - 1]}`;
}

export function formatShotsNightDateEs(ymd: string): string {
  const [, m, d] = ymd.split('-').map(Number);
  return `${ES_WD[weekdayUtcYmd(ymd)]} ${d} de ${ES_MO[m - 1]}`;
}

export type NextShotsNight = {
  dateKey: string;
  labelEn: string;
  labelEs: string;
  untilMs: number;
  endsAt: string;
};

/**
 * This Wednesday until Thursday 02:00 Europe/Madrid; otherwise the coming Wednesday.
 */
export function nextWednesdayShotsNight(now: Date): NextShotsNight {
  const todayKey = madridToday(now);
  const dow = weekdayUtcYmd(todayKey);
  let wedKey: string;
  if (dow === 3) {
    wedKey = todayKey;
  } else if (dow === 4 && now.getTime() < madridWallToEpoch(todayKey, '02:00')) {
    wedKey = addDaysYmd(todayKey, -1);
  } else {
    const ahead = (3 - dow + 7) % 7;
    wedKey = addDaysYmd(todayKey, ahead === 0 ? 7 : ahead);
  }
  const thuKey = addDaysYmd(wedKey, 1);
  const endsAt = madridIsoWithOffset(thuKey, '02:00');
  const untilMs = madridWallToEpoch(thuKey, '02:00');
  return {
    dateKey: wedKey,
    labelEn: formatShotsNightDateEn(wedKey),
    labelEs: formatShotsNightDateEs(wedKey),
    untilMs,
    endsAt,
  };
}

export function isShotsNight16DecLive(now: Date): boolean {
  return now.getTime() < SHOTS_NIGHT_16_DEC_UNTIL_MS;
}
