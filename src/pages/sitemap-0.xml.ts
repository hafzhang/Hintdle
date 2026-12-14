import type { APIRoute } from 'astro';
import { releasedPuzzles } from '../lib/archive';
import { fmtDate, isoDate, getSequence, todayPuzzle } from '../lib/daily';
import { SITE } from '../lib/site';

const EXCLUDE = [/^\/404\/$/, /^\/archive\/page\//, /^\/from\//];

function listCoreUrls() {
  const core = [
    '/', '/answer-today/', '/hints/', '/solver/', '/statistics/',
    '/word-ladder-strategy/', '/how-to-play/', '/faq/', '/data-methodology/',
    '/unlimited/', '/archive/', '/yesterday/',
  ];
  return core.map((path) => ({
    loc: SITE.url + path,
    lastmod: '2026-12-14',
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
