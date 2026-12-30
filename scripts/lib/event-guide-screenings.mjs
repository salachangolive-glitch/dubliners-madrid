/**
 * T07 (#74): screening end instants for Dubliners event guides (Madrid clock).
 * Keeps BaseLayout past-event banner + title in sync without per-page copy.
 * Multi-fixture hubs use the latest kick-off + sport duration (matches fixtures.ts logic).
 */

export function normalizeGuidePath(p) {
  if (!p) return '/';
  let s = String(p).split('?')[0].split('#')[0].trim();
  if (!s.startsWith('/')) s = `/${s}`;
  if (!s.endsWith('/')) s += '/';
  return s;
}

/** Explicit screening end (Europe/Madrid offset). */
const SCREENING_END_ISO = {
  '/college-football-saturday-19-december-meeting-point-sol/': '2026-12-20T01:15:00+01:00',
  '/es/futbol-americano-universitario-sabado-19-diciembre-punto-encuentro-sol/': '2026-12-20T01:15:00+01:00',
  '/es/rayo-malaga-aficion-malaguena-vallecas-20-diciembre/': '2026-12-20T16:00:00+01:00',
  '/es/getafe-levante-aficion-levantinista-coliseum-20-diciembre/': '2026-12-20T20:30:00+01:00',
  '/premier-league-boxing-day-saturday-26-december-sol/': '2026-12-27T01:00:00+01:00',
  '/es/premier-boxing-day-sabado-26-diciembre-sol/': '2026-12-27T01:00:00+01:00',
};

/** Kick-off + duration (minutes). */
const SCREENING_START_DURATION = {
  '/brighton-fans-madrid/': { startIso: '2026-11-05T21:00:00+01:00', durationMin: 120 },
  '/es/aficionados-brighton-madrid/': { startIso: '2026-11-05T21:00:00+01:00', durationMin: 120 },
  '/news/getafe-brighton-5-november/': { startIso: '2026-11-05T21:00:00+01:00', durationMin: 120 },
  '/news/getafe-brighton-tonight/': { startIso: '2026-11-05T21:00:00+01:00', durationMin: 120 },
  '/es/noticias/getafe-brighton-hoy/': { startIso: '2026-11-05T21:00:00+01:00', durationMin: 120 },
  '/psv-fans-madrid/': { startIso: '2026-11-24T21:00:00+01:00', durationMin: 120 },
  '/es/aficionados-psv-madrid/': { startIso: '2026-11-24T21:00:00+01:00', durationMin: 120 },
  '/nl/psv-fans-madrid/': { startIso: '2026-11-24T21:00:00+01:00', durationMin: 120 },
  '/viking-fans-madrid/': { startIso: '2026-11-25T21:00:00+01:00', durationMin: 120 },
  '/es/aficionados-viking-madrid/': { startIso: '2026-11-25T21:00:00+01:00', durationMin: 120 },
  '/no/viking-fans-madrid/': { startIso: '2026-11-25T21:00:00+01:00', durationMin: 120 },
  '/zalgiris-fans-madrid/': { startIso: '2026-11-25T20:45:00+01:00', durationMin: 120 },
  '/es/aficionados-zalgiris-madrid/': { startIso: '2026-11-25T20:45:00+01:00', durationMin: 120 },
  '/lt/zalgiris-fans-madrid/': { startIso: '2026-11-25T20:45:00+01:00', durationMin: 120 },
  '/red-star-fans-madrid/': { startIso: '2026-11-12T21:00:00+01:00', durationMin: 120 },
  '/thursday-12-november-2045-then-2100-basketball-sol/': { startIso: '2026-11-12T21:00:00+01:00', durationMin: 120 },
  '/es/jueves-12-noviembre-2045-luego-2100-baloncesto-sol/': { startIso: '2026-11-12T21:00:00+01:00', durationMin: 120 },
  '/friday-20-november-2015-2030-euroleague-travel-night-sol/': { startIso: '2026-11-20T20:30:00+01:00', durationMin: 120 },
  '/es/viernes-20-noviembre-2015-2030-euroleague-noche-viaje-sol/': { startIso: '2026-11-20T20:30:00+01:00', durationMin: 120 },
  '/nfl-christmas-day-friday-25-december-sol/': { startIso: '2026-12-25T22:30:00+01:00', durationMin: 210 },
  '/es/nfl-navidad-viernes-25-diciembre-sol/': { startIso: '2026-12-25T22:30:00+01:00', durationMin: 210 },
};

/** All 27 Dubliners paths from T07 audit (30 Dec 2026). */
export const T07_EVENT_GUIDE_PATHS = [
  '/brighton-fans-madrid/',
  '/college-football-saturday-19-december-meeting-point-sol/',
  '/es/aficionados-brighton-madrid/',
  '/es/aficionados-psv-madrid/',
  '/es/aficionados-viking-madrid/',
  '/es/aficionados-zalgiris-madrid/',
  '/es/futbol-americano-universitario-sabado-19-diciembre-punto-encuentro-sol/',
  '/es/getafe-levante-aficion-levantinista-coliseum-20-diciembre/',
  '/es/jueves-12-noviembre-2045-luego-2100-baloncesto-sol/',
  '/es/nfl-navidad-viernes-25-diciembre-sol/',
  '/es/noticias/getafe-brighton-hoy/',
  '/es/premier-boxing-day-sabado-26-diciembre-sol/',
  '/es/rayo-malaga-aficion-malaguena-vallecas-20-diciembre/',
  '/es/viernes-20-noviembre-2015-2030-euroleague-noche-viaje-sol/',
  '/lt/zalgiris-fans-madrid/',
  '/news/getafe-brighton-5-november/',
  '/news/getafe-brighton-tonight/',
  '/nfl-christmas-day-friday-25-december-sol/',
  '/nl/psv-fans-madrid/',
  '/no/viking-fans-madrid/',
  '/premier-league-boxing-day-saturday-26-december-sol/',
  '/psv-fans-madrid/',
  '/red-star-fans-madrid/',
  '/viking-fans-madrid/',
  '/zalgiris-fans-madrid/',
  '/thursday-12-november-2045-then-2100-basketball-sol/',
  '/friday-20-november-2015-2030-euroleague-travel-night-sol/',
];

export function eventGuideScreeningEndMs(path) {
  const p = normalizeGuidePath(path);
  if (SCREENING_END_ISO[p]) return Date.parse(SCREENING_END_ISO[p]);
  const sd = SCREENING_START_DURATION[p];
  if (sd) return Date.parse(sd.startIso) + sd.durationMin * 60_000;
  return null;
}

export function isEventGuideScreeningPast(path, now = new Date()) {
  const end = eventGuideScreeningEndMs(path);
  if (end == null) return false;
  return now.getTime() >= end;
}

for (const p of T07_EVENT_GUIDE_PATHS) {
  if (eventGuideScreeningEndMs(p) == null) {
    throw new Error(`T07 guide missing screening end: ${p}`);
  }
}