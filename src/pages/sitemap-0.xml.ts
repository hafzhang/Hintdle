import type { APIRoute } from 'astro';
import { releasedPuzzles } from '../lib/archive';
import { fmtDate, isoDate, getSequence, todayPuzzle } from '../lib/daily';
import { SITE } from '../lib/site';

const EXCLUDE = [/^\/404\/$/, /^\/archive\/page\//, /^\/from\//];

// Pages that change daily — their lastmod should be today's UTC date.
const DAILY_PAGES = new Set(['/', '/answer-today/', '/yesterday/', '/archive/']);

function todayISO() {
  // Current UTC date in YYYY-MM-DD.
  return new Date().toISOString().slice(0, 10);
}

function listCoreUrls() {
  const today = todayISO();
  const core = [
    '/', '/answer-today/', '/hints/', '/solver/', '/statistics/',
    '/word-ladder/', '/word-ladder-strategy/', '/how-to-play/', '/faq/',
    '/data-methodology/', '/unlimited/', '/archive/', '/yesterday/',
  ];
  return core.map((path) => ({
    loc: SITE.url + path,
    lastmod: DAILY_PAGES.has(path) ? today : '2026-12-14',
  }));
}

function listArchiveUrls() {
  return releasedPuzzles().map((p) => ({
    loc: `${SITE.url}/archive/${p.n}/`,
    lastmod: isoDate(p.startUtc),
  }));
}

export const GET: APIRoute = async () => {
  const core = listCoreUrls();
  const archive = listArchiveUrls();
  const all = [...core, ...archive];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`).join('\n')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
