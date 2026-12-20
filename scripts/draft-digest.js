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
import { COLLECTIONS } from './utils/collections.js';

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

// ---- per-vertical monthly counts (required digest sections) -------------
const monthlyCount = (file) =>
  itemsOf(readJson(file)).filter((i) => String(i.added_date || '').startsWith(monthPrefix)).length;
const addedPapers = monthlyCount('papers.json');
const addedArchitectures = monthlyCount('architectures.json');
const addedCommunity = monthlyCount('community.json') + monthlyCount('people.json');

// ---- trending leader ---------------------------------------------------
const topProjects = [...itemsOf(projects)]
  .sort((a, b) => (b.trending_score ?? 0) - (a.trending_score ?? 0))
  .slice(0, 5);
const leader = topProjects[0];

// ---- tools added this month -------------------------------------------
const newTools = itemsOf(tools)
  .filter((i) => String(i.added_date || '').startsWith(monthPrefix))
  .slice(0, 5);

// NOTE: no existsSync(outFile) guard here — CodeQL's js/file-system-race
// (CWE-367) treats any check that dominates a later writeFileSync(outFile)
// as a TOCTOU window. The write itself is the guard: O_EXCL via flag 'wx'
// (see below) fails with EEXIST when the digest already exists, printing
// the same "already exists — pass --force" message without the race.
const outFile = path.join('content', 'digests', period, 'digest.md');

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
  `Catalogue total: ${stats.entries?.total ?? '—'} entries across ${COLLECTIONS.length} collections`,
];

const summary =
  `${period} digest: ${addedTotal} new ${addedTotal === 1 ? 'entry' : 'entries'}` +
  (addedTotal > 0 ? ` (${addedBreakdown})` : '') +
  (leader ? `, trending leader ${leader.name || leader.id}` : '') +
  (enrichment ? `, enrichment ${enrichment.done} done / ${enrichment.queue} queued` : '') +
  `. Catalogue total ${stats.entries?.total ?? '—'} entries.`;
// Schema: summary 20–500 chars.
const summaryField = summary.length > 500 ? `${summary.slice(0, 497)}...` : summary;

const q = (s) => `"${String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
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
  yamlList(['trending', 'new-arrival']),
  ...(topProjects.length
    ? ['top_projects:', yamlList(topProjects.map((p) => p.id))]
    : []),
  ...(newTools.length ? ['top_tools:', yamlList(newTools.map((t) => t.id))] : []),
  'added_by: "maintainer"',
  '---',
  '',
].join('\n');

const none = (what) => `No ${what} added this month.`;
const body = [
  `## TL;DR`,
  '',
  `${period} at a glance:`,
  '',
  ...highlights.map((h) => `- ${h}`),
  '',
  '## Top Projects',
  '',
  ...(topProjects.length
    ? topProjects.map((p, i) => `${i + 1}. **${p.name || p.id}** — trending ${p.trending_score ?? 0}/100`)
    : ['_No trending scores available yet._']),
  '',
  '## Top Tools',
  '',
  ...(newTools.length
    ? newTools.map((t) => `- **${t.name || t.id}** — ${t.description ?? ''}`)
    : [none('new tools')]),
  '',
  '## Research Highlights',
  '',
  addedPapers > 0
    ? `- ${addedPapers} new paper ${addedPapers === 1 ? 'entry' : 'entries'} added this month.`
    : none('new papers'),
  '',
  '## Architecture Notes',
  '',
  addedArchitectures > 0
    ? `- ${addedArchitectures} new architecture ${addedArchitectures === 1 ? 'entry' : 'entries'} added this month.`
    : none('new architecture entries'),
  '',
  '## Community Signals',
  '',
  addedCommunity > 0
    ? `- ${addedCommunity} new community or people ${addedCommunity === 1 ? 'entry' : 'entries'} added this month.`
    : none('new community or people entries'),
  '',
  '## What to Watch Next Month',
  '',
  leader
    ? `- Whether **${leader.name || leader.id}** holds its trending lead (${leader.trending_score ?? 0}/100 at publication).`
    : '- Trending scores recalculate weekly; no leader at publication.',
  enrichment && enrichment.queue > 0
    ? `- The enrichment queue (${enrichment.queue} entries) — close it out for fresher review stamps.`
    : '- Enrichment queue fully reviewed.',
  '',
  '---',
  `_Generated by \`pnpm run digest\` on ${today} from the data layer; numbers are computed, prose is editorial._`,
  '',
].join('\n');

// Monthly section navigation file — generate-toc only REFRESHES existing
// _index.md files, so the digest writer creates it (same shape as the
// 2026-07 section).
const indexFile = path.join('content', 'digests', period, '_index.md');
const indexContent = [
  `# ${period.replace('-', ' ')}`,
  '',
  `> Navigation file for the ${period.replace('-', ' ')} section. This file is auto-generated and is not a content entry.`,
  '',
  '## Quick Navigation',
  '',
  '| Sub-section | Count | Last Updated |',
  '|---|---:|---|',
  '| _No sub-sections_ | 0 entries | — |',
  '',
  '## Recently Added',
  '',
  `- [AI Arsenal Digest — ${period}](./digest.md)`,
  '',
  '## Most Popular',
  '',
  '_No star-tracked entries yet._',
  '',
  '## Browse All',
  '',
  `- [AI Arsenal Digest — ${period}](./digest.md) — ${summaryField}`,
  '',
].join('\n');

fs.mkdirSync(path.dirname(outFile), { recursive: true });
// Without --force the digest is created atomically (O_EXCL): if another
// process (or a previous run racing this one) created it first, we keep
// their file instead of clobbering. With --force, overwrite is intended.
if (force) {
  fs.writeFileSync(outFile, frontmatter + body);
} else {
  try {
    fs.writeFileSync(outFile, frontmatter + body, { flag: 'wx' });
  } catch (err) {
    if (err.code === 'EEXIST') {
      console.log(`[digest] ${outFile} already exists — leaving it (pass --force to regenerate).`);
      process.exit(0);
    }
    throw err;
  }
}
// Create-if-absent atomically (O_EXCL via flag 'wx') — no existsSync check
// then write, so there is no TOCTOU window for CodeQL's race detector and
// an editorialized _index.md can never be clobbered.
try {
  fs.writeFileSync(indexFile, indexContent, { flag: 'wx' });
} catch (err) {
  if (err.code !== 'EEXIST') throw err;
}
console.log(`[digest] wrote ${outFile} + _index.md (${addedTotal} new entries this month, ${highlights.length} highlights)`);
