#!/usr/bin/env node
/**
 * Guard against hand-typed counts drifting from data/stats.json.
 *
 * The agent-facing descriptors (llms.txt, mcp.json, skill.md) and the README
 * stats table are maintained by hand and had silently gone stale at 1,254 /
 * 1,061 entries while the catalog grew past 1,300 (review finding: counts
 * disagree across README / llms.txt / mcp.json / skill.md / UI).
 *
 * Usage:
 *   node scripts/check-counts.js          # verify (exit 1 on drift) — runs in CI
 *   node scripts/check-counts.js --fix    # rewrite the stale numbers in place
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const fix = process.argv.includes('--fix');

const stats = JSON.parse(await fs.readFile('data/stats.json', 'utf8'));
const { total, projects, tools, papers, architectures, tips, guides, benchmarks, people } = stats.entries;
const fmt = total.toLocaleString('en-US');

/** Text rules: file -> [pattern, replacement] pairs. */
const textRules = {
  'web/public/llms.txt': [
    [/\*\*[\d,]+ Curated Entries\*\*/, `**${fmt} Curated Entries**`],
    [/\*\*Projects \(\d+\)\*\*/, `**Projects (${projects})**`],
    [/\*\*Tools \(\d+\)\*\*/, `**Tools (${tools})**`],
    [/Flexsearch-indexed [\d,]+ documents/, `Flexsearch-indexed ${fmt} documents`],
    [/Full \d+ project records/, `Full ${projects} project records`],
    [/Full \d+ tool records/, `Full ${tools} tool records`],
  ],
  'web/public/skill.md': [
    [/inspect [\d,]+ production/, `inspect ${fmt} production`],
  ],
  'README.md': [
    [/\| Total content entries \| [\d,]+ \|/, `| Total content entries | ${total} |`],
  ],
};

const problems = [];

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
  const expected = { total_entries: total, projects, tools, papers, architectures, tips, guides, benchmarks, people };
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

if (problems.length === 0) {
  console.log(`Count check passed: all published counts match data/stats.json (${fmt} entries).`);
  process.exit(0);
}

if (fix) {
  console.log(`Fixed ${problems.length} count mismatch(es):`);
  for (const p of problems) console.log(`- ${p}`);
  process.exit(0);
}

console.error(`Count check failed (${problems.length}) — run \`pnpm run check:counts --fix\`:`);
for (const p of problems) console.error(`- ${p}`);
process.exit(1);
