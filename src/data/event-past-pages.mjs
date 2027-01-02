/**
 * Event guides that leave the sitemap (and use noindex) after a verified hide instant.
 * Build-time: honours AGENDA_NOW from deploy (Europe/Madrid).
 */

const DUBAI_BASKETBALL_GUIDE = '/dubai-basketball-fans-madrid/';
/** EuroLeague RM–Dubai, 29 Dec 2026 21:00 Madrid + 150 min (basketball duration default). */
const DUBAI_GUIDE_HIDE_AFTER_MS = Date.parse('2026-12-30T00:30:00+01:00');

const ATLETI_FENER_GUIDES = [
  '/atletico-fenerbahce-fans-madrid/',
  '/tr/atletico-fenerbahce-taraftarlari-madrid/',
];
/** Atlético de Madrid v Fenerbahçe, Wednesday 27 January 2027 — retires at end of matchday (Europe/Madrid). */
const ATLETI_FENER_HIDE_AFTER_MS = Date.parse('2027-01-28T00:00:00+01:00');

const OLYMPIACOS_WATCH_GUIDE = '/real-madrid-olympiacos-watch-madrid-sol/';
/** T-14 EN reinforcement for EuroLeague RM–Olympiacos, Thu 7 Jan 2027 20:45 Madrid — retires at end of matchday. */
const OLYMPIACOS_WATCH_HIDE_AFTER_MS = Date.parse('2027-01-08T00:00:00+01:00');

const ANADOLU_EFES_WATCH_GUIDE = '/real-madrid-anadolu-efes-watch-madrid-sol/';
/** T-14 EN reinforcement for EuroLeague RM–Anadolu Efes, Thu 14 Jan 2027 20:45 Madrid — retires at end of matchday. */
const ANADOLU_EFES_WATCH_HIDE_AFTER_MS = Date.parse('2027-01-15T00:00:00+01:00');

const ANADOLU_EFES_NIGHT_GUIDE = '/anadolu-efes-euroleague-night-madrid-sol/';
/** T−12 EN night piece (2 Jan 2027). Same hide instant as the watch guide. */
const ANADOLU_EFES_NIGHT_HIDE_AFTER_MS = ANADOLU_EFES_WATCH_HIDE_AFTER_MS;

const ATLETI_RS_GUIDE_EN = '/atletico-real-sociedad-meeting-point-sol-16-january/';
const ATLETI_RS_GUIDE_ES = '/es/atletico-real-sociedad-punto-encuentro-sol-16-enero/';
const ATLETI_RS_GUIDES = [ATLETI_RS_GUIDE_EN, ATLETI_RS_GUIDE_ES];
/** Atlético–Real Sociedad Sat 16 Jan 2027 16:15 Madrid — Event JSON-LD ends at kick-off + 120 min. */
const ATLETI_RS_MATCH_ENDS_MS = Date.parse('2027-01-16T18:15:00+01:00');
/** Page, sitemap and agenda cards stay through Sunday 17 (same-URL Getafe/Rayo note). */
const ATLETI_RS_HIDE_AFTER_MS = Date.parse('2027-01-18T00:00:00+01:00');

function buildNowMs() {
  const v = process.env.AGENDA_NOW;
  return v ? Date.parse(v) : Date.now();
}

/** Paths excluded from sitemap once the event guide has ended. */
export function eventPastPages() {
  const now = buildNowMs();
  const out = [];
  if (now >= DUBAI_GUIDE_HIDE_AFTER_MS) out.push(DUBAI_BASKETBALL_GUIDE);
  if (now >= ATLETI_FENER_HIDE_AFTER_MS) out.push(...ATLETI_FENER_GUIDES);
  if (now >= OLYMPIACOS_WATCH_HIDE_AFTER_MS) out.push(OLYMPIACOS_WATCH_GUIDE);
  if (now >= ANADOLU_EFES_WATCH_HIDE_AFTER_MS) out.push(ANADOLU_EFES_WATCH_GUIDE);
  if (now >= ANADOLU_EFES_NIGHT_HIDE_AFTER_MS) out.push(ANADOLU_EFES_NIGHT_GUIDE);
  if (now >= ATLETI_RS_HIDE_AFTER_MS) out.push(...ATLETI_RS_GUIDES);
  return out;
}

export function isDubaiBasketballGuidePast(nowMs = buildNowMs()) {
  return nowMs >= DUBAI_GUIDE_HIDE_AFTER_MS;
}

export function isOlympiacosWatchGuidePast(nowMs = buildNowMs()) {
  return nowMs >= OLYMPIACOS_WATCH_HIDE_AFTER_MS;
}

export function isAnadoluEfesWatchGuidePast(nowMs = buildNowMs()) {
  return nowMs >= ANADOLU_EFES_WATCH_HIDE_AFTER_MS;
}

export function isAnadoluEfesNightGuidePast(nowMs = buildNowMs()) {
  return nowMs >= ANADOLU_EFES_NIGHT_HIDE_AFTER_MS;
}

export function isAtletiRealSociedadGuidePast(nowMs = buildNowMs()) {
  return nowMs >= ATLETI_RS_HIDE_AFTER_MS;
}

export function isAtletiRealSociedadMatchOver(nowMs = buildNowMs()) {
  return nowMs >= ATLETI_RS_MATCH_ENDS_MS;
}

export function isAtletiFenerbahceGuidePast(nowMs = buildNowMs()) {
  return nowMs >= ATLETI_FENER_HIDE_AFTER_MS;
}

export {
  DUBAI_BASKETBALL_GUIDE,
  DUBAI_GUIDE_HIDE_AFTER_MS,
  ATLETI_FENER_GUIDES,
  ATLETI_FENER_HIDE_AFTER_MS,
};

export { OLYMPIACOS_WATCH_GUIDE, OLYMPIACOS_WATCH_HIDE_AFTER_MS };
export { ANADOLU_EFES_WATCH_GUIDE, ANADOLU_EFES_WATCH_HIDE_AFTER_MS };
export { ANADOLU_EFES_NIGHT_GUIDE, ANADOLU_EFES_NIGHT_HIDE_AFTER_MS };
export {
  ATLETI_RS_GUIDE_EN,
  ATLETI_RS_GUIDE_ES,
  ATLETI_RS_GUIDES,
  ATLETI_RS_HIDE_AFTER_MS,
  ATLETI_RS_MATCH_ENDS_MS,
};
