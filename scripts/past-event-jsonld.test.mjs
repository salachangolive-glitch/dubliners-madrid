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
  it('keeps Bayern basketball until phase 2', () => {
    const out = filterLiveExtraJsonLd(
      [kick],
      new Date('2026-12-15T12:00:00+01:00'),
      '/de/bayern-basketball-fans-madrid/',
    );
    assert.equal(out.length, 1);
  });
});

describe('allowlist + titles', () => {
  it('allowlists Žalgiris LT and Bayern ES', () => {
    assert.equal(isPastEventJsonLdAllowlisted('/lt/zalgiris-fans-madrid/'), true);
    assert.equal(isPastEventJsonLdAllowlisted('/es/donde-ver-atletico-bayern-madrid/'), true);
    assert.equal(isPastEventJsonLdAllowlisted('/chelsea-liverpool-saturday-lunchtime-sol-5-december/'), false);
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
