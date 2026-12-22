#!/usr/bin/env node
/**
 * Build-time: fail if a one-off event card/banner/link lacks a verified endsAt.
 * Event-type = dated note/href, or already has until/endsAt (except weekly shots).
 * Fixtures must have dateKey + madridTime (hide via fixtureEndMs).
 * Home event components must have a hide gate.
 * When dist/ exists, hub pages must not keep past data-show-until /
 * data-show-until-ms blocks, nor the expired 18–21 Dec weekend as a live card.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  fixturesMissingKickoff,
  homeComponentHasHideGate,
  parseHubItems,
  validateHubItems,
} from './lib/event-end-check.mjs';
import { auditHomeExpiry } from './lib/stale-home-audit.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const failures = [];

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

const HUB_PAGES = [
  'src/pages/whats-on/index.astro',
  'src/pages/es/partidos/index.astro',
  'src/pages/index.astro',
  'src/pages/es/index.astro',
];

for (const file of HUB_PAGES) {
  const src = read(file);
  failures.push(...validateHubItems(parseHubItems(src), file));
}

const fixtureSrc = read('src/data/fixtures.ts');
for (const dateKey of fixturesMissingKickoff(fixtureSrc)) {
  failures.push(`src/data/fixtures.ts: fixture ${dateKey} missing madridTime (no hide instant)`);
}

const fourBars = read('src/data/fourBars.ts');
if (!/FAN_WEEKEND_ENDS_AT\s*=\s*'20\d{2}-\d{2}-\d{2}T/.test(fourBars)) {
  failures.push('src/data/fourBars.ts: FAN_WEEKEND_ENDS_AT ISO (Madrid) is required');
}

const homeDir = path.join(ROOT, 'src/components');
for (const name of fs.readdirSync(homeDir).filter((n) => n.startsWith('Home') && n.endsWith('.astro'))) {
  if (name === 'HomeFixtureCards.astro' || name === 'HomeSportsWeekHighlight.astro') continue;
  const src = fs.readFileSync(path.join(homeDir, name), 'utf8');
  if (!homeComponentHasHideGate(src)) {
    failures.push(`src/components/${name}: event-type home block has no endsAt / data-show-until hide gate`);
  }
}

const distHome = [
  ['dist/index.html', 'EN home'],
  ['dist/es/index.html', 'ES home'],
  ['dist/whats-on/index.html', 'EN What’s On'],
  ['dist/es/partidos/index.html', 'ES Partidos'],
];
const now = process.env.AGENDA_NOW ? new Date(process.env.AGENDA_NOW) : new Date();
for (const [rel, label] of distHome) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) continue;
  const html = fs.readFileSync(abs, 'utf8');
  for (const msg of auditHomeExpiry(html, now)) {
    failures.push(`${rel}: ${label} ${msg} (remove the block at build time)`);
  }
}

if (failures.length) {
  console.error('Event end-date check failed:');
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}

console.log('Event end-date check OK');
