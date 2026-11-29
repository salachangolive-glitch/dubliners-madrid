#!/usr/bin/env node
/**
 * Post-build: fail if any SportsEvent / Event JSON-LD node lacks organizer.
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');

const EVENT_TYPES = new Set(['SportsEvent', 'Event']);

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
  console.error('check-event-jsonld: dist/ missing — run astro build first');
  process.exit(1);
}

const failures = [];
for (const file of walk(DIST)) {
  const html = fs.readFileSync(file, 'utf8');
  for (const block of extractJsonLd(html)) {
    for (const ev of collectNodes(block)) {
      if (!ev.organizer) {
        failures.push({ file: path.relative(DIST, file), name: ev.name ?? '(no name)' });
      }
    }
  }
}

if (failures.length) {
  console.error('Event JSON-LD missing organizer:');
  for (const f of failures) {
    console.error(`  ${f.file}: ${f.name}`);
  }
  process.exit(1);
}

console.log('Event JSON-LD organizer check OK');