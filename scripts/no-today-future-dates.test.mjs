/**
 * Incident 23 Dec 2026: on Wed 23 Dec the home «Sports this week» / «Deportes esta semana» block
 * showed «Today · Fri 25 Dec» / «Hoy · vie 25 dic», and /whats-on/ + /es/partidos/ moved the
 * Fri 25 Dec fixtures under «Today near Sol» / «Hoy cerca de Sol». Cause: client scripts
 * (HomeSportsWeekHighlight, FixtureAntiStale) fell back to labelling the first visible future day
 * as Today/Hoy when today had no fixtures.
 *
 * This test builds the site, renders the built pages in headless Chrome with the browser clock
 * frozen (so it does not depend on the day it runs) and checks the DOM AFTER the client scripts ran.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { before, after, describe, it } from 'node:test';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const CHROME = ['google-chrome', 'chromium', 'chromium-browser', 'google-chrome-stable'].find(
  (b) => spawnSync('which', [b]).status === 0,
);

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.json': 'application/json', '.woff2': 'font/woff2' };

let server;
let base;

function startServer() {
  return new Promise((resolve) => {
    server = http.createServer((req, res) => {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let file = path.join(DIST, p);
      if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
      if (!fs.existsSync(file)) { res.writeHead(404); res.end('nf'); return; }
      res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
      fs.createReadStream(file).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => { base = `http://127.0.0.1:${server.address().port}`; resolve(); });
  });
}

/** Render url in headless Chrome with Date frozen at iso; returns the post-JS DOM. */
async function renderAt(urlPath, iso) {
  const port = 9300 + Math.floor(Math.random() * 500);
  const profile = fs.mkdtempSync('/tmp/chrome-notoday-');
  const chrome = spawn(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: 'ignore' });
  try {
    let targets;
    for (let i = 0; i < 100; i++) {
      try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (targets.length) break; } catch {}
      await new Promise((r) => setTimeout(r, 100));
    }
    const page = targets.find((t) => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
    let id = 0;
    const pending = new Map();
    const events = [];
    ws.onmessage = (m) => {
      const msg = JSON.parse(m.data);
      if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
      else events.push(msg);
    };
    const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
    const fixed = new Date(iso).getTime();
    await send('Page.enable');
    await send('Page.addScriptToEvaluateOnNewDocument', {
      source: `(() => { const F = ${fixed}; const R = Date; class D extends R { constructor(...a) { if (a.length === 0) super(F); else super(...a); } static now() { return F; } } window.Date = D; })();`,
    });
    await send('Page.navigate', { url: base + urlPath });
    const t0 = Date.now();
    while (!events.some((e) => e.method === 'Page.loadEventFired') && Date.now() - t0 < 20000) await new Promise((r) => setTimeout(r, 100));
    await new Promise((r) => setTimeout(r, 500));
    const res = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `(() => {
        const home = [...document.querySelectorAll('.home-sports-week__day')].filter(d => !d.hidden && d.isConnected).map(d => ({
          key: d.getAttribute('data-date-key'),
          label: ((d.querySelector('.home-sports-week__daytitle') || {}).textContent || '').trim(),
        }));
        const slot = document.querySelector('[data-fixture-slot="today"]');
        let today = null;
        if (slot) {
          const list = slot.querySelector('ul.fixture-list');
          today = {
            heading: ((slot.querySelector('h2') || {}).textContent || '').trim(),
            listHidden: !list || list.hidden,
            keys: list ? [...list.querySelectorAll('li[data-date-key]')].filter(li => !li.hidden).map(li => li.getAttribute('data-date-key')) : [],
          };
        }
        return { home, today, now: new Date().toISOString() };
      })()`,
    });
    ws.close();
    return res.result.result.value;
  } finally {
    const exited = new Promise((r) => { if (chrome.exitCode !== null) r(); else chrome.once('exit', r); });
    chrome.kill('SIGKILL');
    await exited;
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch {}
  }
}

const REL = /^(Today|Hoy|Tomorrow|Ma\u00f1ana)\b/;

before(async () => {
  const b = spawnSync('npm', ['run', 'build'], { cwd: ROOT, encoding: 'utf8' });
  assert.equal(b.status, 0, 'npm run build failed:\n' + b.stdout + b.stderr);
  await startServer();
});
after(() => { server && server.close(); });

describe('No «Today»/«Hoy» on a future date (client JS, clock frozen)', { skip: CHROME ? false : 'no Chrome' }, () => {
  // Wed 23 Dec 2026 21:30 Madrid: no fixtures on 23 Dec; next fixtures Fri 25 Dec.
  for (const [p, future] of [['/', 'Fri 25 Dec'], ['/es/', 'vie 25 dic']]) {
    it(`${p} on Wed 23 Dec: first group is the explicit future date «${future}», no Today/Hoy prefix`, async () => {
      const r = await renderAt(p, '2026-12-23T21:30:00+01:00');
      assert.ok(r.home.length > 0, 'home sports block has visible days');
      assert.ok(r.home.every((d) => d.key > '2026-12-23'), 'no fixtures today: ' + JSON.stringify(r.home));
      for (const d of r.home) assert.doesNotMatch(d.label, REL, `${p} ${d.key}: ${d.label}`);
      // Current builds omit past fixtures; check the explicit label of the first available day.
      const key = r.home[0].key;
      const day = String(Number(key.slice(8, 10)));
      const month = Number(key.slice(5, 7)) - 1;
      const weekday = new Date(key + 'T12:00:00Z').getUTCDay();
      const enDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const esDays = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
      const enMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const esMonths = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'];
      const expected = p === '/'
        ? [enDays[weekday], day, enMonths[month]].join(' ')
        : [esDays[weekday], day, esMonths[month]].join(' ');
      assert.equal(r.home[0].label, expected);
    });
  }
  // Fri 25 Dec 2026 12:00 Madrid: there ARE fixtures today → «Today ·»/«Hoy ·» is allowed only there.
  for (const [p, word, label] of [['/', 'Today', 'Fri 25 Dec'], ['/es/', 'Hoy', 'vie 25 dic']]) {
    it(`${p} on Fri 25 Dec: only today's group may carry «${word} ·»`, async () => {
      const r = await renderAt(p, '2026-12-25T12:00:00+01:00');
      for (const d of r.home) {
        if (d.key === '2026-12-25') assert.equal(d.label, `${word} · ${label}`);
        else assert.doesNotMatch(d.label, REL, `${p} ${d.key}: ${d.label}`);
      }
    });
  }
  for (const [p, heading] of [['/whats-on/', 'Today near Sol'], ['/es/partidos/', 'Hoy cerca de Sol']]) {
    it(`${p} on Wed 23 Dec: «${heading}» never lists Fri 25 Dec fixtures`, async () => {
      const r = await renderAt(p, '2026-12-23T21:30:00+01:00');
      assert.ok(r.today, 'board present');
      assert.equal(r.today.heading, heading);
      for (const k of r.today.keys) assert.ok(k <= '2026-12-23', `future fixture ${k} under «${heading}»`);
    });
  }
});
