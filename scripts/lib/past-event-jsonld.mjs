/**
 * Build-time Event/SportsEvent JSON-LD: drop nodes whose end (or start + 3h)
 * is already past on the Europe/Madrid clock used for AGENDA_NOW.
 */
export const THREE_HOURS_MS = 3 * 60 * 60 * 1000;

const EVENT_TYPES = new Set(['Event', 'SportsEvent']);

/** DG: keep published + EventScheduled. PSV, Viking, Žalgiris only. Bayern left the allowlist in phase 2 (16 Dec 2026). */
export const PAST_EVENT_JSONLD_ALLOWLIST = [
  '/psv-fans-madrid/',
  '/es/aficionados-psv-madrid/',
  '/nl/psv-fans-madrid/',
  '/viking-fans-madrid/',
  '/es/aficionados-viking-madrid/',
  '/no/viking-fans-madrid/',
  '/zalgiris-fans-madrid/',
  '/es/aficionados-zalgiris-madrid/',
  '/lt/zalgiris-fans-madrid/',
];

const HUB_PATHS = new Set(['/', '/es/', '/whats-on/', '/es/partidos/']);

const CHRONICLE_TITLE_RE =
  /played|shown|was shown|se emitió|se emitio|se jugó|se jugo|ya se jugó|ya se jugo|archivo|archive|took place|es va veure|ja es va|ya se jugaron/i;

export function normalizePathname(p) {
  if (!p) return '/';
  let s = String(p).split('?')[0].split('#')[0].trim();
  if (!s.startsWith('/')) s = `/${s}`;
  if (!s.endsWith('/')) s += '/';
  return s;
}

/** Bayern football + basketball (EN/DE/ES). No longer allowlisted since phase 2 (16 Dec 2026); kept for reference only. */
export function isBayernPath(pathname) {
  const p = normalizePathname(pathname);
  return (
    p.includes('bayern') ||
    p.includes('aficionados-bayern') ||
    p.includes('donde-ver-atletico-bayern')
  );
}

export function isPastEventJsonLdAllowlisted(pathname) {
  const p = normalizePathname(pathname);
  return PAST_EVENT_JSONLD_ALLOWLIST.includes(p);
}

export function isAgendaHubPath(pathname) {
  return HUB_PATHS.has(normalizePathname(pathname));
}

export function isEventType(node) {
  if (!node || typeof node !== 'object') return false;
  const t = node['@type'];
  if (!t) return false;
  const types = Array.isArray(t) ? t : [t];
  return types.some((x) => EVENT_TYPES.has(String(x)));
}

export function eventEndMs(node) {
  if (!node || typeof node !== 'object') return NaN;
  if (node.endDate) {
    const n = Date.parse(node.endDate);
    if (Number.isFinite(n)) return n;
  }
  if (node.startDate) {
    const n = Date.parse(node.startDate);
    if (Number.isFinite(n)) return n + THREE_HOURS_MS;
  }
  return NaN;
}

export function isPastEventNode(node, now = new Date()) {
  if (!isEventType(node)) return false;
  const end = eventEndMs(node);
  return Number.isFinite(end) && now.getTime() >= end;
}

/** EventScheduled whose screening window (end or start+3h) has closed. */
export function isStaleEventScheduled(node, now = new Date()) {
  if (!isEventType(node)) return false;
  const status = String(node.eventStatus || '');
  if (!status.includes('EventScheduled')) return false;
  if (!node.startDate) return false;
  const start = Date.parse(node.startDate);
  if (!Number.isFinite(start)) return false;
  return isPastEventNode(node, now);
}

export function extraJsonLdHadPastEvent(nodes, now = new Date()) {
  return (nodes || []).some((n) => isPastEventNode(n, now));
}

export function filterLiveExtraJsonLd(nodes, now = new Date(), pathname = '/') {
  if (isPastEventJsonLdAllowlisted(pathname)) return nodes || [];
  return (nodes || []).filter((n) => !isPastEventNode(n, now));
}

export function looksChronicled(title) {
  return CHRONICLE_TITLE_RE.test(String(title || ''));
}

export function shouldShowChronicleChrome(pathname, hadPastEvent) {
  if (!hadPastEvent) return false;
  if (isPastEventJsonLdAllowlisted(pathname)) return false;
  if (isAgendaHubPath(pathname)) return false;
  return true;
}

export function displayTitleIfPast(title, lang, hadPastEvent, pathname) {
  if (!shouldShowChronicleChrome(pathname, hadPastEvent)) return title;
  if (looksChronicled(title)) return title;
  const es = lang === 'es' || lang === 'ca' || String(lang || '').startsWith('es');
  return es ? `Ya se jugó: ${title}` : `Played: ${title}`;
}

export function distFileToPathname(relFromDist) {
  let rel = String(relFromDist).replace(/\\/g, '/');
  if (rel.endsWith('index.html')) rel = rel.slice(0, -'index.html'.length);
  else if (rel.endsWith('.html')) rel = rel.slice(0, -'.html'.length) + '/';
  return normalizePathname(rel);
}
