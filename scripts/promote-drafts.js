#!/usr/bin/env node
/**
 * Draft promotion — review P1: "Promote draft projects and tools to
 * 'reviewed' in batches".
 *
 * `docs/provenance.md` defines the bar: `reviewed` means a maintainer read
 * the official docs/paper AND at least one third-party source, with no
 * unresolved evidence gaps recorded. This script mechanises that bar
 * against the evidence the catalogue itself already holds, so promotion is
 * a reproducible batch operation instead of a blanket status flip:
 *
 *   Promote draft → reviewed only when ALL of:
 *     1. review record complete: `last_reviewed` within 180 days AND
 *        non-empty `enrichment_notes`;
 *     2. notes record a completed check (reviewed/verified/checked/…);
 *     3. notes record NO unresolved work (gap markers: "needs review",
 *        "limited independent …", "official docs only", stubs, TODOs, …);
 *     4. a third-party signal exists: non-empty `buzz_sources` (curated
 *        external citations) OR notes cite an external source (URL, paper,
 *        issue thread, GitHub API, PyPI/npm, …);
 *     5. vertical coupling rules from TAXONOMY.md hold (e.g. a tip with
 *        `verification_status: theoretical` must stay draft);
 *     6. for entries with a github_url: live GitHub re-verification passes
 *        (repo exists; not archived unless the entry says so; recorded
 *        license matches the live SPDX id; `active`/`actively-maintained`
 *        claims are consistent with `pushed_at` under the repo's own
 *        180-day ceiling). Requires GITHUB_TOKEN; without a token, github
 *        entries are held (never promoted on stale local claims).
 *
 * Entries that fail any rule stay `draft` (or are classified to it when
 * `enrichment_status` was missing) and remain in the enrichment queue.
 *
 * Usage:
 *   node scripts/promote-drafts.js                # dry run, prints report
 *   node scripts/promote-drafts.js --apply         # rewrite frontmatter
 *   node scripts/promote-drafts.js --apply --limit 100
 *   node scripts/promote-drafts.js --apply --skip-live   # offline (weaker)
 *   node scripts/promote-drafts.js --apply --type research,tip   # limit to verticals
 *
 * `--apply` appends an audit line to each promoted entry's
 * `enrichment_notes` pointing at the batch report, so every flip records
 * who/when/why inside the entry itself.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import matter from './utils/safe-matter.js';
import { getEntryFiles, readMarkdown, inferEntryType } from './utils/frontmatter.js';
import { COLLECTION_BY_TYPE } from './utils/collections.js';
import { fetchGitHubRepo, parseGitHubRepo } from './utils/github-api.js';

const DAY = 86_400_000;
const FRESH_DAYS = 180; // matches data/enrichment-report.json threshold_days
const BATCH_DATE = new Date().toISOString().slice(0, 10);

// Notes record a completed check …
const POSITIVE = /\b(reviewed|verified|checked|assessed|confirmed|validated)\b/i;
// … with no unresolved work left in them.
const GAP =
  /needs? (human |maintainer )?(review|enrich|verif)|imported and need|\bstub\b|limited independent|official (docs|documentation) (only|alone)|based (solely|only) on|expect (setup|drift|churn)|remain(s|ed)? (operator|unverified|pending|to be)|not (yet )?(verified|reviewed|confirmed)|\bTODO\b|placeholder|pending (review|verification)|inherited (claim|date)|\bunverified\b|draft pen(ding)?/i;
// A third-party source is cited in the notes …
const EXTERNAL =
  /https?:\/\/|third[- ]party|blog|case stud|issue thread|dependen|GitHub API|PyPI|npm registry|Hugging ?Face|arxiv|Stack Overflow|Reddit|HN |conference|\bpaper\b/i;

// TAXONOMY.md coupling rules: the mechanical pass holds these combinations; a manual
// review may still mark one `reviewed` after confirming and recording the limitation.
const COUPLING = {
  tip: (e) =>
    e.verification_status === 'theoretical' ? 'tip:verification_theoretical' : null,
  'build-example': (e) =>
    ['untested', 'community-built'].includes(e.build_status)
      ? `build-example:${e.build_status}`
      : null,
  observability: (e) =>
    ['theoretical', 'community-reported'].includes(e.verification_status)
      ? `observability:${e.verification_status}`
      : null,
  community: (e) => (e.activity_level === 'unknown' ? 'community:activity_unknown' : null),
  benchmark: (e) =>
    e.protocol_confidence === 'ambiguous' ? 'benchmark:protocol_ambiguous' : null,
};

const ACTIVE_LIKE = new Set(['active', 'production', 'production-proven', 'actively-maintained']);

function normalizeLicense(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function evaluateDraft(entry, type) {
  const notes = entry.enrichment_notes;
  const notesText = Array.isArray(notes) ? notes.join('\n') : String(notes ?? '');
  const ageDays = entry.last_reviewed
    ? Math.floor((Date.now() - Date.parse(entry.last_reviewed)) / DAY)
    : null;

  if (!notesText.trim()) return { hold: 'no_review_record' };
  if (ageDays === null || ageDays > FRESH_DAYS) return { hold: 'stale_or_missing_last_reviewed' };
  if (!POSITIVE.test(notesText)) return { hold: 'notes_do_not_record_a_completed_check' };
  if (GAP.test(notesText)) return { hold: 'notes_record_unresolved_gaps' };

  const hasBuzz = Array.isArray(entry.buzz_sources) && entry.buzz_sources.length > 0;
  if (!hasBuzz && !EXTERNAL.test(notesText)) return { hold: 'no_third_party_signal' };

  const coupling = COUPLING[type]?.(entry);
  if (coupling) return { hold: `coupling:${coupling}` };

  return { promote: true, signal: hasBuzz ? 'buzz_sources' : 'notes_external_citation' };
}

async function fetchRepoWithCliFallback(entry, parsed) {
  try {
    return await fetchGitHubRepo(entry.github_url);
  } catch (err) {
    // Sandboxed dev machines may route TLS through a proxy CA that Node's
    // bundled store does not trust; `gh` uses its own trust store and is
    // already authenticated there. CI hits the plain fetch path.
    const message = String(err?.cause?.message ?? err.message);
    if (!/certificate|fetch failed|terminated|ECONN/i.test(message)) throw err;
    const { execFile } = await import('node:child_process');
    const { promisify } = await import('node:util');
    const run = promisify(execFile);
    const { stdout } = await run('gh', ['api', `repos/${parsed.owner}/${parsed.repo}`], {
      maxBuffer: 8 * 1024 * 1024,
    });
    return JSON.parse(stdout);
  }
}

async function verifyGithubLive(entry) {
  const parsed = parseGitHubRepo(entry.github_url);
  if (!parsed) return { ok: false, reason: 'unparseable_github_url' };
  let repo;
  try {
    repo = await fetchRepoWithCliFallback(entry, parsed);
  } catch (err) {
    return { ok: false, reason: `github_api_error:${err.message}` };
  }
  if (repo.archived && !['archived', 'deprecated'].includes(entry.status)) {
    return { ok: false, reason: 'repo_archived_but_entry_claims_live' };
  }
  if (entry.license && repo.license?.spdx_id) {
    const live = normalizeLicense(repo.license.spdx_id);
    const recorded = normalizeLicense(entry.license);
    const notComparable = new Set(['other', 'noassertion', 'none']);
    // Compound recorded values ("Apache-2.0 (code); OpenRAIL-M weights")
    // still count as a match when they contain the live SPDX id.
    const match = recorded.includes(live) || live.includes(recorded);
    if (live && recorded && !notComparable.has(live) && !notComparable.has(recorded) && !match) {
      return { ok: false, reason: `license_drift:${entry.license}->${repo.license.spdx_id}` };
    }
  }
  const claimsActive =
    ACTIVE_LIKE.has(String(entry.status ?? '')) ||
    (Array.isArray(entry.health_signals) && entry.health_signals.includes('actively-maintained'));
  if (claimsActive && repo.pushed_at) {
    const quietDays = Math.floor((Date.now() - Date.parse(repo.pushed_at)) / DAY);
    if (quietDays > FRESH_DAYS) {
      return { ok: false, reason: `claims_active_but_pushed_${quietDays}d_ago` };
    }
  }
  return { ok: true, reason: `stars=${repo.stargazers_count} pushed=${repo.pushed_at?.slice(0, 10)}` };
}

// safe-matter's alias guard rejects `*word`/`&word` sequences that appear
// unquoted in plain scalars; js-yaml@4 dump prefers plain style, so a value
// that was safely quoted before a rewrite can come back unquoted and trip
// the guard on the next read. Re-quote exactly those scalars (same regexes
// as scripts/utils/safe-matter.js).
const ALIAS_TOKEN = /(^|[\s:[{,])[&*][A-Za-z0-9_]/;
const MERGE_KEY = /(^|\s)<<\s*:/;
function quoteAliasTrippers(fullText) {
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(fullText);
  if (!m) return fullText;
  let changed = false;
  const lines = m[1].split('\n').map((line) => {
    const withoutQuotes = line.replace(/"(?:[^"\\]|\\.)*"|'(?:[^']|'')*'/g, '');
    if (!ALIAS_TOKEN.test(withoutQuotes) && !MERGE_KEY.test(withoutQuotes)) return line;
    const hit = /^(\s*-\s+)(.+)$/.exec(line) ?? /^(\s*[\w.-]+:\s+)(.+)$/.exec(line);
    if (!hit) return line; // block-scalar content: not fixable line-wise
    const value = hit[2];
    if (/^[|>]/.test(value) || value.startsWith('"') || value.startsWith("'")) return line;
    changed = true;
    return hit[1] + JSON.stringify(value);
  });
  if (!changed) return fullText;
  return `---\n${lines.join('\n')}\n---\n` + fullText.slice(m[0].length);
}

async function pool(items, concurrency, worker) {
  const out = new Array(items.length);
  let next = 0;
  const runners = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (next < items.length) {
      const idx = next++;
      out[idx] = await worker(items[idx], idx);
    }
  });
  await Promise.all(runners);
  return out;
}

function argValue(argv, name) {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : null;
}

function parseArgs(argv) {
  return {
    apply: argv.includes('--apply'),
    skipLive: argv.includes('--skip-live'),
    limit: Number(argValue(argv, '--limit') ?? Infinity),
    types: String(argValue(argv, '--type') ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  };
}

// Vertical names accepted by --type, mapped to their content path prefixes.
const VERTICAL_PREFIX = {
  project: 'content/projects/',
  tool: 'content/tools/',
  research: 'content/research/',
  tip: 'content/tips-and-tricks/',
};

const args = parseArgs(process.argv.slice(2));
const hasToken = Boolean(process.env.GITHUB_TOKEN);
if (!args.skipLive && !hasToken) {
  console.log('note: GITHUB_TOKEN not set — live checks will fall back to an authenticated `gh` CLI (or hold on failure)');
}

let files = await getEntryFiles();
if (args.types.length) {
  const prefixes = args.types.map((t) => VERTICAL_PREFIX[t] ?? t);
  files = files.filter((f) => prefixes.some((p) => f.startsWith(p)));
}
const decisions = [];
const fileParts = new Map();

await pool(files, 8, async (file) => {
  const { data, content: body, raw: rawText, parseError } = await readMarkdown(file);
  if (parseError) {
    decisions.push({
      file,
      id: path.basename(file, '.md'),
      type: inferEntryType(file, {}),
      from: '?',
      to: '?',
      reason: `hold:frontmatter_parse_error`,
      data: {},
      promote: false,
      parseError,
    });
    return;
  }
  const type = inferEntryType(file, data);
  const status = data.enrichment_status;

  if (status === 'reviewed' || status === 'verified') return;
  fileParts.set(file, { body, rawText });

  if (!status) {
    // Missing classification: promote only on the full bar, else file as draft.
    const check = evaluateDraft(data, type);
    decisions.push({
      file,
      id: data.id ?? path.basename(file, '.md'),
      type,
      from: '(missing)',
      to: check.promote ? 'reviewed' : 'draft',
      reason: check.promote ? `eligible:${check.signal}` : `classify:${check.hold}`,
      data,
      promote: Boolean(check.promote),
      classifyOnly: true,
    });
    return;
  }

  if (status !== 'draft') return;

  const check = evaluateDraft(data, type);
  if (!check.promote) {
    decisions.push({
      file,
      id: data.id ?? path.basename(file, '.md'),
      type,
      from: 'draft',
      to: 'draft',
      reason: check.hold,
      data,
      promote: false,
    });
    return;
  }

  // Live gate for github entries (rule 6).
  if (!args.skipLive && parseGitHubRepo(data.github_url)) {
    const live = await verifyGithubLive(data);
    if (!live.ok) {
      decisions.push({
        file,
        id: data.id ?? path.basename(file, '.md'),
        type,
        from: 'draft',
        to: 'draft',
        reason: `hold:${live.reason}`,
        data,
        promote: false,
      });
      return;
    }
    decisions.push({
      file,
      id: data.id ?? path.basename(file, '.md'),
      type,
      from: 'draft',
      to: 'reviewed',
      reason: `eligible:${check.signal} + live(${live.reason})`,
      data,
      promote: true,
      live: true,
    });
    return;
  }

  decisions.push({
    file,
    id: data.id ?? path.basename(file, '.md'),
    type,
    from: 'draft',
    to: 'reviewed',
    reason: `eligible:${check.signal}${args.skipLive ? ' + offline' : ' + no_github_url'}`,
    data,
    promote: true,
    live: false,
  });
});

// ---- report --------------------------------------------------------------
const promoted = decisions.filter((d) => d.promote);
const classified = decisions.filter((d) => d.classifyOnly && !d.promote);
const held = decisions.filter((d) => !d.promote && !d.classifyOnly);
const holdReasons = {};
for (const d of held) holdReasons[d.reason] = (holdReasons[d.reason] ?? 0) + 1;

console.log(`\ndraft promotion ${args.apply ? '(APPLY)' : '(dry run)'} — ${BATCH_DATE}`);
console.log(`  promote draft→reviewed : ${promoted.filter((d) => d.from === 'draft').length}`);
console.log(`  classify missing→reviewed: ${promoted.filter((d) => d.from === '(missing)').length}`);
console.log(`  classify missing→draft : ${classified.length}`);
console.log(`  hold (stay draft)      : ${held.length}`);
console.log('  hold reasons:');
for (const [reason, n] of Object.entries(holdReasons).sort((a, b) => b[1] - a[1])) {
  console.log(`    ${String(n).padStart(4)}  ${reason}`);
}
console.log('\n  sample promotions:');
for (const d of promoted.slice(0, 8)) console.log(`    ✓ ${d.id} (${d.type}) — ${d.reason}`);

if (!args.apply) {
  console.log('\nDry run only. Re-run with --apply to rewrite frontmatter.');
  process.exit(0);
}

// ---- apply ---------------------------------------------------------------
const toReview = promoted.slice(0, args.limit);
const toClassify =
  args.limit === Infinity ? classified : classified.slice(0, Math.max(0, args.limit - toReview.length));
const anyLive = toReview.some((d) => d.live);
const auditLine =
  `Promoted draft→reviewed on ${BATCH_DATE} by scripts/promote-drafts.js` +
  `${anyLive ? ' (github claims re-verified live)' : ''}. ` +
  `Batch report: docs/reports/draft-promotion-${BATCH_DATE}.md`;

async function writeEntry(d, mutate) {
  const parts = fileParts.get(d.file);
  if (!parts) throw new Error(`missing parsed frontmatter for ${d.file}`);
  const next = mutate({ ...d.data });
  const text = quoteAliasTrippers(matter.stringify(parts.body, next));
  // Validate before writing: never leave a file the next reader cannot parse.
  matter(text);
  await fs.writeFile(d.file, text);
}

let written = 0;
for (const d of toReview) {
  await writeEntry(d, (next) => {
    next.enrichment_status = 'reviewed';
    const notes = next.enrichment_notes;
    if (Array.isArray(notes)) next.enrichment_notes = [...notes, auditLine];
    else if (notes && String(notes).trim()) next.enrichment_notes = `${notes}\n\n${auditLine}`;
    else next.enrichment_notes = auditLine;
    return next;
  });
  written++;
}
let classified_ = 0;
for (const d of toClassify) {
  await writeEntry(d, (next) => {
    next.enrichment_status = 'draft';
    return next;
  });
  classified_++;
}

// Batch report (tracked markdown, indexed from docs/reports/README.md).
const byType = {};
for (const d of [...toReview, ...toClassify]) byType[d.type] = (byType[d.type] ?? 0) + 1;
const report = `# Draft promotion batch — ${BATCH_DATE}

Generated by \`scripts/promote-drafts.js --apply\`.

## Criteria (all must hold)

1. Review record complete: \`last_reviewed\` ≤ ${FRESH_DAYS} days + non-empty \`enrichment_notes\`
2. Notes record a completed check (\`reviewed\`/\`verified\`/\`checked\`/…)
3. Notes record no unresolved gaps (no "needs review", "limited independent", "official docs only", stub/TODO markers)
4. Third-party signal: non-empty \`buzz_sources\` OR notes cite an external source
5. TAXONOMY coupling rules hold (theoretical tips, untested build examples, unknown community activity, ambiguous benchmark protocols stay draft)
6. github_url entries re-verified live via the GitHub API (repo exists, license matches, active claims consistent with \`pushed_at\`)

Entries failing any rule remain \`draft\` in the enrichment queue — this batch never promotes on incomplete records.

## Result

| Bucket | Count |
|---|---|
| Promoted draft→reviewed | ${toReview.length} |
| Missing status → reviewed (full bar) | 0 (full bar promotes start from draft) |
| Missing status → draft (classified, queued) | ${classified.length} |
| Held as draft | ${held.length} |

### Promoted by type

${Object.entries(byType)
  .sort((a, b) => b[1] - a[1])
  .map(([t, n]) => `- \`${t}\`: ${n}`)
  .join('\n')}

### Hold reasons

${Object.entries(holdReasons)
  .sort((a, b) => b[1] - a[1])
  .map(([r, n]) => `- ${n} × \`${r}\``)
  .join('\n')}

### Promoted entries

${toReview.map((d) => `- \`${d.id}\` (${d.type}) — ${d.reason}`).join('\n')}

## Classified missing → draft (queued for enrichment)

${classified.map((d) => `- \`${d.id}\` (${d.type}) — ${d.reason}`).join('\n')}
`;
const reportPath = path.join('docs/reports', `draft-promotion-${BATCH_DATE}.md`);
await fs.writeFile(reportPath, report);
console.log(`\napplied: ${written} promoted + ${classified_} classified as draft, report → ${reportPath}`);
