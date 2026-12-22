#!/usr/bin/env node
/**
 * Writes `quality_grade` / `quality_score` onto every entry in
 * data/<collection>.json (review P1: quality grades as a data field).
 * Runs as part of `npm run generate` so every generate path bakes it.
 *
 * Pure functions live in scripts/lib/quality.js and are unit-tested in
 * tests/quality.test.js; the grade bands are published in
 * docs/editorial-rubric.md.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { COLLECTIONS } from './utils/collections.js';
import { computeQuality } from './lib/quality.js';

const SCHEMA_DIR = 'schemas';

/** Content paths flagged hard-broken by the last stored link check. */
async function loadBrokenPaths() {
  const set = new Set();
  try {
    const raw = JSON.parse(await fs.readFile('data/link-check-report.json', 'utf8'));
    for (const link of raw.broken_links || []) {
      for (const f of link.files || []) set.add(f);
    }
  } catch {
    /* no report yet — factor never subtracts */
  }
  return set;
}

async function requiredFor(collection) {
  const map = {
    digests: 'digest.schema.json',
    tools: 'tool.schema.json',
    projects: 'project.schema.json',
    papers: 'research.schema.json',
    tips: 'tip.schema.json',
    guides: 'guide.schema.json',
    benchmarks: 'benchmark.schema.json',
    people: 'person.schema.json',
    architectures: 'architecture.schema.json',
    observability: 'observability.schema.json',
    community: 'community.schema.json',
    'build-examples': 'build-example.schema.json',
    trending: 'trend.schema.json',
  };
  const file = map[collection];
  if (!file) return null;
  try {
    const schema = JSON.parse(
      await fs.readFile(path.join(SCHEMA_DIR, file), 'utf8')
    );
    return Array.isArray(schema.required) ? schema.required : null;
  } catch {
    return null;
  }
}

// `--now` pins the freshness reference date so the freshness check can
// regenerate grades without time-based drift.
const nowIdx = process.argv.indexOf('--now');
const nowArg = nowIdx > -1 ? process.argv[nowIdx + 1] : process.env.QUALITY_NOW;
const parsedNow = nowArg ? new Date(nowArg) : null;
const today = parsedNow && !Number.isNaN(parsedNow.getTime()) ? parsedNow : new Date();
const brokenPaths = await loadBrokenPaths();
let updated = 0;

for (const collection of COLLECTIONS) {
  const file = `data/${collection.file}`;
  let data;
  try {
    data = JSON.parse(await fs.readFile(file, 'utf8'));
  } catch {
    continue;
  }
  const items = Array.isArray(data) ? data : data.items;
  if (!Array.isArray(items)) continue;

  const required = await requiredFor(collection.key);
  for (const entry of items) {
    const contentPath = entry.path || undefined;
    const { quality_grade, quality_score } = computeQuality(entry, {
      required,
      today,
      brokenPaths,
      contentPath,
    });
    entry.quality_grade = quality_grade;
    entry.quality_score = quality_score;
    updated += 1;
  }

  await fs.writeFile(file, JSON.stringify(data, null, 2) + '\n');
}

console.log(`[quality] graded ${updated} entries across data/*.json`);
