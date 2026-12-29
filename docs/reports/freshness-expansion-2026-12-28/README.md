# Recent-rise expansion brief — 2026-12-28

> **Post-review update (2026-12-29):** Seven reviewers audited the 334 initial entries. Three were removed and 15 were moved; 331 new entries remain (2,482 entries in the catalogue). See [review-2026-12-29.md](./review-2026-12-29.md). The slice reports below describe the initial agent batch; some paths and counts changed during the review.

Shared instructions for all vertical agents. Read this file completely before writing content.

## Workspace and scope

- Repository root: `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal`
- Branch: `content/trending-expansion-2026-12-28` (already checked out). Do not switch branches, commit, push, or open PRs.
- All agents share one working tree. Create only files in your assigned content folders and your own report file under `docs/reports/freshness-expansion-2026-12-28/`.
- Never edit existing content entries, generated files (`data/`, `_index.md`, `CONTEXT.md`, `web/`), scripts, schemas, tests, `TAXONOMY.md`, or another agent's report.
- Do not run `pnpm run generate:all` or any generation command. The coordinator will regenerate and validate the combined tree.
- **Time window: 2026-12-08 through 2026-12-28 inclusive.** Every candidate must have a primary source dated inside this window: arXiv posting, public release/launch, benchmark release/update, repository creation or major release, or a dated engineering post. For older repositories, a release, major update, or measurable rise in attention inside the window is required. Do not include dormant or old items without a dated window event.
- Date for every new entry: `added_date: "2026-12-28"`, `last_reviewed: "2026-12-28"`, `added_by: repo-maintainer`, `enrichment_status: draft`, `reviewed_by: null` where the schema has that field. Benchmarks have no `added_date`/`added_by` field; use `last_reviewed: "2026-12-28"` and state the window event in `enrichment_notes`.
- **Target: meet your assigned count. Do not pad.** If fewer candidates pass the bar, write fewer and record the gap and rejected candidates in your report. Never invent a candidate, URL, date, star count, price, score, author, or reception signal.
- `id` = kebab-case filename. IDs must be unique across the whole catalog, not just your folder.

## Required reading before authoring

1. `AGENT.md`, `TAXONOMY.md`, `docs/editorial-rubric.md`, `docs/prompts/ingestion-agent-prompt.md`, and the previous brief `docs/reports/freshness-expansion-2026-12-26/README.md`.
2. The schema, template, and the body-heading rules relevant to your type in `scripts/validate-structure.js`: `schemas/<type>.schema.json`, `templates/<type>-entry.md`, and at least two strong existing entries from your vertical.
3. Existing IDs, URLs, and titles for dedupe:
   - `/tmp/all-existing-ids.txt`
   - `/tmp/all-existing-urls.txt`
   - `/tmp/all-existing-titles.txt`
   - `/tmp/recent-added-ids.json` (638 entries added 2026-12-25/26 — check these especially closely)
   - `rg -n -i '<candidate name or URL fragment>' content/` and `data/search-index.json`

## Discovery sources (fetch, do not guess)

Use primary sources plus at least one dated signal that the item is new or has attention in the window:

- **arXiv API** (papers and benchmark papers): `https://export.arxiv.org/api/query?search_query=cat:cs.AI+AND+submittedDate:%5B202612080000+TO+202612290000%5D&sortBy=submittedDate&sortOrder=descending&max_results=100` (vary category/keywords; fetch each `https://arxiv.org/abs/<id>` before using it).
- **Hacker News Algolia** (launches and discussion): `https://hn.algolia.com/api/v1/search_by_date?query=<topic>&tags=story&numericFilters=created_at_i%3E1796601600&hitsPerPage=100` (Windows timestamp: 2026-12-08 00:00 UTC = 1796601600). Verify the actual URL and points/comments.
- **GitHub Trending** (current daily/weekly attention): `https://github.com/trending?since=daily` and `?since=weekly`; use repo pages for facts. GitHub search API is rate-limited to 10 requests/minute shared by all agents: use at most 1–2 calls per agent, and only for `created:2026-12-08..2026-12-28` or `pushed:2026-12-08..2026-12-28` queries.
- **Repository metadata:** `https://ungh.cc/repos/<owner>/<repo>` for stars, `createdAt`, `pushedAt`, default branch, description; verify license from the repository page or `https://raw.githubusercontent.com/<owner>/<repo>/<branch>/LICENSE`.
- **Hugging Face Daily Papers:** `https://huggingface.co/papers?date=YYYY-MM-DD` for dated paper attention. **Vendor/engineering blogs and release notes:** Anthropic, OpenAI, Google/DeepMind, Hugging Face, LangChain, LlamaIndex, vLLM, Modal, Simon Willison, Latent Space, Hamel Husain, Interconnects, etc. Use `web_search` for discovery where useful, then fetch the primary page.
- **Do not use** Papers with Code URLs, generic "top AI tools" listicles, or X/Twitter as the only evidence.

## Quality gate — every entry

Every factual claim in frontmatter, body, and notes must come from a source you actually fetched on 2026-12-28. Do not invent URLs, stars, stars growth, licenses, release dates, benchmark scores, citations, quotes, pricing, or third-party reviews. A shorter batch is acceptable; a fabricated entry is not.

For each candidate:

1. **Primary source live:** fetch the primary repo, paper, docs, dataset, or leaderboard URL. If it fails or does not match the entry, reject or defer it.
2. **Not a duplicate:** no existing catalog entry covers the same project, tool, paper, benchmark, decision, tip, guide, or person under another name, URL, or umbrella product. When in doubt, reject as duplicate.
3. **Window event:** record the dated launch/release/paper/post and its date in `enrichment_notes`. For a repo, check `createdAt` and release/tag dates; a repo created earlier needs a release or verified attention spike in the window.
4. **Gap fill:** say in your report which gap it fills (phase/subcategory/benchmark category/thin topic).
5. **Evidence record:** write `enrichment_notes` with the primary source URL(s), what you fetched on 2026-12-28, the window event date, and any limits (for example "abstract checked; no hands-on test"). Keep notes under 400 characters where practical.
6. **Freshness:** require a public repo with a push within the last 30 days and not archived. If the only candidates are older/dormant, do not pad.
7. **Taxonomy:** every controlled value must appear in `TAXONOMY.md`. Never invent tags, categories, phases, jobs, verdicts, statuses, or other vocabulary.
8. **Cross-references:** arrays of IDs (`alternatives`, `builds_on`, `related_tips`, `approach_implementations` IDs, `related_benchmarks`, `reference_paper`, etc.) may only point to existing catalog IDs from `/tmp/all-existing-ids.txt`, or be empty/null. Do not point at another agent's new entry that may not exist yet.

### Per-vertical rules

- **Projects** (`content/projects/<phase>/`):
  - Use `https://ungh.cc/repos/<owner>/<repo>` for real `github_stars`, `createdAt`, `pushedAt`, default branch, canonical repo name. Set `last_commit` from `pushedAt` (YYYY-MM-DD); `github_stars` from the fetched integer. Do not guess. Verify license and language from the repo page or license file.
  - Fill `artifact_type`, `category`, `subcategory`, `phase`, `domain`, `relation_to_stack`, `health_signals`, `ecosystem_role`, `best_for`, `avoid_if`, `maturity`, `cost_model`, `status: active`, `trending_score: 0`, `featured: false`. `best_for` and `avoid_if` each need at least two workload-specific conditions.
  - Body headings must follow the project template/exemplars: Overview, Why it's in the Arsenal, Architecture, Ecosystem Position, Getting Started, Key Use Cases, Strengths, Limitations, Relation to the Arsenal, Resources. Ecosystem Position must name and compare alternatives from the catalog where possible. Each governed section needs bespoke technical analysis (at least 160–180 characters; the editorial validator will catch weaker sections).
  - Projects are OSS codebases. Do not put a hosted SaaS product here; use the tools vertical for that.
- **Tools** (`content/tools/<phase>/`):
  - Verify the product URL, docs URL, and pricing/free-tier page. `cost_model`, `pricing_detail`, `free_tier`, `free_tier_limits`, `self_hostable`, and `open_source` must match the fetched source. If the product is open source, provide a verified `github_url` or `source_url`.
  - Fill `job`, `phase`, `audience`, `verdict`, `verdict_rationale`, and at least two `best_when` and two `avoid_when` conditions. Default to `watching` for early launches or `solid-choice` for established tools with verified evidence; do not use `best-in-class`, and do not claim hands-on experience.
  - Body headings must follow the tool template/exemplars: Overview, Why It's in the Arsenal, Key Features, Architecture / How It Works, Getting Started, Use Cases, Strengths, Limitations / When NOT to Use, Integration Patterns, Resources, Buzz & Reception (leave the last section minimal only if there is no reception evidence).
  - Tools must be usable today (installable or signup-able). If the candidate is only a newly published repo with no product/docs surface, route it to projects or reject it here.
- **Research** (`content/research/<phase>/`):
  - Every paper needs a real arXiv ID or venue URL fetched from arXiv/ACL/NeurIPS/ICLR/ICML/EMNLP or the publisher. Verify title, authors, year, and abstract from that source. ID format: `<firstauthor>-<year>-<short-slug>`.
  - Use `venue: arxiv-preprint` unless you verify a published venue. Set `practical_applicability` honestly (`low`/`theoretical` is fine and common). Set `reproduction_status` honestly: `code-available` only if you verified a linked official code URL; otherwise `no-code` or `not-reproduced`. `has_code` must agree. Include only results/numbers you read in the abstract or paper. No fabricated baseline scores.
  - Body headings: Overview, Why it's in the Arsenal, Core Contribution, Key Results, Methodology, Practical Applicability, Limitations & Critiques, Reproductions & Follow-up Work, Relation to the Arsenal, Resources. Limitations must be at least as long as Key Results and must be paper-specific; "none" is not acceptable. State "No independent reproduction identified as of 2026-12-28" when true.
- **Tips** (`content/tips-and-tricks/<phase>/`):
  - Each tip must be a distinct, actionable practice with a concrete before/after config, code, or prompt example. No generic advice, no duplicate of existing tips. Keep the body under 400 words.
  - Use only real `source_url` pages you fetched in the window (official docs, paper, named practitioner post). Set `verification_status: community-reported` or `theoretical`; never claim `production-verified`. `effort` is `minutes`, `hours`, or `day`; enforce the day ceiling.
  - Sections: What & Why, Before / After, Implementation, Gotchas, When NOT to Apply, Verification. `gotchas` must name specific observable failure modes. No invented percentages or measured deltas.
- **Benchmarks** (`content/benchmarks/<category>/`):
  - Verify the official dataset/paper/leaderboard URLs. `protocol.dataset_url` and every leaderboard URL must be live. Use official protocol details from the paper/docs (dataset size, splits, evaluation rules, metrics). The benchmark must be new or have a new version/leaderboard/results inside 2026-12-08..2026-12-28.
  - `known_issues` needs at least two concrete issues (contamination, leakage, gameability, protocol ambiguity, saturation). `recommended_usage` needs at least one, preferably three, concrete rules. `How to Run` needs a real runnable command/snippet from official source; do not invent flags.
  - Do not claim a model leads a leaderboard unless you fetched a dated snapshot today and labeled it as a snapshot with protocol/date. Avoid rankings when not needed. Set `status`, `protocol_confidence`, and `score_interpretation` honestly.
  - Schema fields only: no `added_date`/`added_by`. Use `last_reviewed: "2026-12-28"`, `enrichment_status: draft`, `enrichment_notes`, `tags`. Body headings must match `BENCHMARK_HEADINGS` in `scripts/validate-structure.js` in exact order.
- **Architectures** (`content/architectures/<category>/`):
  - One architecture entry is one decision page under `content/architectures/{system-design,data-strategy,model-selection,serving-patterns,evaluation-strategy,reference-stacks}/`. The category must match the folder.
  - Ground each decision in at least two dated sources from the window (recent papers, release notes, engineering posts, vendor docs) and state the as-of date. Do not turn an old, unchanged tradeoff into a fake new item; the recent sources must materially change or sharpen the decision.
  - Fill every required schema field: `decision_type`, `decision_summary`, at least two `approaches` with full tradeoffs, 3–5 `key_factors`, `has_decision_framework: true`, `decision_tree`, `confidence`, `tradeoffs_as_of: "2026-12-28"`, `common_mistakes` (at least 2 specific ones), `status: active`, `enrichment_status: draft`.
  - Body headings exact: Overview, The Decision, Decision Framework, Approach Deep-Dives, Common Mistakes, When This Guidance Might Be Outdated, Related Decisions, Resources. Use conditional framing ("better when X, worse when Y"), never unconditional advocacy.
- **Guides** (`content/skills/applied/<id>.md`):
  - A practical guide for a named engineering task or recent shift, not a generic encyclopedia page. It must be grounded in dated sources from the window and link to real catalog entries. `entry_type: guide`, `section: skills`, `description`, `tags`, `related_entries` (existing IDs only), `status: active`, `enrichment_status: draft`.
  - Body headings must match the guide exemplars (`content/skills/applied/evals-in-production.md`): Overview, Why It's in the Arsenal, Key Features, Architecture / How It Works, Getting Started, Use Cases, Strengths, Limitations / When NOT to Use, Integration Patterns, Resources, Buzz & Reception. Use `scripts/validate-structure.js` to confirm.
- **People** (`content/community/people/<id>.md`):
  - New people only; the existing 25 people are in `/tmp/all-existing-ids.txt` and `content/community/people/`. Pick researchers, maintainers, or builders behind recent papers, releases, or projects that surfaced in the window. Verify each person's role and work from their official site/GitHub/paper page; do not infer private details.
  - `role`, `description`, `url`, `tags`, at least one verified `channels` item (x-twitter, youtube, github, newsletter, podcast, website, linkedin), `added_date: "2026-12-28"`, `added_by: repo-maintainer`, `last_reviewed: "2026-12-28"`, `status: active`, `enrichment_status: draft`, `enrichment_notes`.
  - Body headings: Overview, Why Follow, Notable Work, Channels, Resources.

## Validation (run before finishing)

Run these from the repo root. They scan a shared tree, so other agents' in-progress files may also appear; only your own files must be clean. Do not weaken validators or edit tests.

```bash
node scripts/validate-schema.js
node scripts/validate-taxonomy.js
node scripts/validate-structure.js
node scripts/validate-internal-links.js
node scripts/validate-editorial-quality.js --all
node scripts/check-duplicates.js
```

New files have no editorial baseline, so every finding on your files must be fixed or the entry removed. If an entry cannot pass after three honest fixes, remove it and record it as rejected in your report. Check exit codes and report exactly what you ran and saw. Also fetch every unique external URL in your own files and record any non-200 response (bot-blocked pages should be verified another way or removed).

## Report

Write `docs/reports/freshness-expansion-2026-12-28/<slice>.md` with:

- Target and actual count, paths written.
- Table of entries: `id | path | primary URL | window event + date | verification note`.
- Rejected/deferred candidates: name/URL and reason (duplicate, dead, out of window, unverifiable, low signal, quota).
- Validation commands run and their result for your files.
- Any taxonomy or source gaps for the coordinator.

Lead with facts only. Do not claim checks passed unless you saw them pass.
