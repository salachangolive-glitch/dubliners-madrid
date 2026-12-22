/**
 * Nochebuena 24 Dec 2026: Thursday, O'Connell's only, Maps not Dubliners.
 * Run: node --experimental-strip-types --test scripts/nochebuena-2026.test.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import {
  auditNochebuenaHtml,
  DUBLINERS_CID,
  DUBLINERS_PLACE_ID,
  extractNochebuenaCtaHrefs,
  findWrongWeekday,
  flyerCssCrops,
  mapsPointsToDubliners,
  mapsPointsToOconnells,
  OCONNELL_PLACE_ID,
} from './lib/nochebuena-audit.mjs';
import {
  NOCHEBUENA_DATE_EN,
  NOCHEBUENA_DATE_ES,
  NOCHEBUENA_MAPS,
} from '../src/data/nochebuena-oconnells-2026.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

function walkSrc(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkSrc(p, out);
    else if (/\.(astro|ts|js|mjs|css|svg|md|json)$/.test(ent.name)) out.push(p);
  }
  return out;
}

describe('24 December 2026 is Thursday', () => {
  it('data labels are Thursday / jueves', () => {
    assert.equal(NOCHEBUENA_DATE_EN, 'Thursday 24 December');
    assert.equal(NOCHEBUENA_DATE_ES, 'jueves 24 de diciembre');
    const d = new Date('2026-12-24T12:00:00+01:00');
    assert.equal(d.getUTCDay(), 4);
  });

  it('src/ has 0 Wednesday 24 December / miércoles 24 de diciembre', () => {
    const files = walkSrc(path.join(ROOT, 'src'));
    files.push(path.join(ROOT, 'public/images/nochebuena-oconnells-2026-flyer.svg'));
    files.push(path.join(ROOT, 'public/images/nochebuena-oconnells-2026-flyer-compact.svg'));
    const hits = [];
    for (const f of files) {
      const text = fs.readFileSync(f, 'utf8');
      for (const hit of findWrongWeekday(text)) {
        hits.push(`${path.relative(ROOT, f)}: ${hit}`);
      }
    }
    assert.deepEqual(hits, []);
  });

  it('article pages say Thursday / jueves 24 de diciembre', () => {
    const en = read('src/pages/christmas-eve-oconnells-sol-24-december/index.astro');
    const es = read('src/pages/es/nochebuena-oconnells-sol-24-diciembre/index.astro');
    assert.match(en, /Thursday 24 December/);
    assert.doesNotMatch(en, /Wednesday 24 December/);
    assert.match(es, /jueves 24 de diciembre/);
    assert.doesNotMatch(es, /[Mm]iércoles 24 de diciembre/);
  });
});

describe('Nochebuena Maps pin is O\'Connell\'s not Dubliners', () => {
  it('NOCHEBUENA_MAPS uses O\'Connell St place_id and not Dubliners CID', () => {
    assert.match(NOCHEBUENA_MAPS, new RegExp(OCONNELL_PLACE_ID));
    assert.match(NOCHEBUENA_MAPS, /O%27Connell\+St/);
    assert.equal(mapsPointsToDubliners(NOCHEBUENA_MAPS), false);
    assert.equal(mapsPointsToOconnells(NOCHEBUENA_MAPS), true);
    assert.equal(NOCHEBUENA_MAPS.includes(DUBLINERS_CID), false);
    assert.equal(NOCHEBUENA_MAPS.includes(DUBLINERS_PLACE_ID), false);
  });

  it('home flyer and articles mark CTAs with data-nochebuena-maps-cta', () => {
    const files = [
      'src/components/HomeNochebuenaOconnellsFlyer.astro',
      'src/pages/christmas-eve-oconnells-sol-24-december/index.astro',
      'src/pages/es/nochebuena-oconnells-sol-24-diciembre/index.astro',
    ];
    for (const rel of files) {
      const src = read(rel);
      assert.match(src, /data-nochebuena-maps-cta="1"/);
      assert.match(src, /NOCHEBUENA_MAPS/);
      assert.doesNotMatch(src, new RegExp(DUBLINERS_CID));
      assert.doesNotMatch(src, new RegExp(DUBLINERS_PLACE_ID));
    }
  });

  it('audit flags a Dubliners CID on a Nochebuena CTA', () => {
    const html =
      '<a data-nochebuena-maps-cta="1" href="https://www.google.com/maps?cid=4384002297188950803">Get directions</a>';
    const fails = auditNochebuenaHtml(html, 'fake.html');
    assert.equal(fails.some((f) => f.includes('Dubliners')), true);
  });

  it('audit accepts the O\'Connell\'s search URL', () => {
    const html = `<section data-home-block="nochebuena-oconnells-2026"><a data-nochebuena-maps-cta="1" href="${NOCHEBUENA_MAPS}">Get directions</a></section>`;
    assert.deepEqual(auditNochebuenaHtml(html, 'index.html'), []);
    assert.deepEqual(extractNochebuenaCtaHrefs(html), [NOCHEBUENA_MAPS]);
  });
});

describe('flyer CSS does not crop lettering', () => {
  it('home flyer img uses object-fit contain', () => {
    const css = read('src/styles/global.css');
    assert.deepEqual(flyerCssCrops(css), []);
    assert.match(css, /\.home-nochebuena-flyer__img[\s\S]*?object-fit:\s*contain/);
    assert.match(css, /\.nochebuena-article-flyer__img[\s\S]*?object-fit:\s*contain/);
  });
});

describe('copy policy on Nochebuena surfaces', () => {
  it('omits banned words on flyer and articles', () => {
    const banned =
      /\bofficial\b|\boficial\b|\bbest\b|\bmejor\b|projector|proyector|beamer|\baforo\b|\bbook\b|reservas|walk in|por orden de llegada|\bphone\b|teléfono|guinness|heineken|dazn|to be confirmed|por confirmar/i;
    const files = [
      'src/components/HomeNochebuenaOconnellsFlyer.astro',
      'src/components/NochebuenaHoursNote.astro',
      'src/pages/christmas-eve-oconnells-sol-24-december/index.astro',
      'src/pages/es/nochebuena-oconnells-sol-24-diciembre/index.astro',
    ];
    for (const rel of files) {
      const src = read(rel).replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '');
      assert.equal(banned.test(src), false, `${rel} has banned wording`);
    }
  });
});
