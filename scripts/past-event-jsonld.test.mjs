import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  displayTitleIfPast,
  distFileToPathname,
  eventEndMs,
  filterLiveExtraJsonLd,
  isPastEventJsonLdAllowlisted,
  isStaleEventScheduled,
  looksChronicled,
  shouldShowChronicleChrome,
  THREE_HOURS_MS,
} from './lib/past-event-jsonld.mjs';

const kick = {
  '@type': 'SportsEvent',
  name: 'Chelsea vs Liverpool',
  startDate: '2026-12-05T13:30:00+01:00',
  eventStatus: 'https://schema.org/EventScheduled',
};

describe('eventEndMs', () => {
  it('uses endDate when present', () => {
    assert.equal(
      eventEndMs({ startDate: '2026-12-05T13:30:00+01:00', endDate: '2026-12-05T15:30:00+01:00' }),
      Date.parse('2026-12-05T15:30:00+01:00'),
    );
  });
  it('falls back to start + 3h', () => {
    assert.equal(eventEndMs(kick), Date.parse(kick.startDate) + THREE_HOURS_MS);
  });
});

describe('isStaleEventScheduled', () => {
  it('is live before start+3h', () => {
    assert.equal(isStaleEventScheduled(kick, new Date('2026-12-05T16:29:00+01:00')), false);
  });
  it('is stale at start+3h', () => {
    assert.equal(isStaleEventScheduled(kick, new Date('2026-12-05T16:30:00+01:00')), true);
  });
  it('ignores Article nodes', () => {
    assert.equal(
      isStaleEventScheduled(
        { '@type': 'Article', startDate: '2026-01-01T00:00:00+01:00', eventStatus: 'https://schema.org/EventScheduled' },
        new Date('2026-12-15T12:00:00+01:00'),
      ),
      false,
    );
  });
});

describe('filterLiveExtraJsonLd', () => {
  it('drops past SportsEvent and keeps FAQ', () => {
    const faq = { '@type': 'FAQPage' };
    const out = filterLiveExtraJsonLd([kick, faq], new Date('2026-12-15T12:00:00+01:00'), '/chelsea-liverpool/');
    assert.deepEqual(out, [faq]);
  });
  it('keeps PSV EventScheduled', () => {
    const out = filterLiveExtraJsonLd([kick], new Date('2026-12-15T12:00:00+01:00'), '/psv-fans-madrid/');
    assert.equal(out.length, 1);
  });
  it('drops past Bayern basketball SportsEvent since phase 2', () => {
    const out = filterLiveExtraJsonLd(
      [kick],
      new Date('2026-12-16T12:00:00+01:00'),
      '/de/bayern-basketball-fans-madrid/',
    );
    assert.equal(out.length, 0);
  });
  it('drops past Bayern football SportsEvent since phase 2', () => {
    for (const p of ['/bayern-fans-madrid/', '/de/bayern-fans-madrid/', '/es/donde-ver-atletico-bayern-madrid/']) {
      const out = filterLiveExtraJsonLd([kick], new Date('2026-12-16T12:00:00+01:00'), p);
      assert.equal(out.length, 0, p);
    }
  });
});

describe('allowlist + titles', () => {
  it('allowlists PSV, Viking and Žalgiris, but no longer Bayern (phase 2)', () => {
    for (const p of [
      '/psv-fans-madrid/',
      '/es/aficionados-psv-madrid/',
      '/nl/psv-fans-madrid/',
      '/viking-fans-madrid/',
      '/es/aficionados-viking-madrid/',
      '/no/viking-fans-madrid/',
      '/zalgiris-fans-madrid/',
      '/es/aficionados-zalgiris-madrid/',
      '/lt/zalgiris-fans-madrid/',
    ]) {
      assert.equal(isPastEventJsonLdAllowlisted(p), true, p);
    }
    for (const p of [
      '/bayern-fans-madrid/',
      '/bayern-fans-madrid/match-day-live/',
      '/de/bayern-fans-madrid/',
      '/es/donde-ver-atletico-bayern-madrid/',
      '/bayern-basketball-fans-madrid/',
      '/de/bayern-basketball-fans-madrid/',
      '/es/aficionados-bayern-baloncesto-madrid/',
      '/es/aficionados-bayern-baloncesto-madrid/previa-euroleague-real-madrid-bayern/',
    ]) {
      assert.equal(isPastEventJsonLdAllowlisted(p), false, p);
    }
    assert.equal(isPastEventJsonLdAllowlisted('/chelsea-liverpool-saturday-lunchtime-sol-5-december/'), false);
  });
  it('shows chronicle chrome on allowlisted fan pages when past (T07)', () => {
    assert.equal(shouldShowChronicleChrome('/psv-fans-madrid/', true), true);
    assert.equal(shouldShowChronicleChrome('/zalgiris-fans-madrid/', true), true);
    assert.equal(displayTitleIfPast('PSV Fans | Dubliners', 'en', true, '/psv-fans-madrid/'), 'Played: PSV Fans | Dubliners');
  });
  it('prefixes title unless already chronicle', () => {
    assert.equal(
      displayTitleIfPast('Chelsea v Liverpool Sat 5 Dec | Dubliners', 'en', true, '/chelsea/'),
      'Played: Chelsea v Liverpool Sat 5 Dec | Dubliners',
    );
    assert.equal(
      displayTitleIfPast('Chelsea v Liverpool shown at Dubliners | Dubliners', 'en', true, '/chelsea/'),
      'Chelsea v Liverpool shown at Dubliners | Dubliners',
    );
    assert.equal(looksChronicled('Ya se jugó: Arsenal–Real Madrid'), true);
  });
  it('maps dist files to pathnames', () => {
    assert.equal(distFileToPathname('es/chelsea-liverpool-sabado-mediodia-sol-5-diciembre/index.html'), '/es/chelsea-liverpool-sabado-mediodia-sol-5-diciembre/');
    assert.equal(distFileToPathname('index.html'), '/');
  });
});
