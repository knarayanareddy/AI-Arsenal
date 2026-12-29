# Tips slice report — agents-and-orchestration, rag-and-retrieval, prompting, debugging-and-observability

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


Date: 2026-12-28
Slice: `tips-agent-rag`
Target: 12 new tips. Actual: **12** (3 in each of the four assigned phases).

All entries carry `added_date: "2026-12-28"`, `last_reviewed: "2026-12-28"`, `added_by: repo-maintainer`, `verification_status: community-reported`, and `enrichment_status: draft`.

## Created entries

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `run-memory-free-attempts-before-injecting-a-prior-record` | `content/tips-and-tricks/agents-and-orchestration/run-memory-free-attempts-before-injecting-a-prior-record.md` | https://arxiv.org/abs/2612.41406 | arXiv preprint, 2026-12-24 | API abstract + abs page; offline MBPP+/HumanEvalFix study; no hands-on run. |
| `run-agent-memory-as-executable-procedures` | `content/tips-and-tricks/agents-and-orchestration/run-agent-memory-as-executable-procedures.md` | https://arxiv.org/abs/2612.38570 | arXiv preprint, 2026-12-23 | API abstract + abs page; WebArena paper; no hands-on run. |
| `rate-agent-guidance-by-observed-effectiveness` | `content/tips-and-tricks/agents-and-orchestration/rate-agent-guidance-by-observed-effectiveness.md` | https://arxiv.org/abs/2612.37377 | arXiv preprint, 2026-12-22 | API abstract + abs page; bandit-selected guidance study; no hands-on run. |
| `store-graph-triplets-in-a-separate-search-index` | `content/tips-and-tricks/rag-and-retrieval/store-graph-triplets-in-a-separate-search-index.md` | https://arxiv.org/abs/2612.40121 | arXiv preprint, 2026-12-24 | API abstract + abs page; offline customer-support corpus study; no hands-on run. |
| `increase-candidate-pool-when-memory-retrieval-underfills-the-budget` | `content/tips-and-tricks/rag-and-retrieval/increase-candidate-pool-when-memory-retrieval-underfills-the-budget.md` | https://arxiv.org/abs/2612.40094 | arXiv preprint, 2026-12-24 | API abstract + abs page; LongMemEval/LoCoMo study; no hands-on run. |
| `keep-edge-memory-writes-llm-free` | `content/tips-and-tricks/rag-and-retrieval/keep-edge-memory-writes-llm-free.md` | https://arxiv.org/abs/2612.39825 | arXiv preprint, 2026-12-23 | API abstract + abs page; Android/iPhone/Raspberry Pi 5 study; no hands-on run. |
| `classify-known-vs-unknown-questions-before-stating-the-closed-book-answer` | `content/tips-and-tricks/prompting/classify-known-vs-unknown-questions-before-stating-the-closed-book-answer.md` | https://arxiv.org/abs/2612.39682 | arXiv preprint, 2026-12-23 | API abstract + abs page; ten open-weight models, 1B–70B; no hands-on run. |
| `separate-search-hunches-from-retrieved-evidence` | `content/tips-and-tricks/prompting/separate-search-hunches-from-retrieved-evidence.md` | https://arxiv.org/abs/2612.40000 | arXiv preprint, 2026-12-23 | API abstract + abs page; 1,499 recorded sessions; no hands-on run. |
| `route-long-local-context-prompts-to-retrieval-or-cloud` | `content/tips-and-tricks/prompting/route-long-local-context-prompts-to-retrieval-or-cloud.md` | https://arxiv.org/abs/2612.39960 | arXiv preprint, 2026-12-23 | API abstract + abs page; one Apple M4 Pro, 3 local + 7 hosted configs; no hands-on run. |
| `validate-the-scorer-before-comparing-parser-or-model-outputs` | `content/tips-and-tricks/debugging-and-observability/validate-the-scorer-before-comparing-parser-or-model-outputs.md` | https://arxiv.org/abs/2612.37952 | arXiv preprint, 2026-12-22 | API abstract + abs page; OmniParseBench scorer analysis; no hands-on run. |
| `log-the-semantic-contract-beside-numeric-answers` | `content/tips-and-tricks/debugging-and-observability/log-the-semantic-contract-beside-numeric-answers.md` | https://arxiv.org/abs/2612.38919 | arXiv preprint, 2026-12-23 | API abstract + abs page; FRED-SemBench/Iris pilot, 200 questions; no hands-on run. |
| `track-per-agent-model-calls-and-tool-starts-with-tracing-callbacks` | `content/tips-and-tricks/debugging-and-observability/track-per-agent-model-calls-and-tool-starts-with-tracing-callbacks.md` | https://github.com/openai/openai-agents-python/pull/6993 | Merged PR, created 2026-12-23, merged 2026-12-24 | PR description read; callback semantics only; no SDK run. |

## Gap fills

- **Agents-and-orchestration:** adds memory admission timing, compiled procedural memory, and outcome-weighted guidance. Existing tips cover memory scope/trust/expiry and context compaction, not these three mechanisms.
- **RAG-and-retrieval:** adds a graph-style second index without a graph database, candidate-pool sizing under a fixed memory budget, and LLM-free on-device memory writes.
- **Prompting:** adds known/unknown routing for closed-book answer hints, separating pre-search hunches from retrieved evidence, and local long-context routing.
- **Debugging-and-observability:** adds scorer validation, semantic-contract logging for numeric data, and per-agent tracing callback counters across retries and approval resumes.

## Rejected or deferred candidates

- `2612.39410` E-LongRAG (adaptive post-retrieval filtering) — deferred: overlaps existing `drop-low-similarity-chunks-with-a-score-threshold`; retained the more distinct candidate-pool sizing tip instead.
- `2612.37936` Mapper-Based Chunking — rejected: the study found Mapper did not outperform the best fixed-size baseline, so it did not support an actionable tip with a positive before/after.
- `2612.41080` Clarification Timing under a Fixed Search Budget — deferred: overlaps existing `ask-for-missing-inputs-before-solving`; its budget-timing nuance may fit an agent-reliability tip later.
- `2612.37853` Multimodal RAG for Brazilian regulatory documents — deferred: its hybrid identifier retrieval overlaps existing `add-hybrid-search-for-exact-terms`; the knowledge-graph negative result alone was too thin for a separate tip.
- arXiv API returned HTTP 429 during the later category sweep; the 40 candidates already fetched were used, and every selected arXiv abs page was fetched separately with HTTP 200.

## Validation results

Run from `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal` on 2026-12-28 against the shared working tree.

| Command | Exit | Result |
|---|---:|---|
| `node scripts/validate-schema.js` | 1 | 8 errors and 62 warnings globally, none on the 12 files (grep for the 12 slugs returned no matches). Failures are in sibling research entries. |
| `node scripts/validate-taxonomy.js` | 1 | 6 errors globally, none on the 12 files. Failures are in sibling architecture/research files (`security` tradeoff key and malformed `practical_applicability` values). |
| `node scripts/validate-structure.js` | 1 | 1 error globally, none on the 12 files; the error is a frontmatter parse error in `content/research/training-and-alignment/yao-2026-multilingual-alignment-paradox.md`. |
| `node scripts/validate-internal-links.js` | 0 | `Internal link validation passed. Checked 2433 file(s), 13032 relative link(s).` |
| `node scripts/validate-editorial-quality.js --all` | 1 | 426 findings, 425 suppressed by baseline; the 1 new finding is the same sibling parse error. Zero findings on the 12 files. |
| `node scripts/check-duplicates.js` | 0 | `Duplicate ID check passed. Checked 2336 content entries.` |
| Focused tip check | 0 | All 12 bodies are 248–301 words (ceiling 400); no banned words (`simply`, `just`, `easily`, `obviously`); all six required sections present; `enrichment_notes` are 139–174 characters. |
| External URL check | 0 | 12 unique URLs; all returned HTTP 200 on 2026-12-28. |

## Flags for the coordinator

- Two tip sources (`2612.40094`, `2612.40000`) also have research entries added by sibling agents (`koneru-2026-token-budget-memory`, `selvam-2026-good-hunch`). The tips do not duplicate the research IDs or texts, but the coordinator may want to add `related` links after all slices settle.
- Tip 12 documents callback names from the merged OpenAI Agents SDK PR; it was not exercised against the SDK.
- No existing entries, generated files, scripts, schemas, taxonomy, tests, or other agents' reports were edited. No commit, push, or generation command was run.
