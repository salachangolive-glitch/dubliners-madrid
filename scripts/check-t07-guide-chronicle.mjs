#!/usr/bin/env node
/**
 * Post-build: T07 audit guides must show past-event chrome when screening end < AGENDA_NOW.
 */
import fs from 'node:fs';
import path from 'node:path';
import { T07_EVENT_GUIDE_PATHS, eventGuideScreeningEndMs } from './lib/event-guide-screenings.mjs';

const DIST = path.resolve('dist');

function now() {
  const v = process.env.AGENDA_NOW;
  return v ? new Date(v) : new Date();
}

function pathToDistFile(pathname) {
  const rel = pathname === '/' ? 'index.html' : `${pathname.replace(/^\//, '').replace(/\/$/, '')}/index.html`;
  return path.join(DIST, rel);
}

const agendaNow = now();
const failures = [];

for (const p of T07_EVENT_GUIDE_PATHS) {
  const end = eventGuideScreeningEndMs(p);
  if (end == null) {
    failures.push(`${p}: no screening end in registry`);
    continue;
  }
  if (agendaNow.getTime() < end) continue;

  const file = pathToDistFile(p);
  if (!fs.existsSync(file)) {
    failures.push(`${p}: missing dist file ${file}`);
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  if (!html.includes('chronicle-notice') || !html.includes('data-event-past="1"')) {
    failures.push(`${p}: expected chronicle-notice + data-event-past=1 (end ${new Date(end).toISOString()})`);
  }
  if (/noindex/i.test(html)) {
    failures.push(`${p}: must stay indexable (no noindex)`);
  }
}

if (failures.length) {
  console.error('T07 guide chronicle check failed:\n' + failures.map((f) => `  - ${f}`).join('\n'));
  process.exit(1);
}
console.log(`T07 guide chronicle OK (${T07_EVENT_GUIDE_PATHS.length} paths, AGENDA_NOW=${agendaNow.toISOString()})`);