/**
 * Build-time event-end-date detector.
 * Run: node --test scripts/event-end-check.test.mjs
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  isDatedEventNote,
  isRecurringEvergreen,
  parseHubItems,
  validateHubItems,
} from './lib/event-end-check.mjs';

describe('isDatedEventNote', () => {
  it('flags Žalgiris Explore live sport note (day + month, no endsAt)', () => {
    assert.equal(isDatedEventNote('EuroLeague · 25 November, 20:45'), true);
  });
  it('flags Osasuna Sun 13 & Wed 16 copy', () => {
    assert.equal(isDatedEventNote('Sun 13 & Wed 16 December · both 21:00 Madrid'), true);
  });
  it('does not flag evergreen Wednesday shots', () => {
    assert.equal(isDatedEventNote('Every Wednesday · ask at the bar'), false);
  });
  it('does not flag Ireland rugby hub without a day number', () => {
    assert.equal(isDatedEventNote('November games (played)'), false);
  });
});

describe('isRecurringEvergreen', () => {
  it('exempts weekly shots', () => {
    assert.equal(isRecurringEvergreen('Wednesday €1 shots', 'Every Wednesday · ask at the bar'), true);
    assert.equal(isRecurringEvergreen('Miércoles chupitos a 1 €', 'Todos los miércoles · pregunta en barra'), true);
  });
});

describe('validateHubItems', () => {
  it('fails a dated one-off with no endsAt (Žalgiris Explore case)', () => {
    const src = `{
              { href: '/zalgiris-fans-madrid/', label: 'Žalgiris fans in Madrid', note: 'EuroLeague · 25 November, 20:45' },
            }`;
    const items = parseHubItems(src);
    const failures = validateHubItems(items, 'whats-on/index.astro');
    assert.ok(failures.some((f) => f.includes('zalgiris-fans-madrid') && f.includes('endsAt')));
  });
  it('passes a dated one-off with ISO endsAt', () => {
    const src = `{
              { href: '/es/aficion-osasuna-madrid-bernabeu-copa-majadahonda-diciembre/', label: 'Osasuna Copa', note: 'Wed 16 December 2026, 21:00 Madrid', endsAt: '2026-12-16T23:00:00+01:00' },
            }`;
    const failures = validateHubItems(parseHubItems(src), 'whats-on/index.astro');
    assert.deepEqual(failures, []);
  });
});
