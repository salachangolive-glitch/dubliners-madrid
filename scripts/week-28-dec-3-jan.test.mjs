/**
 * Week Mon 28 Dec 2026 – Sun 3 Jan 2027 agenda: remaining LaLiga J18,
 * Liga Endesa J16, NFL J17 Sunday slate, Chiefs vs Chargers 02:00 on the board.
 * Run: node --experimental-strip-types --test scripts/week-28-dec-3-jan.test.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const ROOT = path.resolve(import.meta.dirname, '..');
const src = fs.readFileSync(path.join(ROOT, 'src/data/fixtures.ts'), 'utf8');

function blockFor(teams, dateKey) {
  const re = new RegExp(
    String.raw`dateKey:\s*'${dateKey}'[\s\S]{0,280}?teams:\s*'${teams.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'[\s\S]{0,500}?noteEs:\s*'[^']+'`,
  );
  const m = src.match(re);
  return m ? m[0] : '';
}

/** Same rule as fixtureKickoffBeforeClose: 00:00–05:59 uses the previous service day’s close. */
function kickoffBeforeClose(dateKey, hm) {
  const [hh, mm] = hm.split(':').map(Number);
  if (hh >= 6) return true;
  const kickMin = hh * 60 + mm;
  const [y, m, d] = dateKey.split('-').map(Number);
  const prev = new Date(Date.UTC(y, m - 1, d));
  prev.setUTCDate(prev.getUTCDate() - 1);
  const dow = prev.getUTCDay();
  const closeMin = dow === 5 || dow === 6 ? 150 : 120;
  return kickMin < closeMin;
}

const LALIGA = [
  { teams: 'Levante vs Valencia', dateKey: '2027-01-02', time: '16:15' },
  { teams: 'Real Sociedad vs Osasuna', dateKey: '2027-01-02', time: '18:30' },
  { teams: 'Villarreal vs Sevilla', dateKey: '2027-01-03', time: '14:00' },
  { teams: 'Málaga vs Elche', dateKey: '2027-01-03', time: '18:30' },
  { teams: 'Racing vs Athletic', dateKey: '2027-01-03', time: '18:30' },
  { teams: 'Celta vs Deportivo', dateKey: '2027-01-03', time: '21:00' },
];

const NFL_SUN_19 = [
  'Rams vs Buccaneers',
  'Saints vs Falcons',
  'Seahawks vs Panthers',
  'Colts vs Browns',
  'Giants vs Cowboys',
  'Bills vs Dolphins',
  'Vikings vs Jets',
  'Steelers vs Titans',
];

describe('LaLiga J18 remaining rows', () => {
  for (const m of LALIGA) {
    it(`${m.teams} is LIVE ${m.dateKey} ${m.time} with no TV channel`, () => {
      const b = blockFor(m.teams, m.dateKey);
      assert.match(b, new RegExp(`madridTime:\\s*'${m.time}'`));
      assert.match(b, /competition:\s*'LaLiga'/);
      assert.match(b, /confirmedOnScreens:\s*true/);
      assert.match(b, /LIVE on our screens\./);
      assert.match(b, /En directo en nuestras pantallas\./);
      assert.doesNotMatch(b, /hideFromAgenda:\s*true/);
      assert.doesNotMatch(b, /channel:/);
    });
  }
  it('does not duplicate already published J18 rows', () => {
    const published = [
      ['Rayo Vallecano vs Atlético de Madrid', '2027-01-02'],
      ['Espanyol vs Barcelona', '2027-01-02'],
      ['Real Madrid vs Getafe', '2027-01-03'],
    ];
    for (const [teams, dateKey] of published) {
      const re = new RegExp(
        String.raw`dateKey:\s*'${dateKey}'[\s\S]{0,200}teams:\s*'${teams.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'`,
        'g',
      );
      assert.equal([...src.matchAll(re)].length, 1, teams);
    }
  });
});

describe('Liga Endesa J16', () => {
  it('Real Madrid vs Laguna Tenerife is LIVE Sat 2 Jan 21:00', () => {
    const b = blockFor('Real Madrid vs Laguna Tenerife', '2027-01-02');
    assert.match(b, /competition:\s*'Liga Endesa'/);
    assert.match(b, /madridTime:\s*'21:00'/);
    assert.match(b, /confirmedOnScreens:\s*true/);
    assert.doesNotMatch(b, /hideFromAgenda:\s*true/);
    assert.doesNotMatch(b, /channel:/);
  });
  it('sportLabel maps Liga Endesa to Basketball', () => {
    assert.match(src, /c\.includes\('euroleague'\)\s*\|\|\s*c\.includes\('liga endesa'\)/);
  });
});

describe('NFL J17 Sunday slate and hours gate', () => {
  it('Chiefs vs Chargers Sun 3 Jan 02:00 is on the agenda (Saturday night close 02:30)', () => {
    const b = blockFor('Chiefs vs Chargers', '2027-01-03');
    assert.match(b, /madridTime:\s*'02:00'/);
    assert.match(b, /confirmedOnScreens:\s*true/);
    assert.doesNotMatch(b, /hideFromAgenda:\s*true/);
    assert.equal(kickoffBeforeClose('2027-01-03', '02:00'), true);
  });
  for (const teams of NFL_SUN_19) {
    it(`${teams} is LIVE Sun 3 Jan 19:00`, () => {
      const b = blockFor(teams, '2027-01-03');
      assert.match(b, /competition:\s*'NFL'/);
      assert.match(b, /madridTime:\s*'19:00'/);
      assert.match(b, /confirmedOnScreens:\s*true/);
      assert.doesNotMatch(b, /hideFromAgenda:\s*true/);
    });
  }
  it('Raiders vs Cardinals is LIVE Sun 3 Jan 22:05', () => {
    const b = blockFor('Raiders vs Cardinals', '2027-01-03');
    assert.match(b, /madridTime:\s*'22:05'/);
    assert.match(b, /confirmedOnScreens:\s*true/);
    assert.doesNotMatch(b, /hideFromAgenda:\s*true/);
  });
  it('Lions vs Bears is LIVE Sun 3 Jan 22:25', () => {
    const b = blockFor('Lions vs Bears', '2027-01-03');
    assert.match(b, /madridTime:\s*'22:25'/);
    assert.match(b, /confirmedOnScreens:\s*true/);
    assert.doesNotMatch(b, /hideFromAgenda:\s*true/);
  });
  it('Broncos vs Patriots Mon 4 Jan 02:20 stays off (Sunday close 02:00)', () => {
    const b = blockFor('Broncos vs Patriots', '2027-01-04');
    assert.match(b, /madridTime:\s*'02:20'/);
    assert.match(b, /hideFromAgenda:\s*true/);
    assert.equal(kickoffBeforeClose('2027-01-04', '02:20'), false);
  });
  it('does not add excluded out-of-hours or next-week rows', () => {
    assert.doesNotMatch(src, /teams:\s*'Jaguars vs Cowboys'/);
    assert.doesNotMatch(src, /teams:\s*'Giants vs Lions'/);
    assert.doesNotMatch(src, /teams:\s*'Ravens vs Bengals'/);
    assert.doesNotMatch(src, /teams:\s*'Betis vs Alavés'/);
  });
});
