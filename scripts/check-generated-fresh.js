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
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { glob } from 'glob';
import { readOgImageCounts, readOgImageCountData } from './generate-og-image.js';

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
  ['scripts/report-content-debt.js', '--out', 'docs/reports/content-debt-report.md'],
  ['scripts/audit-generated-prose.js', '--out', 'docs/generated-prose-audit.md'],
];

const SNAPSHOT_PATTERNS = [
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

async function main() {
  process.chdir(root);
  const before = await snapshotFiles();
  const stale = [];
  const generatorErrors = [];

  try {
    for (const [script, ...args] of GENERATORS) {
      try {
        execFileSync(process.execPath, [script, ...args], { cwd: root, stdio: 'pipe' });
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

  if (stale.length === 0 && og.ok) {
    console.log('Generated outputs are fresh: data layer, registries, README stats, feed.xml, reports, and OG image counts.');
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
  if (stale.length > 0) {
    console.error(
      'Regenerate with: pnpm run generate:all && node scripts/report-content-debt.js --out docs/reports/content-debt-report.md && node scripts/audit-generated-prose.js --out docs/generated-prose-audit.md'
    );
  }
  console.error('If the OG image counts are stale, also rebuild web and run: pnpm run generate:og-image');
  process.exit(1);
}

const entrypoint = process.argv[1] ? path.resolve(process.argv[1]) : null;
if (entrypoint && fileURLToPath(import.meta.url) === entrypoint) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
