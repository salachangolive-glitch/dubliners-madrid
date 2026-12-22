/**
 * Home / What’s On anti-stale audit (incident 22 Dec 2026).
 * Fails when compiled hub HTML still carries a past data-show-until day
 * or the expired 18–21 December weekend as a live LinkHub card.
 */
import { madridToday } from './stale-shots-audit.mjs';

const WEEKEND_UNTIL = '2026-12-21';

export function auditHomeExpiry(html, now) {
  const failures = [];
  const today = madridToday(now);
  const nowMs = now.getTime();

  for (const m of html.matchAll(/data-show-until="(\d{4}-\d{2}-\d{2})"/g)) {
    if (m[1] < today) {
      failures.push(`past data-show-until=${m[1]} (before ${today})`);
    }
  }
  for (const m of html.matchAll(/data-show-until-ms="(\d+)"/g)) {
    const until = Number(m[1]);
    if (Number.isFinite(until) && nowMs >= until) {
      failures.push(`past data-show-until-ms=${until}`);
    }
  }
  if (today > WEEKEND_UNTIL) {
    if (/link-list__label">Live sport weekend 18[–-]21 December/.test(html)) {
      failures.push('featured «18–21 December» hub card still live');
    }
    if (/link-list__label">Deporte en vivo 18[–-]21 diciembre/.test(html)) {
      failures.push('featured «18–21 diciembre» hub card still live');
    }
  }
  return failures;
}
