/**
 * Wednesday Shots Night hide instant + next-Wednesday labels.
 * Run: node --experimental-strip-types --test scripts/shots-night.test.mjs
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  SHOTS_NIGHT_16_DEC_ENDS_AT,
  SHOTS_NIGHT_16_DEC_UNTIL_MS,
  formatShotsNightDateEn,
  formatShotsNightDateEs,
  isShotsNight16DecLive,
  nextWednesdayShotsNight,
} from '../src/data/shots-night.ts';

describe('16 Dec 2026 hide instant', () => {
  it('is Thursday 17 Dec 2026 02:00 Europe/Madrid (1797469200000)', () => {
    assert.equal(SHOTS_NIGHT_16_DEC_UNTIL_MS, 1797469200000);
    assert.equal(Date.parse(SHOTS_NIGHT_16_DEC_ENDS_AT), 1797469200000);
    assert.equal(SHOTS_NIGHT_16_DEC_ENDS_AT, '2026-12-17T02:00:00+01:00');
  });
  it('is live on DG 15 Dec 13:29 Madrid and hidden at 17 Dec 02:00', () => {
    assert.equal(isShotsNight16DecLive(new Date('2026-12-15T13:29:00+01:00')), true);
    assert.equal(isShotsNight16DecLive(new Date('2026-12-17T01:59:59+01:00')), true);
    assert.equal(isShotsNight16DecLive(new Date('2026-12-17T02:00:00+01:00')), false);
    assert.equal(isShotsNight16DecLive(new Date('2026-12-17T01:00:00Z')), false);
  });
});

describe('nextWednesdayShotsNight', () => {
  it('on Tue 15 Dec 13:29 Madrid is Wednesday 16 December', () => {
    const n = nextWednesdayShotsNight(new Date('2026-12-15T13:29:00+01:00'));
    assert.equal(n.dateKey, '2026-12-16');
    assert.equal(n.labelEn, 'Wednesday 16 December');
    assert.equal(n.labelEs, 'miércoles 16 de diciembre');
    assert.equal(n.untilMs, 1797469200000);
    assert.equal(n.endsAt, '2026-12-17T02:00:00+01:00');
  });
  it('stays on 16 Dec through Wednesday night until Thu 02:00', () => {
    const wedEve = nextWednesdayShotsNight(new Date('2026-12-16T23:30:00+01:00'));
    assert.equal(wedEve.dateKey, '2026-12-16');
    const thuAm = nextWednesdayShotsNight(new Date('2026-12-17T01:59:00+01:00'));
    assert.equal(thuAm.dateKey, '2026-12-16');
  });
  it('rolls to 23 Dec at Thursday 17 Dec 02:00 Madrid', () => {
    const n = nextWednesdayShotsNight(new Date('2026-12-17T02:00:00+01:00'));
    assert.equal(n.dateKey, '2026-12-23');
    assert.equal(n.labelEn, 'Wednesday 23 December');
    assert.equal(n.labelEs, 'miércoles 23 de diciembre');
  });
});

describe('date labels', () => {
  it('formats 16 Dec without a comma', () => {
    assert.equal(formatShotsNightDateEn('2026-12-16'), 'Wednesday 16 December');
    assert.equal(formatShotsNightDateEs('2026-12-16'), 'miércoles 16 de diciembre');
  });
});

describe('new copy policy', () => {
  it('featured block and next-date line omit students/estudiantes and prices', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const root = path.resolve(import.meta.dirname, '..');
    const files = [
      'src/components/HomeShotsNight16Dec.astro',
      'src/components/ShotsNightNextDate.astro',
    ];
    const banned =
      /students|estudiantes|€|1 euro|reserv|booking|\bbook\b|walk in|first come|\bphone\b|capacity|\bofficial\b|\bbest\b|\bmejor\b|guinness|heineken|localo\.site/i;
    for (const rel of files) {
      const src = fs.readFileSync(path.join(root, rel), 'utf8');
      const visible = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '');
      assert.equal(banned.test(visible), false, `${rel} has banned wording`);
    }
  });
  it('shots landings replace student night with Erasmus & international night', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const root = path.resolve(import.meta.dirname, '..');
    const en = fs.readFileSync(path.join(root, 'src/pages/wednesday-1-euro-shots-madrid/index.astro'), 'utf8');
    const es = fs.readFileSync(path.join(root, 'src/pages/es/miercoles-chupitos-1-euro/index.astro'), 'utf8');
    assert.match(en, /Wednesday Erasmus & international night/);
    assert.match(en, /Every Wednesday · 18\+/);
    assert.equal(/student night/i.test(en), false);
    assert.match(es, /Noche Erasmus e internacional/);
    assert.match(es, /Todos los miércoles · \+18/);
    assert.equal(/noche de estudiantes/i.test(es), false);
    assert.match(en, /PATH = '\/wednesday-1-euro-shots-madrid\/'/);
    assert.match(es, /PATH = '\/es\/miercoles-chupitos-1-euro\/'/);
  });
});
