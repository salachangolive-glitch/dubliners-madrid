// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { NFL_PAST_PAGES } from './src/data/nfl-past-pages.mjs';
import { eventPastPages } from './src/data/event-past-pages.mjs';

// LASK landings (/lask-fans-madrid/ · /de/lask-fans-madrid/) go RedirectStub after 20 Jan 2027.
const LASK_FAN_PAGES = new Set(['/lask-fans-madrid/', '/de/lask-fans-madrid/']);
const LASK_RETIRE_AFTER = '2027-01-20';
// Six Nations 2027 landings go RedirectStub after 14 Mar 2027 (day after Super Saturday).
const SIX_NATIONS_PAGES = new Set(['/six-nations-madrid/', '/es/seis-naciones-madrid/']);
const SIX_NATIONS_RETIRE_AFTER = '2027-03-14';
function madridYmd() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}
const LASK_PAGES_RETIRED = madridYmd() > LASK_RETIRE_AFTER;
const SIX_NATIONS_PAGES_RETIRED = madridYmd() > SIX_NATIONS_RETIRE_AFTER;

// https://astro.build/config
// DG 24 Oct 2026 (posicionamiento): redirect stubs + pages whose canonical points elsewhere.
const RETIRED_PATHS = [
  '/ver-futbol-madrid/',
  '/football-bar-puerta-del-sol/',
  '/es/bar-futbol-puerta-del-sol/',
  '/champions-league-irish-pub-sol/',
  '/es/champions-pub-irlandes-sol/',
  '/news/champions-league-tonight-20-oct/',
  '/news/champions-league-tomorrow-21-oct/',
  '/es/noticias/champions-hoy-20-oct/',
  '/es/noticias/champions-manana-21-oct/',
  '/watch-football-madrid/',
  '/es/ver-futbol-madrid/',
  // DG LUNES-26 (26 Oct 2026, PUENTES-26-DUB)
  '/de/leipzig-fans-madrid/',
  '/rb-leipzig/',
  '/el-clasico/',
  '/watch-leinster-munster-madrid/',
  '/leinster-munster/',
  // Oktoberfest Madrid 2026 ended 15 Nov — stubs keep the URLs, noindex
  '/oktoberfest-madrid-2026/',
  '/es/oktoberfest-madrid-2026/',
  '/de/oktoberfest-madrid-2026/',
];

export default defineConfig({
  site: 'https://dublinersmadrid.es',
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  // Keep source whitespace: compressHTML dropped the space between text and links ("See our<a>", "</a>or").
  compressHTML: false,
  integrations: [
    sitemap({
      filter: (page) => {
        if (page.includes('404')) return false;
        try {
          const path = new URL(page).pathname;
          // Legacy Spanish orphan at EN root + redirect stubs and canonicalized pages (DG 24 Oct 2026) — never sitemap
          // + past-dated NFL pages (owner via DG 23 Nov 2026): noindex, out of the sitemap
          // + LASK fan landings after 2027-01-20 (RedirectStub)
          // + Six Nations 2027 landings after 2027-03-14 (RedirectStub)
          if (LASK_PAGES_RETIRED && LASK_FAN_PAGES.has(path)) return false;
          if (SIX_NATIONS_PAGES_RETIRED && SIX_NATIONS_PAGES.has(path)) return false;
          return (
            !RETIRED_PATHS.includes(path) &&
            !NFL_PAST_PAGES.includes(path) &&
            !eventPastPages().includes(path)
          );
        } catch {
          return true;
        }
      },
    }),
  ],
});
