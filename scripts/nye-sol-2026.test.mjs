/**
 * NYE 2026 archive + overnight hide (1 Jan 2027 00:00 Europe/Madrid).
 * Run: node --experimental-strip-types --test scripts/nye-sol-2026.test.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { isTimedEventLive, overnightEventHide } from '../src/data/timedEvents.ts';
import {
  NYE_COPY,
  NYE_ENDS_AT,
  NYE_EVENT_NIGHT,
  NYE_GUIDE_EN,
  NYE_GUIDE_ES,
  NYE_LINK,
  NYE_SHOW_UNTIL,
  nyeArticleLd,
  nyeFaqLd,
} from '../src/data/nye-sol-2026.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const FROZEN = {
  en: {
    title: 'New Year’s Eve 2026 near Puerta del Sol, Madrid | Dubliners',
    h1: 'New Year’s Eve 2026 near Puerta del Sol',
    description:
      'Practical guide for New Year’s Eve 2026 by Puerta del Sol: Dubliners is open that night at Calle de Espoz y Mina 7. Walking from Sol, Plaza Mayor and Alcalá/Sevilla, nearby Metro, and traffic notes.',
  },
  es: {
    title: 'Nochevieja 2026 junto a la Puerta del Sol, Madrid | Dubliners',
    h1: 'Nochevieja 2026 junto a la Puerta del Sol',
    description:
      'Guía práctica para la Nochevieja 2026 junto a la Puerta del Sol: Dubliners abre esa noche en Calle de Espoz y Mina 7. A pie desde Sol, Plaza Mayor y Alcalá/Sevilla, metro cercano y notas de tráfico.',
  },
};

const BANNED =
  /\bofficial\b|\boficial\b|\bbest\b|\bmejor\b|\bbook\b|reservas|walk in|por orden de llegada|\bphone\b|teléfono|\bguinness\b|\bheineken\b|\bbeer\b|\bcerveza\b|\balcohol\b|\bwine\b|\bvino\b|\bpint\b|\bpinta\b/i;

describe('NYE hub cards hide at Madrid midnight on 1 Jan 2027', () => {
  it('uses the event night, not the 1 Jan end of the display range', () => {
    assert.equal(NYE_EVENT_NIGHT, '2026-12-31');
    assert.deepEqual(
      { until: NYE_SHOW_UNTIL, endsAt: NYE_ENDS_AT },
      overnightEventHide(NYE_EVENT_NIGHT),
    );
    assert.equal(NYE_SHOW_UNTIL, '2026-12-31');
    assert.equal(NYE_ENDS_AT, '2027-01-01T00:00:00+01:00');
    assert.equal(NYE_LINK.until, NYE_SHOW_UNTIL);
    assert.equal(NYE_LINK.endsAt, NYE_ENDS_AT);
    assert.notEqual(NYE_LINK.until, '2027-01-01');
    assert.notEqual(NYE_LINK.endsAt, '2027-01-02T00:00:00+01:00');
  });

  it('is live on the event night and hidden from 1 Jan 00:00 Europe/Madrid', () => {
    assert.equal(isTimedEventLive(NYE_LINK, new Date('2026-12-31T23:59:59+01:00')), true);
    assert.equal(isTimedEventLive(NYE_LINK, new Date('2027-01-01T00:00:00+01:00')), false);
    assert.equal(isTimedEventLive(NYE_LINK, new Date('2027-01-01T12:00:00+01:00')), false);
  });

  it('home flyer and hub cards share the same hide instants', () => {
    const flyer = read('src/components/HomeNewYearsEveFlyer.astro');
    assert.match(flyer, /NYE_SHOW_UNTIL/);
    assert.match(flyer, /NYE_ENDS_AT/);
    assert.doesNotMatch(flyer, /until:\s*'2027-01-01'/);
  });

  it('What’s On and Partidos pass NYE_LINK until/endsAt into LinkHub', () => {
    for (const rel of ['src/pages/whats-on/index.astro', 'src/pages/es/partidos/index.astro']) {
      const src = read(rel);
      assert.match(src, /until:\s*NYE_LINK\.until/);
      assert.match(src, /endsAt:\s*NYE_LINK\.endsAt/);
    }
  });
});

describe('NYE guides stay at the same URLs as an archive', () => {
  it('keeps EN/ES paths and does not noindex or redirect', () => {
    assert.equal(NYE_GUIDE_EN, '/new-years-eve-sol-madrid/');
    assert.equal(NYE_GUIDE_ES, '/es/nochevieja-sol-madrid/');
    const guide = read('src/components/NyeSolGuide.astro');
    assert.doesNotMatch(guide, /noindex/);
    assert.doesNotMatch(guide, /RedirectStub/);
    assert.match(guide, /finishedNote/);
    assert.match(guide, /c\.whatsOnHref/);
    assert.match(guide, /c\.directionsCta/);
    assert.match(guide, /c\.infoCta/);
    assert.match(guide, /c\.infoHref/);
  });

  it('does not change title, meta description or H1 (SEO freeze)', () => {
    for (const lang of ['en', 'es']) {
      assert.equal(NYE_COPY[lang].title, FROZEN[lang].title);
      assert.equal(NYE_COPY[lang].description, FROZEN[lang].description);
      assert.equal(NYE_COPY[lang].h1, FROZEN[lang].h1);
    }
  });

  it('uses past tense for the event-night open copy and a finished note', () => {
    assert.match(NYE_COPY.en.finishedNote, /has finished/);
    assert.match(NYE_COPY.en.finishedCta, /what.s on next at Dubliners/);
    assert.equal(NYE_COPY.en.whatsOnHref, '/whats-on/');
    assert.match(NYE_COPY.en.lead, /was open on New Year’s Eve/);
    assert.match(NYE_COPY.en.openHeading, /was open/);
    assert.equal(NYE_COPY.en.infoHref, '/contact/#request-information');
    assert.match(NYE_COPY.es.finishedNote, /ha terminado/);
    assert.match(NYE_COPY.es.finishedCta, /consulta lo próximo en Dubliners/);
    assert.equal(NYE_COPY.es.whatsOnHref, '/es/partidos/');
    assert.match(NYE_COPY.es.lead, /abrió en Nochevieja/);
    assert.match(NYE_COPY.es.openHeading, /abrió/);
    assert.equal(NYE_COPY.es.infoHref, '/es/contacto/#request-information');
  });

  it('emits Article + FAQ JSON-LD, not Event, and has no countdown', () => {
    const article = nyeArticleLd('en', 'https://dublinersmadrid.es/new-years-eve-sol-madrid/');
    assert.equal(article['@type'], 'Article');
    assert.notEqual(article['@type'], 'Event');
    const faq = nyeFaqLd('en');
    assert.equal(faq['@type'], 'FAQPage');
    const guide = read('src/components/NyeSolGuide.astro');
    assert.doesNotMatch(guide, /countdown/i);
    assert.match(guide, /nyeArticleLd/);
    assert.doesNotMatch(guide, /@type': 'Event'/);
    const data = read('src/data/nye-sol-2026.ts');
    assert.doesNotMatch(data, /SportsEvent/);
    assert.doesNotMatch(data, /EventScheduled/);
  });

  it('omits banned wording on EN/ES archive copy', () => {
    for (const lang of ['en', 'es']) {
      const blob = JSON.stringify(NYE_COPY[lang]);
      assert.equal(BANNED.test(blob), false, `${lang} has banned wording`);
    }
  });
});
