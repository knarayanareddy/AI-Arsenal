#!/usr/bin/env node
/**
 * Guard against hand-typed counts drifting from data/stats.json.
 *
 * The agent-facing descriptors (llms.txt, mcp.json, skill.md) and the README
 * stats table are maintained by hand and had silently gone stale at 1,254 /
 * 1,061 entries while the catalog grew past 1,300 (review finding: counts
 * disagree across README / llms.txt / mcp.json / skill.md / UI). Later reviews
 * added: the README MCP tool table entry count, per-vertical counts in
 * llms.txt, every mcp.json catalogue key, the generated enrichment report,
 * the README stats-table rows and architecture count, the llms.txt facet and
 * architecture counts, CONTEXT.md, and the latest digest's computed numbers.
 *
 * Usage:
 *   node scripts/check-counts.js          # verify (exit 1 on drift) — runs in CI
 *   node scripts/check-counts.js --fix    # rewrite stale hand-maintained numbers in place
 *
 * Generated files are never edited by --fix:
 *   - data/enrichment-report.json → rebuild with `pnpm run report:enrichment`
 *   - the latest digest           → update its numbers (archive digests are
 *                                   immutable snapshots and are not checked)
 */
import fs from 'node:fs/promises';

const fix = process.argv.includes('--fix');

const stats = JSON.parse(await fs.readFile('data/stats.json', 'utf8'));
const {
  total,
  projects,
  tools,
  papers,
  architectures,
  tips,
  guides,
  benchmarks,
  people,
  community,
  observability,
  build_examples: buildExamples,
  trending,
  digests
} = stats.entries;
const fmt = total.toLocaleString('en-US');
const searchIndex = JSON.parse(await fs.readFile('data/search-index.json', 'utf8'));
const facetCount = Object.keys(searchIndex.facets ?? {}).length;

/** Text rules: file -> [pattern, replacement] pairs. */
const textRules = {
  'web/public/llms.txt': [
    [/\*\*[\d,]+ Curated Entries\*\*/, `**${fmt} Curated Entries**`],
    [/\*\*Projects \(\d+\)\*\*/, `**Projects (${projects})**`],
    [/\*\*Tools \(\d+\)\*\*/, `**Tools (${tools})**`],
    [/\*\*Research Papers \(\d+\)\*\*/, `**Research Papers (${papers})**`],
    [/\*\*Architectures \(\d+\)\*\*/, `**Architectures (${architectures})**`],
    [/\*\*Tips & Gotchas \(\d+\)\*\*/, `**Tips & Gotchas (${tips})**`],
    [/\*\*Guides \(\d+\)\*\*/, `**Guides (${guides})**`],
    [/\*\*Benchmarks \(\d+\)\*\*/, `**Benchmarks (${benchmarks})**`],
    [/\*\*People \(\d+\)\*\*/, `**People (${people})**`],
    [/Flexsearch-indexed [\d,]+ documents/, `Flexsearch-indexed ${fmt} documents`],
    [/documents with \d+ facet dimensions/, `documents with ${facetCount} facet dimensions`],
    [/Full \d+ project records/, `Full ${projects} project records`],
    [/Full \d+ tool records/, `Full ${tools} tool records`],
    [/All \d+ decision trees/, `All ${architectures} decision trees`],
  ],
  'web/public/skill.md': [
    [/inspect [\d,]+ production/, `inspect ${fmt} production`],
  ],
  'README.md': [
    [/\| Projects \| [\d,]+ \|/, `| Projects | ${projects} |`],
    [/\| Tools \| [\d,]+ \|/, `| Tools | ${tools} |`],
    [/\| Papers \| [\d,]+ \|/, `| Papers | ${papers} |`],
    [/\| Tips \| [\d,]+ \|/, `| Tips | ${tips} |`],
    [/\| Guides \| [\d,]+ \|/, `| Guides | ${guides} |`],
    [/\| Benchmarks \| [\d,]+ \|/, `| Benchmarks | ${benchmarks} |`],
    [/\| People \| [\d,]+ \|/, `| People | ${people} |`],
    [/\| Community \| [\d,]+ \|/, `| Community | ${community} |`],
    [/\| Architectures \| [\d,]+ \|/, `| Architectures | ${architectures} |`],
    [/\| Build examples \| [\d,]+ \|/, `| Build examples | ${buildExamples} |`],
    [/\| Observability \| [\d,]+ \|/, `| Observability | ${observability} |`],
    [/\| Trends \| [\d,]+ \|/, `| Trends | ${trending} |`],
    [/\| Digests \| [\d,]+ \|/, `| Digests | ${digests} |`],
    [/\| Total content entries \| [\d,]+ \|/, `| Total content entries | ${total} |`],
    [/Keyword search across all [\d,]+ entries/, `Keyword search across all ${fmt} entries`],
    [/The \d+ architecture decision trees/, `The ${architectures} architecture decision trees`],
  ],
  'CONTEXT.md': [
    [/Entries: [\d,]+ \| Schema version:/, `Entries: ${total} | Schema version:`],
    [/^- Projects: \d+$/m, `- Projects: ${projects}`],
    [/^- Tools: \d+$/m, `- Tools: ${tools}`],
    [/^- Papers: \d+$/m, `- Papers: ${papers}`],
    [/^- Tips: \d+$/m, `- Tips: ${tips}`],
    [/^- People: \d+$/m, `- People: ${people}`],
    [/^- Digests: \d+$/m, `- Digests: ${digests}`],
    [/^- Guides: \d+$/m, `- Guides: ${guides}`],
    [/^- Build examples: \d+$/m, `- Build examples: ${buildExamples}`],
    [/^- Architectures: \d+$/m, `- Architectures: ${architectures}`],
    [/^- Observability: \d+$/m, `- Observability: ${observability}`],
    [/^- Community: \d+$/m, `- Community: ${community}`],
    [/^- Benchmarks: \d+$/m, `- Benchmarks: ${benchmarks}`],
    [/^- Trending: \d+$/m, `- Trending: ${trending}`],
  ],
};

const problems = [];
const reportProblems = [];

for (const [file, rules] of Object.entries(textRules)) {
  const original = await fs.readFile(file, 'utf8');
  let updated = original;
  for (const [pattern, replacement] of rules) {
    updated = updated.replace(pattern, replacement);
  }
  if (updated !== original) {
    problems.push(`${file}: stale count(s) — expected ${fmt} total / ${projects} projects / ${tools} tools`);
    if (fix) await fs.writeFile(file, updated, 'utf8');
  }
}

// mcp.json: structured catalogue + prose descriptions
{
  const file = 'web/public/mcp.json';
  const original = await fs.readFile(file, 'utf8');
  const data = JSON.parse(original);
  const expected = {
    total_entries: total,
    projects,
    tools,
    papers,
    architectures,
    tips,
    guides,
    benchmarks,
    people,
    community,
    observability,
    build_examples: buildExamples,
    trending,
    digests
  };
  let changed = false;
  for (const [key, value] of Object.entries(expected)) {
    if (data.catalogue?.[key] !== value) {
      problems.push(`${file}: catalogue.${key} = ${data.catalogue?.[key]}, expected ${value}`);
      if (data.catalogue) {
        data.catalogue[key] = value;
        changed = true;
      }
    }
  }
  for (const tool of data.tools ?? []) {
    if (typeof tool.description !== 'string') continue;
    let next = tool.description;
    if (/Search [\d,]+ curated/.test(next)) {
      next = next.replace(/Search [\d,]+ curated/, `Search ${fmt} curated`);
    }
    if (/List all [\d,]+ engineering architecture decision trees/.test(next)) {
      next = next.replace(
        /List all [\d,]+ engineering architecture decision trees/,
        `List all ${architectures} engineering architecture decision trees`
      );
    }
    if (next !== tool.description) {
      tool.description = next;
      changed = true;
    }
  }
  if (changed) {
    problems.push(`${file}: prose count updated to ${fmt}`);
    if (fix) await fs.writeFile(file, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  }
}

// data/enrichment-report.json is generated: total_entries and the queue rows
// (entries.length + done) must cover the whole catalogue. A report generated
// before the last entries were added silently under-counts.
const enrichment = JSON.parse(await fs.readFile('data/enrichment-report.json', 'utf8'));
{
  const file = 'data/enrichment-report.json';
  const listed = Array.isArray(enrichment.entries) ? enrichment.entries.length : 0;
  const accounted = listed + (Number(enrichment.done) || 0);
  if (enrichment.total_entries !== total) {
    reportProblems.push(
      `${file}: total_entries = ${enrichment.total_entries}, expected ${total} — rebuild with \`pnpm run report:enrichment\``
    );
  }
  if (accounted !== total) {
    reportProblems.push(
      `${file}: entries (${listed}) + done (${enrichment.done}) = ${accounted}, expected ${total} — entries are missing; rebuild with \`pnpm run report:enrichment\``
    );
  }
}

// Latest digest only: digests are monthly snapshots, so older files are
// immutable archive records of the numbers on their publication date. The
// newest digest is the current published summary, so its computed numbers
// must match live stats and the enrichment report.
{
  const digestsData = JSON.parse(await fs.readFile('data/digests.json', 'utf8'));
  const digestItems = Array.isArray(digestsData) ? digestsData : digestsData.items || [];
  const latest = [...digestItems].sort((a, b) => String(b.id).localeCompare(String(a.id)))[0];
  if (latest) {
    const digestFile = latest.path || `content/digests/${latest.id}/digest.md`;
    const text = await fs.readFile(digestFile, 'utf8');
    const action = `update the numbers in the digest (archive digests are immutable snapshots)`;
    const digestProblems = new Set();
    const expectedDone = Number(enrichment.done);
    const expectedQueue = Number(enrichment.queue);

    for (const match of text.matchAll(/Catalogue total:?\s+([\d,]+) entries/gi)) {
      const found = Number(match[1].replace(/,/g, ''));
      if (found !== total) {
        digestProblems.add(
          `${digestFile}: latest digest reports catalogue total ${match[1]}, expected ${fmt} — ${action}`
        );
      }
    }
    const checkPair = (doneRaw, queueRaw) => {
      const done = Number(String(doneRaw).replace(/,/g, ''));
      const queue = Number(String(queueRaw).replace(/,/g, ''));
      if (done !== expectedDone) {
        digestProblems.add(
          `${digestFile}: latest digest reports ${doneRaw} done in the enrichment queue, expected ${expectedDone} — ${action}`
        );
      }
      if (queue !== expectedQueue) {
        digestProblems.add(
          `${digestFile}: latest digest reports ${queueRaw} queued in the enrichment queue, expected ${expectedQueue} — ${action}`
        );
      }
    };
    for (const match of text.matchAll(/enrichment ([\d,]+) done \/ ([\d,]+) queued/gi)) {
      checkPair(match[1], match[2]);
    }
    for (const match of text.matchAll(/Enrichment queue: ([\d,]+) entries done, ([\d,]+) still need work/gi)) {
      checkPair(match[1], match[2]);
    }
    for (const match of text.matchAll(/enrichment queue \(([\d,]+) entries\)/gi)) {
      const queue = Number(match[1].replace(/,/g, ''));
      if (queue !== expectedQueue) {
        digestProblems.add(
          `${digestFile}: latest digest reports ${match[1]} queued in the enrichment queue, expected ${expectedQueue} — ${action}`
        );
      }
    }
    reportProblems.push(...digestProblems);
  }
}

if (problems.length === 0 && reportProblems.length === 0) {
  console.log(`Count check passed: all published counts match data/stats.json (${fmt} entries).`);
  process.exit(0);
}

if (fix) {
  if (problems.length) {
    console.log(`Fixed ${problems.length} count mismatch(es):`);
    for (const p of problems) console.log(`- ${p}`);
  }
  if (reportProblems.length) {
    console.error(`${reportProblems.length} stale generated count(s) — --fix does not rewrite generated files:`);
    for (const p of reportProblems) console.error(`- ${p}`);
    process.exit(1);
  }
  process.exit(0);
}

const allProblems = [...problems, ...reportProblems];
console.error(`Count check failed (${allProblems.length}) — run \`pnpm run check:counts --fix\` for hand-maintained files; generated files name their rebuild action:`);
for (const p of allProblems) console.error(`- ${p}`);
process.exit(1);
