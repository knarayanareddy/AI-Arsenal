# slice-23-benchmarks-2 — 2026-12-27

25 benchmark entries reviewed, 25 refreshed, 0 source-unreachable, 10 notable corrections. All 25 have `last_reviewed: "2026-12-27"`, `leaderboards[].last_checked: "2026-12-27"`, and a dated `enrichment_notes` record (≤400 chars). Every URL in the slice (68 unique) returned HTTP 200, with no redirects or generic landing pages. Frozen leaderboard/score snapshots dated 2026-07 were re-verified as links but not re-sampled; notes say so.

## Per-entry changes

| Path | What changed |
|---|---|
| `content/benchmarks/general-llm/mmlu-pro.md` | Dates/notes; fixed BenchLM URL to `/benchmarks/mmlu-pro` (frontmatter + Resources). |
| `content/benchmarks/general-llm/mmlu.md` | Dates/notes; replaced dead Papers With Code link with Hugging Face `cais/mmlu` dataset; updated Open LLM Leaderboard URL to canonical `open-llm-leaderboard/open_llm_leaderboard`; removed PwC from snapshot attribution; footer date. |
| `content/benchmarks/general-llm/simpleqa.md` | Dates/notes only. |
| `content/benchmarks/general-llm/truthfulqa.md` | Dates/notes; footer date. |
| `content/benchmarks/multimodal/chartqa.md` | Dates/notes; replaced dead Papers With Code link with Hugging Face `HuggingFaceM4/ChartQA` dataset (frontmatter + Resources). |
| `content/benchmarks/multimodal/mathvista.md` | Dates/notes; labelled `paperswithcode.co` leaderboard link as a mirror (still live); footer date; updated "check the live leaderboard" line to re-checked 2026-12-27. |
| `content/benchmarks/multimodal/mmbench.md` | Dates/notes; footer date; updated "check the live leaderboard" line to re-checked 2026-12-27. |
| `content/benchmarks/multimodal/mmmu.md` | Dates/notes; replaced the 401 Hugging Face `MMMU/MMMU-Pro` space with the `MMMU/MMMU_Pro` dataset/leaderboard page; updated "check the live leaderboard" line. |
| `content/benchmarks/multimodal/mmstar.md` | Dates/notes; replaced dead Papers With Code link with Hugging Face `Lin-Chen/MMStar` dataset; refreshed "as of" observation date. |
| `content/benchmarks/multimodal/seed-bench.md` | Dates/notes; corrected paper title from "Generative Images" to "Generative Comprehension"; footer date. |
| `content/benchmarks/multimodal/video-mme.md` | Dates/notes only. |
| `content/benchmarks/retrieval-rag/beir.md` | Dates/notes; updated "check the live leaderboard" line to re-checked 2026-12-27. |
| `content/benchmarks/retrieval-rag/frames.md` | Dates/notes only. |
| `content/benchmarks/retrieval-rag/loft.md` | Dates/notes only. |
| `content/benchmarks/retrieval-rag/msmarco.md` | Dates/notes; replaced dead Papers With Code link with Hugging Face `microsoft/ms_marco` dataset; footer date. |
| `content/benchmarks/retrieval-rag/natural-questions.md` | Dates/notes; replaced dead Papers With Code link with Hugging Face `google-research-datasets/natural_questions`; reworded snapshot attribution and re-check advice; footer date. |
| `content/benchmarks/retrieval-rag/rgb.md` | Dates/notes; corrected arXiv ID from `2312.10336` to `2309.01431` (leaderboard entry + Resources); footer date. |
| `content/benchmarks/retrieval-rag/ruler.md` | Dates/notes only. |
| `content/benchmarks/safety/agentdojo.md` | Dates/notes only. |
| `content/benchmarks/safety/agentharm.md` | Dates/notes only. |
| `content/benchmarks/safety/do-not-answer.md` | Dates/notes; fixed repo to `Libr-AI/do-not-answer` (frontmatter, clone, Resources); added Hugging Face dataset link; corrected dataset facts to 5 risk areas / 12 harm types / 61 specific harms; fixed paper citation to Wang et al., "Do-Not-Answer: A Dataset for Evaluating Safeguards in LLMs", arXiv:2308.13387 (EACL 2024 Findings); named the arXiv:2506.11094 leaderboard entry (Scales of Justitia survey); footer date. |
| `content/benchmarks/safety/harmbench.md` | Dates/notes; updated "check the live leaderboard" line to re-checked 2026-12-27. |
| `content/benchmarks/safety/jailbreakbench.md` | Dates/notes; corrected arXiv ID from `2404.02195` to `2404.01318`; updated "check the live leaderboard" line; footer date. |
| `content/benchmarks/safety/salad-bench.md` | Dates/notes; fixed repo/dataset URL to `OpenSafetyLab/SALAD-BENCH` (frontmatter, clone, Resources); added Hugging Face leaderboard link; updated "check the live site" line; footer date. |
| `content/benchmarks/safety/strongreject.md` | Dates/notes only. |

## Notable corrections

1. **Do-Not-Answer**: wrong repository (`StevenLSW/Do-Not-Answer`, 404), wrong paper citation (`arXiv:2309.14167` "Do Anything Now"), and wrong dataset breakdown (12 risk areas). Now points to `Libr-AI/do-not-answer`, arXiv:2308.13387, and 5 risk areas / 12 harm types / 61 harms.
2. **RGB**: arXiv ID corrected to `2309.01431` (the old `2312.10336` is an unrelated unlearning paper).
3. **JailbreakBench**: arXiv ID corrected to `2404.01318` (the old `2404.02195` is an unrelated physics paper).
4. **SEED-Bench**: paper title corrected to "SEED-Bench: Benchmarking Multimodal LLMs with Generative Comprehension".
5. **SALAD-Bench**: repo/dataset URL moved from `PhoebusSi` to `OpenSafetyLab`; added the Hugging Face leaderboard.
6. **MMMU**: Hugging Face MMMU-Pro space returns 401; replaced with the live `MMMU/MMMU_Pro` dataset/leaderboard page.
7. **Papers With Code shutdown**: five `.com` links now redirect to generic/stale pages (MMLU, ChartQA, MMStar, MS MARCO, Natural Questions). Replaced with the specific Hugging Face dataset pages; MMLU's Open LLM Leaderboard URL updated to its canonical space path.
8. **MMLU-Pro**: BenchLM leaderboard URL now uses the canonical `/benchmarks/mmlu-pro` path.
9. **MathVista**: the live `paperswithcode.co` leaderboard mirror is kept and labelled as a mirror; the official MathVista leaderboard remains first.
10. **do-not-answer survey link**: `arXiv:2506.11094` identified as "The Scales of Justitia: A Comprehensive Survey on Safety Evaluation of LLMs" (Liu et al., 2025) instead of the generic "Safety survey (context)".

## Sources unreachable

None. All 68 URLs resolved to HTTP 200 on 2026-12-27.
