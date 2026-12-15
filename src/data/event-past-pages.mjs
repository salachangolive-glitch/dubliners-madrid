/**
 * Event guides that leave the sitemap (and use noindex) after a verified hide instant.
 * Build-time: honours AGENDA_NOW from deploy (Europe/Madrid).
 */

const DUBAI_BASKETBALL_GUIDE = '/dubai-basketball-fans-madrid/';
/** EuroLeague RM–Dubai, 29 Dec 2026 21:00 Madrid + 150 min (basketball duration default). */
const DUBAI_GUIDE_HIDE_AFTER_MS = Date.parse('2026-12-30T00:30:00+01:00');

function buildNowMs() {
  const v = process.env.AGENDA_NOW;
  return v ? Date.parse(v) : Date.now();
}

/** Paths excluded from sitemap once the event guide has ended. */
export function eventPastPages() {
  const now = buildNowMs();
  const out = [];
  if (now >= DUBAI_GUIDE_HIDE_AFTER_MS) out.push(DUBAI_BASKETBALL_GUIDE);
  return out;
}

export function isDubaiBasketballGuidePast(nowMs = buildNowMs()) {
  return nowMs >= DUBAI_GUIDE_HIDE_AFTER_MS;
}

export { DUBAI_BASKETBALL_GUIDE, DUBAI_GUIDE_HIDE_AFTER_MS };