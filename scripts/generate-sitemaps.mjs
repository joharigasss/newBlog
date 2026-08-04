#!/usr/bin/env node
/**
 * Write sitemap index + language-split sitemaps after Astro build.
 * Astro's @astrojs/sitemap still emits sitemap-index.xml; we add ja/en splits.
 */
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://gardeningforall.netlify.app';
const DIST = 'dist';

function collectHtml(dir, base = '') {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = path.posix.join(base, e.name);
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...collectHtml(full, rel));
    else if (e.name === 'index.html') {
      const urlPath = base === '' ? '/' : `/${base}/`;
      out.push(urlPath.replace(/\\/g, '/'));
    }
  }
  return out;
}

const pages = collectHtml(DIST).filter((p) => !p.includes('404'));
const ja = pages.filter((p) => !p.startsWith('/en/'));
const en = pages.filter((p) => p.startsWith('/en/') || p === '/en/');

function urlset(urls) {
  const body = urls
    .map(
      (u) => `  <url>
    <loc>${SITE}${u}</loc>
    <changefreq>monthly</changefreq>
  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

function index(files) {
  const body = files
    .map(
      (f) => `  <sitemap>
    <loc>${SITE}/${f}</loc>
  </sitemap>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</sitemapindex>
`;
}

fs.writeFileSync(path.join(DIST, 'sitemap-ja.xml'), urlset(ja));
fs.writeFileSync(path.join(DIST, 'sitemap-en.xml'), urlset(en));
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  index(['sitemap-ja.xml', 'sitemap-en.xml']),
);
console.log(`[sitemaps] JA=${ja.length} EN=${en.length}`);
