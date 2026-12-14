import { defineConfig } from 'astro/config';

// hintdle — static export, deployed to Cloudflare Pages.
// Data build (data/processed + data/daily) is the single source of truth; pages only read it.
// Sitemap is hand-rolled in src/pages/sitemap-*.xml.ts so we can emit <lastmod>.
export default defineConfig({
  site: 'https://www.hintdle.app',
  output: 'static',
  trailingSlash: 'always',
  build: {
    // inline small stylesheets so the first paint needs zero extra round-trips
    inlineStylesheets: 'always',
  },
});
