# Tools / model-layer slice — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


## Target and actual count

- **Assigned folder:** `content/tools/model-layer/` only.
- **Target:** 10 new tool entries. **Actual:** 10 new tool entries, all `enrichment_status: draft`, `added_date: 2026-12-28`, `last_reviewed: 2026-12-28`, `added_by: repo-maintainer`, `reviewed_by: null`.
- No existing entries, generated files, scripts, schemas, taxonomy values, tests, or other agents' reports were edited. No commit, push, or generation command was run.
- **Window rule:** primary event between 2026-12-08 and 2026-12-28. One entry (OpenPond) has an earlier product introduction (2026-11-03); its window event is the 2026-12-08 to 2026-12-22 SDK/desktop release activity plus 2026-12-16 and 2026-12-26 launch listings. This is flagged below.

## Entries written

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `ai21-platform` | `content/tools/model-layer/ai21-platform.md` | https://www.ai21.com/blog/ai21-post-training-platform | AI21 Platform announcement, 2026-12-16 | Read full announcement and docs.ai21.com overview; expert-gated evals, CPT/SFT/DPO/GRPO/OPD, harness tuning, versioned assets, handoff bundle. Sales-only; no public price. AI21 pages return 403 to plain curl and 2xx to a browser-style fetch/reader. No hands-on test. |
| `agnes-harness-posttrain` | `content/tools/model-layer/agnes-harness-posttrain.md` | https://github.com/AgnesAI-Labs/agh-app-posttrain | Plugin repo created 2026-12-08; v0.24.1 and public launch 2026-12-25 | Checked plugin repo, README/PR history, base `agnes-harness` repo (5,442 stars), and launch coverage dated 2026-12-25 to 2026-12-28. Apache-2.0, TypeScript, 2 stars; SFT/CPT/DPO/GRPO/SWE-RL, approvals, eval and weight export. Hosted compute prices not published. No hands-on test. |
| `applied-compute-data-engine` | `content/tools/model-layer/applied-compute-data-engine.md` | https://appliedcompute.com/research/data-engine | Data Engine announcement, 2026-12-22 | Read full launch post and AC2 docs; early access; agent swarms build harnesses, environments, tasks and graders in a network-isolated VPC with monitor agents. Company reports 54.8% quality-task contribution and held-out gains; no independent replication. No public pricing. No hands-on test. |
| `zettabyte` | `content/tools/model-layer/zettabyte.md` | https://zettabyte.com/zcloud/on-demand | Self-service GPU cloud launch, 2026-12-28 | Checked press release, on-demand page, pricing, console and secondary coverage. H100 SXM5 80GB, 8 per node, 400Gb NDR InfiniBand; US$3.20/GPU-hour on demand, US$2.80 reserved; no Slurm, VMs or bare metal. Company availability/price claims; no independent benchmark. No hands-on test. |
| `roguelm` | `content/tools/model-layer/roguelm.md` | https://github.com/italianconcerto/roguelm | Repo created 2026-12-09; Show HN 2026-12-25 (98 points) | Checked repo, README, LICENSE, PyPI and HN summary; Apache-2.0 Python package, 166 stars on 2026-12-28. Rotates MLP neuron pairs to reduce refusals without fine-tuning; author-reported 95-97% to 7.9% (Gemma 4) and 8.6% (Qwen4) refusal rates with MMLU-Pro declines. Safety risk; no independent replication. No hands-on test. |
| `frugl` | `content/tools/model-layer/frugl.md` | https://ambujone.github.io/frugl/ | Repo created 2026-12-04; Fresh Weights launch 2026-12-11; Show HN 2026-12-23 | Checked landing, repo, README, docs guide and license; MIT, Rust-dominant compiler/language, 20 stars on 2026-12-28. Emits C/CUDA/Metal and plans buffers before training; README reports 467/500 review labels and 154/187 receipt answers. Maker-run tests; no independent reproduction. No hands-on test. |
| `ruskin` | `content/tools/model-layer/ruskin.md` | https://github.com/williamkgmartin/ruskin | Repo created 2026-12-05; Show HN 2026-12-23 | Checked repo, README, license and HN Showcase analysis; MIT, Python, 18 stars on 2026-12-28. Direct-GGUF QLoRA trainer for MoE models; streams experts across VRAM, RAM, page cache and NVMe; exports safetensors and GGUF LoRA adapters. Headline speed is maker-run; no independent test. No hands-on test. |
| `openpond` | `content/tools/model-layer/openpond.md` | https://openpond.ai/ | SDK 1.2.0 and App releases 2026-12-08 to 2026-12-22; launch listings 2026-12-16/26 | Checked site, docs, pricing, changelog, GitHub releases and MIT license. Ponder Training was introduced 2026-11-03; window event is release activity and launch listings, flagged below. Free hosted plan; A100/H100/B200 rates; 5 stars on 2026-12-28. No hands-on test. |
| `ferro-model-catalog` | `content/tools/model-layer/ferro-model-catalog.md` | https://www.ferrolabs.ai/models | Release v2026.12.21, 2026-12-22 | Checked GitHub release, README, architecture docs, website and license; Apache-2.0 Go pipeline compiles YAML model files into JSON. Release reports 3,018 models/83 providers, site 2,973, README 2,551; repo 4 stars, pushed 2026-12-28. No hands-on test. |
| `promptpro` | `content/tools/model-layer/promptpro.md` | https://github.com/jacob-adm/promptpro | Repo created 2026-12-07; release v1.1.19 on 2026-12-25; launch post 2026-12-26 | Checked repo, README, manual, architecture docs, releases and license; Apache-2.0 Tauri/React/Rust app with SQLite, version history, extension, CLI and MCP; 2 stars on 2026-12-28. v1.1.18/1.1.19 fixed template-injection flaws; DB not encrypted; macOS/Linux only. No hands-on test. |

## External URL check

Extracted all unique `http(s)` URLs from the 10 files and fetched them with a browser-style user agent:

- **47 unique URLs.** 46 returned HTTP 2xx on the first pass. One GitHub docs URL returned 429 and returned 200 on retry.
- AI21 pages returned 403 to plain `curl` and 2xx to the browser-style fetch/reader; both the announcement and docs were read. The announcement URL and contact-sales URL may still need allowlisting or browser-style handling in the repository link checker.

## Rejected or deferred candidates

| Candidate | Reason |
|---|---|
| PromptBranch (`github.com/PromptBranch/promptbranch`) | Duplicate: `promptbranch` already exists in `content/tools/dx-and-tooling/`. |
| Promplify (`promplify.com`) | 2025 launch (Product Hunt 2025-01-15; repo created 2025-01-08); outside the window despite a Dec 2026 roundup. |
| ProofHound (`proofhound.org`) | Repository created 2026-05-24, site launched June 2026, last push 2026-11-27; outside the window. |
| Pydantic AI Model Registry (`pydantic.dev/models`) | HN post 2026-11-30 and site launch predate the window; Fresh Weights listing on 2026-12-24 does not make it a new tool. |
| AngelSlim (`github.com/Tencent/AngelSlim`) | Repo created 2025-07-04 and latest GitHub release v0.5.0 on 2026-06-22; a Dec 27 attention post does not supply a new release or launch in the window. |
| Tokedex (`github.com/ArtificialAnalysis/tokedex`) | Repo created 2026-12-02 and announced 2026-12-03; outside the window even though a v0.1.9 release appeared later in December. |
| MS-SWIFT 5.0 (`github.com/modelscope/ms-swift`) | Release in window, but `ms-swift` already exists as a project entry; avoided duplicate. |
| Grad (`github.com/Gradiated/grad`) | Show HN 2026-12-14, but a sibling agent already added the project entry `grad`; not duplicated as a tool. |
| NexCloud (`physionlabs.ai/nexcloud`) | Beta waitlist; public preview planned for January 2027. Not usable today under the brief's tools bar. |
| Loopwise (`github.com/demartinogiuseppe/loopwise`) | New repo 2026-12-15 but only 1 HN point and 2 stars on 2026-12-28; deferred as low-signal relative to the ten admitted tools. |
| Prompt Compressor (kettertom, `github.com/kettertom/prompt-compressor`) | First published 2026-11-27; the Dec 22 release is an update to an older package. A separate `Stason1985/prompt-compressor` clone had 2 stars and a closed hosted compressor; deferred. |
| Datadog Prompt Management, LaunchDarkly prompt sync, PromptBuild Teams | Features added to existing platforms; umbrella/duplicate risk rather than new standalone tools. |
| Boomi Agentstudio fine-tuning, Palantir Model Studio fine-tuning, SageMaker AI optimizer | Features embedded in established platforms; no separate standalone product with public pricing/docs was verified. Google Model Specializer is early-access research, not usable today. |
| PromptHub v0.7.3 | Dec 24 changelog release adds MCP support to an older product; deferred as an older tool rather than a new one. |

## Validation results

Run from the repository root on 2026-12-28 against the shared tree (other agents were writing concurrently). Findings are for the 10 files in this slice unless noted.

| Command | Exit | Result |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | **Passed.** Checked 2,312 entries; 0 findings on this slice. Pre-existing warning remains on `content/tools/serving-and-deployment/vllm-tool.md` (other agent/existing file). |
| `node scripts/validate-taxonomy.js` | 1 | **0 findings on this slice** after fixing tags. One unrelated finding remains: `content/tools/evaluation-and-observability/fast-prompt-guard.md` uses undeclared tag `prompt-injection` (another agent's file). |
| `node scripts/validate-structure.js` | 0 | **Passed.** Checked 2,312 entries; 0 findings on this slice. |
| `node scripts/check-duplicates.js` | 0 | **Passed.** Checked 2,312 entries; no duplicate IDs. |
| `node scripts/validate-internal-links.js` | 0 | **Passed.** Checked 2,408 files, 13,010 relative links; 0 findings on this slice. |
| `node scripts/validate-editorial-quality.js --all` | 1 | **0 findings on this slice** after fixing six TL;DR/section overlaps. Remaining findings are repeated-paragraph reports in other agents' `content/research/agents-and-reasoning/` files (e.g. `yao-2026-lambda-meta-genesis.md`, `zhu-2026-authorization-preserving-context.md`). |
| Local frontmatter length check | 0 | All 10 descriptions ≤160, pricing details ≤240, verdict rationales ≤200 and enrichment notes ≤400 characters; no description trailing periods. |

Fixes made during validation:

- Removed trailing periods from all 10 descriptions.
- Replaced undeclared tags with declared tags from `TAXONOMY.md` (Domain, Capability, Infrastructure and Quality sections).
- Rewrote three TL;DR blocks that echoed frontmatter (Agnes, PromptPro, Ruskin) and three Limitations sections that echoed `avoid_when` (Applied Compute Data Engine, OpenPond, Zettabyte).
- Removed a placeholder resource line from the Agnes entry.

## Flags and gaps for the coordinator

- **PromptPro placement:** It is a prompt-management tool. Prompt tooling canonically sits in `content/tools/dx-and-tooling/` (where `promptbranch` and `promptkit` live), but this slice was constrained to `content/tools/model-layer/`. The coordinator should consider moving `promptpro.md` to `dx-and-tooling` and changing `phase` to `dx-and-tooling`; `job: [prompt-management]` stays valid.
- **OpenPond window event:** Ponder Training was introduced on 2026-11-03. The entry's window event is the 2026-12-08 to 2026-12-22 release activity plus 2026-12-16 and 2026-12-26 launch listings. If the coordinator wants every item to have a first-launch date inside the window, remove or replace this entry.
- **AI21 Platform:** No public price and sales-only access; `cost_model: paid` with `pricing_detail` noting the commercial process. Its public pages may return 403 to the repository link checker.
- **Agnes post-training plugin:** The plugin has 2 stars and is at 0.24.1; the base harness is much larger and is a developer preview. Hosted compute pricing is not published.
- **Taxonomy gap:** Tool `job` has no dedicated post-training, model-editing or GPU-cloud value. Rogue uses `fine-tuning`; AI21/Agnes use `fine-tuning` and `evaluation`; Applied Compute uses `fine-tuning` and `data-labeling`; Zettabyte uses `fine-tuning` and `deployment`.
- **Other agents' findings at final check:** `fast-prompt-guard.md` has an undeclared `prompt-injection` tag; several `research/agents-and-reasoning` entries trigger `repeated-paragraph`. Neither set belongs to this slice.
- No generation command, commit, push, or PR was run.
