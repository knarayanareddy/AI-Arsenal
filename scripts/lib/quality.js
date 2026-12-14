/**
 * Quality grades (end-to-end review P1: "schema completeness + freshness
 * + link health → data field + badge").
 *
 * Deterministic, mechanical, and documented in docs/editorial-rubric.md:
 *   score = 0.40·completeness + 0.35·freshness + 0.25·links
 *   grade = A ≥90 · B ≥80 · C ≥70 · D ≥55 · F <55
 *
 * - completeness: fraction of the collection schema's `required` fields
 *   that are present and non-empty on the entry.
 * - freshness: age of `last_reviewed` (≤30d 100 · ≤60d 80 · ≤90d 60 ·
 *   ≤180d 30 · older 10 · never reviewed 0).
 * - links: canonical link hygiene — primary URL recorded (50), plus a
 *   source/github URL (25), plus not flagged broken by the last stored
 *   link check (25). This is NOT a live crawl; the link-check report is
 *   partial (changed-files mode) and only ever *subtracts*.
 */

const GRADE_BANDS = [
  { min: 90, grade: 'A' },
  { min: 80, grade: 'B' },
  { min: 70, grade: 'C' },
  { min: 55, grade: 'D' },
  { min: 0, grade: 'F' },
];

function freshnessScore(lastReviewed, today) {
  if (!lastReviewed) return 0;
  const then = Date.parse(lastReviewed);
  if (Number.isNaN(then)) return 0;
  const days = Math.floor((today.getTime() - then) / 86400000);
  if (days <= 30) return 100;
  if (days <= 60) return 80;
  if (days <= 90) return 60;
  if (days <= 180) return 30;
  return 10;
}

function completenessScore(entry, required) {
  if (!required || required.length === 0) return 100;
  const present = required.filter((f) => {
    const v = entry[f];
    if (v === undefined || v === null || v === '') return false;
    if (Array.isArray(v) && v.length === 0) return false;
    return true;
  });
  return Math.round((present.length / required.length) * 100);
}

function linksScore(entry, brokenPaths, contentPath) {
  let score = 0;
  const primary = entry.url || entry.github_url || entry.source_url || entry.paper_url;
  if (primary) score += 50;
  if (entry.github_url || entry.source_url || entry.paper_url) score += 25;
  const flaggedBroken =
    Boolean(contentPath) &&
    brokenPaths != null &&
    typeof brokenPaths.has === 'function' &&
    brokenPaths.has(contentPath);
  if (!flaggedBroken) score += 25;
  return score;
}

function gradeFor(score) {
  return GRADE_BANDS.find((b) => score >= b.min).grade;
}

/**
 * @param {object} entry          data-file entry
 * @param {object} opts
 * @param {string[]} opts.required  schema `required` list for the collection
 * @param {Date} opts.today         reference date (injectable for tests)
 * @param {Set<string>} opts.brokenPaths  content paths with hard-broken links
 * @param {string} [opts.contentPath] entry's content file (for brokenPaths)
 * @returns {{quality_grade: string, quality_score: number}}
 */
function computeQuality(entry, { required, today, brokenPaths, contentPath }) {
  const completeness = completenessScore(entry, required);
  const freshness = freshnessScore(entry.last_reviewed, today);
  const links = linksScore(entry, brokenPaths, contentPath);
  const score = Math.round(completeness * 0.4 + freshness * 0.35 + links * 0.25);
  return { quality_grade: gradeFor(score), quality_score: score };
}

export { computeQuality, gradeFor, freshnessScore, completenessScore, linksScore };
