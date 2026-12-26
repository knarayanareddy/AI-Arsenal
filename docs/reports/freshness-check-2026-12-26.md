# Freshness check — 2026-12-26

Baseline: branch `content-expansion-2026-12-26` from `origin/main` at `49da8c1`.
The PR #174 branch (`pr-174`, commit `65f13ad`) is separate and not included in this check.

## Catalog snapshot

`data/stats.json` records 1,652 entries on this base: 571 projects, 358 tools, 194 papers,
237 tips, 112 benchmarks, 60 guides (including skills), 33 community entries, 29
architectures, 25 people, 16 observability entries, 11 build examples, 4 trending entries,
and 2 digests. The 2026-12-25 expansion added roughly 300–360 entries across projects,
tools, research, tips, and benchmarks; the rest of the catalog has not had a comparable
refresh across all verticals.

## Freshness findings

1. **Review debt is separate from new-entry supply.** `data/stale-report.json`
   (generated 2026-12-26T14:28:31Z) lists **978 entries past the 90-day review threshold**
   with 0 invalid dates. The tracked `docs/freshness-worklist.md` is older
   (2026-10-24, 1,022 entries) and still includes generated routing pages. A re-triage is
   needed, but it is an update task rather than an addition task.
2. **Five verticals can support 100+ non-padded additions.** Projects (571), tools (358),
   research (194), tips (237), and benchmarks (112) all have active primary-source supply
   and thin sub-areas. Four slices of 25 entries each gives 100 per vertical.
3. **Thin verticals should not be expanded by 100+ just to hit a count.** Architectures
   (29), observability (16), build examples (11), community (58, including people), and
   skills (35) are evidence-heavy and would require fabricated depth or duplicate advice
   at that volume. They need targeted additions and review of existing entries instead.
4. **Fresh 2026 material is available and is not all covered.** Live checks on 2026-12-26
   surfaced recent examples that are not in the current benchmark ID list:
   - OWE-Bench (Mercor, 2026-11-12) — <https://www.mercor.com/blog/introducing-owe-bench>
   - AgentJudgeBench (EMNLP 2026) — <https://aclanthology.org/2026.emnlp-main.659>
   - LAB 2.0 (Harvey, 2026-12-17) — <https://www.harvey.ai/blog/introducing-legal-agent-benchmark-2-0>
   - T1-Bench (EMNLP 2026 Findings) — <https://aclanthology.org/2026.findings-emnlp.1929.pdf>
   - SciVisAgentBench (2026-12-25) — <https://ieeexplore.ieee.org/document/11866919>
   - MisalignmentBench (2026-11-30) — <https://misalignmentbench.ai/>
   - SWE-Bench Pro V2 (2026-09-22) — <https://labs.scale.com/blog/swe-bench-pro-v2>
   These are leads for the vertical agents to verify, not admission decisions.
5. **Distribution by phase/folder (existing entries):**

| Vertical | Phase/folder counts |
|---|---|
| projects | agent-systems 113; data-and-retrieval 102; frameworks 131; foundation-models 85; inference-engines 69; benchmarks-and-evals 38; training-and-alignment 33 |
| tools | orchestration 79; dx-and-tooling 69; serving-and-deployment 66; evaluation-and-observability 53; data-ingestion 50; model-layer 42 |
| research | evaluation-and-safety 40; agents-and-reasoning 29; retrieval-and-memory 29; training-and-alignment 27; architectures 23; foundational 20; inference-and-efficiency 20; surveys 6 |
| tips | agents-and-orchestration 38; inference-and-serving 33; evaluation 31; rag-and-retrieval 31; debugging-and-observability 30; prompting 28; cost-and-performance 24; fine-tuning 22 |
| benchmarks | general-llm 19; agents 17; multimodal 17; safety 16; retrieval-rag 15; code 14; evaluation-methods 14 |

## Expansion setup

- **20 agents, 4 per vertical, 25 entries per agent**, 100 per vertical. Each agent owns
  disjoint phase folders and writes only its own files and report.
- Shared QA and verification rules: `docs/reports/freshness-expansion-2026-12-26/README.md`.
- All new entries are `enrichment_status: draft`, `added_date: 2026-12-26`,
  `last_reviewed: 2026-12-26`, `added_by: repo-maintainer`. Promotion to `reviewed`
  remains a separate maintainer pass with live checks.
- New entries must have fetched primary sources, real metadata, and no duplicate IDs,
  names, or URLs. A slice may finish below 25 when the remaining candidates fail the
  quality gate; no slice may pad to hit the number.

## Results (final)

All 20 slices completed 25 new entries. Per-slice results and verification notes are in `docs/reports/freshness-expansion-2026-12-26/` (20 reports plus the shared brief).

| Vertical | Before expansion | Added | After merge with main |
|---|---:|---:|---:|
| projects | 571 | 100 | 671 |
| tools | 358 | 100 | 459 |
| research | 194 | 100 | 294 |
| tips | 237 | 100 | 337 |
| benchmarks | 112 | 100 | 212 |
| **Total catalog** | **1,652** | **500** | **2,153** |

The +1 tool in the final column is the Kunavo gateway from PR #174, which was merged into `main` while this branch was in review. The expansion itself adds 500 entries.

All 500 new entries are `enrichment_status: draft` (benchmark schema has no `added_date`/`added_by` fields; those entries use `last_reviewed: 2026-12-26` and `enrichment_notes`). Promotion to `reviewed` remains a separate maintainer pass with live checks.

Checks on the final tree:

- `pnpm run ci` exited 0 at 2,153 entries after merging PR #174: all 8 validation gates, duplicates, counts, tool facets, by-job tables, migration gates, Node and web tests, and `generate:all`.
- `validate-schema`, `validate-taxonomy`, `validate-structure`, `validate-paths`, `validate-references`, `validate-internal-links`, `validate-editorial-quality --all`, and `check-duplicates` all passed.
- `generate:all` rebuilt the data layer, search index, index files, stats, README stats, facet guides, by-job tables and RSS feed for 2,153 entries.
- `data/stale-report.json` (2026-12-26) still records 978 entries past the 90-day review threshold; this expansion did not attempt the separate stale-review backlog.
- Work branch: `content/freshness-expansion-2026-12-26`.

## Independent review (2026-12-26)

A fresh review audited all 500 entries against the 20 slice reports, live sources, and generated data.

- **Report coverage:** all 500 new IDs appear in their slice reports. All 100 project metadata rows in the reports matched their entries at the time of the reports. No duplicate IDs, names, or canonical URLs were found inside the new batch except the name collision below.
- **Live project metadata:** all 100 project repositories resolve and none are archived. Disagreements between the cached `ungh.cc` mirror and GitHub API were resolved with the GitHub API. Eight entries were refreshed: `quantdinger`, `claw-eval`, `gbench`, `reme`, `agent-client-protocol`, `mindspore`, `executorch`, and `ogx`. Their `github_stars` (where changed), `last_commit`, and `enrichment_notes` now match GitHub; `gbench` also dropped a limitation bullet that depended on its stale push date.
- **Live research metadata:** all 100 arXiv IDs returned a paper, and all 100 titles matched the live arXiv API records.
- **Live URLs:** 231 benchmark URLs were checked (230 direct 2xx, 1 Mercor/APEX 403); 234 tool URLs were checked (231 direct 2xx, 3 blocked or timed out); 77 unique tip source URLs were checked (76 direct 2xx, 1 Mercor 403). The blocked/timed-out pages (Mercor APEX, Mercor OWE-Bench, Not Diamond docs, Parasail docs, Azure Foundry pricing) all loaded through the browser reader. No dead links needed removal.
- **Tips:** using the structure validator's word-count rule (code fences excluded), the longest new tip is 394 words and none exceeds the 400-word ceiling.
- **Name collision fix:** the new embedding server tool `infinity-embedding-server` was renamed from "Infinity" to "Infinity Embedding Server" and now states that it is unrelated to InfiniFlow's Infinity database (`infiniflow-infinity`).
- **CI follow-up fixes (after merging PR #174):** the first PR Validation run failed on generated freshness and four 404 link annotations. Fixed xAI's API base URL from `api.grok.com` to `api.x.ai` (verified against the docs.x.ai quickstart), removed trailing punctuation from endpoint URLs in `enrichment_notes`, and de-linked four dead rejected-tool domains in the `tools-dx` slice report. Rebuilt the web app for 5,194 sitemap pages and regenerated the OG image, content-debt report, data layer, and link report. Local `check-generated-fresh`, `validate:links --changed-only` (0 broken), and `pnpm run ci` passed.
- **Checks after fixes:** `pnpm run generate:all` and `pnpm run ci` both exited 0 after regeneration; all 8 validation gates, duplicate check, count check, tool facets, tests, and generation passed. The only remaining warning is non-fatal: `c-eval` is `deprecated` and the benchmark schema has no alternatives field.
