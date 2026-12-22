#!/usr/bin/env node
// Enrichment review queue.
//
// `enrichment_status` records editorial confidence per entry (draft /
// reviewed / verified — see docs/provenance.md), but nothing tracked the
// backlog: 846 entries sat in `draft` and 136 carried no status at all with
// no queue to work through (review M3: enrichment_status review automation).
//
// This script only MEASURES. It never edits content and never flips a
// status — that would turn a backlog into a green dashboard. It writes
// data/enrichment-report.json (a prioritised queue) and prints a summary;
// scripts/create-enrichment-issue.js files the queue as a tracking issue,
// and the monthly workflow runs both.
//
// Priority, highest first:
//   p0  missing or invalid enrichment_status
//   p1  draft AND last_reviewed older than the threshold (or missing)
//   p2  reviewed/verified AND last_reviewed older than the threshold
//   p3  draft, still fresh — awaiting first review
// Entries that are reviewed/verified AND fresh are done and stay out of
// the queue entirely.
import fs from 'node:fs/promises';
import path from 'node:path';
import chalk from 'chalk';
import { loadEntries } from './utils/entries.js';

export const DEFAULT_THRESHOLD_DAYS = 180;
const VALID_STATUSES = new Set(['draft', 'reviewed', 'verified']);

function ageDays(dateString, now) {
  if (!dateString) return null;
  const time = Date.parse(String(dateString));
  if (Number.isNaN(time)) return null;
  return Math.floor((now.getTime() - time) / 86_400_000);
}

/**
 * Classify entries into the enrichment queue.
 * @param {Array<{type: string, file: string, data: Record<string, any>}>} entries
 * @param {{ now?: Date, thresholdDays?: number }} opts
 */
export function classifyEntries(entries, { now = new Date(), thresholdDays = DEFAULT_THRESHOLD_DAYS } = {}) {
  const rows = [];
  let done = 0;
  for (const entry of entries) {
    const status = entry.data.enrichment_status;
    const statusValid = typeof status === 'string' && VALID_STATUSES.has(status);
    const age = ageDays(entry.data.last_reviewed ?? entry.data.added_date, now);
    const stale = age === null || age > thresholdDays;

    if (statusValid && status !== 'draft' && !stale) {
      done++;
      continue;
    }

    let priority;
    if (!statusValid) priority = 0;
    else if (status === 'draft' && stale) priority = 1;
    else if (stale) priority = 2; // reviewed/verified but stale → re-review
    else priority = 3; // draft, fresh → awaiting first review

    rows.push({
      priority: `p${priority}`,
      id: entry.data.id,
      type: entry.type,
      path: entry.file,
      enrichment_status: statusValid ? status : status == null ? '(missing)' : `(invalid: ${status})`,
      last_reviewed: entry.data.last_reviewed ?? null,
      age_days: age,
      stale,
    });
  }
  rows.sort(
    (a, b) =>
      Number(a.priority.slice(1)) - Number(b.priority.slice(1)) ||
      (b.age_days ?? Number.MAX_SAFE_INTEGER) - (a.age_days ?? Number.MAX_SAFE_INTEGER) ||
      String(a.id).localeCompare(String(b.id))
  );
  return { rows, done };
}

export function summarise(rows) {
  const byPriority = { p0: 0, p1: 0, p2: 0, p3: 0 };
  for (const row of rows) byPriority[row.priority]++;
  const byStatus = {};
  for (const row of rows) {
    byStatus[row.enrichment_status] = (byStatus[row.enrichment_status] || 0) + 1;
  }
  return { byPriority, byStatus, queue: rows.length };
}

async function main() {
  const thresholdArg = process.argv.find((arg) => arg.startsWith('--threshold='));
  const thresholdDays = Number(thresholdArg?.split('=')[1]) || DEFAULT_THRESHOLD_DAYS;
  const outArg = process.argv.find((arg) => arg.startsWith('--out='));
  const outFile = outArg?.split('=')[1] || 'data/enrichment-report.json';

  const entries = await loadEntries({ includeContent: false });
  // `--now` pins the age calculation so the freshness check can regenerate the
  // report as of its last generated_at timestamp.
  const nowIdx = process.argv.indexOf('--now');
  const parsedNow = nowIdx > -1 ? new Date(process.argv[nowIdx + 1]) : null;
  const now = parsedNow && !Number.isNaN(parsedNow.getTime()) ? parsedNow : new Date();
  const { rows, done } = classifyEntries(entries, { now, thresholdDays });
  const summary = summarise(rows);

  const report = {
    generated_at: now.toISOString(),
    threshold_days: thresholdDays,
    total_entries: entries.length,
    queue: summary.queue,
    done,
    by_priority: summary.byPriority,
    by_status: summary.byStatus,
    entries: rows,
  };
  await fs.mkdir(path.dirname(outFile), { recursive: true });
  await fs.writeFile(outFile, `${JSON.stringify(report, null, 2)}\n`);

  console.log(
    chalk.bold(`Enrichment review queue: ${summary.queue} entries need work (${done} are done)`)
  );
  console.log(
    `  p0 missing/invalid status: ${summary.byPriority.p0}  ` +
      `p1 draft+stale: ${summary.byPriority.p1}  ` +
      `p2 reviewed+stale: ${summary.byPriority.p2}  ` +
      `p3 draft awaiting first review: ${summary.byPriority.p3}`
  );
  console.log(`  wrote ${outFile}`);
}

if (process.argv[1] && import.meta.url === `file://${path.resolve(process.argv[1])}`) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
