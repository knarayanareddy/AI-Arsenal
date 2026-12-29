# Architectures slice report — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


- **Target:** 18 new architecture entries. **Actual:** 18 new architecture entries (all `enrichment_status: draft`).
- **Adopted:** 11 untracked files left by the cancelled attempt, verified and repaired.
- **Added:** 7 new entries to reach 18.
- All entries use `added_date: "2026-12-28"`, `last_reviewed: "2026-12-28"`, `added_by: repo-maintainer`, `tradeoffs_as_of: "2026-12-28"`.
- No existing tracked architecture entries, generated files, scripts, schemas, or other agents' files were edited. No commit, push, or generation command was run.

## Created/adopted entries

All source pages are arXiv abs pages fetched on 2026-12-28; every cited paper was posted between 2026-12-20 and 2026-12-24, inside the evidence window.

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `agent-skill-storage` | `content/architectures/data-strategy/agent-skill-storage.md` | https://arxiv.org/abs/2612.41207 | arXiv:2612.41207, 2612.40671, 2612.41368 posted 2026-12-24 | Adopted; fixed links to `system-design/choose-memory-solution.md`; all 3 sources live. |
| `memory-retrieval-token-budget` | `content/architectures/data-strategy/memory-retrieval-token-budget.md` | https://arxiv.org/abs/2612.40094 | arXiv:2612.40094, 2612.40020, 2612.40671, 2612.41075 posted 2026-12-23/24 | Adopted; fixed links to `system-design/choose-memory-solution.md` and `system-design/choose-context-window-management-strategy.md`. |
| `search-evidence-aggregation` | `content/architectures/data-strategy/search-evidence-aggregation.md` | https://arxiv.org/abs/2612.40000 | arXiv:2612.40000, 2612.40094, 2612.40753 posted 2026-12-23/24 | Adopted; fixed link to `system-design/choose-guardrails-strategy.md`. |
| `graph-memory-indexing` | `content/architectures/data-strategy/graph-memory-indexing.md` | https://arxiv.org/abs/2612.40121 | arXiv:2612.40121, 2612.38570, 2612.39825, 2612.38351, 2612.41406, 2612.35420 posted 2026-12-21..24 | New; raw-turn search, compiled LLM-wiki, dual-index triplets, and executable memory compared from six abstracts. |
| `agent-harness-evaluation` | `content/architectures/evaluation-strategy/agent-harness-evaluation.md` | https://arxiv.org/abs/2612.39739 | arXiv:2612.39739, 2612.39844, 2612.41368, 2612.40874 posted 2026-12-23/24 | New; resolves the link from `agent-performance-investment`; fixed-model differential testing, end-to-end tasks, and harness evolution compared. |
| `post-training-regression-evaluation` | `content/architectures/evaluation-strategy/post-training-regression-evaluation.md` | https://arxiv.org/abs/2612.40958 | arXiv:2612.40958, 2612.33300, 2612.34288, 2612.36734 posted 2026-12-20..24 | New; accuracy re-runs, continual forgetting/plasticity suite, behavioral canaries, and recipe comparison. |
| `agent-performance-investment` | `content/architectures/model-selection/agent-performance-investment.md` | https://arxiv.org/abs/2612.39739 | arXiv:2612.39739, 2612.41368, 2612.39703, 2612.40763 posted 2026-12-23/24 | Adopted; its link to `agent-harness-evaluation` now resolves. |
| `agent-refusal-calibration` | `content/architectures/model-selection/agent-refusal-calibration.md` | https://arxiv.org/abs/2612.40753 | arXiv:2612.40753, 2612.41317, 2612.40000 posted 2026-12-23/24 | Adopted; all sources live. |
| `sandboxed-computer-use-stack` | `content/architectures/reference-stacks/sandboxed-computer-use-stack.md` | https://arxiv.org/abs/2612.40874 | arXiv:2612.40874, 2612.40869, 2612.41317, 2612.33776, 2612.39844 posted 2026-12-21..24 | New; resolves the link from `computer-use-control-interface`; combines isolated target, policy gate, evidence store, and evaluator. |
| `choose-speculative-decoding-strategy` | `content/architectures/serving-patterns/choose-speculative-decoding-strategy.md` | https://arxiv.org/abs/2612.40677 | arXiv:2612.40677, 2612.33353, 2612.40254, 2612.35041 posted 2026-12-20..24 | New; draft training disaggregation, looped-model block speculation, quantized MoE compensation, and acceptance-signal reuse. |
| `kv-cache-precision` | `content/architectures/serving-patterns/kv-cache-precision.md` | https://arxiv.org/abs/2612.38796 | arXiv:2612.38796, 2612.40477, 2612.39343 posted 2026-12-23/24 | Adopted; its link to `kv-cache-residency` now resolves. |
| `kv-cache-residency` | `content/architectures/serving-patterns/kv-cache-residency.md` | https://arxiv.org/abs/2612.40458 | arXiv:2612.40458, 2612.39343, 2612.40502, 2612.38927 posted 2026-12-23/24 | New; GPU HBM, remote CPU pool, SSD-backed sparse cache, and shared compressed cache compared. |
| `agent-execution-isolation` | `content/architectures/system-design/agent-execution-isolation.md` | https://arxiv.org/abs/2612.39844 | arXiv:2612.39844, 2612.39739, 2612.40874, 2612.33776, 2612.41317 posted 2026-12-21..24 | New; in-process tools, containers, VM/external KVM, and typed gated interfaces compared. |
| `agent-memory-deletion-policy` | `content/architectures/system-design/agent-memory-deletion-policy.md` | https://arxiv.org/abs/2612.41075 | arXiv:2612.41075, 2612.40629, 2612.40094 posted 2026-12-24 | Adopted; links valid. |
| `agent-state-handoff` | `content/architectures/system-design/agent-state-handoff.md` | https://arxiv.org/abs/2612.40743 | arXiv:2612.40743, 2612.39676, 2612.40577, 2612.40565 posted 2026-12-23/24 | Adopted; links valid. |
| `agent-tool-authorization` | `content/architectures/system-design/agent-tool-authorization.md` | https://arxiv.org/abs/2612.40629 | arXiv:2612.40629, 2612.41317, 2612.40743, 2612.33776 posted 2026-12-21..24 | Adopted; links valid. |
| `computer-use-control-interface` | `content/architectures/system-design/computer-use-control-interface.md` | https://arxiv.org/abs/2612.40869 | arXiv:2612.40869, 2612.40874, 2612.40577, 2612.39739 posted 2026-12-23/24 | Adopted; its link to `sandboxed-computer-use-stack` now resolves. |
| `multi-agent-coordination-topology` | `content/architectures/system-design/multi-agent-coordination-topology.md` | https://arxiv.org/abs/2612.41435 | arXiv:2612.41435, 2612.41017, 2612.40565, 2612.39676 posted 2026-12-23/24 | Adopted; links valid. |

## Rejected or deferred candidates

No external source was rejected as dead. Candidate decisions deferred or merged during authoring:

- **Memory consolidation as a separate decision** — deferred; overlaps `graph-memory-indexing` and `memory-retrieval-token-budget`, with no distinct decision boundary after the six 2026-12-21..24 memory papers were mapped.
- **Agent-serving KV capacity as a separate page** — merged into `kv-cache-residency`; the KV-metastability paper and the three residency mechanisms answer one capacity/residency decision.
- **A separate agent-observability decision** — deferred; the existing `choose-observability-tool` entry covers the instrument/integration choice, and the window evidence did not justify a second page.
- **arXiv API metadata endpoint** — returned HTTP 429 during one verification attempt; all source dates, titles, and abstracts were fetched from the individual `https://arxiv.org/abs/<id>` pages instead.

## Validation results

Run from the repository root on 2026-12-28 against the shared tree. Other agents were writing concurrently, so global findings on other slices are listed rather than hidden.

| Command | Exit | Result for this slice |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | Passed, checked 2,412 entries; 0 findings on architecture files (only pre-existing `free_tier_limits` warnings on unrelated tool entries). |
| `node scripts/validate-taxonomy.js` | 1 | 0 findings on architecture files after fixing 10 undeclared tag findings across the seven new files. Remaining 7 errors are `tags="safety"` in `content/research/evaluation-and-safety/` files. |
| `node scripts/validate-structure.js` | 0 | Passed, checked 2,412 entries. |
| `node scripts/validate-internal-links.js` | 0 | Passed: 2,508 files, 13,229 relative links. Initial run had 7 broken links in 6 architecture files; all fixed. |
| `node scripts/check-duplicates.js` | 1 | 0 duplicate architecture IDs. Remaining error is a duplicate `fakhreddine-2026-audit-starvation` in two research files. |
| `node scripts/validate-editorial-quality.js --all` | 1 | 0 findings on architecture files. Remaining 3 NEW findings are in `content/research/evaluation-and-safety/cano-2026-jailbreak-evaluation-sok.md`, `content/research/evaluation-and-safety/deng-2026-cross-carrier-composition-attacks.md`, and `content/research/retrieval-and-memory/azad-2026-title-anchors-entity-graphs.md`. |
| `node scripts/validate-paths.js` | 0 | Passed. |
| `node scripts/validate-references.js` | 0 | Passed; checked 2,412 entries (warnings on unrelated deprecated tools only). |
| `node scripts/check-architectures-migration-progress.js --enforce` | 0 | 47/47 architecture entries migrated (100%); 18 are `enrichment_status: draft`. |
| External URL check | 0 | 43 unique URLs across the 18 files; 0 non-2xx responses. |

## Fixes made to adopted files

- Repointed missing relative links in `agent-skill-storage`, `memory-retrieval-token-budget`, and `search-evidence-aggregation` to the existing `system-design/` pages.
- Created the three missing internal-link targets as part of this slice: `agent-harness-evaluation`, `kv-cache-residency`, and `sandboxed-computer-use-stack`.
- Changed undeclared tags in the seven new files to allowed taxonomy tags (`graphs`, `benchmark`, `security`, `tool-use`, `vision`, `efficiency`, `quantization`, `caching`, `memory`, `guardrails`).

## Flags for the coordinator

- `agent-harness-evaluation`, `kv-cache-residency`, and `sandboxed-computer-use-stack` were created partly to resolve broken links in the adopted partial files; they are full entries with their own sourced decision frameworks.
- All 18 entries remain `draft`; no hands-on benchmark or implementation test was performed. Source verification was abstract/page-level for arXiv papers.
- The shared-tree duplicate-ID and safety-tag errors are outside this slice and need fixes from the research agents before the combined branch can pass the full CI gate.
