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

describe('incident 24 Dec 2026: next Wednesday never in the past', () => {
  const madridKey = (ms) =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms));
  it('Thu 24 Dec 2026 05:50 Madrid (before daily rebuild) is Wednesday 30 December', () => {
    const n = nextWednesdayShotsNight(new Date('2026-12-24T05:50:00+01:00'));
    assert.equal(n.dateKey, '2026-12-30');
    assert.equal(n.labelEn, 'Wednesday 30 December');
    assert.equal(n.labelEs, 'miércoles 30 de diciembre');
    assert.equal(n.endsAt, '2026-12-31T02:00:00+01:00');
  });
  it('rolls from 23 Dec to 30 Dec exactly at Thu 24 Dec 02:00 Madrid', () => {
    assert.equal(nextWednesdayShotsNight(new Date('2026-12-24T01:59:59+01:00')).dateKey, '2026-12-23');
    assert.equal(nextWednesdayShotsNight(new Date('2026-12-24T02:00:00+01:00')).dateKey, '2026-12-30');
  });
  it('hourly sweep 1 Dec 2026 – 31 Mar 2027: window still open and date is a Wednesday', () => {
    const start = Date.parse('2026-12-01T00:00:00+01:00');
    const end = Date.parse('2027-03-31T23:00:00+02:00');
    let checked = 0;
    for (let t = start; t <= end; t += 3600_000) {
      const n = nextWednesdayShotsNight(new Date(t));
      assert.ok(n.untilMs > t, `window ended for ${new Date(t).toISOString()}: ${n.dateKey}`);
      const [y, m, d] = n.dateKey.split('-').map(Number);
      assert.equal(new Date(Date.UTC(y, m - 1, d)).getUTCDay(), 3, `${n.dateKey} is not a Wednesday`);
      // Only Thursday before 02:00 may show the previous day's Wednesday.
      if (n.dateKey < madridKey(t)) assert.equal(n.dateKey, new Date(Date.parse(madridKey(t)) - 86400_000).toISOString().slice(0, 10));
      checked++;
    }
    assert.ok(checked > 2800);
  });
  it('component guards the build output and exposes client hooks', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const root = path.resolve(import.meta.dirname, '..');
    const comp = fs.readFileSync(path.join(root, 'src/components/ShotsNightNextDate.astro'), 'utf8');
    assert.match(comp, /next\.untilMs > buildNow\(\)\.getTime\(\)/);
    assert.match(comp, /throw new Error/);
    assert.match(comp, /data-next-wednesday-en/);
    assert.match(comp, /data-next-wednesday-es/);
    const script = fs.readFileSync(path.join(root, 'src/components/ShotsNightNextDateScript.astro'), 'utf8');
    assert.match(script, /Europe\/Madrid/);
    assert.match(script, /data-next-wednesday-en/);
    assert.match(script, /pageshow/);
  });
});
