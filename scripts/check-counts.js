#!/usr/bin/env node
/**
 * Guard against hand-typed counts drifting from data/stats.json.
 *
 * The agent-facing descriptors (llms.txt, mcp.json, skill.md) and the README
 * stats table are maintained by hand and had silently gone stale at 1,254 /
 * 1,061 entries while the catalog grew past 1,300 (review finding: counts
 * disagree across README / llms.txt / mcp.json / skill.md / UI). A later
 * review found four more fields the guard did not cover: the README MCP tool
 * table entry count, per-vertical counts in llms.txt, the remaining mcp.json
 * catalogue keys (including digests), and the generated enrichment report.
 *
 * Usage:
 *   node scripts/check-counts.js          # verify (exit 1 on drift) — runs in CI
 *   node scripts/check-counts.js --fix    # rewrite stale hand-maintained numbers in place
 *
 * data/enrichment-report.json is generated, so --fix never edits it. Drift
 * there means the report is stale or missing entries; rebuild it with
 * `pnpm run report:enrichment`.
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
    [/Full \d+ project records/, `Full ${projects} project records`],
    [/Full \d+ tool records/, `Full ${tools} tool records`],
  ],
  'web/public/skill.md': [
    [/inspect [\d,]+ production/, `inspect ${fmt} production`],
  ],
  'README.md': [
    [/\| Total content entries \| [\d,]+ \|/, `| Total content entries | ${total} |`],
    [/Keyword search across all [\d,]+ entries/, `Keyword search across all ${fmt} entries`],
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

// mcp.json: structured catalogue + prose description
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
    if (typeof tool.description === 'string' && /Search [\d,]+ curated/.test(tool.description)) {
      const next = tool.description.replace(/Search [\d,]+ curated/, `Search ${fmt} curated`);
      if (next !== tool.description) {
        tool.description = next;
        changed = true;
      }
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
{
  const file = 'data/enrichment-report.json';
  const report = JSON.parse(await fs.readFile(file, 'utf8'));
  const listed = Array.isArray(report.entries) ? report.entries.length : 0;
  const accounted = listed + (Number(report.done) || 0);
  if (report.total_entries !== total) {
    reportProblems.push(`${file}: total_entries = ${report.total_entries}, expected ${total}`);
  }
  if (accounted !== total) {
    reportProblems.push(`${file}: entries (${listed}) + done (${report.done}) = ${accounted}, expected ${total} — entries are missing`);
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
    console.error(`${reportProblems.length} stale generated-report count(s) — rebuild with \`pnpm run report:enrichment\`:`);
    for (const p of reportProblems) console.error(`- ${p}`);
    process.exit(1);
  }
  process.exit(0);
}

const allProblems = [...problems, ...reportProblems];
console.error(`Count check failed (${allProblems.length}) — run \`pnpm run check:counts --fix\` for hand-maintained files, or \`pnpm run report:enrichment\` for data/enrichment-report.json:`);
for (const p of allProblems) console.error(`- ${p}`);
process.exit(1);
