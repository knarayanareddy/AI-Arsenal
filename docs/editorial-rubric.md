# Editorial Rubric & Review SLA

How AI Arsenal assigns verdicts, what a review checks, and how often entries
are re-reviewed. Companion to [`provenance.md`](provenance.md), which
discloses the AI-assisted editorial process behind these numbers.

## Verdict rubric (tools)

| Verdict | Admission — evidence required before assigning |
| --- | --- |
| `best-in-class` | Top of its category on recorded evidence: the entry's claims are source-checked and it leads its alternatives on the dimensions the entry documents. |
| `recommended` | Strong default for its job: source-checked, with written `best_when` / `avoid_when` (or `avoid_if`) that state where it wins and where it does not. |
| `solid-choice` | Genuine option with a narrower fit than `recommended`; the rationale says who should *not* pick it. |
| `watching` | Promising but early — no production track record yet; rationale states what would move it up. |
| `use-with-caution` | Usable, with known caveats recorded in `verdict_rationale`. |
| `deprecated` | Superseded or archived; kept for reference, with the successor named in the rationale. |
| *(absent)* | **Not yet judged.** An absent verdict is not a verdict of absence — the entry has not been assessed against this rubric. |

Rules that hold regardless of who (or what) applies the rubric:

1. A verdict is only assigned when its `verdict_rationale` can be written
   from recorded evidence (`source_url`, `buzz_sources`, docs, issues).
2. Positive verdicts (`best-in-class`, `recommended`) additionally require
   `best_when` (and `avoid_when`/`avoid_if` where the schema has it).
3. Mechanical passes — migration, draft promotion, the radar Adopt cap —
   re-classify only where the evidence fields already support the target
   state; everything else is held unjudged. Details of the last pass:
   `docs/reports/draft-promotion-2026-12-13.md`.

## What a review checks

1. The canonical source (`source_url` / `github_url`) resolves and matches
   the entry.
2. The description is grounded in the project's own documentation — no
   marketing-copy echo (the editorial baseline gate enforces overlap
   limits).
3. The verdict and rationale are consistent with the rubric above.
4. The entry validates against its schema and controlled taxonomy.
5. `last_reviewed` is set to the review date, and `reviewed_by` records
   *who* reviewed it (see attribution below).

## Freshness buckets & 90-day re-review SLA

| Bucket | Age of `last_reviewed` | How it surfaces |
| --- | --- | --- |
| fresh | ≤ 30 days | green dot in the list UI |
| aging | 31–90 days | amber dot |
| stale | > 90 days | rose dot + legend entry |

**Service-level commitment:** every entry that carries a verdict is
**re-reviewed within 90 days** of its `last_reviewed` date. When that
slips:

- the UI marks it stale (rose dot, same legend as the list);
- the radar's Adopt ranking demotes it (recency is a ranking key);
- it lands in the freshness worklist (`docs/freshness-worklist.md`).

Backlog mechanics: `pnpm run report:enrichment` writes the prioritised
queue to `data/enrichment-report.json`, and the monthly workflow refreshes
the tracking issue.

## Quality grades (data field + badge)

Every entry carries a mechanical **`quality_grade`** (A–F) and
**`quality_score`** (0–100) in `data/*.json`, rendered as a badge on list
rows, grid cards, and the preview modal. It is computed by
`scripts/generate-quality-grades.js` (pure logic in
`scripts/lib/quality.js`, unit-tested in `tests/quality.test.js`) and
runs as part of `npm run generate`. Pass `--now <ISO date>` to pin the freshness
reference date (the freshness check does this so grades do not drift over time):

```
score = 0.40·completeness + 0.35·freshness + 0.25·links
A ≥90 · B ≥80 · C ≥70 · D ≥55 · F <55
```

| Factor | What it measures |
| --- | --- |
| **Completeness** | Fraction of the collection schema's `required` fields present and non-empty (empty arrays don't count). |
| **Freshness** | Age of `last_reviewed`: ≤30d = 100 · ≤60d = 80 · ≤90d = 60 · ≤180d = 30 · older = 10 · never = 0. |
| **Links** | Canonical-link hygiene: primary URL recorded (50) + source/github/paper URL (25) + **not** flagged hard-broken by the last stored link check (`data/link-check-report.json`,25). This factor is *not* a live crawl — the link report is partial (changed-files mode) and can only subtract. |

Grades describe **recorded evidence quality**, not the quality of the
tool being described. They move only when the underlying fields move.

## Reviewer attribution

| `reviewed_by` value | Meaning |
| --- | --- |
| `null` | Not yet reviewed. |
| `ai-assisted` | Reviewed by this repository's AI-assisted editorial pipeline (disclosed in [`provenance.md`](provenance.md)). Rendered in the UI as "the AI-assisted editorial pipeline". |
| GitHub username | A named **external** human reviewer. |

No entry is currently credited to a named human reviewer. External human
reviewers are welcome — see
[`contributor-guide.md`](contributor-guide.md) — and are credited by
username in `reviewed_by`.
