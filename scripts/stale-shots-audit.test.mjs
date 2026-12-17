/**
 * Incident 17 Dec 2026 (#50–#53): stale Shots Night blocks / «Next» labels must fail the build check.
 * Run: node --experimental-strip-types --test scripts/stale-shots-audit.test.mjs
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { auditStaleHtml, madridToday } from './lib/stale-shots-audit.mjs';
import { nextWednesdayShotsNight } from '../src/data/shots-night.ts';

const THU_17_0800 = new Date('2026-12-17T08:00:00+01:00');

describe('madridToday', () => {
  it('is 2026-12-17 on Thu 17 Dec 08:00 Madrid', () => assert.equal(madridToday(THU_17_0800), '2026-12-17'));
  it('is 2026-12-17 at 00:30 Madrid even though UTC is still the 16th', () =>
    assert.equal(madridToday(new Date('2026-12-16T23:30:00Z')), '2026-12-17'));
});

describe('nextWednesdayShotsNight on 17 Dec 08:00 Madrid', () => {
  it('is Wednesday 23 December', () => {
    const n = nextWednesdayShotsNight(THU_17_0800);
    assert.equal(n.dateKey, '2026-12-23');
    assert.equal(n.labelEn, 'Wednesday 23 December');
    assert.equal(n.labelEs, 'miércoles 23 de diciembre');
  });
  it('Tuesday 22 Dec still points to 23, Wednesday 23 23:59 too', () => {
    assert.equal(nextWednesdayShotsNight(new Date('2026-12-22T12:00:00+01:00')).dateKey, '2026-12-23');
    assert.equal(nextWednesdayShotsNight(new Date('2026-12-23T23:59:00+01:00')).dateKey, '2026-12-23');
    assert.equal(nextWednesdayShotsNight(new Date('2026-12-24T01:59:00+01:00')).dateKey, '2026-12-23');
    assert.equal(nextWednesdayShotsNight(new Date('2026-12-24T02:00:00+01:00')).dateKey, '2026-12-30');
  });
});

describe('auditStaleHtml (agenda pages)', () => {
  it('flags the 16 Dec Shots Night block after Thu 17 02:00', () => {
    const html = '<section class="home-shots-16dec" data-home-block="shots-night-16dec" data-show-until-ms="1797469200000"><p>Wednesday 16 December: Shots Night at Dubliners</p></section>';
    const r = auditStaleHtml(html, 'agenda', THU_17_0800);
    assert.ok(r.some((x) => x.includes('expired Shots Night block')));
    assert.ok(r.some((x) => x.includes('Wednesday 16 December: Shots Night')));
  });
  it('accepts it on Wed 16 at 20:00 Madrid', () => {
    const html = '<section class="home-shots-16dec" data-home-block="shots-night-16dec" data-show-until-ms="1797469200000"><p>Wednesday 16 December: Shots Night</p></section>';
    assert.deepEqual(auditStaleHtml(html, 'agenda', new Date('2026-12-16T20:00:00+01:00')), []);
  });
  it('flags «Today · Wed 16 Dec», «Hoy · mié 16 dic» and a past home-week day on the 17th', () => {
    const html = '<div class="home-sports-week__day" data-date-key="2026-12-16" data-day-today="1"><h3>Today · Wed 16 Dec</h3></div><h3>Hoy · mié 16 dic</h3>';
    const r = auditStaleHtml(html, 'agenda', THU_17_0800);
    assert.ok(r.some((x) => x.includes('Today · Wed 16 Dec')));
    assert.ok(r.some((x) => x.includes('Hoy · mié 16 dic')));
    assert.ok(r.some((x) => x.includes('data-day-today on past day 2026-12-16')));
    assert.ok(r.some((x) => x.includes('home-week day before today: 2026-12-16')));
  });
  it('accepts «Today · Thu 17 Dec»', () => {
    const html = '<div class="home-sports-week__day" data-date-key="2026-12-17" data-day-today="1"><h3>Today · Thu 17 Dec</h3></div>';
    assert.deepEqual(auditStaleHtml(html, 'agenda', THU_17_0800), []);
  });
});

describe('auditStaleHtml (shots pages)', () => {
  it('flags «Next: Wednesday 16 December» on the 17th', () => {
    const html = '<p data-shots-next-wed="en" data-next-date-key="2026-12-16">Next: Wednesday 16 December. 18+.</p>';
    assert.equal(auditStaleHtml(html, 'shots', THU_17_0800).length, 2);
  });
  it('flags «Próxima: miércoles 16 de diciembre» on the 17th', () => {
    const html = '<p data-shots-next-wed="es">Próxima: miércoles 16 de diciembre. +18.</p>';
    assert.equal(auditStaleHtml(html, 'shots', THU_17_0800).length, 1);
  });
  it('accepts Wednesday 23 December and requires the client hook', () => {
    assert.deepEqual(auditStaleHtml('<p data-shots-next-wed="en" data-next-date-key="2026-12-23">Next: Wednesday 23 December.</p>', 'shots', THU_17_0800), []);
    assert.equal(auditStaleHtml('<p>Next: Wednesday 23 December.</p>', 'shots', THU_17_0800).length, 1);
  });
});
