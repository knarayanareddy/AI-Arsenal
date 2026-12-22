#!/usr/bin/env node
/**
 * Regenerate every tracked generated output and fail if a real change appears.
 *
 * Covers the data layer, content registries/indexes, README stats, feed.xml,
 * the content-debt and generated-prose reports, and the count data embedded in
 * web/public/og-image.png (needs web/dist/sitemap.xml, so build the web app
 * first). Volatile fields (timestamps, quality scores, nav-table dates) are
 * ignored so the check only reports real drift.
 *
 * The script restores every file it touched, so it is safe to run locally and
 * leaves the working tree unchanged.
 *
 * Usage: node scripts/check-generated-fresh.js
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { glob } from 'glob';
import { readOgImageCounts, readOgImageCountData } from './generate-og-image.js';
import { PUBLIC_DATA_FILES, AUXILIARY_DATA_FILES } from './utils/collections.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

const GENERATORS = [
  ['scripts/generate-data.js'],
  ['scripts/generate-toc.js'],
  ['scripts/generate-context.js'],
  ['scripts/generate-stats.js'],
  ['scripts/generate-readme-stats.js'],
  ['scripts/generate-search-index.js'],
  ['scripts/generate-tool-facet-guides.js'],
  ['scripts/generate-tools-by-job-tables.js'],
  ['scripts/generate-rss.js'],
  ['scripts/generate-changelog.js'],
  ['scripts/check-stale.js'],
  ['scripts/enrichment-report.js'],
  ['scripts/check-migration-progress.js'],
  ['scripts/check-projects-migration-progress.js'],
  ['scripts/check-research-migration-progress.js'],
  ['scripts/check-tips-migration-progress.js'],
  ['scripts/check-build-examples-migration-progress.js'],
  ['scripts/check-architectures-migration-progress.js'],
  ['scripts/check-observability-migration-progress.js'],
  ['scripts/check-community-migration-progress.js'],
  ['scripts/check-benchmarks-migration-progress.js'],
  ['scripts/check-trending-migration-progress.js'],
  ['scripts/report-content-debt.js', '--out', 'docs/reports/content-debt-report.md'],
  ['scripts/audit-generated-prose.js', '--out', 'docs/generated-prose-audit.md'],
];

const SNAPSHOT_PATTERNS = [
  'CHANGELOG.md',
  'CONTEXT.md',
  'README.md',
  'docs/reports/content-debt-report.md',
  'docs/generated-prose-audit.md',
  'web/public/feed.xml',
  'data/*.json',
  'content/**/_index.md',
  'content/**/_registry.md',
  'content/tools/by-cost/*.md',
  'content/tools/by-stack/*.md',
  'content/tools/by-job/*.md',
];

const VOLATILE_JSON_KEYS = new Set(['generated_at', 'updated_at', 'quality_score', 'quality_grade']);

function stripVolatileFields(value) {
  if (Array.isArray(value)) return value.map(stripVolatileFields);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [key, nested] of Object.entries(value)) {
      if (VOLATILE_JSON_KEYS.has(key)) continue;
      out[key] = stripVolatileFields(nested);
    }
    return out;
  }
  return value;
}

export function normalizeGeneratedContent(relPath, text) {
  if (relPath.startsWith('data/') && relPath.endsWith('.json')) {
    try {
      return JSON.stringify(stripVolatileFields(JSON.parse(text)));
    } catch {
      return text;
    }
  }
  if (relPath === 'web/public/feed.xml') {
    return text.replace(/<lastBuildDate>[^<]*<\/lastBuildDate>/, '<lastBuildDate><stamp></lastBuildDate>');
  }
  if (relPath === 'CHANGELOG.md') {
    // The generator rebuilds dated month sections from the local git history,
    // so their content depends on clone depth and on the current month. Keep
    // only the header and [Unreleased] block, which are deterministic.
    const kept = [];
    let skip = false;
    for (const line of text.split('\n')) {
      if (/^## \[\d{4}-\d{2}\]/.test(line)) skip = true;
      else if (/^## \[/.test(line)) skip = false;
      if (!skip) kept.push(line);
    }
    return kept.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd();
  }
  // Markdown outputs: the CONTEXT.md header stamp and the "Last Updated"
  // column in generated navigation tables both use the current date.
  return text
    .replace(/^Generated: [^|]*\|/m, 'Generated: <stamp> |')
    .replace(/\| (\d+) entries \| \d{4}-\d{2}-\d{2} \|/g, '| $1 entries | <date> |');
}

async function snapshotFiles() {
  const paths = new Set();
  for (const pattern of SNAPSHOT_PATTERNS) {
    for (const file of await glob(pattern, { nodir: true, posix: true })) {
      paths.add(file);
    }
  }
  const snapshot = new Map();
  for (const file of paths) {
    const full = path.join(root, file);
    snapshot.set(file, fs.existsSync(full) ? fs.readFileSync(full) : null);
  }
  return snapshot;
}

/** Compare the embedded OG counts with the current data. Needs the web build. */
export function checkOgImageCounts(repoRoot = root) {
  const pngPath = path.join(repoRoot, 'web', 'public', 'og-image.png');
  const stored = readOgImageCountData(fs.readFileSync(pngPath));
  if (!stored) {
    return {
      ok: false,
      message: 'web/public/og-image.png has no embedded counts; regenerate it with pnpm run generate:og-image',
    };
  }
  const expected = readOgImageCounts(repoRoot);
  const diffs = [];
  for (const key of ['entries', 'pages', 'schemas']) {
    if (stored[key] !== expected[key]) {
      diffs.push(`${key}: image has ${stored[key]}, current data has ${expected[key]}`);
    }
  }
  return { ok: diffs.length === 0, expected, stored, diffs };
}

/** Verify the data-release directory built from data/* is in sync. */
export function checkReleaseData(repoRoot = root) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-arsenal-release-'));
  const problems = [];
  try {
    execFileSync(process.execPath, ['scripts/prepare-data-release.js', `--out=${tmp}`], {
      cwd: repoRoot,
      stdio: 'pipe',
    });
    for (const file of [...PUBLIC_DATA_FILES, ...AUXILIARY_DATA_FILES]) {
      const source = path.join(repoRoot, 'data', file);
      if (!fs.existsSync(source)) continue;
      const copy = path.join(tmp, file);
      if (!fs.existsSync(copy)) {
        problems.push(`${file}: missing from the release output`);
      } else if (!fs.readFileSync(copy).equals(fs.readFileSync(source))) {
        problems.push(`${file}: release copy differs from data/${file}`);
      }
    }
    for (const file of ['README.md', '.nojekyll']) {
      if (!fs.existsSync(path.join(tmp, file))) problems.push(`${file}: missing from the release output`);
    }
    const readmePath = path.join(tmp, 'README.md');
    if (fs.existsSync(readmePath)) {
      const readme = fs.readFileSync(readmePath, 'utf8');
      if (!readme.includes('# AI Arsenal Data Release')) {
        problems.push('README.md: missing release header');
      }
    }
    return { ok: problems.length === 0, problems };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

/** Compare the built copies under web/dist with their sources in web/public. */
export function checkDistCopies(repoRoot = root) {
  const publicDir = path.join(repoRoot, 'web', 'public');
  const distDir = path.join(repoRoot, 'web', 'dist');
  if (!fs.existsSync(publicDir) || !fs.existsSync(distDir)) return [];
  const problems = [];
  for (const file of fs.readdirSync(publicDir)) {
    const source = path.join(publicDir, file);
    if (!fs.statSync(source).isFile()) continue;
    const copy = path.join(distDir, file);
    if (!fs.existsSync(copy)) {
      problems.push(`web/dist/${file}: missing built copy of web/public/${file}`);
    } else if (!fs.readFileSync(copy).equals(fs.readFileSync(source))) {
      problems.push(`web/dist/${file}: differs from web/public/${file}; rebuild the web app`);
    }
  }
  return problems;
}

async function main() {
  process.chdir(root);
  const before = await snapshotFiles();
  const stale = [];
  const generatorErrors = [];

  // Regenerate the feed as of its last build date. Its "recent additions"
  // window is 30 days, so using today's date would drop items over time and
  // report false drift.
  const originalFeed = before.get('web/public/feed.xml')?.toString('utf8') ?? '';
  const feedStamp = originalFeed.match(/<lastBuildDate>([^<]*)<\/lastBuildDate>/)?.[1];
  const feedNow = feedStamp && !Number.isNaN(Date.parse(feedStamp)) ? new Date(feedStamp).toISOString() : null;
  const feedArgs = feedNow ? ['--now', feedNow] : [];
  const pinnedTimestamp = (relPath) => {
    try {
      const stamp = JSON.parse(before.get(relPath)?.toString('utf8') ?? '{}')?.generated_at;
      if (stamp && !Number.isNaN(Date.parse(stamp))) return ['--now', new Date(stamp).toISOString()];
    } catch {
      // Fall back to the generator's current time.
    }
    return [];
  };
  const nowArgsFor = (script) => {
    if (script === 'scripts/generate-rss.js') return feedArgs;
    if (script === 'scripts/check-stale.js') return pinnedTimestamp('data/stale-report.json');
    if (script === 'scripts/enrichment-report.js') return pinnedTimestamp('data/enrichment-report.json');
    return [];
  };

  try {
    for (const [script, ...args] of GENERATORS) {
      const runArgs = [...args, ...nowArgsFor(script)];
      try {
        execFileSync(process.execPath, [script, ...runArgs], { cwd: root, stdio: 'pipe' });
      } catch (error) {
        generatorErrors.push(`${script}: ${String(error.stderr || error.message).trim()}`);
      }
    }

    const after = new Set(before.keys());
    for (const pattern of SNAPSHOT_PATTERNS) {
      for (const file of await glob(pattern, { nodir: true, posix: true })) after.add(file);
    }
    for (const file of [...after].sort()) {
      const full = path.join(root, file);
      const current = fs.existsSync(full) ? fs.readFileSync(full) : null;
      const original = before.get(file) ?? null;
      if (current === null && original === null) continue;
      if (current === null || original === null) {
        stale.push(`${file} (${original === null ? 'created' : 'deleted'} by generator)`);
        continue;
      }
      const newText = normalizeGeneratedContent(file, current.toString('utf8'));
      const oldText = normalizeGeneratedContent(file, original.toString('utf8'));
      if (newText !== oldText) stale.push(file);
    }
  } finally {
    for (const [file, original] of before) {
      const full = path.join(root, file);
      if (original === null) {
        if (fs.existsSync(full)) fs.unlinkSync(full);
      } else {
        fs.writeFileSync(full, original);
      }
    }
    // Delete files the generators created during the check.
    for (const pattern of SNAPSHOT_PATTERNS) {
      for (const file of await glob(pattern, { nodir: true, posix: true })) {
        if (before.has(file)) continue;
        const full = path.join(root, file);
        if (fs.existsSync(full)) fs.unlinkSync(full);
      }
    }
  }

  if (generatorErrors.length > 0) {
    for (const message of generatorErrors) console.error(`::error::Generator failed: ${message}`);
    process.exit(1);
  }

  let og;
  try {
    og = checkOgImageCounts(root);
  } catch (error) {
    console.error(`::error::OG image count check failed: ${error.message}`);
    process.exit(1);
  }

  let release;
  try {
    release = checkReleaseData(root);
  } catch (error) {
    console.error(`::error::Release data check failed: ${error.message}`);
    process.exit(1);
  }

  const distProblems = checkDistCopies(root);

  if (stale.length === 0 && og.ok && release.ok && distProblems.length === 0) {
    console.log(
      'Generated outputs are fresh: data layer, registries, README stats, feed.xml, changelog, migration reports, reports, release data, web/dist copies, and OG image counts.'
    );
    return;
  }

  for (const file of stale) console.error(`::error::Stale generated output: ${file}`);
  if (!og.ok) {
    if (og.diffs) {
      for (const diff of og.diffs) console.error(`::error::Stale OG image counts: ${diff}`);
    } else {
      console.error(`::error::${og.message}`);
    }
  }
  for (const problem of release.problems) console.error(`::error::Stale release data: ${problem}`);
  for (const problem of distProblems) console.error(`::error::Stale web build output: ${problem}`);
  if (stale.length > 0) {
    console.error(
      'Regenerate with: pnpm run generate:all && node scripts/generate-changelog.js && pnpm run check:stale && pnpm run report:enrichment && pnpm run migration:progress && pnpm run migration:projects:progress && pnpm run migration:research:progress && pnpm run migration:tips:progress && pnpm run migration:build-examples:progress && pnpm run migration:architectures:progress && pnpm run migration:observability:progress && pnpm run migration:community:progress && pnpm run migration:benchmarks:progress && pnpm run migration:trending:progress && node scripts/report-content-debt.js --out docs/reports/content-debt-report.md && node scripts/audit-generated-prose.js --out docs/generated-prose-audit.md'
    );
  }
  console.error('If the OG image counts or web/dist copies are stale, also rebuild web and run: pnpm run generate:og-image');
  process.exit(1);
}

const entrypoint = process.argv[1] ? path.resolve(process.argv[1]) : null;
if (entrypoint && fileURLToPath(import.meta.url) === entrypoint) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
