/**
 * GitHub Actions treats an unquoted ": " inside a plain `run:` scalar as YAML
 * mapping syntax and fails the workflow in 0s (even on push, with no push trigger).
 * Run: node --test scripts/workflow-yaml.test.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const ROOT = path.resolve(import.meta.dirname, '..');
const WORKFLOW_DIR = path.join(ROOT, '.github', 'workflows');

function isBlockIndicator(val) {
  return val === '|' || val === '>' || val.startsWith('|-') || val.startsWith('>-') || val.startsWith('|+') || val.startsWith('>+');
}

function isFullyQuoted(val) {
  return (
    (val.startsWith('"') && val.endsWith('"')) ||
    (val.startsWith("'") && val.endsWith("'"))
  );
}

export function unquotedColonSpaceInRun(src, file) {
  const failures = [];
  const lines = src.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(\s*)run:\s+(.*)$/);
    if (!m) continue;
    const val = m[2];
    if (!val || isBlockIndicator(val) || isFullyQuoted(val)) continue;
    if (/: /.test(val)) {
      failures.push(`${file}:${i + 1} unquoted ': ' in run value (GitHub Actions YAML syntax error)`);
    }
  }
  return failures;
}

describe('GitHub workflow YAML run scalars', () => {
  const files = fs.readdirSync(WORKFLOW_DIR).filter((n) => n.endsWith('.yml') || n.endsWith('.yaml'));
  it('finds at least the daily and expire workflows', () => {
    assert.ok(files.includes('daily-gh-pages-madrid.yml'));
    assert.ok(files.includes('expire-psv-home-eve.yml'));
  });
  for (const name of files) {
    it(`${name} has no unquoted colon-space in run:`, () => {
      const rel = `.github/workflows/${name}`;
      const src = fs.readFileSync(path.join(WORKFLOW_DIR, name), 'utf8');
      assert.deepEqual(unquotedColonSpaceInRun(src, rel), []);
    });
  }
  it('detects the original broken daily run line', () => {
    const broken = '        run: ./scripts/deploy-gh-pages.sh "deploy: daily cron Madrid AGENDA_NOW"\n';
    assert.equal(unquotedColonSpaceInRun(broken, 'x.yml').length, 1);
  });
});

describe('daily-gh-pages-madrid.yml schedules', () => {
  const src = fs.readFileSync(path.join(WORKFLOW_DIR, 'daily-gh-pages-madrid.yml'), 'utf8');

  it('keeps the existing 05:00 UTC cron and adds off-minute backups', () => {
    assert.match(src, /cron:\s+'7 23 \* \* \*'/);
    assert.match(src, /cron:\s+'0 5 \* \* \*'/);
    assert.match(src, /cron:\s+'7 6 \* \* \*'/);
  });

  it('documents CEST from 28 Mar 2027', () => {
    assert.match(src, /28 Mar 2027/);
    assert.match(src, /CEST/);
  });

  it('queues overlapping deploys instead of cancelling them', () => {
    assert.match(src, /group:\s+daily-gh-pages-madrid/);
    assert.match(src, /cancel-in-progress:\s+false/);
  });
});
