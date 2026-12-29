# Benchmarks slice — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


Target: 25 new benchmark entries in the 2026-12-08 to 2026-12-28 window.
Actual: **25** new benchmark entries. All are `enrichment_status: draft` with `last_reviewed: "2026-12-28"`.

No legacy files, generated data, scripts, schemas, or other agents' files were edited. No generation, commit, push, or PR was run.

## Created entries

All arXiv abs pages, official repositories/project pages, datasets, and leaderboard or results URLs were fetched on 2026-12-28. All entries use the exact benchmark schema (no `added_date`/`added_by`) and exact heading order.

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `vegbench` | `content/benchmarks/multimodal/vegbench.md` | https://vegbench.csail.mit.edu/ | arXiv:2612.40122 posted 2026-12-24; ICLR 2027 | 43,227 surveys, 359 alliances; HF dataset, GitHub, README command, results explorer checked. |
| `3dgameagentbench` | `content/benchmarks/code/3dgameagentbench.md` | https://3dgameagentbench.github.io/ | arXiv:2612.41291 posted 2026-12-24 | 65 games, 529 requests, 1,071 tests; leaderboard, CSV, GitHub, uv commands checked. |
| `aac-bench` | `content/benchmarks/multimodal/aac-bench.md` | https://hieugiaosu.github.io/AAC-Bench/ | arXiv:2612.40235 posted 2026-12-24; AAMAS 2027 Findings | 2,254 clips, 523 human-labelled; HF dataset, GitHub, runner commands, leaderboard checked. |
| `quickgamebench` | `content/benchmarks/agents/quickgamebench.md` | https://quickgamebench.com/ | arXiv:2612.40075 posted 2026-12-23 | 20 games; AI and human leaderboards, Harbor dataset, GitHub checked. |
| `iris-safety-evals` | `content/benchmarks/safety/iris-safety-evals.md` | https://github.com/reflection-oss/iris-safety-evals | arXiv:2612.40053 posted 2026-12-23 | 1,500 conversations, 15 harm categories; HF dataset and Inspect AI commands checked. |
| `h2wa` | `content/benchmarks/agents/h2wa.md` | https://jihyuk-byun.github.io/h2wa/ | arXiv:2612.39754v2 posted 2026-12-24 | 283 tasks, 15 live sites; project page, GitHub site assets, metrics checked. No local harness in repo (flagged). |
| `babeltox` | `content/benchmarks/safety/babeltox.md` | https://github.com/ARAVIND281/babeltox | arXiv:2612.39352 posted 2026-12-23 | Six languages, 26 models; README, commands, results_v2 instructions checked. |
| `latentrisk-ja` | `content/benchmarks/safety/latentrisk-ja.md` | https://github.com/1984akg/LatentRisk-JA | arXiv:2612.38683 posted 2026-12-23 | 16 principles, 146 scenarios, 1,202 rubrics; gated HF dataset and reproduction script checked. |
| `see2work` | `content/benchmarks/agents/see2work.md` | https://see2work.github.io/ | arXiv:2612.39200 posted 2026-12-23 | 120 tasks, 9 domains; HF dataset, GitHub evaluator, leaderboard checked. |
| `omniparsebench` | `content/benchmarks/retrieval-rag/omniparsebench.md` | https://github.com/datalab-to/omni_parse_bench | arXiv:2612.37952 posted 2026-12-22; dataset v1.1 | 57,697 tests, 4,532 pages; HF dataset, scorer 1.13.2, leaderboard docs and `opb` commands checked. |
| `ambiguity-nl2ltl` | `content/benchmarks/general-llm/ambiguity-nl2ltl.md` | https://github.com/murpyl/ambiguity-in-nl2tl | arXiv:2612.36541 posted 2026-12-22 | 97 ambiguous items, 294 controls; HF dataset and scoring command checked. |
| `social-lens` | `content/benchmarks/agents/social-lens.md` | https://social-lens.github.io/ | arXiv:2612.38043 posted 2026-12-22 | Mafia/Avalon games, release 0.0.1; GitHub commands, project page, dataset release checked. |
| `mopd-bench` | `content/benchmarks/evaluation-methods/mopd-bench.md` | https://aim-uofa.github.io/MOPD-Bench/ | arXiv:2612.36522 posted 2026-12-22 | 10 methods, 6 domains, 14 benchmarks; GitHub, HF org, eval commands checked. |
| `mas-babel` | `content/benchmarks/agents/mas-babel.md` | https://github.com/AndriusT/MAS-Babel | arXiv:2612.38051 posted 2026-12-22 | Multi-agent library; README install and cascade example checked. |
| `cover-ddi` | `content/benchmarks/safety/cover-ddi.md` | https://github.com/yaoli2022/COVER-DDI | arXiv:2612.40359 posted 2026-12-24 | 931 pairs, four regimes; README analysis commands and licence notes checked. |
| `peereval` | `content/benchmarks/evaluation-methods/peereval.md` | https://github.com/peereval-ai/peer_rank_tool | arXiv:2612.39779 posted 2026-12-23 | 7 models, 3 benchmarks, 40,156 judgments; leaderboard and install commands checked. |
| `openproblembench` | `content/benchmarks/general-llm/openproblembench.md` | https://huggingface.co/datasets/ontovira/OpenProblemBench-Counterexample | arXiv:2612.38824 posted 2026-12-23 | OPB-CE-Open and OPB-CE-30 splits; HF dataset checked. No official harness linked. |
| `lfbx` | `content/benchmarks/general-llm/lfbx.md` | https://huggingface.co/datasets/openeurollm/multilingual-lingsoft-fluency-benchmark | Dataset updated 2026-12-15; arXiv:2612.38906 posted 2026-12-23 | 4,595 shared / 14,675 broad items, 23 languages; HF dataset and paper checked. |
| `fred-sembench` | `content/benchmarks/retrieval-rag/fred-sembench.md` | https://github.com/wjh19990923/fred-sembench | arXiv:2612.38919 posted 2026-12-23 | 200 questions, 50 concepts, 100 facts; HF dataset, commands, ACL record checked. |
| `digital-tycho` | `content/benchmarks/agents/digital-tycho.md` | https://github.com/JianfengFD/Tycho | arXiv:2612.40894 posted 2026-12-22 | Pool 3 entrant kit, scoring rules, token commands, leaderboard checked. |
| `websitebench` | `content/benchmarks/agents/websitebench.md` | https://website-bench.com/ | arXiv:2612.39766 posted 2026-12-23 | 70 websites, 46,916 hidden tests; leaderboard, HF dataset, Harbor commands checked. |
| `researchtree` | `content/benchmarks/evaluation-methods/researchtree.md` | https://researchtree.online/ | arXiv:2612.39702 posted 2026-12-23 | 40 trees, 2,065 problems, 62,540 judgments; HF dataset, repo, analysis commands checked. |
| `wedex` | `content/benchmarks/agents/wedex.md` | https://worldengine.ai/wedex/ | arXiv:2612.40532 posted 2026-12-24 | 33 tasks, 7 models, 4,305 trials; leaderboard, harness repo, MuJoCo demo commands checked. |
| `raster-200k` | `content/benchmarks/multimodal/raster-200k.md` | https://huggingface.co/datasets/CNhow/Raster-200k | Dataset modified 2026-12-21; arXiv:2612.38821 posted 2026-12-23 | 206,889 question records, six capabilities; HF dataset, eval commands, GitHub checked. |
| `cs-if` | `content/benchmarks/general-llm/cs-if.md` | https://github.com/RamnathKumar181/CS-IF | arXiv:2612.41238 posted 2026-12-24 | 5,977 conversations, ten language pairs; HF dataset, paired CS/EN commands checked. |

## Category distribution

- agents: 8 (`quickgamebench`, `h2wa`, `see2work`, `social-lens`, `mas-babel`, `digital-tycho`, `websitebench`, `wedex`)
- safety: 4 (`iris-safety-evals`, `babeltox`, `latentrisk-ja`, `cover-ddi`)
- multimodal: 3 (`vegbench`, `aac-bench`, `raster-200k`)
- retrieval-rag: 2 (`omniparsebench`, `fred-sembench`)
- evaluation-methods: 3 (`mopd-bench`, `peereval`, `researchtree`)
- general-llm: 4 (`ambiguity-nl2ltl`, `openproblembench`, `lfbx`, `cs-if`)
- code: 1 (`3dgameagentbench`)

## Rejected or deferred candidates

- `Blender-RSI` (arXiv:2612.36324) — official GitHub URL returned 404; deferred.
- `NextDuplex` (arXiv:2612.39541) — repository says full codebase, benchmark datasets, and harness are "coming soon"; deferred.
- `RADFACETS` (arXiv:2612.39475) — data release is "coming soon" and development data are limited to registered shared-task participants; deferred.
- `BlindSpot` (arXiv:2612.40628) — GitHub README says status "coming soon"; no runnable harness; deferred.
- `MobiCLI` (arXiv:2612.37049) — benchmark and code "will be released soon"; deferred.
- `Production Engineering Benchmark (PEB)` (arXiv:2612.37838) — HF dataset is a public showcase with graders, hidden tests, reference solutions, and shared verifier withheld; tasks are not runnable as released; deferred.
- `DocLayout-MM-RAG Bench` (arXiv:2612.38955) — Zenodo record is live, but archive download returned HTTP 403 from this environment and no evaluation harness was linked; deferred.
- `CRRBench` (arXiv:2612.38322) — public repo is a 40-contract sample with dataset validation; the full 1,260-contract benchmark and harness are not fully public; deferred.
- `TailNLG` (arXiv:2612.40836) — data/experiment repo is live, but no documented scoring command was found and the repo predates the window; deferred.
- `AWKN-Mark` (arXiv:2612.41209) — project page says internal team runs all evaluations and setup is "coming soon"; deferred.
- `BenBiasEval` (arXiv:2612.40974) — data availability says release on acceptance; deferred.
- `Auth2State` (arXiv:2612.40465) — anonymous code URL returned Cloudflare HTTP 403 from this environment; deferred.
- `EvolvingResearch`, `CADFlow`, `DogmaBench`, `RSIBench`, and `BenchSage` — already covered by sibling project entries in this shared worktree; excluded here to avoid duplicate coverage.

## Validation

Run from `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal` on 2026-12-28 after all 25 entries were written. These are full-tree results and passed with exit 0:

| Command | Exit | Result |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | Passed; checked 2,461 content entries. |
| `node scripts/validate-taxonomy.js` | 0 | Passed; checked 2,461 content entries after removing undeclared `safety` tags from six entries. |
| `node scripts/validate-structure.js` | 0 | Passed; checked 2,461 content entries. |
| `node scripts/validate-internal-links.js` | 0 | Passed; 2,557 files, 13,229 relative links. |
| `node scripts/validate-editorial-quality.js --all` | 0 | No new findings; baseline is current. |
| `node scripts/check-duplicates.js` | 0 | Passed; checked 2,461 content entries, no duplicate IDs. |

External URL check for the 25 files: 107 unique public URLs checked with a browser user agent; 106 returned 2xx/3xx on the first pass and the remaining GitHub leaderboard-doc URL returned 200 on retry after a transient 429. The only other URL in the files is the local `http://127.0.0.1:8811/v1` example base URL from the AAC-Bench README, which was not fetched.

## Flags for the coordinator

- `safety` is not a declared tag in `TAXONOMY.md`; I removed it from `h2wa`, `social-lens`, `babeltox`, `cover-ddi`, `iris-safety-evals`, and `latentrisk-ja`. If a `safety` tag is desired, it needs a taxonomy change by the maintainer.
- `h2wa` has no local harness in its GitHub repository; the repo hosts the project site/results, and tasks/leaderboard are on the public project page.
- `lfbx` has a live Hugging Face dataset and paper; I did not find a packaged LFBx-specific runner in the `OpenEuroLLM/oellm-eval` README at review time, so How to Run documents dataset download and points to the paper's scoring definition.
- `openproblembench` has a live HF dataset but no official harness linked from the dataset card; How to Run documents dataset download.
- `ambiguity-nl2ltl` repository URL was corrected from a dead `nl2ltl` spelling to the canonical `https://github.com/murpyl/ambiguity-in-nl2tl`.
- No files were generated; the coordinator should regenerate `data/`, indexes, and stats after merging the full batch.
