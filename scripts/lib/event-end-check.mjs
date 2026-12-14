/**
 * Detect one-off event LinkHub items that lack a verified endsAt (ISO, Madrid).
 * Evergreen hubs (no day+month in note/href) are allowed without endsAt.
 */

const MONTH =
  'January|February|March|April|May|June|July|August|September|October|November|December|' +
  'Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec|' +
  'enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|' +
  'ene|feb|mar|abr|jun|jul|ago|sep|oct|nov|dic';

const DAY_THEN_MONTH = new RegExp(String.raw`\d{1,2}\s+(?:de\s+)?(?:${MONTH})\b`, 'i');
const MONTH_THEN_DAY = new RegExp(String.raw`\b(?:${MONTH})\s+\d{1,2}\b`, 'i');
const WEEKDAY_DAY = /\b(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun|lun|mar|mié|mie|jue|vie|sáb|sab|dom)\.?\s+\d{1,2}\b/i;
const SLUG_DATE = /-\d{1,2}-(?:january|february|march|april|may|june|july|august|september|october|november|december|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\b/i;

const ENDS_AT_ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})$/;

const RECURRING =
  /every wednesday|todos los miércoles|todos los miercoles|chupitos a 1|€1 shots|1 € shots/i;

export function isDatedEventNote(note) {
  if (!note) return false;
  return DAY_THEN_MONTH.test(note) || MONTH_THEN_DAY.test(note) || WEEKDAY_DAY.test(note);
}

export function isDatedEventHref(href) {
  if (!href) return false;
  return SLUG_DATE.test(href);
}

export function isRecurringEvergreen(label = '', note = '') {
  return RECURRING.test(`${label} ${note}`);
}

function field(block, name) {
  const m = block.match(new RegExp(String.raw`\b${name}:\s*'((?:\\'|[^'])*)'`));
  return m ? m[1].replace(/\\'/g, "'") : undefined;
}

function fieldIdent(block, name) {
  const quoted = field(block, name);
  if (quoted != null) return quoted;
  const m = block.match(new RegExp(String.raw`\b${name}:\s*([A-Za-z0-9_.]+)`));
  return m ? m[1] : undefined;
}

/** Brace-matched `{ href: ... }` objects (one level of nesting). */
export function parseHubItems(src) {
  const items = [];
  const re = /\{[^{}]*\bhref:\s*(?:'[^']+'|[A-Za-z0-9_.]+)[^{}]*\}/g;
  let m;
  while ((m = re.exec(src))) {
    const block = m[0];
    items.push({
      raw: block,
      href: field(block, 'href') || fieldIdent(block, 'href'),
      label: field(block, 'label') || fieldIdent(block, 'label'),
      note: field(block, 'note') || fieldIdent(block, 'note'),
      until: field(block, 'until') || fieldIdent(block, 'until'),
      endsAt: field(block, 'endsAt') || fieldIdent(block, 'endsAt'),
    });
  }
  return items;
}

export function isEventTypeItem(item) {
  if (isRecurringEvergreen(item.label, item.note)) return false;
  if (item.endsAt || item.until) return true;
  return isDatedEventNote(item.note) || isDatedEventHref(item.href);
}

export function validateHubItems(items, file) {
  const failures = [];
  for (const item of items) {
    if (!isEventTypeItem(item)) continue;
    const label = item.label || item.href || '(unnamed)';
    if (!item.endsAt) {
      failures.push(`${file}: event-type item ${label} (${item.href}) lacks endsAt ISO (Madrid)`);
      continue;
    }
    const ref = /^[A-Za-z_][\w.]*$/.test(item.endsAt);
    if (!ref && !ENDS_AT_ISO.test(item.endsAt)) {
      failures.push(`${file}: ${label} endsAt is not ISO with offset: ${item.endsAt}`);
    }
  }
  return failures;
}

export function fixturesMissingKickoff(src) {
  const missing = [];
  const re = /\{[^{}]*\bdateKey:\s*'(\d{4}-\d{2}-\d{2})'[^{}]*\}/g;
  let m;
  while ((m = re.exec(src))) {
    const block = m[0];
    if (!/\bmadridTime:\s*'/.test(block)) {
      missing.push(m[1]);
    }
  }
  return missing;
}

export function homeComponentHasHideGate(src) {
  return (
    /endsAt|SHOW_UNTIL|UNTIL_ISO|UCL_HOME_SHOW_UNTIL|PSV_HOME_VIDEO_UNTIL|NOCHEBUENA_HOME_SHOW_UNTIL|fixtureEndMs|data-show-until/.test(
      src,
    )
  );
}
