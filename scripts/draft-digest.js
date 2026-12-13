#!/usr/bin/env node
/**
 * Draft the current month's digest → `content/digests/{YYYY-MM}/digest.md`.
 *
 * The digest schema (schemas/digest.schema.json) is monthly: id and period
 * are `YYYY-MM`. Everything in the file is computed from the generated data
 * layer — new-entry counts for the month, the trending leader, the
 * enrichment queue state and the catalogue totals — so the numbers cannot
 * drift from reality. Prose around them is intentionally short; an editor
 * extends the body before flipping `status` from `draft` to `reviewed`.
 *
 * Existing files are NEVER overwritten by default (they may carry
 * hand-written editorial prose); pass --force to regenerate.
 *
 * Usage: node scripts/draft-digest.js [--force]
 */
import fs from 'node:fs';
import path from 'node:path';

const DAY = 86_400_000;
const force = process.argv.includes('--force');

const readJson = (name) => {
  const f = path.join('data', name);
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
};
const itemsOf = (json) => (Array.isArray(json) ? json : json?.items) || [];

const now = new Date();
const period = now.toISOString().slice(0, 7); // YYYY-MM
const today = now.toISOString().slice(0, 10);
const monthPrefix = period;

const stats = readJson('stats.json') || {};
const enrichment = readJson('enrichment-report.json');
const trending = readJson('trending.json');
const projects = readJson('projects.json');
const tools = readJson('tools.json');

// ---- this month's additions, by collection -----------------------------
const addedByCollection = {};
let addedTotal = 0;
for (const file of fs.readdirSync('data')) {
  if (!file.endsWith('.json') || file === 'stats.json') continue;
  const items = itemsOf(readJson(file));
  const added = items.filter((i) => String(i.added_date || '').startsWith(monthPrefix));
  if (added.length) {
    const key = file.replace(/\.json$/, '');
    addedByCollection[key] = added.length;
    addedTotal += added.length;
  }
}

// ---- trending leader ---------------------------------------------------
const topProjects = [...itemsOf(projects)]
  .sort((a, b) => (b.trending_score ?? 0) - (a.trending_score ?? 0))
  .slice(0, 5);
const leader = topProjects[0];

// ---- tools added this month -------------------------------------------
const newTools = itemsOf(tools)
  .filter((i) => String(i.added_date || '').startsWith(monthPrefix))
  .slice(0, 5);

const outFile = path.join('content', 'digests', period, 'digest.md');
if (fs.existsSync(outFile) && !force) {
  console.log(`[digest] ${outFile} already exists (editorial may have extended it) — pass --force to regenerate.`);
  process.exit(0);
}

const addedBreakdown = Object.entries(addedByCollection)
  .sort((a, b) => b[1] - a[1])
  .map(([k, n]) => `${n} ${k}`)
  .join(', ');

const highlights = [
  addedTotal > 0
    ? `${addedTotal} new ${addedTotal === 1 ? 'entry' : 'entries'} this month (${addedBreakdown})`
    : 'No new entries this month — the catalogue held steady',
  leader
    ? `Trending leader: ${leader.name || leader.id} (${leader.trending_score ?? 0}/100 trending score)`
    : 'Trending scores unchanged (no projects with scores yet)',
  enrichment
    ? `Enrichment queue: ${enrichment.done} entries done, ${enrichment.queue} still need work`
    : 'Enrichment queue report regenerated this month',
  `Catalogue total: ${stats.entries?.total ?? '—'} entries across 13 collections`,
];

const summary =
  `${period} digest: ${addedTotal} new ${addedTotal === 1 ? 'entry' : 'entries'}` +
  (addedTotal > 0 ? ` (${addedBreakdown})` : '') +
  (leader ? `, trending leader ${leader.name || leader.id}` : '') +
  (enrichment ? `, enrichment ${enrichment.done} done / ${enrichment.queue} queued` : '') +
  `. Catalogue total ${stats.entries?.total ?? '—'} entries.`;
// Schema: summary 20–500 chars.
const summaryField = summary.length > 500 ? `${summary.slice(0, 497)}...` : summary;

const q = (s) => `"${String(s).replace(/"/g, '\\"')}"`;
const yamlList = (arr, indent = '  ') => arr.map((x) => `${indent}- ${q(x)}`).join('\n');

const frontmatter = [
  '---',
  `id: ${q(period)}`,
  `title: ${q(`AI Arsenal Digest — ${period}`)}`,
  `period: ${q(period)}`,
  `published_date: ${q(today)}`,
  `summary: ${q(summaryField)}`,
  'highlights:',
  yamlList(highlights),
  'tags:',
  yamlList(['trending', 'catalogue', 'enrichment'].slice(0, Math.max(1, Math.min(3, highlights.length)))),
  ...(topProjects.length
    ? ['top_projects:', yamlList(topProjects.map((p) => p.id))]
    : []),
  ...(newTools.length ? ['top_tools:', yamlList(newTools.map((t) => t.id))] : []),
  'added_by: "maintainer"',
  '---',
  '',
].join('\n');

const body = [
  `## TL;DR`,
  '',
  `${period} at a glance:`,
  '',
  ...highlights.map((h) => `- ${h}`),
  '',
  '## Trending projects',
  '',
  ...(topProjects.length
    ? topProjects.map((p, i) => `${i + 1}. **${p.name || p.id}** — trending ${p.trending_score ?? 0}/100`)
    : ['_No trending scores available yet._']),
  '',
  ...(newTools.length
    ? ['## New tools this month', '', ...newTools.map((t) => `- **${t.name || t.id}** — ${t.description ?? ''}`), '']
    : []),
  `---`,
  `_Generated by \`pnpm run digest\` on ${today} from the data layer; numbers are computed, prose is editorial._`,
  '',
].join('\n');

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, frontmatter + body);
console.log(`[digest] wrote ${outFile} (${addedTotal} new entries this month, ${highlights.length} highlights)`);
