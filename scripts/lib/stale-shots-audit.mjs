/**
 * Shared audit for stale one-off blocks and «Next» Wednesday labels (incident 17 Dec 2026).
 * Used by scripts/check-stale-shots-next.mjs (build) and scripts/stale-shots-audit.test.mjs.
 */
const EN_MO = ['january','february','march','april','may','june','july','august','september','october','november','december'];
const ES_MO = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const EN_SH = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
const ES_SH = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];

export function madridToday(d) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}

function ymd(y, m, d) {
  return y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
}

/** Resolve a day + month (no year) to the nearest year around the reference date. */
function resolveYmd(day, monthIdx, todayKey) {
  const y = Number(todayKey.slice(0, 4));
  let best = null;
  for (const yy of [y - 1, y, y + 1]) {
    const k = ymd(yy, monthIdx + 1, day);
    const diff = Math.abs(Date.parse(k) - Date.parse(todayKey));
    if (!best || diff < best.diff) best = { k, diff };
  }
  return best.k;
}

function stripTags(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ');
}

export function auditStaleHtml(html, kind, now) {
  const out = [];
  const nowMs = now.getTime();
  const today = madridToday(now);
  const text = stripTags(html);

  if (kind === 'agenda') {
    for (const m of html.matchAll(/<[a-z]+\b[^>]*(?:data-home-block="shots-night[^"]*"|class="home-shots-16dec")[^>]*>/gi)) {
      const tag = m[0];
      const um = tag.match(/data-show-until-ms="(\d+)"/);
      if (!um) out.push('Shots Night block without data-show-until-ms');
      else if (Number(um[1]) <= nowMs) out.push('expired Shots Night block (data-show-until-ms ' + um[1] + ' <= ' + nowMs + ')');
    }
    for (const m of html.matchAll(/data-date-key="(\d{4}-\d{2}-\d{2})"[^>]*data-day-today="1"/g)) {
      if (m[1] < today) out.push('data-day-today on past day ' + m[1]);
    }
    for (const m of html.matchAll(/class="home-sports-week__day"[^>]*data-date-key="(\d{4}-\d{2}-\d{2})"|data-date-key="(\d{4}-\d{2}-\d{2})"[^>]*class="home-sports-week__day"/g)) {
      const k = m[1] || m[2];
      if (k < today) out.push('home-week day before today: ' + k);
    }
    for (const m of text.matchAll(/\bToday · [A-Za-z]{3} (\d{1,2}) ([A-Za-z]{3})/g)) {
      const mi = EN_SH.indexOf(m[2].toLowerCase());
      if (mi >= 0 && resolveYmd(Number(m[1]), mi, today) < today) out.push('stale «' + m[0] + '»');
    }
    for (const m of text.matchAll(/\bHoy · [a-záéíóú]{3} (\d{1,2}) ([a-z]{3})/gi)) {
      const mi = ES_SH.indexOf(m[2].toLowerCase());
      if (mi >= 0 && resolveYmd(Number(m[1]), mi, today) < today) out.push('stale «' + m[0] + '»');
    }
    for (const m of text.matchAll(/\bWednesday (\d{1,2}) ([A-Za-z]+): Shots Night/g)) {
      const mi = EN_MO.indexOf(m[2].toLowerCase());
      if (mi >= 0 && resolveYmd(Number(m[1]), mi, today) < today) out.push('stale «' + m[0] + '»');
    }
    for (const m of text.matchAll(/\bMiércoles (\d{1,2}) de ([a-z]+): Noche de Chupitos/gi)) {
      const mi = ES_MO.indexOf(m[2].toLowerCase());
      if (mi >= 0 && resolveYmd(Number(m[1]), mi, today) < today) out.push('stale «' + m[0] + '»');
    }
  }

  if (kind === 'shots') {
    if (!/data-shots-next-wed="(en|es)"/.test(html)) out.push('missing client roll-over hook data-shots-next-wed');
    for (const m of html.matchAll(/data-next-date-key="(\d{4}-\d{2}-\d{2})"/g)) {
      if (m[1] < today) out.push('data-next-date-key in the past: ' + m[1]);
    }
    for (const m of text.matchAll(/\bNext: [A-Za-z]+ (\d{1,2}) ([A-Za-z]+)/g)) {
      const mi = EN_MO.indexOf(m[2].toLowerCase());
      if (mi >= 0 && resolveYmd(Number(m[1]), mi, today) < today) out.push('stale «' + m[0] + '»');
    }
    for (const m of text.matchAll(/\bPróxim[ao]: [a-záéíóú]+ (\d{1,2}) de ([a-z]+)/gi)) {
      const mi = ES_MO.indexOf(m[2].toLowerCase());
      if (mi >= 0 && resolveYmd(Number(m[1]), mi, today) < today) out.push('stale «' + m[0] + '»');
    }
  }
  return out;
}
