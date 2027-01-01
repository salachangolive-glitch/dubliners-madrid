/**
 * Timed-event hide helpers — fail closed on missing/invalid endsAt.
 * Run: node --experimental-strip-types --test scripts/timed-events.test.mjs
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  endsAtMs,
  hideMsFromItem,
  isTimedEventLive,
  madridDateInclusiveEndIso,
  overnightEventHide,
  showUntilDay,
} from '../src/data/timedEvents.ts';

describe('endsAtMs', () => {
  it('parses Madrid ISO with offset', () => {
    assert.equal(endsAtMs('2026-12-16T23:00:00+01:00'), Date.parse('2026-12-16T23:00:00+01:00'));
  });
  it('throws on empty or invalid ISO', () => {
    assert.throws(() => endsAtMs(''), /Invalid endsAt/);
    assert.throws(() => endsAtMs('16 December'), /Invalid endsAt/);
  });
});

describe('madridDateInclusiveEndIso', () => {
  it('hides at next Madrid midnight after the inclusive until date (CET)', () => {
    assert.equal(madridDateInclusiveEndIso('2026-12-16'), '2026-12-17T00:00:00+01:00');
  });
});

describe('overnightEventHide', () => {
  it('hides at Madrid midnight after the event night, not the end of the morning-after', () => {
    assert.deepEqual(overnightEventHide('2026-12-31'), {
      until: '2026-12-31',
      endsAt: '2027-01-01T00:00:00+01:00',
    });
  });
  it('using the morning-after as inclusive until keeps a card live all of 1 Jan (the NYE bug)', () => {
    const noonJan1 = new Date('2027-01-01T12:00:00+01:00');
    const midnightJan1 = new Date('2027-01-01T00:00:00+01:00');
    const wrong = { until: '2027-01-01', endsAt: '2027-01-02T00:00:00+01:00' };
    assert.equal(isTimedEventLive(wrong, noonJan1), true);
    assert.equal(isTimedEventLive(overnightEventHide('2026-12-31'), midnightJan1), false);
    assert.equal(isTimedEventLive(overnightEventHide('2026-12-31'), new Date('2026-12-31T23:59:59+01:00')), true);
  });
});

describe('isTimedEventLive', () => {
  const now = new Date('2026-12-14T12:00:00+01:00');
  it('hides a one-off after its endsAt instant', () => {
    assert.equal(isTimedEventLive({ endsAt: '2026-11-25T22:45:00+01:00' }, now), false);
  });
  it('keeps a one-off before its endsAt instant', () => {
    assert.equal(isTimedEventLive({ endsAt: '2026-12-16T23:00:00+01:00' }, now), true);
  });
  it('hides at the endsAt instant (not after)', () => {
    const kickEnd = new Date('2026-12-16T23:00:00+01:00');
    assert.equal(isTimedEventLive({ endsAt: '2026-12-16T23:00:00+01:00' }, kickEnd), false);
  });
  it('treats until YYYY-MM-DD as inclusive Madrid calendar day', () => {
    assert.equal(isTimedEventLive({ until: '2026-12-13' }, now), false);
    assert.equal(isTimedEventLive({ until: '2026-12-14' }, now), true);
  });
  it('prefers endsAt over until when both are set', () => {
    const item = { until: '2026-12-16', endsAt: '2026-12-13T23:00:00+01:00' };
    assert.equal(isTimedEventLive(item, now), false);
  });
  it('keeps evergreen items that have neither endsAt nor until', () => {
    assert.equal(isTimedEventLive({ href: '/menu/' }, now), true);
  });
});

describe('hideMsFromItem', () => {
  it('returns epoch ms for endsAt', () => {
    assert.equal(hideMsFromItem({ endsAt: '2026-12-16T23:00:00+01:00' }), Date.parse('2026-12-16T23:00:00+01:00'));
  });
  it('returns null when no hide field is set', () => {
    assert.equal(hideMsFromItem({}), null);
  });
});

describe('showUntilDay', () => {
  it('prefers explicit until', () => {
    assert.equal(
      showUntilDay({ until: '2026-12-21', endsAt: '2026-12-22T00:00:00+01:00' }),
      '2026-12-21',
    );
  });
  it('uses the Madrid day of endsAt-1ms when until is omitted', () => {
    assert.equal(showUntilDay({ endsAt: '2026-12-22T00:00:00+01:00' }), '2026-12-21');
    assert.equal(showUntilDay({ endsAt: '2026-12-27T02:00:00+01:00' }), '2026-12-27');
  });
});
