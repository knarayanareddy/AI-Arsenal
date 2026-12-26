# Freshness expansion brief — 2026-12-26

Shared instructions for all vertical agents. Read this file completely before writing content.

## Workspace and scope

- Repository root: `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal`
- Branch: `content-expansion-2026-12-26` (already checked out). Do not switch branches, commit, push, or open PRs.
- All agents share one working tree. Create only files in your assigned content folders and your own report file under `docs/reports/freshness-expansion-2026-12-26/`.
- Never edit existing content entries, generated files (`data/`, `_index.md`, `CONTENT.md`, `web/`), scripts, schemas, tests, `TAXONOMY.md`, or another agent's report.
- Do not run `pnpm run generate:all` or any generation command. The coordinator will regenerate and validate the combined tree.
- Target: 25 new entries per agent (minimum 22 only if fewer candidates pass the bar; do not pad). Five verticals, four agents per vertical, 100 entries per vertical.
- Date for every new entry: `added_date: "2026-12-26"`, `last_reviewed: "2026-12-26"`, `added_by: repo-maintainer`. Use `enrichment_status: draft` for all new entries. Use `reviewed_by: null` only where that field exists in the schema.
- `id` = kebab-case filename. IDs must be unique across the whole catalog, not just your folder.

## Required reading before authoring

1. `AGENT.md`, `TAXONOMY.md`, `docs/editorial-rubric.md`, `docs/prompts/ingestion-agent-prompt.md`, and `docs/reports/citation-audit-2026-12-26.md`.
2. The schema and template for your entry type: `schemas/<type>.schema.json`, `templates/<type>-entry.md` (or the existing body shape of two exemplars).
3. At least two strong existing entries from your vertical, so the voice and depth match.
4. Check existing IDs and URLs before choosing candidates. Useful commands:
   - `cat /tmp/ids-<vertical>.txt` (e.g. `/tmp/ids-tools.txt`; generated from the catalog; verify with `rg` on `content/` before finalising).
   - `rg -n '^(name|title|github_url|url|source_url|arxiv_id):' content/<vertical> | rg -i '<candidate>'`
   - Search `data/search-index.json` for the candidate name.

## Quality gate — every entry

Every factual claim in frontmatter, body, and notes must come from a source you actually fetched on 2026-12-26. Do not invent URLs, stars, stars growth, licenses, release dates, benchmark scores, citations, quotes, or third-party reviews. A shorter batch is acceptable; a fabricated entry is not.

For each candidate:

1. **Primary source live:** fetch the primary repo, paper, docs, dataset, or leaderboard URL. If it fails or does not match the entry, reject or defer it.
2. **Not a duplicate:** no existing catalog entry covers the same project, tool, paper, benchmark, or tip under another name, URL, or umbrella product. When in doubt, reject as duplicate.
3. **Gap fill:** say in your report which gap it fills (phase/subcategory/benchmark category/thin topic).
4. **Evidence record:** write `enrichment_notes` with the primary source URL(s), what you fetched on 2026-12-26, and any limits (for example "abstract checked; no hands-on test"). Keep notes honest and under 400 characters where practical.
5. **Freshness:** prioritise 2025–2026 releases, papers, benchmarks, and practices, or established missing resources that are still active. For repos, require a public repo with a push within the last 6 months (after 2026-06-26) and not archived. If the only candidates are older/dormant, do not pad.
6. **Taxonomy:** every controlled value must appear in `TAXONOMY.md`. Never invent tags, categories, phases, jobs, verdicts, statuses, or other vocabulary.

### Per-vertical rules

- **Projects** (`content/projects/<phase>/`):
  - Use `https://ungh.cc/repos/<owner>/<repo>` (or the GitHub page/API within budget) to get real `github_stars`, `pushedAt`, default branch, and description. Set `last_commit` from `pushedAt` (YYYY-MM-DD); `github_stars` from the fetched integer. Do not guess.
  - Verify the SPDX license from the repository page or license file. Verify `primary_language` from the repository.
  - `github_url`, `license`, `primary_language`, `maturity`, `cost_model`, `status`, and all required fields must be filled. `best_for` and `avoid_if` each need at least two workload-specific conditions.
  - Body order and headings must match the project template/exemplars: Overview, Why it's in the Arsenal, Architecture, Ecosystem Position, Getting Started, Key Use Cases, Strengths, Limitations, Relation to the Arsenal, Resources. Ecosystem Position must name and compare alternatives from the catalog where possible. Need at least 160–180 characters of bespoke technical analysis per governed section.
  - Do not add an archived or dormant repo. Do not add a hosted SaaS product here; use the tools vertical for that.
- **Tools** (`content/tools/<phase>/`):
  - Verify the product URL, docs URL, and pricing/free-tier page. `cost_model`, `pricing_detail`, `free_tier`, `free_tier_limits`, `self_hostable`, and `open_source` must match the fetched source. If the product is open source, provide a verified `github_url` or `source_url`.
  - Fill `job`, `phase`, `audience`, `verdict`, `verdict_rationale`, and at least two `best_when` and two `avoid_when` conditions. Default to `solid-choice` or `watching` unless the evidence supports a higher verdict; never invent hands-on experience.
  - Body headings must follow the tool template/exemplars: Overview, Why It's in the Arsenal, Key Features, Architecture / How It Works, Getting Started, Use Cases, Strengths, Limitations / When NOT to Use, Integration Patterns, Resources, Buzz & Reception (leave the last section empty only if there is no reception evidence, as existing entries do).
- **Research** (`content/research/<phase>/`):
  - Every paper needs a real arXiv ID or venue URL fetched from arXiv/ACL/NeurIPS/ICLR/ICML/EMNLP or the publisher. Verify title, authors, year, and abstract from that source. ID format: `<firstauthor>-<year>-<short-slug>`.
  - Use `venue: arxiv-preprint` unless you verify a published venue. Set `practical_applicability` honestly (`low`/`theoretical` is fine and common). Set `reproduction_status` honestly: `code-available` only if you verified a linked official code URL; otherwise `no-code` or `not-reproduced`. `has_code` must agree. Include only results/numbers you read in the abstract or paper. No fabricated baseline scores.
  - Read the paper entry template and exemplar (`content/research/foundational/lewis-2020-rag.md`). Sections must include Overview, Why it's in the Arsenal, Core Contribution, Key Results, Methodology, Practical Applicability, Limitations & Critiques, Reproductions & Follow-up Work, Relation to the Arsenal, Resources. Limitations must be at least as long as Key Results and must be paper-specific; "none" is not acceptable. State "No independent reproduction identified as of 2026-12-26" when that is true.
- **Tips** (`content/tips-and-tricks/<phase>/`):
  - Each tip must be a distinct, actionable practice with a concrete before/after config, code, or prompt example. No generic advice, no duplicate of existing tips. Keep the body under 400 words.
  - Use only real `source_url` pages you fetched (official docs, paper, named practitioner post) or leave `source_url: null`. If the technique is not independently measured, set `verification_status: community-reported` (or `theoretical` for untested reasoning); never claim `production-verified`.
  - Sections: What & Why, Before / After, Implementation, Gotchas, When NOT to Apply, Verification. `gotchas` must name specific observable failure modes. No invented percentages or measured deltas. `effort` is `minutes`, `hours`, or `day`; enforce the day ceiling.
- **Benchmarks** (`content/benchmarks/<category>/`):
  - Verify the official dataset/paper/leaderboard URLs. `protocol.dataset_url` and every leaderboard URL must be live. Use official protocol details from the paper/docs (dataset size, splits, evaluation rules, metrics).
  - `known_issues` needs at least two concrete issues (contamination, leakage, gameability, protocol ambiguity, saturation). `recommended_usage` needs at least one, preferably three, concrete rules. `How to Run` needs a real runnable command/snippet (install/clone/download/harness command from the official source; do not invent flags).
  - Do not claim a model leads a leaderboard unless you fetched a dated snapshot today and label it as a snapshot with protocol/date. Avoid rankings when not needed. Set `status`, `protocol_confidence`, and `score_interpretation` honestly. Use `enrichment_status: draft`.
  - Read `templates/benchmark-entry.md` and two existing benchmark entries first.

## Validation (run before finishing)

Run these from the repo root. They scan the a shared tree, so other agents' in-progress files may also appear; only your own files must be clean. Do not weaken validators or edit tests.

```bash
node scripts/validate-schema.js
node scripts/validate-taxonomy.js
node scripts/validate-structure.js
node scripts/validate-internal-links.js
node scripts/validate-editorial-quality.js --all
node scripts/check-duplicates.js
```

New files have no editorial baseline, so every finding on your files must be fixed or the entry removed. If an entry cannot pass after three honest fixes, remove it and record it as rejected in your report. Check exit codes and report exactly what you ran and saw.

## Report

Write `docs/reports/freshness-expansion-2026-12-26/<slice>.md` with:

- Target and actual count, paths written.
- Table of entries: `id | path | primary URL | verification note`.
- Rejected/deferred candidates: name/URL and reason (duplicate, dead, unverifiable, low signal, quota).
- Validation commands run and their result for your files.
- Any taxonomy or source gaps for the coordinator.

Lead with facts only. Do not claim checks passed unless you saw them pass.
