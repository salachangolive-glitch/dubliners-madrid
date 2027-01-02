import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import {
  ATLETI_RS_GUIDE,
  ATLETI_RS_HIDE_AFTER_MS,
  eventPastPages,
  isAtletiRealSociedadGuidePast,
} from '../src/data/event-past-pages.mjs';
import {
  ATLETI_RS_CARD_EN,
  ATLETI_RS_CARD_ES,
  ATLETI_RS_ENDS_AT,
  ATLETI_RS_PATH,
} from '../src/data/atleti-real-sociedad-2027.ts';

const page = readFileSync(
  new URL('../src/pages/es/atletico-real-sociedad-punto-encuentro-sol-16-enero/index.astro', import.meta.url),
  'utf8',
);
const whatsOn = readFileSync(new URL('../src/pages/whats-on/index.astro', import.meta.url), 'utf8');
const partidos = readFileSync(new URL('../src/pages/es/partidos/index.astro', import.meta.url), 'utf8');

const PUBLIC_BANNED =
  /\bofficial\b|\boficial\b|\bbest\b|\bmejor\b|proyector|projector|beamer|Four Corner|DAZN|en directo|LIVE on our screens|pantalla grande/i;

describe('Atlético–Real Sociedad T−14 meeting point (ES)', () => {
  it('uses a single ES path and matching hide instant', () => {
    assert.equal(ATLETI_RS_PATH, '/es/atletico-real-sociedad-punto-encuentro-sol-16-enero/');
    assert.equal(ATLETI_RS_GUIDE, ATLETI_RS_PATH);
    assert.equal(ATLETI_RS_ENDS_AT, '2027-01-18T00:00:00+01:00');
    assert.equal(ATLETI_RS_HIDE_AFTER_MS, Date.parse(ATLETI_RS_ENDS_AT));
  });

  it('leaves the sitemap until the end of Sunday 17 January 2027', () => {
    assert.equal(isAtletiRealSociedadGuidePast(Date.parse('2027-01-17T23:59:00+01:00')), false);
    assert.equal(isAtletiRealSociedadGuidePast(Date.parse('2027-01-18T00:00:00+01:00')), true);
    const before = eventPastPages();
    assert.equal(before.includes(ATLETI_RS_PATH), false);
  });

  it('is a meeting point only: no screening promise, no banned public wording', () => {
    assert.match(page, /Sin reservas, acceso por orden de llegada/);
    assert.match(page, /punto de encuentro/);
    assert.match(page, /Riyadh Air Metropolitano/);
    assert.match(page, /Estadio Metropolitano/);
    assert.equal(PUBLIC_BANNED.test(page), false);
    assert.match(page, /noindex,follow/);
  });

  it('is linked from What’s On and Partidos with endsAt, without replacing other cards', () => {
    assert.match(whatsOn, /ATLETI_RS_CARD_EN/);
    assert.match(partidos, /ATLETI_RS_CARD_ES/);
    assert.equal(ATLETI_RS_CARD_EN.endsAt, ATLETI_RS_ENDS_AT);
    assert.equal(ATLETI_RS_CARD_ES.endsAt, ATLETI_RS_ENDS_AT);
    assert.match(whatsOn, /anadolu-efes-fans-madrid/);
    assert.match(partidos, /anadolu-efes-fans-madrid/);
  });
});
