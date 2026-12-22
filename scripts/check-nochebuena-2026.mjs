#!/usr/bin/env node
/**
 * Post-build: fail on Wednesday 24 December / miércoles 24 de diciembre,
 * or Nochebuena CTAs pointing at Dubliners CID / place_id.
 */
import fs from 'node:fs';
import path from 'node:path';
import { auditNochebuenaHtml, flyerCssCrops } from './lib/nochebuena-audit.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');

function walkHtml(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(p, out);
    else if (ent.name.endsWith('.html')) out.push(p);
  }
  return out;
}

if (!fs.existsSync(DIST)) {
  console.error('check-nochebuena-2026: dist/ missing — run astro build first');
  process.exit(1);
}

const failures = [];
for (const file of walkHtml(DIST)) {
  const rel = path.relative(DIST, file);
  failures.push(...auditNochebuenaHtml(fs.readFileSync(file, 'utf8'), rel));
}

const cssPath = path.join(ROOT, 'src/styles/global.css');
failures.push(...flyerCssCrops(fs.readFileSync(cssPath, 'utf8')));

const flyerFiles = [
  'images/nochebuena-oconnells-2026-flyer.svg',
  'images/nochebuena-oconnells-2026-flyer-compact.svg',
];
for (const rel of flyerFiles) {
  const p = path.join(DIST, rel);
  if (!fs.existsSync(p)) failures.push(`dist/${rel} missing`);
}

if (failures.length) {
  console.error('check-nochebuena-2026: FAIL');
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log('Nochebuena Thursday 24 Dec + O\'Connell\'s Maps check OK');
