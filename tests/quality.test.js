import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeQuality,
  gradeFor,
  freshnessScore,
  completenessScore,
} from '../scripts/lib/quality.js';

const TODAY = new Date('2026-12-14T00:00:00Z');
const daysAgo = (n) => new Date(TODAY.getTime() - n * 86400000).toISOString().slice(0, 10);

test('grade bands: A ≥90 · B ≥80 · C ≥70 · D ≥55 · F <55', () => {
  assert.equal(gradeFor(100), 'A');
  assert.equal(gradeFor(90), 'A');
  assert.equal(gradeFor(89), 'B');
  assert.equal(gradeFor(80), 'B');
  assert.equal(gradeFor(79), 'C');
  assert.equal(gradeFor(70), 'C');
  assert.equal(gradeFor(69), 'D');
  assert.equal(gradeFor(55), 'D');
  assert.equal(gradeFor(54), 'F');
  assert.equal(gradeFor(0), 'F');
});

test('freshness buckets: ≤30/≤60/≤90/≤180/older/never', () => {
  assert.equal(freshnessScore(daysAgo(10), TODAY), 100);
  assert.equal(freshnessScore(daysAgo(45), TODAY), 80);
  assert.equal(freshnessScore(daysAgo(75), TODAY), 60);
  assert.equal(freshnessScore(daysAgo(120), TODAY), 30);
  assert.equal(freshnessScore(daysAgo(400), TODAY), 10);
  assert.equal(freshnessScore(undefined, TODAY), 0);
  assert.equal(freshnessScore('not-a-date', TODAY), 0);
});

test('completeness counts non-empty required fields; empty arrays miss', () => {
  const required = ['id', 'name', 'tags', 'verdict'];
  assert.equal(completenessScore({ id: 'a', name: 'A', tags: ['x'], verdict: 'recommended' }, required), 100);
  assert.equal(completenessScore({ id: 'a', name: 'A', tags: [], verdict: 'recommended' }, required), 75);
  assert.equal(completenessScore({}, required), 0);
  assert.equal(completenessScore({ id: 'a' }, null), 100); // no schema → no penalty
});

test('perfect entry grades A; the score is the documented weighted sum', () => {
  const entry = {
    id: 'x',
    name: 'X',
    url: 'https://example.com',
    github_url: 'https://github.com/x/x',
    last_reviewed: daysAgo(5),
  };
  const q = computeQuality(entry, { required: ['id', 'name', 'url'], today: TODAY, brokenPaths: new Set() });
  // completeness 100·0.4 + freshness 100·0.35 + links 100·0.25 = 100
  assert.equal(q.quality_score, 100);
  assert.equal(q.quality_grade, 'A');
});

test('never-reviewed, linkless entry lands low but not below F floor logic', () => {
  const q = computeQuality(
    { id: 'x' },
    { required: ['id', 'name', 'url'], today: TODAY, brokenPaths: new Set() }
  );
  // completeness 33·0.4 + freshness 0 + links 25·0.25 = 19.4 → F
  assert.equal(q.quality_grade, 'F');
  assert.ok(q.quality_score < 55);
});

test('a hard-broken link subtracts the25-point links bonus', () => {
  const base = {
    id: 'x',
    name: 'X',
    url: 'https://example.com',
    last_reviewed: daysAgo(5),
  };
  const ok = computeQuality(base, {
    required: ['id', 'name', 'url'],
    today: TODAY,
    brokenPaths: new Set(),
    contentPath: 'content/tools/x.md',
  });
  const broken = computeQuality(base, {
    required: ['id', 'name', 'url'],
    today: TODAY,
    brokenPaths: new Set(['content/tools/x.md']),
    contentPath: 'content/tools/x.md',
  });
  assert.equal(ok.quality_score - broken.quality_score, Math.round(0.25 * 25));
  assert.ok(broken.quality_score < ok.quality_score);
});
