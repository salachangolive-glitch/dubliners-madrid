/**
 * Incident 22 Dec 2026: expired 18–21 Dec hub cards on home / agenda HTML.
 * Run: node --experimental-strip-types --test scripts/stale-home-audit.test.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { auditHomeExpiry } from './lib/stale-home-audit.mjs';
import { showUntilDay } from '../src/data/timedEvents.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const TUE_22_0800 = new Date('2026-12-22T08:00:00+01:00');

const LIVE_EN_CARD =
  '<li data-show-until="2026-12-21" data-show-until-ms="1797894000000">' +
  '<a href="/live-sport-weekend-18-21-december-sol/">' +
  '<span class="link-list__label">Live sport weekend 18–21 December</span>' +
  '<span class="link-list__note">Highlights from the fixture board</span></a></li>';

const LIVE_ES_CARD =
  '<li data-show-until="2026-12-21" data-show-until-ms="1797894000000">' +
  '<a href="/es/deporte-vivo-fin-de-semana-18-21-diciembre-sol/">' +
  '<span class="link-list__label">Deporte en vivo 18–21 diciembre</span>' +
  '<span class="link-list__note">Destacados de la agenda</span></a></li>';

describe('auditHomeExpiry on 22 Dec 08:00 Madrid', () => {
  it('fails a home block whose data-show-until is before madridToday()', () => {
    const r = auditHomeExpiry(LIVE_EN_CARD, TUE_22_0800);
    assert.ok(r.some((x) => /data-show-until=2026-12-21/.test(x)), r.join('; '));
  });
  it('fails EN featured copy «18–21 December» as a live hub card', () => {
    const r = auditHomeExpiry(LIVE_EN_CARD, TUE_22_0800);
    assert.ok(r.some((x) => /18–21 December/.test(x)), r.join('; '));
  });
  it('fails ES featured copy «18–21 diciembre» as a live hub card', () => {
    const r = auditHomeExpiry(LIVE_ES_CARD, TUE_22_0800);
    assert.ok(r.some((x) => /18–21 diciembre/.test(x)), r.join('; '));
  });
  it('accepts a still-live lights card through 6 Jan', () => {
    const html =
      '<li data-show-until="2027-01-06" data-show-until-ms="1800000000000">' +
      '<span class="link-list__label">Lights at Sol, indoor pint</span>' +
      '<span class="link-list__note">Through 6 Jan — not Plaza Mayor market</span></li>';
    assert.deepEqual(auditHomeExpiry(html, TUE_22_0800), []);
  });
  it('does not flag archive-page titles outside hub-card markup', () => {
    const html = '<title>Live sport weekend 18–21 December 2026 (archive) | Dubliners</title>';
    assert.deepEqual(auditHomeExpiry(html, TUE_22_0800), []);
  });
});

describe('showUntilDay derives YYYY-MM-DD for client data-show-until', () => {
  it('keeps an explicit until', () => {
    assert.equal(
      showUntilDay({ until: '2026-12-21', endsAt: '2026-12-22T00:00:00+01:00' }),
      '2026-12-21',
    );
  });
  it('derives the last live Madrid day from endsAt-only Boxing Day', () => {
    assert.equal(showUntilDay({ endsAt: '2026-12-27T02:00:00+01:00' }), '2026-12-27');
  });
  it('derives 2026-12-21 from a midnight-Tuesday hide', () => {
    assert.equal(showUntilDay({ endsAt: '2026-12-22T00:00:00+01:00' }), '2026-12-21');
  });
});

describe('LinkHub always emits data-show-until on timed cards', () => {
  it('sets data-show-until from showUntilDay, not only item.until', () => {
    const src = read('src/components/LinkHub.astro');
    assert.match(src, /data-show-until['"]:\s*showUntilDay/);
    assert.match(src, /showUntilDay/);
  });
});

describe('FixtureAntiStale removes expired [data-show-until] from the DOM', () => {
  it('expireEl calls parentNode.removeChild, not only hidden', () => {
    const src = read('src/components/FixtureAntiStale.astro');
    assert.match(src, /function expireEl/);
    assert.match(src, /el\.parentNode\.removeChild\(el\)/);
    assert.match(src, /querySelectorAll\('\[data-show-until\]'\)/);
    assert.match(src, /todayYmd > until/);
  });
});

describe('Home and agenda hubs use evergreen tourist links', () => {
  const files = [
    ['src/pages/index.astro', ['/irish-pub-near-plaza-mayor/', '/night-out-near-sol-madrid/'], 'From Sat 21 Nov'],
    ['src/pages/es/index.astro', ['/es/pub-irlandes-plaza-mayor/', '/es/noche-cerca-de-sol/'], 'Desde el sáb 21 nov'],
    ['src/pages/whats-on/index.astro', ['/royal-palace-opera-walk-to-espoz-mina-7/', '/gran-via-curtain-down-then-espoz-mina-7/', '/from-the-prado-steps-to-espoz-mina-7/'], 'From Sat 21 Nov'],
    ['src/pages/es/partidos/index.astro', ['/es/paseo-palacio-real-opera-hasta-espoz-mina-7/', '/es/bajada-del-telon-gran-via-luego-espoz-mina-7/', '/es/desde-las-escaleras-del-prado-a-espoz-mina-7/'], 'Desde sáb 21 nov'],
  ];
  for (const [rel, targets, stale] of files) {
    it(rel + ' links to evergreen tourist pages', () => {
      const page = read(rel);
      for (const target of targets) assert.ok(page.includes("href: '" + target + "'"), target);
      assert.doesNotMatch(page, /Christmas market, pint near Sol|Mercadillo Navidad, pinta junto a Sol|title: 'December at Plaza Mayor'|title: 'Diciembre en Plaza Mayor'|title: 'Sol Christmas lights'|title: 'Luces de Navidad en Sol'/);
      assert.ok(!page.includes(stale), stale);
    });
  }
});
