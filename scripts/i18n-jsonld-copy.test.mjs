/**
 * Shared i18n JSON-LD slogan/description must stay timeless.
 * Run: node --experimental-strip-types --test scripts/i18n-jsonld-copy.test.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const ROOT = path.resolve(import.meta.dirname, '..');
const src = fs.readFileSync(path.join(ROOT, 'src/i18n.ts'), 'utf8');

const STALE = /(?:^|[^\p{L}])(hoy|today|tonight|mañana|tomorrow)(?=[^\p{L}]|$)/iu;
const FIELD_RE = /jsonLd(?:Slogan|Description):\s*'((?:\\'|[^'])*)'/g;

function sloganAndDescriptionStrings(text) {
  return [...text.matchAll(FIELD_RE)].map((m) => m[1]);
}

describe('shared i18n slogan and description stay timeless', () => {
  it('jsonLdSlogan and jsonLdDescription omit hoy/today/tonight/mañana/tomorrow', () => {
    const values = sloganAndDescriptionStrings(src);
    assert.equal(values.length, 4, `expected EN+ES slogan and description, got ${values.length}`);
    for (const value of values) {
      assert.equal(STALE.test(value), false, `stale wording: ${value}`);
    }
  });
});
