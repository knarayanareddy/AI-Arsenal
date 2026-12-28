import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { countSitemapUrls, ogImageHtml, readOgImageCounts } from '../scripts/generate-og-image.js';

function fixture({ stats, sitemap, schemas = 2 } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'og-image-'));
  const write = (rel, content) => {
    const file = path.join(dir, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  };
  write('data/stats.json', stats ?? JSON.stringify({ entries: { total: 42 } }));
  if (sitemap !== null) {
    write(
      'web/dist/sitemap.xml',
      sitemap ?? '<urlset><url><loc>https://example.test/</loc></url><url><loc>https://example.test/a/</loc></url><url><loc>https://example.test/b/</loc></url></urlset>'
    );
  }
  for (let i = 0; i < schemas; i++) {
    write(`schemas/schema-${i}.schema.json`, '{}');
  }
  return dir;
}

test('countSitemapUrls counts <loc> entries', () => {
  assert.equal(countSitemapUrls('<urlset><url><loc>a</loc></url><url><loc>b</loc></url></urlset>'), 2);
  assert.equal(countSitemapUrls(''), 0);
});

test('readOgImageCounts reads entries, sitemap pages, and schema count from the repo', () => {
  const counts = readOgImageCounts(fixture());
  assert.deepEqual(counts, { entries: 42, pages: 3, schemas: 2 });
});

test('ogImageHtml renders the computed counts, never hardcoded ones', () => {
  const html = ogImageHtml({ entries: 1357, pages: 3282, schemas: 14 });
  assert.match(html, /<b>1,357<\/b> entries/);
  assert.match(html, /<b>3,282<\/b> static pages/);
  assert.match(html, /validated against 14 JSON Schemas/);
  assert.match(html, /<b>14<\/b> JSON Schemas/);
});

test('ogImageHtml embeds fonts so text renders without system fonts', () => {
  const html = ogImageHtml({ entries: 1, pages: 2, schemas: 3 });
  assert.match(html, /@font-face/);
  assert.match(html, /url\(data:font\/woff2;base64,/);
  assert.match(html, /font-family: 'Funnel Sans'/);
});

test('missing entries.total fails instead of using a stale fallback', () => {
  const dir = fixture({ stats: JSON.stringify({ entries: {} }), sitemap: null });
  assert.throws(() => readOgImageCounts(dir), /no numeric entries\.total/);
});

test('missing or empty sitemap fails with a build instruction', () => {
  const missing = fixture({ sitemap: null });
  assert.throws(() => readOgImageCounts(missing), /sitemap\.xml is missing.*build the web app/);

  const empty = fixture({ sitemap: '<urlset></urlset>' });
  assert.throws(() => readOgImageCounts(empty), /contains no <loc> URLs/);
});
