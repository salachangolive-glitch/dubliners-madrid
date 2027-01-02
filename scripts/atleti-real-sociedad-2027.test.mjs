import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import {
  ATLETI_RS_GUIDE_EN,
  ATLETI_RS_GUIDE_ES,
  ATLETI_RS_GUIDES,
  ATLETI_RS_HIDE_AFTER_MS,
  eventPastPages,
  isAtletiRealSociedadGuidePast,
} from '../src/data/event-past-pages.mjs';
import {
  ATLETI_RS_CARD_EN,
  ATLETI_RS_CARD_ES,
  ATLETI_RS_ENDS_AT,
  ATLETI_RS_EN_PATH,
  ATLETI_RS_ES_PATH,
  ATLETI_RS_KICKOFF_ISO,
  ATLETI_RS_PATH,
  ATLETI_RS_UNTIL,
} from '../src/data/atleti-real-sociedad-2027.ts';

const pageEs = readFileSync(
  new URL('../src/pages/es/atletico-real-sociedad-punto-encuentro-sol-16-enero/index.astro', import.meta.url),
  'utf8',
);
const pageEn = readFileSync(
  new URL('../src/pages/atletico-real-sociedad-meeting-point-sol-16-january/index.astro', import.meta.url),
  'utf8',
);
const whatsOn = readFileSync(new URL('../src/pages/whats-on/index.astro', import.meta.url), 'utf8');
const partidos = readFileSync(new URL('../src/pages/es/partidos/index.astro', import.meta.url), 'utf8');
const i18n = readFileSync(new URL('../src/i18n.ts', import.meta.url), 'utf8');
const data = readFileSync(new URL('../src/data/atleti-real-sociedad-2027.ts', import.meta.url), 'utf8');
const pastPages = readFileSync(new URL('../src/data/event-past-pages.mjs', import.meta.url), 'utf8');

const SUNDAY_17_SECTION =
  /Getafe CF vs Athletic|Rayo Vallecano vs Sevilla|Sunday 17 January|domingo 17 de enero|ATLETI_RS_MATCH_ENDS_AT|isAtletiRealSociedadMatchOver|2027-01-18T00:00:00\+01:00/i;
const RESERVATIONS =
  /Sin reservas|acceso por orden de llegada|por orden de llegada|¿Hay que reservar|reservar mesa|\breservas\b|\breservation|\bbooking\b|walk[\s-]?in|first[\s-]?come/i;

const PUBLIC_BANNED =
  /\bofficial\b|\boficial\b|\bbest\b|\bmejor\b|proyector|projector|beamer|\baforo\b|\bcapacity\b|Four Corner|O'Reilly|O’Reilly|O'Connell|O’Connell|DAZN|Movistar Plus|\ben directo\b|LIVE on our screens|on our screens|big screen|live at Dubliners|\bemite(?:mos)?\b|pantalla grande|nuestras pantallas|Sin reservas|acceso por orden de llegada|por orden de llegada|¿Hay que reservar|reservar mesa|\breservas\b|\breservation|\bbooking\b|\bbook\b|walk[\s-]?in|first[\s-]?come|\bphone\b|teléfono|\+34|\bguinness\b|\bheineken\b|\bbeer\b|\bcerveza\b|\bpint\b|\bpinta\b|\bdrinks\b|\bcopas\b|\bshots\b|\bchupitos\b|\bstudent|\bestudiante|\buniversitario\b|\bhoy\b|\btoday\b|\btomorrow\b|\bmañana\b|\btonight\b|esta noche|por confirmar|\bTBC\b|to be confirmed|€|\b1 euro\b/i;

describe('Atlético–Real Sociedad T−14 meeting point (EN/ES)', () => {
  it('pairs EN and ES paths with reciprocal hreflang and language switcher', () => {
    assert.equal(ATLETI_RS_EN_PATH, '/atletico-real-sociedad-meeting-point-sol-16-january/');
    assert.equal(ATLETI_RS_ES_PATH, '/es/atletico-real-sociedad-punto-encuentro-sol-16-enero/');
    assert.equal(ATLETI_RS_PATH, ATLETI_RS_ES_PATH);
    assert.equal(ATLETI_RS_GUIDE_EN, ATLETI_RS_EN_PATH);
    assert.equal(ATLETI_RS_GUIDE_ES, ATLETI_RS_ES_PATH);
    assert.deepEqual(ATLETI_RS_GUIDES, [ATLETI_RS_EN_PATH, ATLETI_RS_ES_PATH]);
    assert.match(i18n, /'\/atletico-real-sociedad-meeting-point-sol-16-january\/':/);
    assert.match(i18n, /'\/es\/atletico-real-sociedad-punto-encuentro-sol-16-enero\/'/);
    assert.match(pageEn, /hreflang=\{\{ en: PATH, es: ATLETI_RS_ES_PATH \}\}/);
    assert.match(pageEs, /hreflang=\{\{ en: ATLETI_RS_EN_PATH, es: PATH \}\}/);
    assert.match(pageEn, /ATLETI_RS_ES_PATH/);
    assert.match(pageEs, /ATLETI_RS_EN_PATH/);
  });

  it('expires at match end 2027-01-16T18:15:00+01:00, not Sunday 17 / 18 Jan', () => {
    assert.equal(ATLETI_RS_ENDS_AT, '2027-01-16T18:15:00+01:00');
    assert.equal(ATLETI_RS_KICKOFF_ISO, '2027-01-16T16:15:00+01:00');
    assert.equal(ATLETI_RS_UNTIL, '2027-01-16');
    assert.equal(ATLETI_RS_HIDE_AFTER_MS, Date.parse(ATLETI_RS_ENDS_AT));
    assert.equal(isAtletiRealSociedadGuidePast(Date.parse('2027-01-16T18:14:59+01:00')), false);
    assert.equal(isAtletiRealSociedadGuidePast(Date.parse('2027-01-16T18:15:00+01:00')), true);
    assert.equal(isAtletiRealSociedadGuidePast(Date.parse('2027-01-17T12:00:00+01:00')), true);
    assert.equal(isAtletiRealSociedadGuidePast(Date.parse('2027-01-18T00:00:00+01:00')), true);
    const before = eventPastPages();
    assert.equal(before.includes(ATLETI_RS_EN_PATH), false);
    assert.equal(before.includes(ATLETI_RS_ES_PATH), false);
    assert.equal(ATLETI_RS_CARD_EN.until, '2027-01-16');
    assert.equal(ATLETI_RS_CARD_ES.until, '2027-01-16');
    assert.match(pageEn, /data-show-until-ms=\{hideMs\}/);
    assert.match(pageEs, /data-show-until-ms=\{hideMs\}/);
    assert.match(pageEn, /data-show-from-ms=\{hideMs\}/);
    assert.match(pageEs, /data-show-from-ms=\{hideMs\}/);
    assert.match(pageEn, /const hideMs = String\(Date\.parse\(ATLETI_RS_ENDS_AT\)\)/);
    assert.match(pageEs, /const hideMs = String\(Date\.parse\(ATLETI_RS_ENDS_AT\)\)/);
    for (const src of [pageEn, pageEs, data, pastPages]) {
      assert.equal(SUNDAY_17_SECTION.test(src), false, 'Sunday 17 section or 18 Jan hide must not appear');
    }
  });

  it('is a meeting point only: forbids reservations copy and other banned public wording', () => {
    assert.match(pageEn, /meeting point/);
    assert.match(pageEs, /punto de encuentro/);
    assert.match(pageEn, /Saturday 16 January 2027, 16:15 \(Madrid time\)/);
    assert.match(pageEs, /sábado 16 de enero de 2027/);
    assert.match(pageEs, /16:15 hora de Madrid/);
    assert.match(pageEn, /less than a minute from Sol/);
    assert.match(pageEs, /a menos de un minuto de Sol/);
    assert.match(pageEn, /Riyadh Air Metropolitano/);
    assert.match(pageEs, /Estadio Metropolitano/);
    assert.match(pageEn, /const mapsCta = SITE\.mapsUrl/);
    assert.match(pageEs, /const mapsCta = SITE\.mapsUrl/);
    assert.match(pageEn, /\/contact\/#request-information/);
    assert.match(pageEs, /\/contact\/#request-information/);
    assert.match(pageEn, />Request information</);
    assert.match(pageEs, />Pedir información</);
    for (const [label, src] of [
      ['EN page', pageEn],
      ['ES page', pageEs],
      ['data', data],
    ]) {
      assert.equal(RESERVATIONS.test(src), false, `${label} has reservations / first-come copy`);
      assert.equal(PUBLIC_BANNED.test(src), false, `${label} has banned wording`);
    }
    assert.match(pageEn, /past \? 'noindex,follow' : 'index,follow'/);
    assert.match(pageEs, /past \? 'noindex,follow' : 'index,follow'/);
  });

  it('emits Event JSON-LD at Dubliners for the match window and drops it when past', () => {
    for (const src of [pageEn, pageEs]) {
      assert.match(src, /'@type': 'Event'/);
      assert.match(src, /startDate: ATLETI_RS_KICKOFF_ISO/);
      assert.match(src, /endDate: ATLETI_RS_ENDS_AT/);
      assert.match(src, /Calle de Espoz y Mina 7/);
      assert.match(src, /28012/);
      assert.match(src, /extraJsonLd=\{past \? \[articleLd\] : \[articleLd, eventLd, faqLd\]\}/);
      assert.doesNotMatch(src, /SportsEvent/);
    }
  });

  it('is linked from What’s On and Partidos with 2027 notes and match-end endsAt', () => {
    assert.match(whatsOn, /ATLETI_RS_CARD_EN/);
    assert.match(partidos, /ATLETI_RS_CARD_ES/);
    assert.equal(ATLETI_RS_CARD_EN.href, ATLETI_RS_EN_PATH);
    assert.equal(ATLETI_RS_CARD_ES.href, ATLETI_RS_ES_PATH);
    assert.equal(ATLETI_RS_CARD_EN.endsAt, ATLETI_RS_ENDS_AT);
    assert.equal(ATLETI_RS_CARD_ES.endsAt, ATLETI_RS_ENDS_AT);
    assert.match(ATLETI_RS_CARD_EN.note, /2027/);
    assert.match(ATLETI_RS_CARD_ES.note, /2027/);
    assert.match(whatsOn, /anadolu-efes-fans-madrid/);
    assert.match(partidos, /anadolu-efes-fans-madrid/);
  });
});
