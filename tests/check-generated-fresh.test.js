import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { checkDistCopies, checkOgImageCounts, normalizeGeneratedContent } from '../scripts/check-generated-fresh.js';
import { withOgImageCounts, readOgImageCountData } from '../scripts/generate-og-image.js';

function minimalPng() {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const length = Buffer.alloc(4);
  const type = Buffer.from('IEND', 'latin1');
  const crc = Buffer.alloc(4);
  return Buffer.concat([signature, length, type, crc]);
}

test('OG counts survive a PNG metadata roundtrip and replace old data', () => {
  const first = withOgImageCounts(minimalPng(), { entries: 10, pages: 20, schemas: 3 });
  assert.deepEqual(readOgImageCountData(first), { entries: 10, pages: 20, schemas: 3 });

  const second = withOgImageCounts(first, { entries: 11, pages: 22, schemas: 4 });
  assert.deepEqual(readOgImageCountData(second), { entries: 11, pages: 22, schemas: 4 });
  assert.equal(readOgImageCountData(minimalPng()), null);
});

test('normalizeGeneratedContent ignores timestamps but catches quality drift in data JSON', () => {
  const oldText = JSON.stringify({
    generated_at: '2026-12-14T00:00:00.000Z',
    items: [{ id: 'a', quality_score: 100, quality_grade: 'A', name: 'A' }],
  });
  const newText = JSON.stringify({
    generated_at: '2026-12-21T00:00:00.000Z',
    items: [{ id: 'a', quality_score: 100, quality_grade: 'A', name: 'A' }],
  });
  assert.equal(
    normalizeGeneratedContent('data/tools.json', oldText),
    normalizeGeneratedContent('data/tools.json', newText)
  );

  const regraded = JSON.stringify({
    generated_at: '2026-12-21T00:00:00.000Z',
    items: [{ id: 'a', quality_score: 93, quality_grade: 'B', name: 'A' }],
  });
  assert.notEqual(
    normalizeGeneratedContent('data/tools.json', oldText),
    normalizeGeneratedContent('data/tools.json', regraded)
  );

  const changed = JSON.stringify({
    generated_at: '2026-12-21T00:00:00.000Z',
    items: [{ id: 'b', quality_score: 100, quality_grade: 'A', name: 'B' }],
  });
  assert.notEqual(
    normalizeGeneratedContent('data/tools.json', oldText),
    normalizeGeneratedContent('data/tools.json', changed)
  );
});

test('normalizeGeneratedContent ignores feed build dates but keeps item changes', () => {
  const oldFeed = '<rss><channel><lastBuildDate>Sun, 20 Dec 2026 08:22:00 GMT</lastBuildDate><item>A</item></channel></rss>';
  const newFeed = '<rss><channel><lastBuildDate>Mon, 21 Dec 2026 09:15:29 GMT</lastBuildDate><item>A</item></channel></rss>';
  assert.equal(
    normalizeGeneratedContent('web/public/feed.xml', oldFeed),
    normalizeGeneratedContent('web/public/feed.xml', newFeed)
  );
  assert.notEqual(
    normalizeGeneratedContent('web/public/feed.xml', oldFeed),
    normalizeGeneratedContent('web/public/feed.xml', oldFeed.replace('<item>A</item>', '<item>B</item>'))
  );
});

test('normalizeGeneratedContent ignores nav-table dates and CONTEXT stamps', () => {
  const oldIndex = '| [tools](./tools/) | 333 entries | 2026-12-14 |';
  const newIndex = '| [tools](./tools/) | 333 entries | 2026-12-21 |';
  assert.equal(
    normalizeGeneratedContent('content/_index.md', oldIndex),
    normalizeGeneratedContent('content/_index.md', newIndex)
  );
  assert.notEqual(
    normalizeGeneratedContent('content/_index.md', oldIndex),
    normalizeGeneratedContent('content/_index.md', oldIndex.replace('333', '334'))
  );

  const oldContext = 'Generated: 2026-12-13T20:05:23.565Z | Entries: 1357\n';
  const newContext = 'Generated: 2026-12-21T09:15:29.000Z | Entries: 1357\n';
  assert.equal(
    normalizeGeneratedContent('CONTEXT.md', oldContext),
    normalizeGeneratedContent('CONTEXT.md', newContext)
  );
});

test('normalizeGeneratedContent ignores dated CHANGELOG month sections', () => {
  const oldLog = '# Changelog\n\n## [Unreleased]\n\n### Fixed\n\n- A\n\n## [2026-11]\n\n### Added\n\n- old\n';
  const newLog = '# Changelog\n\n## [Unreleased]\n\n### Fixed\n\n- A\n\n## [2026-11]\n\n### Added\n\n- old\n\n## [2026-12]\n\n### Added\n\n- new\n';
  assert.equal(
    normalizeGeneratedContent('CHANGELOG.md', oldLog),
    normalizeGeneratedContent('CHANGELOG.md', newLog)
  );
  assert.notEqual(
    normalizeGeneratedContent('CHANGELOG.md', oldLog),
    normalizeGeneratedContent('CHANGELOG.md', oldLog.replace('- A', '- B'))
  );
});

test('checkDistCopies reports missing or stale built copies in web/dist', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dist-copies-'));
  const write = (rel, content) => {
    const file = path.join(dir, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  };
  write('web/public/feed.xml', '<rss/>');
  write('web/dist/feed.xml', '<rss/>');
  assert.deepEqual(checkDistCopies(dir), []);

  write('web/dist/feed.xml', '<rss>old</rss>');
  assert.match(checkDistCopies(dir).join('\n'), /web\/dist\/feed\.xml: differs/);

  write('web/public/og-image.png', 'png');
  assert.match(checkDistCopies(dir).join('\n'), /web\/dist\/og-image\.png: missing/);
});

test('checkOgImageCounts compares embedded counts with current data', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'og-counts-'));
  const write = (rel, content) => {
    const file = path.join(dir, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  };
  write('data/stats.json', JSON.stringify({ entries: { total: 42 } }));
  write('web/dist/sitemap.xml', '<urlset><url><loc>a</loc></url><url><loc>b</loc></url></urlset>');
  write('schemas/a.schema.json', '{}');
  write('web/public/og-image.png', withOgImageCounts(minimalPng(), { entries: 42, pages: 2, schemas: 1 }));

  const ok = checkOgImageCounts(dir);
  assert.equal(ok.ok, true);

  fs.writeFileSync(
    path.join(dir, 'web/public/og-image.png'),
    withOgImageCounts(minimalPng(), { entries: 41, pages: 2, schemas: 1 })
  );
  const bad = checkOgImageCounts(dir);
  assert.equal(bad.ok, false);
  assert.match(bad.diffs.join('\n'), /entries: image has 41, current data has 42/);

  fs.writeFileSync(path.join(dir, 'web/public/og-image.png'), minimalPng());
  const missing = checkOgImageCounts(dir);
  assert.equal(missing.ok, false);
  assert.match(missing.message, /no embedded counts/);
});
