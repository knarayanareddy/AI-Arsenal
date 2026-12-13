import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyEntries, summarise, DEFAULT_THRESHOLD_DAYS } from '../scripts/enrichment-report.js';
import { buildIssueBody, ISSUE_TITLE } from '../scripts/create-enrichment-issue.js';

const NOW = new Date('2026-12-13T00:00:00Z');
const entry = (id, data) => ({ type: 'tool', file: `content/tools/x/${id}.md`, data: { id, ...data } });

test('missing status ranks above draft+stale, which ranks above fresh drafts', () => {
  const { rows, done } = classifyEntries(
    [
      entry('fresh-draft', { enrichment_status: 'draft', last_reviewed: '2026-11-01' }),
      entry('stale-draft', { enrichment_status: 'draft', last_reviewed: '2025-01-01' }),
      entry('no-status', { last_reviewed: '2026-11-01' }),
      entry('stale-reviewed', { enrichment_status: 'reviewed', last_reviewed: '2024-06-01' }),
      entry('done', { enrichment_status: 'verified', last_reviewed: '2026-11-01' }),
      entry('done-reviewed', { enrichment_status: 'reviewed', last_reviewed: '2026-10-01' }),
    ],
    { now: NOW }
  );
  assert.deepEqual(
    rows.map((r) => [r.priority, r.id]),
    [
      ['p0', 'no-status'],
      ['p1', 'stale-draft'],
      ['p2', 'stale-reviewed'],
      ['p3', 'fresh-draft'],
    ],
    'fresh reviewed/verified entries stay out of the queue'
  );
  assert.equal(done, 2);
});

test('invalid status values are treated as p0, not silently accepted', () => {
  const { rows } = classifyEntries([entry('weird', { enrichment_status: 'golden' })], { now: NOW });
  assert.equal(rows[0].priority, 'p0');
  assert.match(rows[0].enrichment_status, /invalid/);
});

test('entries with no dates at all count as stale', () => {
  const { rows } = classifyEntries([entry('undated', { enrichment_status: 'reviewed' })], {
    now: NOW,
  });
  assert.equal(rows[0].priority, 'p2');
  assert.equal(rows[0].age_days, null);
});

test('threshold is configurable and age is measured in whole days', () => {
  const entries = [entry('edge', { enrichment_status: 'draft', last_reviewed: '2026-06-16' })]; // 180 days before NOW
  const atDefault = classifyEntries(entries, { now: NOW });
  assert.equal(atDefault.rows[0].stale, false, 'exactly 180d is not > 180d');
  const stricter = classifyEntries(entries, { now: NOW, thresholdDays: 30 });
  assert.equal(stricter.rows[0].stale, true);
  assert.equal(DEFAULT_THRESHOLD_DAYS, 180);
});

test('summarise counts every priority bucket', () => {
  const { rows } = classifyEntries(
    [
      entry('a', {}),
      entry('b', { enrichment_status: 'draft', last_reviewed: '2025-01-01' }),
      entry('c', { enrichment_status: 'draft', last_reviewed: '2026-11-01' }),
    ],
    { now: NOW }
  );
  const summary = summarise(rows);
  assert.deepEqual(summary.byPriority, { p0: 1, p1: 1, p2: 0, p3: 1 });
  assert.equal(summary.queue, 3);
});

test('issue body renders counts, priorities, and the head of the queue', () => {
  const report = {
    generated_at: NOW.toISOString(),
    threshold_days: 180,
    total_entries: 6,
    queue: 4,
    done: 2,
    by_priority: { p0: 1, p1: 1, p2: 1, p3: 1 },
    by_status: {},
    entries: [
      { priority: 'p0', id: 'no-status', type: 'tool', enrichment_status: '(missing)', last_reviewed: null, age_days: null },
      { priority: 'p1', id: 'stale-draft', type: 'project', enrichment_status: 'draft', last_reviewed: '2025-01-01', age_days: 680 },
    ],
  };
  const body = buildIssueBody(report);
  assert.match(body, /4 of 6 entries/);
  assert.match(body, /`no-status`/);
  assert.match(body, /`stale-draft`/);
  assert.ok(ISSUE_TITLE.length > 0);
});
