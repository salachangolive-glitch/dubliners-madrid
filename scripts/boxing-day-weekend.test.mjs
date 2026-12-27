/**
 * Boxing Day 26 Dec 2026 verified rows + weekend 18–21 Dec day/expiry copy.
 * Run: node --experimental-strip-types --test scripts/boxing-day-weekend.test.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { isTimedEventLive } from '../src/data/timedEvents.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const BOXING = [
  { teams: 'Everton vs Sunderland', time: '16:00', competition: 'Premier League' },
  { teams: 'Fulham vs Brighton', time: '16:00', competition: 'Premier League' },
  { teams: 'Ipswich vs Brentford', time: '16:00', competition: 'Premier League' },
  { teams: 'Tottenham vs Bournemouth', time: '16:00', competition: 'Premier League' },
  { teams: 'Bengals vs Colts', time: '22:30', competition: 'NFL' },
];

describe('Boxing Day 26 Dec 2026 verified LIVE rows', () => {
  const src = read('src/data/fixtures.ts');
  for (const row of BOXING) {
    it(`${row.teams} remains Sat 26 Dec ${row.time} in data, off the board after kick-off`, () => {
      const re = new RegExp(
        String.raw`dateKey:\s*'2026-12-26'[\s\S]{0,220}competition:\s*'${row.competition}'[\s\S]{0,80}teams:\s*'${row.teams}'[\s\S]{0,40}madridTime:\s*'${row.time}'[\s\S]{0,80}confirmedOnScreens:\s*true`,
      );
      assert.match(src, re);
      const after = src.split(`teams: '${row.teams}'`)[1]?.slice(0, 280) ?? '';
      assert.match(after, /hideFromAgenda:\s*true/);
      assert.doesNotMatch(after, /channel:/);
    });
  }
  it('SportsEvent JSON-LD writes endDate from fixtureEndMs', () => {
    assert.match(src, /endDate:\s*madridIsoFromEpoch\(fixtureEndMs\(f\)\)/);
  });
});

describe('Weekend 18–21 Dec copy and expiry', () => {
  const files = [
    'src/pages/nfl-christmas-day-friday-25-december-sol/index.astro',
    'src/pages/es/nfl-navidad-viernes-25-diciembre-sol/index.astro',
    'src/pages/live-sport-weekend-18-21-december-sol/index.astro',
    'src/pages/es/deporte-vivo-fin-de-semana-18-21-diciembre-sol/index.astro',
  ];
  for (const rel of files) {
    it(`${rel} does not call 18 December Thursday / jueves`, () => {
      const page = read(rel);
      assert.doesNotMatch(page, /Thursday 18/);
      assert.doesNotMatch(page, /jueves 18/);
    });
  }
  it('EN weekend hub uses Friday 18 and archives after 21 Dec midnight Madrid', () => {
    const page = read('src/pages/live-sport-weekend-18-21-december-sol/index.astro');
    assert.match(page, /Friday 18/);
    assert.match(page, /2026-12-22T00:00:00\+01:00/);
    assert.match(page, /archive/i);
  });
  it('ES weekend hub uses viernes 18 and archives after 21 Dec midnight Madrid', () => {
    const page = read('src/pages/es/deporte-vivo-fin-de-semana-18-21-diciembre-sol/index.astro');
    assert.match(page, /viernes 18/);
    assert.match(page, /2026-12-22T00:00:00\+01:00/);
    assert.match(page, /archivo/i);
  });
  it('weekend hubs are live on Mon 21 Dec and expire at Tue 22 00:00 Madrid', () => {
    const gate = { until: '2026-12-21', endsAt: '2026-12-22T00:00:00+01:00' };
    assert.equal(isTimedEventLive(gate, new Date('2026-12-21T23:59:00+01:00')), true);
    assert.equal(isTimedEventLive(gate, new Date('2026-12-22T00:00:00+01:00')), false);
  });
});

describe('Weekend 18–21 Dec hub cards carry data-show-until 2026-12-21', () => {
  const hubs = [
    'src/pages/index.astro',
    'src/pages/es/index.astro',
    'src/pages/whats-on/index.astro',
    'src/pages/es/partidos/index.astro',
  ];
  for (const rel of hubs) {
    it(`${rel} expires the 18–21 Dec card at 22 Dec 00:00 Madrid`, () => {
      const page = read(rel);
      assert.match(page, /until:\s*'2026-12-21'/);
      assert.match(page, /endsAt:\s*'2026-12-22T00:00:00\+01:00'/);
    });
  }
});
