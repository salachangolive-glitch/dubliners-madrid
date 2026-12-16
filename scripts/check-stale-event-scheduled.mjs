#!/usr/bin/env node
/**
 * Post-build: fail if dist HTML still emits Event/SportsEvent + EventScheduled
 * whose screening window (endDate, or startDate + 3h) is already past.
 * Allowlist: PSV, Viking, Žalgiris (DG). Bayern removed in phase 2 (16 Dec 2026).
 * Clock: AGENDA_NOW if set, else now (same as the daily Madrid rebuild).
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  distFileToPathname,
  isPastEventJsonLdAllowlisted,
  isStaleEventScheduled,
} from './lib/past-event-jsonld.mjs';

const DIST = path.resolve('dist');
const EVENT_TYPES = new Set(['SportsEvent', 'Event']);

function now() {
  const v = process.env.AGENDA_NOW;
  return v ? new Date(v) : new Date();
}

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (ent.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function collectNodes(data, nodes = []) {
  if (data == null) return nodes;
  if (Array.isArray(data)) {
    for (const item of data) collectNodes(item, nodes);
    return nodes;
  }
  if (typeof data !== 'object') return nodes;
  const t = data['@type'];
  if (t && (EVENT_TYPES.has(t) || (Array.isArray(t) && t.some((x) => EVENT_TYPES.has(x))))) {
    nodes.push(data);
  }
  if (data['@graph']) collectNodes(data['@graph'], nodes);
  for (const v of Object.values(data)) {
    if (v && typeof v === 'object') collectNodes(v, nodes);
  }
  return nodes;
}

function extractJsonLd(html) {
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  const blocks = [];
  let m;
  while ((m = re.exec(html))) {
    try {
      blocks.push(JSON.parse(m[1]));
    } catch {
      /* skip */
    }
  }
  return blocks;
}

if (!fs.existsSync(DIST)) {
  console.error('check-stale-event-scheduled: dist/ missing — run astro build first');
  process.exit(1);
}

const instant = now();
const failures = [];
for (const file of walk(DIST)) {
  const rel = path.relative(DIST, file);
  const pathname = distFileToPathname(rel);
  if (isPastEventJsonLdAllowlisted(pathname)) continue;
  const html = fs.readFileSync(file, 'utf8');
  for (const block of extractJsonLd(html)) {
    for (const ev of collectNodes(block)) {
      if (isStaleEventScheduled(ev, instant)) {
        failures.push({
          file: rel,
          name: ev.name ?? '(no name)',
          startDate: ev.startDate,
        });
      }
    }
  }
}

if (failures.length) {
  console.error('Stale EventScheduled JSON-LD (start/end already past, Europe/Madrid):');
  for (const f of failures) {
    console.error(`  ${f.file}: ${f.name} startDate=${f.startDate}`);
  }
  process.exit(1);
}

console.log('Stale EventScheduled check OK');
