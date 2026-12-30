# Tips — serving, cost, evaluation, fine-tuning slice (2026-12-28)

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


Target: 12 new tips. Actual: **12** (3 each in `inference-and-serving`, `cost-and-performance`, `evaluation`, and `fine-tuning`).

All entries are `added_date: 2026-12-28`, `last_reviewed: 2026-12-28`, `added_by: repo-maintainer`, `enrichment_status: draft`, `verification_status: community-reported`, `verified_by: null`. No existing content, generated files, scripts, schemas, or other agents' reports were edited. No commit, push, or generation command was run.

## Created entries

All 12 arXiv abs pages were fetched on 2026-12-28 and returned HTTP 200; metadata and abstracts were read from the arXiv API. These are abstract-level checks, not hands-on runs. Numeric results in the entries are reported as author-reported findings.

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `alert-on-reasoning-traces-truncated-before-the-answer` | `content/tips-and-tricks/inference-and-serving/alert-on-reasoning-traces-truncated-before-the-answer.md` | https://arxiv.org/abs/2612.24291 | ConciseQuant posted 2026-12-15 | Abs/abstract checked; 78% truncation-conversion finding and MATH-500 numbers are author-reported. |
| `validate-serving-simulator-against-fused-kernel-latency-before-capacity-planning` | `content/tips-and-tricks/inference-and-serving/validate-serving-simulator-against-fused-kernel-latency-before-capacity-planning.md` | https://arxiv.org/abs/2612.22271 | TierSim posted 2026-12-14 | Abs/abstract checked; simulator release described as planned, not assumed available. |
| `account-for-recurrent-state-when-measuring-prefix-cache-reuse` | `content/tips-and-tricks/inference-and-serving/account-for-recurrent-state-when-measuring-prefix-cache-reuse.md` | https://arxiv.org/abs/2612.17776 | Premix posted 2026-12-10 | Abs/abstract checked; hybrid-cache and TTFT figures are author-reported. |
| `expose-a-symbol-index-to-coding-agents-before-text-search` | `content/tips-and-tricks/cost-and-performance/expose-a-symbol-index-to-coding-agents-before-text-search.md` | https://arxiv.org/abs/2612.29124 | SWELSP posted 2026-12-17 | Abs/abstract checked; cost-reduction figures are author-reported. |
| `keep-authorization-facts-in-a-ledger-outside-compacted-context` | `content/tips-and-tricks/cost-and-performance/keep-authorization-facts-in-a-ledger-outside-compacted-context.md` | https://arxiv.org/abs/2612.32538 | LedgerGate / The Cost of Forgetting posted 2026-12-19 | Abs/abstract checked; trial counts and added calls are author-reported. |
| `filter-agent-changes-with-a-judge-only-when-replacements-are-cheap` | `content/tips-and-tricks/cost-and-performance/filter-agent-changes-with-a-judge-only-when-replacements-are-cheap.md` | https://arxiv.org/abs/2612.21234 | PreMortem posted 2026-12-13 | Abs/abstract checked; AUROC and time-per-success results are author-reported. |
| `report-rubric-sensitivity-before-acting-on-eval-deltas` | `content/tips-and-tricks/evaluation/report-rubric-sensitivity-before-acting-on-eval-deltas.md` | https://arxiv.org/abs/2612.16742 | When the Gain Is in the Ruler posted 2026-12-10 | Abs/abstract checked; audit figures are author-reported. |
| `re-annotate-top-retrieved-code-candidates-before-comparing-embeddings` | `content/tips-and-tricks/evaluation/re-annotate-top-retrieved-code-candidates-before-comparing-embeddings.md` | https://arxiv.org/abs/2612.33656 | Hidden Positives posted 2026-12-20 | Abs/abstract checked; audit percentages and MRR results are author-reported. |
| `separate-response-strategy-labels-from-quality-scores-in-conversation-evals` | `content/tips-and-tricks/evaluation/separate-response-strategy-labels-from-quality-scores-in-conversation-evals.md` | https://arxiv.org/abs/2612.26537 | Knowing How to Respond posted 2026-12-16 | Abs/abstract checked; Chatbot Arena label rates and agreement figures are author-reported. |
| `measure-forgetting-and-plasticity-on-every-sequential-post-training-checkpoint` | `content/tips-and-tricks/fine-tuning/measure-forgetting-and-plasticity-on-every-sequential-post-training-checkpoint.md` | https://arxiv.org/abs/2612.40958 | CoLES posted 2026-12-24 | Abs/abstract checked; suite size and continual-learning findings are author-reported. |
| `run-harm-and-attack-evals-after-domain-lora` | `content/tips-and-tricks/fine-tuning/run-harm-and-attack-evals-after-domain-lora.md` | https://arxiv.org/abs/2612.25563 | Dual-Null LoRA posted 2026-12-15 | Abs/abstract checked; datasets and safety results are author-reported. |
| `check-general-text-drift-after-merging-a-lora-adapter` | `content/tips-and-tricks/fine-tuning/check-general-text-drift-after-merging-a-lora-adapter.md` | https://arxiv.org/abs/2612.31817 | Post-Hoc Repair / CCF posted 2026-12-19 | Abs/abstract checked; KL, forgetting and HEx-PHI figures are author-reported. |

## Rejected or deferred candidates

- `2612.15016` (MintZero, multi-LoRA training) — deferred: contribution is a custom asynchronous training system; not a practical one-day tip for a standard stack.
- `2612.22714` (DEFECT, query-calibrated mixed-precision KV cache) — deferred: requires custom codebook calibration and a fused decoder; existing `test-fp8-kv-cache-on-long-contexts` covers the immediate evaluation practice.
- `2612.26269` (SP-LoRA continual learning) — deferred: method-specific subspace decomposition; the CoLES checkpoint-measurement tip covers the broader practical action.
- Other candidates from broad keyword sweeps were not retained when the abstract did not support a distinct engineering action or a checkable before/after change.
- No candidate was rejected as dead or out of window; all selected papers were posted between 2026-12-10 and 2026-12-24.

## Validation

Run from the repository root on 2026-12-28 against the shared tree (which includes other agents' new entries):

| Command | Exit | Result for these 12 files |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | Passed; checked 2,485 entries; no findings on these files (pre-existing warnings elsewhere). |
| `node scripts/validate-taxonomy.js` | 0 | Passed; no findings. |
| `node scripts/validate-structure.js` | 0 | Passed after fixing one banned word (`obviously`) and adjusting five titles to satisfy the imperative-verb heuristic; no findings on these files. |
| `node scripts/validate-internal-links.js` | 0 | Passed; checked 2,581 files and 13,229 relative links. |
| `node scripts/validate-editorial-quality.js --all` | 0 | 425 baseline findings suppressed; no new findings. |
| `node scripts/check-duplicates.js` | 0 | Passed; no duplicate IDs. |

Additional checks: all 12 bodies are 319–386 words (under the 400-word ceiling); no banned words (`simply`, `just`, `easily`, `obviously`) appear in the 12 files; all 12 source URLs returned HTTP 200; no existing tip cites any of the 12 arXiv IDs; all 12 IDs are new.

## Notes for the coordinator

- Taxonomy has no `safety` tag, so these tips use allowed tags such as `security`, `guardrails`, and `alignment`. The tip category enum also has no `fine-tuning` or `evaluation` category, so those entries follow existing patterns with `production-gotchas`, `debugging-llm-apps`, and `agent-reliability`.
- All entries are `draft` and `community-reported`; paper results have not been independently reproduced by Arsenal maintainers.
- Two files have long descriptive IDs that do not begin with an imperative verb; the validator does not require that for IDs, only for display titles.
