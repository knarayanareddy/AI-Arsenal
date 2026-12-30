# Projects — benchmarks/evaluation and training/alignment slice

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


Date: 2026-12-28
Slice: `projects-evals-training`

## Result

- **Target:** 13 new project entries.
- **Actual:** 13 new project entries (7 in `content/projects/benchmarks-and-evals/`, 6 in `content/projects/training-and-alignment/`).
- All entries use `added_date: "2026-12-28"`, `last_reviewed: "2026-12-28"`, `added_by: repo-maintainer`, `reviewed_by: null`, `enrichment_status: draft`.
- No existing entries, generated files, scripts, schemas, or other agents' files were edited. No generation command, commit, or push was run.

## Created entries

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `tool-eval-bench` | `content/projects/benchmarks-and-evals/tool-eval-bench.md` | https://github.com/SeraphimSerapis/tool-eval-bench | Release v3.3.0, 2026-12-14 | Repo pushed 2026-12-25, 458 stars, Python, MIT; README confirms 69 standard + 47 Hard Mode scenarios and serving probes; docs and license fetched. No benchmark run. |
| `rsibench` | `content/projects/benchmarks-and-evals/rsibench.md` | https://github.com/AgentExams/RSIBench | Paper posted 2026-12-24; repo created 2026-12-25 | 68 stars, Python, Apache-2.0; README confirms 168 tasks across six domains (154 under defaults) and sealed train/test protocol; project page checked. No run. |
| `cyber-jev-bench` | `content/projects/benchmarks-and-evals/cyber-jev-bench.md` | https://github.com/inclusionAI/cyber-jev-bench | Leaderboard V1.0 published 2026-12-25; repo created 2026-12-24 | 27 stars, JavaScript (recorded as Other), MITNC-1.0; README confirms 127 text models / 92,980 questions and 60 vision models / 64,414 questions; items private. No scoring run. |
| `dogmabench` | `content/projects/benchmarks-and-evals/dogmabench.md` | https://github.com/SEEK-Bio/DogmaBench | Paper/v0.1.0 release 2026-12-24 | Repo created 2026-12-02, pushed 2026-12-25, 33 stars, Python, Apache-2.0; README confirms 46 tasks and Harbor packaging; paper and license fetched. No Harbor run. |
| `benchsage` | `content/projects/benchmarks-and-evals/benchsage.md` | https://github.com/yixuantt/BenchSage | Paper posted 2026-12-24; repo created 2026-12-23 | 2 stars, Python, Apache-2.0; README confirms 269 skills from 1,167 benchmarks and four-role pipeline; pipeline docs and license fetched. No pipeline run. |
| `evolvingresearch` | `content/projects/benchmarks-and-evals/evolvingresearch.md` | https://github.com/zjukg/EvolvingResearch | Paper and dataset released 2026-12-24; leaderboard update 2026-12-26 | 1 star, Python, MIT; README confirms 150 tasks / 543 turns, four scenarios, and DeepSeek-V4-Pro judge; evaluation guide checked. No scoring run. |
| `cadflow-bench` | `content/projects/benchmarks-and-evals/cadflow-bench.md` | https://github.com/wangyuchi369/CADFlow_Bench | Paper posted 2026-12-24; repo created 2026-12-24 | 14 stars, Python, MIT; repo pushed 2026-12-25; README confirms 130 tasks, 5,173 criteria, FreeCAD/KiCad and Harbor 0.23.0 runner; dataset and scoring docs fetched. No benchmark run. |
| `halo` | `content/projects/training-and-alignment/halo.md` | https://github.com/whitecircle/halo | Releases 1.3.1 (2026-12-09) and 1.3.2 (2026-12-27) | Repo pushed 2026-12-26, 2,766 stars, Python; custom Halo License (Apache-2.0 plus supplemental terms) read; README confirms parallelism, async GRPO, image tags and updates. Benchmarks self-reported; no training run. |
| `grad` | `content/projects/training-and-alignment/grad.md` | https://github.com/Gradiated/grad | Show HN 2026-12-14 (234 points); releases v0.12.0 2026-12-27 and v0.12.1 2026-12-28 | Repo created 2026-11-26, pushed 2026-12-28, 1,730 stars, Python, MIT; README confirms CLI/SDKs, recipes, beta status, and coming-soon recipes; docs links fetched. No training run. |
| `mini-verl` | `content/projects/training-and-alignment/mini-verl.md` | https://github.com/DaoyuanLi2816/mini-verl | Releases v0.17.0 (2026-12-24) and v0.18.0 (2026-12-25) | Repo pushed 2026-12-27, 316 stars, Python, Apache-2.0; README confirms single-GPU PPO/GRPO/OPD runtime, resume, export and measured L4/A100 claims (self-reported). No GPU run. |
| `openeta-rl` | `content/projects/training-and-alignment/openeta-rl.md` | https://github.com/OpenMOSS/OpenETA-RL | Repo created 2026-12-25; ETA-RL-27B model released 2026-12-26 | 26 stars, Python, Apache-2.0; README confirms 186 training tasks, 438 multi-simulator evaluation tasks, Clean MCP interface, five harnesses, FSDP2 core, real-robot stack, and author-reported results. No robot or training run. |
| `shipyard-rl` | `content/projects/training-and-alignment/shipyard-rl.md` | https://github.com/ghidav/shipyard | Release v0.5.0 / PyPI shipyard-rl 0.5.0, 2026-12-22 | Repo pushed 2026-12-22, 5 stars, Python, Apache-2.0; README confirms Harbor-native recipes, Trainer API, proxy recording, and Tinker/Modal quickstart dependencies. No training run. |
| `rlsmith` | `content/projects/training-and-alignment/rlsmith.md` | https://github.com/Savi-Swar/rlsmith | Repo created 2026-12-24 | 0 stars, Python, MIT; README explicitly marks pre-release and CPU-only testing with no real-model GPU result; commands, limits and license fetched. No training or service test. Zero-star schema warning recorded below. |

## Rejected or deferred candidates

| Candidate | Reason |
|---|---|
| OpenBMB/UltraEval-Audio | Duplicate: existing catalog URL/title and `content/projects/benchmarks-and-evals/` coverage was already present in the ID/URL sets. |
| google-deepmind/gbench (v0.8.0, 2026-12-26) | Duplicate: existing `gbench` project entry added 2026-12-26. |
| VoxellInc/rag-contradiction-benchmark | `ungh.cc` returned an error for the repository and the primary repo could not be verified; rejected as unverifiable. |
| framerslab/agentos-bench (v2026.12.0, 2026-12-24) | Repo existed since 2026-04-28 with 0 stars; release is recent but public signal is weak; deferred. |
| esube-ai/ldm-bench (v2.3.0, 2026-12-26) | New 0-star repo with a large dataset claim; deferred for low public signal rather than padding the slice. |
| nohalf-lab/nohalf-bench (v0.1.0, 2026-12-24) | 0 stars and very small public surface; deferred. |
| Chelsea-19/CPQ-Harness-Bench (v2.0.0, 2026-12-21) | 0 stars; niche 216-attempt synthetic CPQ replay; deferred. |
| TraceCraft (arXiv:2612.40269, 2026-12-24) | Code is published on GitCode rather than GitHub; project schema requires a verified `github_url`; deferred. |
| OpenFrontier-10K (2026-12-25) | Dataset hosted on Hugging Face with no verified GitHub repository for the project schema; deferred. |
| LumiOpen Silo-SFT pipeline (2026-12-22) | Workflow lives inside the larger `LumiOpen/dispatcher` repo rather than a standalone project surface; deferred. |

## Validation

Run from `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal` on 2026-12-28 against the shared working tree. Other agents were writing sibling files at the same time, so global failures are listed with their scope.

| Command | Exit | Result for this slice |
|---|---:|---|
| `node scripts/validate-schema.js` | 1 | 0 errors on my 13 files; 1 warning: `content/projects/training-and-alignment/rlsmith.md: github_stars is 0; run update-star-counts.js before public launch`. Global failure: 3 errors in sibling `anydive.md` / `skyfall.md` primary-language values. |
| `node scripts/validate-taxonomy.js` | 1 | 0 findings on my 13 files. Global failures were unknown tags in sibling project files (e.g. `hipengine.md`, `zinc.md`). |
| `node scripts/validate-structure.js` | 0 | Passed: 2,209 content entries. |
| `node scripts/validate-internal-links.js` | 1 | 0 findings on my 13 files. Global failures were broken relative links in sibling project files. |
| `node scripts/validate-editorial-quality.js --all` | 1 | 0 findings on my 13 files. Global failure: 2 new findings in sibling `plumb.md` and `hy4-1-flash.md`. |
| `node scripts/check-duplicates.js` | 1 | 0 duplicate IDs for my 13 entries. Global failure: duplicate sibling IDs `anydive` and `pirate-context-protocol`. |

### External URL check

- Extracted 70 unique URLs from my 13 files. Three are placeholder endpoints inside code snippets (`localhost`, `127.0.0.1`, `your-endpoint.example`) and were not treated as live resources.
- 61 content URLs returned HTTP 200 on the first parallel pass.
- Five GitHub 429 responses were retried and returned 200: `rlsmith/LICENSE`, `tool-eval-bench/docs/methodology.md`, `cyber-jev-bench/docs/SCORING.md`, plus two resolved via raw equivalents below.
- One 404 (`cyber-jev-bench/blob/main/docs/README.md`) was fixed to `https://github.com/inclusionAI/cyber-jev-bench/tree/main/docs` and rechecked at 200.
- Two GitHub browser URLs still returned 429 on retry (`CADFlow_Bench/docs/scoring.md`, `halo/LICENSE`); their raw files at `raw.githubusercontent.com` returned HTTP 200. All 67 content URLs were therefore resolved or raw-verified.

## Flags for the coordinator

- `rlsmith` has `github_stars: 0`, matching the repository at fetch time; the schema validator emits a non-fatal warning. It was kept because the README documents a distinctive preflight-and-verdict RL workflow and was created inside the window, but it is the weakest public-signal entry in this slice.
- `benchsage` (2 stars), `evolvingresearch` (1 star), and `shipyard-rl` (5 stars) are also early. They pass on released research artifacts, paper/benchmark relevance, or recent active releases, not on star count.
- Licenses need human review before promotion: `cyber-jev-bench` uses source-available `MITNC-1.0` (MIT + No Claude), and `halo` uses a custom Apache-2.0 plus supplemental terms license with a TaaS revenue threshold and attribution condition.
- Star counts in frontmatter come from the `ungh.cc` metadata fetch made on 2026-12-28; values can differ by a few stars from `api.github.com` snapshots taken at a different time.
- No taxonomy gaps were needed for this slice.
