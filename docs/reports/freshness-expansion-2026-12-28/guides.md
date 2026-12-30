# Guides slice report — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


Owner: guides agent. Scope: `content/skills/applied/` only, plus this report.

## Target and actual count

- Target: 14 new guide entries.
- Actual: **14 new entries** in `content/skills/applied/`, all `entry_type: guide`, `section: skills`, `enrichment_status: draft`, `added_date: 2026-12-28`, `last_reviewed: 2026-12-28`, `added_by: repo-maintainer`.
- No existing guide files or other files were edited. No generation command, commit, or push was run.

## Entries written

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `operating-rag-in-production` | `content/skills/applied/operating-rag-in-production.md` | https://builder.aws.com/content/3Nx4wl4CtVHGE300kDBZlAh8EDU/operating-rag-in-production-evaluation-observability-and-cost-optimisation-on-amazon-bedrock | AWS Builder Center article, 2026-12-25 | Full article read; CI gate, canary, Athena SQL, feedback triage, golden-set JSONL and cost controls recorded. Vendor walkthrough; no AWS test. |
| `running-local-llms-in-datasette` | `content/skills/applied/running-local-llms-in-datasette.md` | https://simonwillison.net/2026/Dec/9/running-local-llms/ | Simon Willison Advent Day 9, 2026-12-09 | Post read; plugin README read (repo created 2026-12-05). Install command, config options, models, and security defaults from README. No install test. |
| `sandboxing-agent-code-execution-with-sprites` | `content/skills/applied/sandboxing-agent-code-execution-with-sprites.md` | https://simonwillison.net/2026/Dec/15/fly-sprites-datasette-agent/ | Fly Sprites 2.0 and Simon Willison demo, 2026-12-15 | Post, Fly Sprites 2.0 post, and plugin README read. Offline-default policy, host approvals, token requirements, and limits recorded. No paid sandbox run. |
| `tracing-slow-sql-in-datasette-with-opentelemetry` | `content/skills/applied/tracing-slow-sql-in-datasette-with-opentelemetry.md` | https://simonwillison.net/2026/Dec/22/opentelemetry-traces/ | Datasette Advent Day 22, 2026-12-22 | Post and `datasette-otel-viewer` README read. Viewer install command, privacy defaults, retention, provider conflict, and seven-million-flight example recorded. No database benchmark run. |
| `guarding-memory-driven-tool-calls` | `content/skills/applied/guarding-memory-driven-tool-calls.md` | https://arxiv.org/abs/2612.40629 | arXiv:2612.40629, posted 2026-12-24 | Abstract and metadata read. Authorization amplification, ATLAS-Scope mechanisms, 0.84% UTCS / 95.56% BTS, 8 zero-UTCS panels. No code link; no implementation run. |
| `auditing-agent-memory-deletion` | `content/skills/applied/auditing-agent-memory-deletion.md` | https://arxiv.org/abs/2612.41075 | arXiv:2612.41075, posted 2026-12-24 | Abstract and metadata read. Remnant audit, 200 users/27B model, 98.5% landmark recovery, recomputed-summary and single-question audit findings. Code forthcoming per abstract; no run. |
| `budgeting-agent-memory-selection-and-order` | `content/skills/applied/budgeting-agent-memory-selection-and-order.md` | https://arxiv.org/abs/2612.38351 and https://arxiv.org/abs/2612.41406 | AdaMem 2026-12-23; Memory in the Last Place 2026-12-24 | Both abstracts and metadata read. AdaMem ALFWorld 53.2→54.6 and BREAK SARI 84.2→87.6; last-place 0.461 net solved functions/failed with CI 0.346–0.576 and budget result 4.0 vs 30.8. No code run. |
| `evaluating-agent-benchmarks-with-adaptive-sampling` | `content/skills/applied/evaluating-agent-benchmarks-with-adaptive-sampling.md` | https://arxiv.org/abs/2612.40453 | Titrate, arXiv:2612.40453, posted 2026-12-24 | Abstract and metadata read. Tolerance/coverage results, 30% MAE reduction, 91–97% coverage vs as low as 73%, about 20% fewer runs for multi-attempt tasks. No code link; no harness run. |
| `verifying-agent-completion-with-production-replay` | `content/skills/applied/verifying-agent-completion-with-production-replay.md` | https://arxiv.org/abs/2612.37838 | Production Engineering Benchmark, submitted 2026-12-22 | Abstract and metadata read. 41 tasks, 10 public, 40 models, 31% top full-pass, 76% false-done below 0.5 after replay, harm score and control solutions. No code link; no run. |
| `building-executable-agent-benchmarks` | `content/skills/applied/building-executable-agent-benchmarks.md` | https://arxiv.org/abs/2612.40707 | BenchSage, arXiv:2612.40707, posted 2026-12-24 | Abstract and metadata read. 1,167 sources → 269 skills, four-role pipeline, 14 solvers, 30 benchmarks, coding and scientific-discovery failure modes. No code link; no run. |
| `testing-kv-cache-precision-and-admission-in-vllm` | `content/skills/applied/testing-kv-cache-precision-and-admission-in-vllm.md` | https://github.com/vllm-project/vllm/releases/tag/v0.36.0 and https://github.com/vllm-project/vllm/issues/77219 | vLLM v0.36.0 release 2026-12-25; issue #77219 opened 2026-12-23 | Release notes and issue read. FP8/NVFP4 KV changes and Hopper JIT caveat; issue's +3.68% slowdown, 44 preemptions, −1.49% with output reservation. Issue measurements are on vLLM 0.31.0; no GPU test. |
| `serving-looped-sparse-models-with-vllm` | `content/skills/applied/serving-looped-sparse-models-with-vllm.md` | https://vllm.ai/blog/2026-12-23-glm54-day0 | GLM-5.4 day-0 support, 2026-12-23 | vLLM post and linked recipe read; v0.36.0 release checked. Slot mapping, DFlash2 slot indices, PCP×DCP flags, hardware sections, and TP8 step-time table recorded. Vendor numbers; synthetic acceptance lengths. |
| `porting-speech-models-to-browser-with-webgpu` | `content/skills/applied/porting-speech-models-to-browser-with-webgpu.md` | https://robert.wittams.com/posts/earshot/ | Earshot published 2026-12-08; repo created 2026-12-08 | Author post, repo README, model page, and Space checked. 290 MB 4-bit export, WER table, external data, WebGPU decoder, script chain, browser/mobile limits. No build or audio test. |
| `evaluating-deep-research-agents-across-turns` | `content/skills/applied/evaluating-deep-research-agents-across-turns.md` | https://arxiv.org/abs/2612.41016 | EvolvingResearch, arXiv:2612.41016, posted 2026-12-24 | Abstract and metadata read; linked GitHub repository verified HTTP 200. 150 tasks, 543 turns, four scenarios, three scoring dimensions, five-model findings. No benchmark run. |

## Rejected or deferred candidates

- **Armin Ronacher, “Endings and Beginnings” (2026-12-27)** — read in full; deferred. It is an industry reflection rather than a concrete engineering procedure with a verifiable implementation path.
- **Nuplay, “Context engineering after RAG” (2026-12-24)** — deferred. The post describes a vendor's direction and says it is not shipped features or its own results, so it was not used for an implementation guide.
- **TAGGRAPH v2 (arXiv:2612.36145, 2026-12-22)** — deferred. Strong memory-retrieval source, but the slice already had three memory guides and a fourth would overlap them; worth a later guide or benchmark note.
- **Memory as Program / MemAP (arXiv:2612.38570, 2026-12-23)** — deferred. Overlaps sibling tip work on executable-procedure memory and the memory-selection guide.
- **Simon Willison, `llm-openai-via-codex 0.1a1` (2026-12-18)** — deferred. Valid release note, but narrower than the 14 selected topics and mainly a plugin compatibility fix.
- **More vLLM hardware guides** — deferred. The vLLM posts carry enough material for several guides, but two distinct ones (KV cache admission/precision and looped/sparse serving) were kept to avoid repetition.
- **General “how to use a coding agent” guide** — rejected as duplicate/too generic against the existing `agent-design`, `context-engineering`, and learning-path guides; no specific 2026-12-08..2026-12-28 procedure with a clear scope was selected.

## Validation results

Run from the repository root on 2026-12-28 against the shared tree. Other agents' files were changing during the run; the exit codes below are the actual results, and the second table lists findings on this slice's 14 files.

| Command | Exit | Result |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | Passed 2,412 entries; zero findings on the 14 guide files. Pre-existing/non-guide `free_tier_limits` warnings remain on other tool files. |
| `node scripts/validate-taxonomy.js` | 1 | Zero findings on the 14 guide files. Global failure came from sibling `evaluation-and-safety` entries using undeclared `safety` tags. |
| `node scripts/validate-structure.js` | 0 | Passed 2,412 entries; zero findings on the 14 guide files. |
| `node scripts/validate-internal-links.js` | 0 | Passed 2,508 files and 13,229 relative links after fixing the `choose-llm` relative path in the GLM-5.4 guide. |
| `node scripts/validate-editorial-quality.js --all` | 1 | Zero findings on the 14 guide files. Global failure came from sibling research entries with missing detail. |
| `node scripts/check-duplicates.js` | 1 | Zero duplicate IDs involving the 14 guide files. Global failure was a duplicate `fakhreddine-2026-audit-starvation` ID in two sibling research folders. |
| `node scripts/validate-references.js` | 0 | Passed 2,412 entries; zero findings on the 14 guide files. |

Fixes made during validation: removed trailing periods from all 14 `description` fields to match the card/list convention; corrected the `choose-llm` relative path in `serving-looped-sparse-models-with-vllm.md`.

### External URL check

Extracted 41 URL-like strings from the 14 files and fetched them with a browser user agent. **39 real external URLs returned HTTP 200.** Two remaining matches were extraction artifacts from inline code backticks: the local Datasette URL `http://127.0.0.1:8790/` (not an external resource) and a duplicated backtick-suffixed recipe URL; `https://recipes.vllm.ai/zai-org/GLM-5.4` returned 200 in a separate check. No dead external URL was found.

## Flags for the coordinator

- Several guides rely on single vendor or author sources (AWS Builder Center, Simon Willison demos, vLLM blog, Wittams post / Earshot self-report). Their claims are recorded as reported results, not independent validation.
- Memory and agent-benchmark guides are abstract-level reviews; no hands-on implementations or independent reproductions were run.
- vLLM issue #77219 measurements use vLLM 0.31.0, not v0.36.0; the guide states that limitation explicitly.
- The guide IDs and content are draft entries awaiting maintainer review; no generated data or counts were refreshed by this slice.
