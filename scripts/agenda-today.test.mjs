/**
 * Today/Hoy agenda wiring: Mon 14 off the board; Bayern 20:45 stays; client hide attrs.
 * Run: node --test scripts/agenda-today.test.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

describe('15 Dec 2026 fixtures', () => {
  const src = read('src/data/fixtures.ts');
  it('Espanyol vs Celta and Hull City vs Tottenham are off the agenda', () => {
    assert.match(src, /teams:\s*'Espanyol vs Celta'[\s\S]{0,80}hideFromAgenda:\s*true/);
    assert.match(src, /teams:\s*'Hull City vs Tottenham'[\s\S]{0,80}hideFromAgenda:\s*true/);
  });
  it('Real Madrid vs FC Bayern Munich is Tue 15 Dec 20:45 and off the live board', () => {
    assert.match(src, /dateKey:\s*'2026-12-15'[\s\S]{0,200}teams:\s*'Real Madrid vs FC Bayern Munich'[\s\S]{0,80}madridTime:\s*'20:45'/);
    assert.match(
      src,
      /teams:\s*'Real Madrid vs FC Bayern Munich'[\s\S]{0,120}hideFromAgenda:\s*true/,
    );
  });
});

describe('Today/Hoy and What\'s On rows carry data-show-until-ms', () => {
  const files = [
    'src/components/FixtureBoard.astro',
    'src/components/HomeSportsWeekHighlight.astro',
    'src/components/HomeFixtureCards.astro',
  ];
  for (const rel of files) {
    it(`${rel} sets data-show-until-ms from fixtureEndMs`, () => {
      assert.match(read(rel), /data-show-until-ms=\{String\(fixtureEndMs\(f\)\)\}/);
    });
  }
  it('FixtureAntiStale reads data-show-until-ms and fills an empty Today slot', () => {
    const src = read('src/components/FixtureAntiStale.astro');
    assert.match(src, /data-show-until-ms/);
    assert.match(src, /nToday === 0/);
    assert.match(src, /refreshHomeWeek/);
    assert.match(src, /Europe\/Madrid/);
  });
});
