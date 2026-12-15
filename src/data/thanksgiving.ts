/**
 * Thanksgiving NFL at Dubliners — EN /es/thanksgiving-madrid/.
 * Evergreen: fourth Thursday of November, next date from Europe/Madrid now.
 * Do not put a past year in title, H1 or meta. Traditional Thursday slate
 * (Detroit, then Dallas) is named without last year's kick-off clock.
 * Do not name US TV networks on Dubliners pages.
 */

export type TgGame = {
  madridTime?: string;
  away: string;
  home: string;
  usTv?: string;
  source?: string;
  dayNoteEn?: string;
  dayNoteEs?: string;
};

function defaultNow(): Date {
  const v = typeof process !== 'undefined' ? process.env?.AGENDA_NOW : undefined;
  return v ? new Date(v) : new Date();
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** Fourth Thursday of November (UTC calendar date = Madrid calendar in November). */
export function fourthThursdayOfNovember(year: number): { year: number; month: number; day: number; dateKey: string } {
  const nov1 = new Date(Date.UTC(year, 10, 1));
  const dow = nov1.getUTCDay();
  const firstThu = dow <= 4 ? 1 + (4 - dow) : 1 + (11 - dow);
  const day = firstThu + 21;
  return { year, month: 11, day, dateKey: `${year}-11-${pad(day)}` };
}

function madridYear(d: Date): number {
  return Number(
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric' }).format(d),
  );
}

/** Hide 2026 once Thanksgiving night in Madrid has closed (Fri 00:00 CET). */
function thanksgivingEndMs(dateKey: string): number {
  return Date.parse(`${dateKey}T23:59:59+01:00`);
}

export function nextThanksgiving(now: Date = defaultNow()): {
  year: number;
  dateKey: string;
  dateEn: string;
  dateEs: string;
  hasListedTimes: boolean;
} {
  const y0 = madridYear(now);
  let info = fourthThursdayOfNovember(y0);
  if (now.getTime() >= thanksgivingEndMs(info.dateKey)) {
    info = fourthThursdayOfNovember(y0 + 1);
  }
  const monthsEn = 'November';
  const dateEn = `Thursday ${info.day} ${monthsEn} ${info.year}`;
  const dateEs = `jueves ${info.day} de noviembre de ${info.year}`;
  return {
    year: info.year,
    dateKey: info.dateKey,
    dateEn,
    dateEs,
    hasListedTimes: info.year === 2026,
  };
}

const NEXT = nextThanksgiving();

/** Traditional Thursday NFL Thanksgiving slate — names only when times are not listed yet. */
export const TG_TRADITIONAL: TgGame[] = [
  { away: 'Chicago Bears', home: 'Detroit Lions' },
  { away: 'Philadelphia Eagles', home: 'Dallas Cowboys' },
];

export const TG = {
  year: NEXT.year,
  dateKey: NEXT.dateKey,
  dateEn: NEXT.dateEn,
  dateEs: NEXT.dateEs,
  hasListedTimes: NEXT.hasListedTimes,
  updatedEn: '15 December 2026',
  updatedEs: '15 de diciembre de 2026',
  games: NEXT.hasListedTimes
    ? ([
        {
          madridTime: '19:00',
          away: 'Chicago Bears',
          home: 'Detroit Lions',
          usTv: 'CBS',
          source: 'https://www.nfl.com/schedules/2026/REG11/',
        },
        {
          madridTime: '22:30',
          away: 'Philadelphia Eagles',
          home: 'Dallas Cowboys',
          usTv: 'FOX',
          source: 'https://www.nfl.com/schedules/2026/REG11/',
        },
      ] as TgGame[])
    : TG_TRADITIONAL,
};
