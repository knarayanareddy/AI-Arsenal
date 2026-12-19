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
    digests: 1
  }
};

function writeFixture(dir, { readme, llms, mcp, skill, report } = {}) {
  const write = (rel, content) => {
    const file = path.join(dir, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  };
  write('data/stats.json', JSON.stringify(STATS));
  write('README.md', readme ?? '| Total content entries | 9 |\n| `search_arsenal` | Keyword search across all 9 entries (optional) |\n');
  write('web/public/llms.txt', llms ?? [
    '**9 Curated Entries**',
    '- **Projects (3)**',
    '- **Tools (2)**',
    '- **Research Papers (1)**',
    '- **Architectures (1)**',
    '- **Tips & Gotchas (1)**',
    '- **Guides (1)**',
    '- **Benchmarks (0)**',
    '- **People (0)**',
    'Flexsearch-indexed 9 documents',
    'Full 3 project records',
    'Full 2 tool records'
  ].join('\n'));
  write('web/public/mcp.json', mcp ?? JSON.stringify({
    catalogue: { ...STATS.entries, total_entries: STATS.entries.total, build_examples: 0 },
    tools: [{ name: 'search_arsenal', description: 'Search 9 curated entries' }]
  }, null, 2));
  write('web/public/skill.md', skill ?? 'inspect 9 production tools');
  write('data/enrichment-report.json', report ?? JSON.stringify({ total_entries: 9, queue: 2, done: 7, entries: [{}, {}] }));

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

test('a consistent catalogue passes', () => {
  const run = writeFixture(tempDir());
  const result = run();
  assert.equal(result.status, 0, result.output);
  assert.match(result.output, /Count check passed/);
});

test('drift in every published field is reported', () => {
  const run = writeFixture(tempDir(), {
    readme: '| Total content entries | 7 |\n| `search_arsenal` | Keyword search across all 1,354 entries (optional) |\n',
    llms: '**9 Curated Entries**\n- **Projects (3)**\n- **Tools (2)**\n- **Research Papers (1)**\n- **Architectures (1)**\n- **Tips & Gotchas (1)**\n- **Guides (59)**\n- **Benchmarks (0)**\n- **People (0)**\nFlexsearch-indexed 9 documents\nFull 3 project records\nFull 2 tool records\n',
    mcp: JSON.stringify({
      catalogue: { ...STATS.entries, total_entries: 9, build_examples: 0, digests: 0, trending: 4 },
      tools: [{ name: 'search_arsenal', description: 'Search 9 curated entries' }]
    }, null, 2)
  });
  const result = run();
  assert.equal(result.status, 1, result.output);
  assert.match(result.output, /README\.md: stale count/);
  assert.match(result.output, /llms\.txt: stale count/);
  assert.match(result.output, /mcp\.json: catalogue\.digests = 0, expected 1/);
  assert.match(result.output, /mcp\.json: catalogue\.trending = 4, expected 0/);
});

test('--fix rewrites hand-maintained counts and leaves the generated report alone', () => {
  const dir = tempDir();
  const run = writeFixture(dir, {
    readme: '| Total content entries | 7 |\n| `search_arsenal` | Keyword search across all 1,354 entries (optional) |\n',
    llms: '**9 Curated Entries**\n- **Projects (3)**\n- **Tools (2)**\n- **Research Papers (1)**\n- **Architectures (1)**\n- **Tips & Gotchas (1)**\n- **Guides (59)**\n- **Benchmarks (0)**\n- **People (0)**\nFlexsearch-indexed 9 documents\nFull 3 project records\nFull 2 tool records\n',
    mcp: JSON.stringify({
      catalogue: { ...STATS.entries, total_entries: 9, build_examples: 0, digests: 0 },
      tools: [{ name: 'search_arsenal', description: 'Search 9 curated entries' }]
    }, null, 2)
  });
  const fixed = run(['--fix']);
  assert.equal(fixed.status, 0, fixed.output);
  assert.match(fs.readFileSync(path.join(dir, 'README.md'), 'utf8'), /Total content entries \| 9 \|/);
  assert.match(fs.readFileSync(path.join(dir, 'README.md'), 'utf8'), /Keyword search across all 9 entries/);
  assert.match(fs.readFileSync(path.join(dir, 'web/public/llms.txt'), 'utf8'), /\*\*Guides \(1\)\*\*/);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'web/public/mcp.json'), 'utf8')).catalogue.digests, 1);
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

  const fixed = run(['--fix']);
  assert.equal(fixed.status, 1, fixed.output);
  assert.match(fixed.output, /report:enrichment/);
  assert.equal(fs.readFileSync(path.join(dir, 'data/enrichment-report.json'), 'utf8'), report);
});
