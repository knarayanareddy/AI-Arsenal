# Projects slice report — inference engines and benchmarks/evals

- Slice owner: `projects-serving`
- Date: 2026-12-26
- Assigned folders: `content/projects/inference-engines/`, `content/projects/benchmarks-and-evals/`
- Target: 25 new projects (minimum 22 only if fewer candidates pass QA)
- Result: **25 created** — 13 in `inference-engines`, 12 in `benchmarks-and-evals`

## Created entries

| # | ID | Folder | GitHub URL | Metadata checked 2026-12-26 |
|---:|---|---|---|---|
| 1 | `sonar-engine` | inference-engines | https://github.com/dphnAI/sonar | 1,922 stars; pushed 2026-12-26; AGPL-3.0; docs 200; README + license fetched. Canonical repo redirects from PygmalionAI/aphrodite-engine. |
| 2 | `tabbyapi` | inference-engines | https://github.com/theroyallab/tabbyAPI | 1,577 stars; pushed 2026-12-25; AGPL-3.0; README + license fetched; production disclaimer recorded. |
| 3 | `koboldcpp` | inference-engines | https://github.com/LostRuins/koboldcpp | 12,631 stars; pushed 2026-12-25; AGPL-3.0; README + license fetched. |
| 4 | `nixl` | inference-engines | https://github.com/ai-dynamo/nixl | 1,436 stars; pushed 2026-12-26; Apache-2.0 per SPDX header; README + LICENSE fetched. |
| 5 | `vllm-production-stack` | inference-engines | https://github.com/vllm-project/production-stack | 2,779 stars; pushed 2026-11-07; Apache-2.0; docs 200; README + license fetched. |
| 6 | `web-llm` | inference-engines | https://github.com/mlc-ai/web-llm | 19,511 stars; pushed 2026-12-12; Apache-2.0; docs 200; arXiv 2412.15803 200. |
| 7 | `ogx` | inference-engines | https://github.com/ogx-ai/ogx | 8,482 stars; pushed 2026-12-24; MIT; docs 200; README confirms Llama Stack → OGX rename. |
| 8 | `executorch` | inference-engines | https://github.com/pytorch/executorch | 5,258 stars; pushed 2026-12-24; BSD-3-Clause from LICENSE; docs 200. |
| 9 | `litert` | inference-engines | https://github.com/google-ai-edge/LiteRT | 3,785 stars; pushed 2026-12-26; Apache-2.0; docs 200. |
| 10 | `iree` | inference-engines | https://github.com/iree-org/iree | 4,065 stars; pushed 2026-12-26; Apache-2.0; docs 200. |
| 11 | `ik-llama-cpp` | inference-engines | https://github.com/ikawrakow/ik_llama.cpp | 3,656 stars; pushed 2026-12-26; MIT; README + license fetched. |
| 12 | `xllm` | inference-engines | https://github.com/xLLM-AI/xllm | 1,652 stars; pushed 2026-12-26; Apache-2.0; docs 200; arXiv 2510.14686 200. |
| 13 | `deepinfer` | inference-engines | https://github.com/deepseek-ai/DeepInfer | 28,241 stars; pushed 2026-12-16; Apache-2.0; README + license fetched. |
| 14 | `vlmevalkit` | benchmarks-and-evals | https://github.com/open-compass/VLMEvalKit | 4,528 stars; pushed 2026-12-25; Apache-2.0; README + Quickstart fetched. |
| 15 | `openevals` | benchmarks-and-evals | https://github.com/langchain-ai/openevals | 1,276 stars; pushed 2026-12-25; MIT; docs 200. |
| 16 | `agentevals` | benchmarks-and-evals | https://github.com/langchain-ai/agentevals | 777 stars; pushed 2026-12-14; MIT; README + license fetched. |
| 17 | `inspect-evals` | benchmarks-and-evals | https://github.com/UKGovernmentBEIS/inspect_evals | 796 stars; pushed 2026-12-24; MIT; docs 200. |
| 18 | `harbor` | benchmarks-and-evals | https://github.com/laude-institute/harbor | 8,422 stars; pushed 2026-12-25; Apache-2.0; docs 200. |
| 19 | `mle-bench` | benchmarks-and-evals | https://github.com/openai/mle-bench | 1,829 stars; pushed 2026-12-22; MIT from LICENSE; arXiv 2410.07095 200. |
| 20 | `swe-bench-pro-os` | benchmarks-and-evals | https://github.com/scaleapi/SWE-bench_Pro-os | 585 stars; pushed 2026-11-25; MIT; dataset 200. |
| 21 | `swe-smith` | benchmarks-and-evals | https://github.com/SWE-bench/SWE-smith | 855 stars; pushed 2026-12-21; MIT; docs 200; arXiv 2504.21798 200. |
| 22 | `agentcompass` | benchmarks-and-evals | https://github.com/open-compass/AgentCompass | 244 stars; pushed 2026-12-25; Apache-2.0; docs 200; arXiv 2607.13705 200. |
| 23 | `claw-eval` | benchmarks-and-evals | https://github.com/claw-eval/claw-eval | 979 stars; pushed 2026-12-15; MIT; docs 200; arXiv 2604.06132 200. |
| 24 | `gbench` | benchmarks-and-evals | https://github.com/google-deepmind/gbench | 305 stars; pushed 2026-11-24; Apache-2.0; docs 200. |
| 25 | `olmo-eval` | benchmarks-and-evals | https://github.com/allenai/olmo-eval | 84 stars; pushed 2026-12-25; Apache-2.0; README + license fetched. |

All 25 entries use `added_date: 2026-12-26`, `last_reviewed: 2026-12-26`, `added_by: repo-maintainer`, `enrichment_status: draft`.

## Verification method and limits

- Repository metadata (`github_stars`, `pushedAt`, default branch, description) came from `https://ungh.cc/repos/<owner>/<repo>` fetched on 2026-12-26. Licenses came from the GitHub repository page's `spdxId` or the raw LICENSE file. Primary language and feature claims came from the repository README, docs, or the LICENSE/package files.
- Docs URLs and paper URLs listed in frontmatter were checked for HTTP 200 on 2026-12-26. A sweep of external `https://` URLs in these 25 files returned 200 for all checked URLs; the only non-200 results were local `localhost` and `127.0.0.1` examples, which are not expected to resolve.
- No model serving run, installation, Kubernetes deployment, or benchmark evaluation was executed. Claims such as feature lists, supported hardware, task counts, and maintainer-reported results are attributed to the fetched README or paper, not independently measured here.

## Rejected or deferred candidates

Already covered in the catalog (as tools, projects, research, or benchmark entries), so not duplicated:

- Inference: OpenLLM, Xinference (`content/tools/serving-and-deployment/inference.md`), LMCache, Mooncake, KServe, Ramalama, MLX-LM, Triton Inference Server, vLLM Ascend, Jan, Torchchat, ONNX Runtime GenAI, OpenVINO GenAI.
- Evaluation: LM Evaluation Harness, Inspect AI, OpenAI Evals, Giskard, TruLens, EvalScope, Promptfoo, Galileo, Evidently, LangWatch, AgentOps, Laminar, PyRIT, Garak, LLM Guard, DeepEval; HELM exists as a research entry, AlpacaEval as a benchmark entry, and Terminal-Bench as a legacy project entry.
- Model-scope duplicates: `meta-llama/llama-stack` redirects to `ogx-ai/ogx` and `PygmalionAI/aphrodite-engine` redirects to `dphnAI/sonar`; both are added under their current canonical names, not as separate old/new entries.

Rejected for inactivity (last push before the 2026-06-26 cutoff):

- `nomic-ai/gpt4all` (pushed 2025-05-27)
- `SJTU-IPADS/PowerInfer` (pushed 2026-05-11)
- `deepspeedai/DeepSpeed-MII` (pushed 2025-06-30)
- `second-state/LlamaEdge` (pushed 2026-02-08)
- `intel/ipex-llm` (pushed 2026-01-28)
- `GeeeekExplorer/nano-vllm` (pushed 2026-04-26)
- `pytorch/torchchat` (pushed 2025-09-10)
- `openai/simple-evals` (pushed 2026-04-22)
- `hegelai/prompttools` (pushed 2026-02-11)
- `microsoft/promptbench` (pushed 2026-02-20)
- `google/BIG-bench` (pushed 2024-07-19)
- `bigscience-workshop/promptsource` (pushed 2023-10-23)
- `AgentOps-AI/agentops` (pushed 2026-06-25; also already a tool entry)

Rejected for other quality reasons:

- `METR/task-standard` — README states METR is no longer maintaining the Task Standard and now uses Inspect to define tasks. Superseded.
- `mattpocock/evalite` — README states it is deprecated and Langfuse is the recommended replacement. Superseded.
- `OpenAgentHQ/openagent-eval` (17 stars), `datamllab/A2E` (48 stars), `maseval/MASEval` (45 stars) — active but very small/thin adoption signal compared with the selected 25; deferred.
- `the-kaitchup/kaiLLM` (34 stars), `Incept5-AI/inferd` (124 stars), `halt95/merlin-engine` (56 stars) — active but niche, low-adoption or single-experiment engines; deferred behind the 13 higher-signal inference projects.
- `UKGovernmentBEIS/inspect_cyber` (52 stars) — active and official, but narrower than Inspect Evals; deferred.
- `anthropics/petri`, `evalite/evalite`, `pydantic/pydantic-evals` — repository paths returned missing in ungh on 2026-12-26; not admitted without resolving a canonical URL.
- `PowerInfer`, `gpt4all`, etc. were not included despite name recognition because the freshness gate requires recent maintenance.

## Validation performed

Run from `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal` on the shared branch `content-expansion-2026-12-26` after all 25 files were written:

| Command | Exit | Result |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | Schema validation passed. Checked 1,752 content entries. |
| `node scripts/validate-taxonomy.js` | 0 | Taxonomy validation passed. Checked 1,752 content entries. |
| `node scripts/validate-structure.js` | 0 | Markdown structure validation passed. Checked 1,752 content entries. |
| `node scripts/validate-references.js` | 0 | Reference validation passed. Checked 1,752 entries. |
| `node scripts/validate-internal-links.js` | 0 | Internal link validation passed. Checked 1,848 files, 10,049 relative links. |
| `node scripts/validate-editorial-quality.js --all` | 0 | 454 findings, all suppressed by the existing baseline; no new findings. |
| `node scripts/check-duplicates.js` | 0 | Duplicate ID check passed. Checked 1,752 content entries. |

Earlier fixes made on these files after targeted validation: removed undeclared tag `audio` from `vlmevalkit`, removed undeclared tag `safety` from `claw-eval`, fixed relative links from `benchmarks-and-evals` to `inference-engines`, added technical terms to sections flagged by the editorial gate, and rewrote `deepinfer`'s Limitations to avoid echoing `avoid_if`.

## Gaps / notes for the coordinator

- `sonar-engine` is the renamed `PygmalionAI/aphrodite-engine` repository (`dphnAI/sonar`); `ogx` is the renamed Llama Stack repository (`ogx-ai/ogx`). The catalog may want alias notes or redirects in future search metadata.
- `swe-bench-pro-os` is a distinct project record for the SWE-bench Pro V2 harness/dataset; if a benchmark entry with a similar name is added by another agent, the coordinator should check whether the two should cross-reference or whether one should be renamed.
- `harbor` and `terminal-bench` both exist; Harbor documents the current Terminal-Bench 2.0 harness while the existing `terminal-bench` entry documents the legacy 1.x repository.
- No existing entries were edited. No generated files, schemas, scripts, or tests were changed. Nothing was committed or pushed.
