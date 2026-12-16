#!/usr/bin/env node
/**
 * Post-build (fase 2 Bayern, 16 Dec 2026): weekly summary / «Highlights · Destacados» on
 * /, /es/, /whats-on/ and /es/partidos/ must not cite a finished match.
 * Fails if, in dist at the build instant (AGENDA_NOW or now):
 *  - a [data-week-summary] block contains a [data-week-summary-item] whose
 *    data-show-until-ms is missing/invalid or already past;
 *  - a [data-week-summary] block has no items;
 *  - text inside a block names a fixture (src/data/fixtures.ts) that has finished;
 *  - a summary/highlights paragraph («This week’s live sports», «Deporte en directo esta semana»,
 *    «Highlights:», «Destacados:») is not marked data-week-summary (unprotected hardcoded text).
 * Also fails if a configured summary match cannot be found in src/data/fixtures.ts.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PAGES = ['index.html', 'es/index.html', 'whats-on/index.html', 'es/partidos/index.html'];

const instant = process.env.AGENDA_NOW ? new Date(process.env.AGENDA_NOW) : new Date();
const nowMs = instant.getTime();

if (!fs.existsSync(DIST)) {
  console.error('check-week-summary-stale: dist/ missing — run astro build first');
  process.exit(1);
}

const failures = [];
const weekLib = fs.readFileSync(path.join(ROOT, 'src/lib/weekSummary.ts'), 'utf8');
const fixturesSrc = fs.readFileSync(path.join(ROOT, 'src/data/fixtures.ts'), 'utf8');

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
for (const m of weekLib.matchAll(/dateKey: '([\d-]+)',\s*madridTime: '([\d:]+)',\s*teams: '([^']+)'/g)) {
  const [, dateKey, , teams] = m;
  const re = new RegExp(`dateKey: '${dateKey}',[\\s\\S]{0,400}?teams: '${esc(teams)}'`);
  if (!re.test(fixturesSrc)) failures.push(`src/lib/weekSummary.ts: ${teams} ${dateKey} not found in fixtures`);
}

// Fixtures → names + end instant (kick-off + duration; CET +01:00, valid for winter summaries).
const fixtures = [];
for (const b of fixturesSrc.split(/\n\s*\{\s*\n/).slice(1)) {
  const dk = b.match(/dateKey: '([\d-]+)'/);
  const tm = b.match(/madridTime: '([\d:]+)'/);
  const teams = b.match(/\n\s*teams: '([^']+)'/);
  const teamsEs = b.match(/\n\s*teamsEs: '([^']+)'/);
  const comp = b.match(/competition: '([^']+)'/);
  const dur = b.match(/approxDurationMin: (\d+)/);
  if (!dk || !tm || !teams) continue;
  const start = Date.parse(`${dk[1]}T${tm[1]}:00+01:00`);
  const c = (comp?.[1] ?? '').toLowerCase();
  let mins = 120;
  if (dur) mins = Number(dur[1]);
  else if (c.includes('nfl')) mins = 210;
  else if (c.includes('euroleague') || c.includes('nba')) mins = 150;
  else if (c.includes('ncaa')) mins = 225;
  const names = [teams[1]];
  if (teamsEs && teamsEs[1] !== teams[1]) names.push(teamsEs[1]);
  fixtures.push({ names, dateKey: dk[1], endMs: start + mins * 60_000 });
}

const norm = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\s+vs?\.?\s+/gi, ' - ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

function elementAt(html, start) {
  const open = html.slice(start).match(/^<([a-z0-9]+)\b[^>]*>/i);
  if (!open) return null;
  const tag = open[1].toLowerCase();
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
  re.lastIndex = start + open[0].length;
  let depth = 1;
  let m;
  while ((m = re.exec(html))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return { inner: html.slice(start + open[0].length, m.index), end: m.index + m[0].length, openTag: open[0] };
  }
  return null;
}

function findElements(html, attrRe) {
  const out = [];
  const re = /<([a-z0-9]+)\b[^>]*>/gi;
  let m;
  while ((m = re.exec(html))) {
    if (!attrRe.test(m[0])) continue;
    const el = elementAt(html, m.index);
    if (el) out.push({ start: m.index, ...el });
  }
  return out;
}

const text = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, '');

for (const rel of PAGES) {
  const file = path.join(DIST, rel);
  if (!fs.existsSync(file)) {
    failures.push(`${rel}: missing in dist`);
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  const blocks = findElements(html, /\sdata-week-summary=/);

  for (const p of findElements(html, /^<p\b/)) {
    const t = text(p.inner).replace(/\s+/g, ' ').trim();
    const isSummary =
      /^(This week’s live sports|This week's live sports|Deporte en directo esta semana)/i.test(t) ||
      /(^|\.\s)(Highlights|Destacados):/.test(t);
    if (!isSummary) continue;
    const inside =
      /\sdata-week-summary=/.test(p.openTag) || blocks.some((b) => p.start > b.start && p.start < b.end);
    if (!inside) failures.push(`${rel}: summary/highlights paragraph without data-week-summary: "${t.slice(0, 90)}"`);
  }

  for (const b of blocks) {
    const items = findElements(b.inner, /\sdata-week-summary-item\b/);
    if (!items.length) failures.push(`${rel}: [data-week-summary] block with no match items`);
    for (const it of items) {
      const ms = it.openTag.match(/data-show-until-ms="(\d+)"/);
      const label = text(it.inner).replace(/\s+/g, ' ').trim();
      if (!ms) failures.push(`${rel}: summary item without data-show-until-ms: "${label}"`);
      else if (nowMs >= Number(ms[1]))
        failures.push(`${rel}: summary cites finished match "${label}" (end ${new Date(Number(ms[1])).toISOString()} <= build ${instant.toISOString()})`);
    }
    const blockText = norm(text(b.inner));
    for (const f of fixtures) {
      if (nowMs < f.endMs) continue;
      for (const n of f.names) {
        if (blockText.includes(norm(n)))
          failures.push(`${rel}: summary names finished fixture "${n}" (${f.dateKey})`);
      }
    }
  }
}

if (failures.length) {
  console.error(`check-week-summary-stale: FAIL (${failures.length}) at ${instant.toISOString()}`);
  for (const f of [...new Set(failures)]) console.error(' - ' + f);
  process.exit(1);
}
console.log(`check-week-summary-stale: OK — ${PAGES.length} pages, no finished match cited in weekly summaries (${instant.toISOString()})`);
