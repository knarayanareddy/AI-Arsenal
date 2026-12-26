import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRIPT = path.join(REPO, 'scripts', 'check-counts.js');

const STATS = {
  entries: {
    total: 9,
    projects: 3,
    tools: 2,
    papers: 1,
    architectures: 1,
    tips: 1,
    guides: 1,
    benchmarks: 0,
    people: 0,
    community: 0,
    observability: 0,
    build_examples: 0,
    trending: 0,
    digests: 2
  }
};

const README_ROWS = [
  ['Projects', 3],
  ['Tools', 2],
  ['Papers', 1],
  ['Tips', 1],
  ['Guides', 1],
  ['Benchmarks', 0],
  ['People', 0],
  ['Community', 0],
  ['Architectures', 1],
  ['Build examples', 0],
  ['Observability', 0],
  ['Trends', 0],
  ['Digests', 2]
];

const readmeDefault = () =>
  README_ROWS.map(([label, value]) => `| ${label} | ${value} |`).join('\n') +
  '\n| Total content entries | 9 |\n' +
  '| `search_arsenal` | Keyword search across all 9 entries (optional) |\n' +
  '| `list_architectures` | The 1 architecture decision trees (optional) |\n';

const llmsDefault = () => [
  '**9 Curated Entries**',
  '- **Projects (3)**',
  '- **Tools (2)**',
  '- **Research Papers (1)**',
  '- **Architectures (1)**',
  '- **Tips & Gotchas (1)**',
  '- **Guides (1)**',
  '- **Benchmarks (0)**',
  '- **People (0)**',
  'Flexsearch-indexed 9 documents with 3 facet dimensions',
  'Full 3 project records',
  'Full 2 tool records',
  '- `list_architectures()`: All 1 decision trees.'
].join('\n');

const contextDefault = () => [
  '# AI Arsenal — Dense Context Summary',
  '',
  'Generated: 2026-01-01T00:00:00.000Z | Entries: 9 | Schema version: 1.0.0',
  '',
  '## Counts',
  '',
  '- Projects: 3',
  '- Tools: 2',
  '- Papers: 1',
  '- Tips: 1',
  '- People: 0',
  '- Digests: 2',
  '- Guides: 1',
  '- Build examples: 0',
  '- Architectures: 1',
  '- Observability: 0',
  '- Community: 0',
  '- Benchmarks: 0',
  '- Trending: 0',
  ''
].join('\n');

const mcpDefault = () => JSON.stringify({
  catalogue: { ...STATS.entries, total_entries: STATS.entries.total },
  tools: [
    { name: 'search_arsenal', description: 'Search 9 curated entries' },
    { name: 'list_architectures', description: 'List all 1 engineering architecture decision trees, tradeoff summaries, and approach matrices.' }
  ]
}, null, 2);

const latestDigestDefault = () => [
  '---',
  'id: "2026-01"',
  'summary: "2026-01 digest: enrichment 7 done / 2 queued. Catalogue total 9 entries."',
  '---',
  '## TL;DR',
  '',
  '- Enrichment queue: 7 entries done, 2 still need work',
  '- Catalogue total: 9 entries across 3 collections',
  '',
  '## What to Watch Next Month',
  '',
  '- The enrichment queue (2 entries) — close it out for fresher review stamps.',
  ''
].join('\n');

// Archive digest: numbers are intentionally stale; check-counts must ignore it.
const archiveDigest = [
  '---',
  'id: "2025-12"',
  '---',
  'Catalogue total 3 entries. Enrichment queue: 1 entries done, 99 still need work.',
  ''
].join('\n');

function writeFixture(dir, {
  readme,
  llms,
  mcp,
  skill,
  context,
  report,
  latestDigest,
  digests
} = {}) {
  const write = (rel, content) => {
    const file = path.join(dir, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  };
  write('data/stats.json', JSON.stringify(STATS));
  write('data/search-index.json', JSON.stringify({ facets: { types: {}, tags: {}, status: {} } }));
  write('README.md', readme ?? readmeDefault());
  write('web/public/llms.txt', llms ?? llmsDefault());
  write('web/public/mcp.json', mcp ?? mcpDefault());
  write('web/public/skill.md', skill ?? 'inspect 9 production tools');
  write('CONTEXT.md', context ?? contextDefault());
  write('data/enrichment-report.json', report ?? JSON.stringify({ total_entries: 9, queue: 2, done: 7, entries: [{}, {}] }));
  write('data/digests.json', digests ?? JSON.stringify({
    items: [
      { id: '2025-12', path: 'content/digests/2025-12/digest.md' },
      { id: '2026-01', path: 'content/digests/2026-01/digest.md' }
    ]
  }));
  write('content/digests/2025-12/digest.md', archiveDigest);
  write('content/digests/2026-01/digest.md', latestDigest ?? latestDigestDefault());

  return (args = []) => {
    try {
      return { status: 0, output: execFileSync('node', [SCRIPT, ...args], { cwd: dir, encoding: 'utf8' }) };
    } catch (error) {
      return { status: error.status, output: `${error.stdout ?? ''}${error.stderr ?? ''}` };
    }
  };
}

function tempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'check-counts-'));
}

test('a consistent catalogue passes (archive digests are not checked)', () => {
  const run = writeFixture(tempDir());
  const result = run();
  assert.equal(result.status, 0, result.output);
  assert.match(result.output, /Count check passed/);
});

test('drift in every published field is reported', () => {
  const drifts = {
    readme: readmeDefault()
      .replace('| Projects | 3 |', '| Projects | 10 |')
      .replace('The 1 architecture decision trees', 'The 7 architecture decision trees'),
    llms: llmsDefault()
      .replace('with 3 facet dimensions', 'with 9 facet dimensions')
      .replace('All 1 decision trees', 'All 7 decision trees'),
    context: contextDefault().replace('Entries: 9', 'Entries: 8').replace('- Tools: 2', '- Tools: 5'),
    mcp: mcpDefault().replace('"digests": 2', '"digests": 0').replace('List all 1 engineering architecture decision trees', 'List all 7 engineering architecture decision trees'),
    latestDigest: latestDigestDefault()
      .replaceAll('Catalogue total: 9 entries', 'Catalogue total: 8 entries')
      .replaceAll('Catalogue total 9 entries', 'Catalogue total 8 entries')
      .replaceAll('2 queued', '3 queued')
      .replaceAll('2 still need work', '3 still need work')
      .replaceAll('(2 entries)', '(3 entries)')
  };
  const run = writeFixture(tempDir(), drifts);
  const result = run();
  assert.equal(result.status, 1, result.output);
  assert.match(result.output, /README\.md: stale count/);
  assert.match(result.output, /llms\.txt: stale count/);
  assert.match(result.output, /CONTEXT\.md: stale count/);
  assert.match(result.output, /mcp\.json: catalogue\.digests = 0, expected 2/);
  assert.match(result.output, /mcp\.json: prose count updated/);
  assert.match(result.output, /latest digest reports catalogue total 8, expected 9/);
  assert.match(result.output, /latest digest reports 3 queued in the enrichment queue, expected 2/);
  assert.doesNotMatch(result.output, /2025-12/);
});

test('--fix rewrites hand-maintained counts (README, llms, CONTEXT, mcp) and passes', () => {
  const dir = tempDir();
  const run = writeFixture(dir, {
    readme: readmeDefault()
      .replace('| Projects | 3 |', '| Projects | 10 |')
      .replace('The 1 architecture decision trees', 'The 7 architecture decision trees'),
    llms: llmsDefault()
      .replace('with 3 facet dimensions', 'with 9 facet dimensions')
      .replace('All 1 decision trees', 'All 7 decision trees'),
    context: contextDefault().replace('Entries: 9', 'Entries: 8').replace('- Tools: 2', '- Tools: 5'),
    mcp: mcpDefault().replace('"digests": 2', '"digests": 0').replace('List all 1 engineering architecture decision trees', 'List all 7 engineering architecture decision trees')
  });
  const fixed = run(['--fix']);
  assert.equal(fixed.status, 0, fixed.output);

  const readme = fs.readFileSync(path.join(dir, 'README.md'), 'utf8');
  assert.match(readme, /\| Projects \| 3 \|/);
  assert.match(readme, /The 1 architecture decision trees/);

  const llms = fs.readFileSync(path.join(dir, 'web/public/llms.txt'), 'utf8');
  assert.match(llms, /with 3 facet dimensions/);
  assert.match(llms, /All 1 decision trees/);

  const context = fs.readFileSync(path.join(dir, 'CONTEXT.md'), 'utf8');
  assert.match(context, /Entries: 9 \| Schema version:/);
  assert.match(context, /^- Tools: 2$/m);

  const mcp = JSON.parse(fs.readFileSync(path.join(dir, 'web/public/mcp.json'), 'utf8'));
  assert.equal(mcp.catalogue.digests, 2);
  assert.match(mcp.tools[1].description, /List all 1 engineering architecture decision trees/);

  assert.equal(run().status, 0);
});

test('stale enrichment report is reported and --fix refuses to rewrite it', () => {
  const dir = tempDir();
  const report = JSON.stringify({ total_entries: 8, queue: 1, done: 6, entries: [{}] });
  const run = writeFixture(dir, { report });
  const result = run();
  assert.equal(result.status, 1, result.output);
  assert.match(result.output, /enrichment-report\.json: total_entries = 8, expected 9/);
  assert.match(result.output, /entries \(1\) \+ done \(6\) = 7, expected 9/);
  assert.match(result.output, /report:enrichment/);

  const fixed = run(['--fix']);
  assert.equal(fixed.status, 1, fixed.output);
  assert.equal(fs.readFileSync(path.join(dir, 'data/enrichment-report.json'), 'utf8'), report);
});

test('latest digest drift is reported, archive digests are ignored, and --fix refuses to rewrite it', () => {
  const dir = tempDir();
  const staleDigest = latestDigestDefault()
    .replaceAll('Catalogue total 9 entries', 'Catalogue total 8 entries')
    .replaceAll('7 done', '6 done')
    .replaceAll('7 entries done', '6 entries done')
    .replaceAll('2 queued', '3 queued')
    .replaceAll('2 still need work', '3 still need work')
    .replaceAll('(2 entries)', '(3 entries)');
  const run = writeFixture(dir, { latestDigest: staleDigest });
  const result = run();
  assert.equal(result.status, 1, result.output);
  assert.match(result.output, /latest digest reports catalogue total 8, expected 9/);
  assert.match(result.output, /latest digest reports 6 done in the enrichment queue, expected 7/);
  assert.match(result.output, /latest digest reports 3 queued in the enrichment queue, expected 2/);
  assert.match(result.output, /archive digests are immutable snapshots/);
  assert.doesNotMatch(result.output, /2025-12/);

  const fixed = run(['--fix']);
  assert.equal(fixed.status, 1, fixed.output);
  assert.equal(fs.readFileSync(path.join(dir, 'content/digests/2026-01/digest.md'), 'utf8'), staleDigest);
});
