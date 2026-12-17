#!/usr/bin/env node
/**
 * Post-build anti-stale check (incident 17 Dec 2026, issues #50–#53).
 * Fails the build if, at the build instant (AGENDA_NOW or now, Europe/Madrid):
 *  - /, /es/, /whats-on/, /es/partidos/ emit a Shots Night block ([data-home-block^="shots-night"],
 *    .home-shots-16dec) without a valid data-show-until-ms or whose data-show-until-ms already passed;
 *  - those pages mark as Today/Hoy ([data-day-today="1"] or «Today · …» / «Hoy · …») a day before today;
 *  - those pages keep a home-week day [data-date-key] before today's Madrid date;
 *  - /wednesday-1-euro-shots-madrid/ or /es/miercoles-chupitos-1-euro/ carry a «Next:» / «Próxima:» /
 *    «Próximo:» Wednesday label (or data-next-date-key) before today's Madrid date, or lack the
 *    client-side roll-over hook (data-shots-next-wed).
 */
import fs from 'node:fs';
import path from 'node:path';
import { auditStaleHtml } from './lib/stale-shots-audit.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const instant = process.env.AGENDA_NOW ? new Date(process.env.AGENDA_NOW) : new Date();

const PAGES = [
  ['index.html', 'agenda'],
  ['es/index.html', 'agenda'],
  ['whats-on/index.html', 'agenda'],
  ['es/partidos/index.html', 'agenda'],
  ['wednesday-1-euro-shots-madrid/index.html', 'shots'],
  ['es/miercoles-chupitos-1-euro/index.html', 'shots'],
];

const failures = [];
for (const [rel, kind] of PAGES) {
  const f = path.join(DIST, rel);
  if (!fs.existsSync(f)) { failures.push(rel + ': MISSING'); continue; }
  for (const msg of auditStaleHtml(fs.readFileSync(f, 'utf8'), kind, instant)) failures.push(rel + ': ' + msg);
}
if (failures.length) {
  console.error('check-stale-shots-next: FAIL at ' + instant.toISOString());
  for (const x of failures) console.error('  - ' + x);
  process.exit(1);
}
console.log('check-stale-shots-next: OK (' + PAGES.length + ' pages, ' + instant.toISOString() + ')');
