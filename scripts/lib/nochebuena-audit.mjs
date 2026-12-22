/**
 * Nochebuena 24 Dec 2026 — Thursday, O'Connell's only, Maps pin not Dubliners.
 */
export const WRONG_WEEKDAY = [
  /Wednesday 24 December/i,
  /Wednesday 24 Dec(?:ember|\b)/i,
  /Wed 24 Dec(?:ember|\b)/i,
  /mi[eé]rcoles 24 de diciembre/i,
  /mi[eé] 24 dic/i,
];

export const DUBLINERS_CID = '4384002297188950803';
export const DUBLINERS_PLACE_ID = 'ChIJLdKNhYAoQg0RE6Nxotwa1zw';
export const OCONNELL_PLACE_ID = 'ChIJLdKNhYAoQg0RSYjRwIO4dZQ';
export const OCONNELL_CID = '10697659365903665225';

const CTA_HREF_RE = /data-nochebuena-maps-cta="1"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*data-nochebuena-maps-cta="1"/gi;

export function findWrongWeekday(text) {
  const hits = [];
  for (const re of WRONG_WEEKDAY) {
    const m = text.match(re);
    if (m) hits.push(m[0]);
  }
  return hits;
}

export function extractNochebuenaCtaHrefs(html) {
  const hrefs = [];
  let m;
  const re = new RegExp(CTA_HREF_RE.source, 'gi');
  while ((m = re.exec(html))) {
    const raw = m[1] || m[2] || '';
    hrefs.push(raw.replace(/&amp;/g, '&'));
  }
  return hrefs;
}

export function mapsPointsToDubliners(href) {
  return href.includes(DUBLINERS_CID) || href.includes(DUBLINERS_PLACE_ID);
}

export function mapsPointsToOconnells(href) {
  return (
    href.includes(OCONNELL_PLACE_ID) ||
    href.includes(OCONNELL_CID) ||
    /O(?:%27|'|’)Connell/i.test(href)
  );
}

export function auditNochebuenaHtml(html, label = 'page') {
  const failures = [];
  for (const hit of findWrongWeekday(html)) {
    failures.push(`${label}: wrong weekday «${hit}»`);
  }
  const hrefs = extractNochebuenaCtaHrefs(html);
  if (html.includes('data-home-block="nochebuena-oconnells-2026"') || /christmas-eve-oconnells|nochebuena-oconnells/.test(label)) {
    if (!hrefs.length) failures.push(`${label}: missing data-nochebuena-maps-cta`);
  }
  for (const href of hrefs) {
    if (mapsPointsToDubliners(href)) {
      failures.push(`${label}: Nochebuena CTA points to Dubliners Maps (${href})`);
    } else if (!mapsPointsToOconnells(href)) {
      failures.push(`${label}: Nochebuena CTA is not O'Connell's Maps (${href})`);
    }
  }
  return failures;
}

export function flyerCssCrops(css) {
  const block = css.match(/\.home-nochebuena-flyer__img\s*\{[^}]+\}/);
  if (!block) return ['home-nochebuena-flyer__img CSS missing'];
  const fails = [];
  if (!/object-fit:\s*contain/.test(block[0])) fails.push('flyer img must use object-fit: contain');
  if (/object-fit:\s*cover/.test(block[0])) fails.push('flyer img must not use object-fit: cover');
  return fails;
}
