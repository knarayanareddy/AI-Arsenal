# Projects / foundation-models and inference-engines slice — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


- **Assigned folders:** `content/projects/foundation-models/` and `content/projects/inference-engines/` (new files only)
- **Target:** 13 new entries. **Actual:** 13 new entries (8 foundation models, 5 inference engines), all `enrichment_status: draft` and `last_reviewed: 2026-12-28`.
- **Ownership respected:** no existing content, generated files, scripts, schemas, taxonomy, tests, or other agents' reports were edited. No commit or push was made. No generation command was run.
- **Window:** 2026-12-08 through 2026-12-28 inclusive. Repositories with older creation dates (`zinc`, `muse-inference`, `inferzero`, `hipengine`) are included only for a release or open-sourcing event inside the window.

## Created entries

Repository metadata was fetched from the GitHub REST API and `ungh.cc` on 2026-12-28. Stars are the values returned on that date. Primary pages (README, license, model card, release notes, or blog) were fetched on 2026-12-28. No model was trained, served, or run locally.

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `theta` | `content/projects/foundation-models/theta.md` | https://github.com/weightspacelabs/theta | Repo created and release blog 2026-12-08; v1.0.2 release 2026-12-09 | 845 stars; pushed 2026-12-18; MIT; Python; README, blog, arXiv:2612.25075 read; reconstruction results author-reported |
| `longcat-audiodit2` | `content/projects/foundation-models/longcat-audiodit2.md` | https://github.com/meituan-longcat/LongCat-AudioDiT2 | Repo created and HF weights 2026-12-09 | 42 stars; pushed 2026-12-14; MIT; Python; README and HF cards read; Seed-ZH and RTFx figures author-reported |
| `hydra-1-flash` | `content/projects/foundation-models/hydra-1-flash.md` | https://github.com/perplexityai/hydra | Repo created 2026-12-16; HF model 2026-12-15; release 2026-12-16 | 150 stars; pushed 2026-12-27; Rust; Apache-2.0 code, MIT weights; HF card 321B, arXiv:2612.35149; Vals AI results as quoted on card |
| `agent-venus` | `content/projects/foundation-models/agent-venus.md` | https://github.com/inclusionAI/Agent-Venus | Repo and HF cards 2026-12-22; pushed 2026-12-28 | 102 stars; Apache-2.0; Python; 35B-A3B Apache-2.0 and 125B-A6B other licence; README notes vLLM examples are configuration-checked, not end-to-end verified |
| `sensenova-decision-4b` | `content/projects/foundation-models/sensenova-decision-4b.md` | https://github.com/OpenSenseNova/SenseNova-Decision | Repo created 2026-12-21; weights announced 2026-12-22; GGUF 2026-12-24 | 123 stars; pushed 2026-12-28; Apache-2.0; Python; README and HF card (177 likes); Decision Index scores author-reported |
| `hy4-1-flash` | `content/projects/foundation-models/hy4-1-flash.md` | https://github.com/Tencent-Hunyuan/Hy4.1-flash | Repo created 2026-12-22; weights released 2026-12-24 | 118 stars; pushed 2026-12-24; Tencent Hy License 1.0; language field unspecified (`Other`); HF card 518 likes; README + LICENSE read |
| `superintelligence-1` | `content/projects/foundation-models/superintelligence-1.md` | https://github.com/CyberTofue/Superintelligence-1 | Repo created 2026-12-22; v1.0.0 2026-12-25; v1.1.0 2026-12-26 | 279 stars; pushed 2026-12-27; Apache-2.0; Python; README, release notes, HF card; all benchmark claims author-reported |
| `dm1-flash` | `content/projects/foundation-models/dm1-flash.md` | https://github.com/dexmal/opendm | HF model created 2026-12-25; release coverage 2026-12-28 | 2,621 stars; pushed 2026-12-28; Apache-2.0; Python; DM1-Flash card linked to OpenDM repo; benchmarks author-reported |
| `infire` | `content/projects/inference-engines/infire.md` | https://github.com/cloudflareresearch/infire | Open-sourced in Cloudflare blog 2026-12-11 | 221 stars; repo created 2026-11-26; pushed 2026-12-10; Apache-2.0; Rust; blog + metadata read; benchmark vs SGLang 0.5.18 is Cloudflare-internal; not production-ready |
| `zinc` | `content/projects/inference-engines/zinc.md` | https://github.com/zolotukhin/zinc | v0.6.0 released 2026-12-26; v0.7.0 released 2026-12-27 | 578 stars; pushed 2026-12-28; MIT; Zig; README + metadata; throughput figures author-measured on R9700/RX 9070 XT |
| `muse-inference` | `content/projects/inference-engines/muse-inference.md` | https://github.com/meta-models/muse-inference | Repo created 2026-12-08; release candidates through v0.1.0rc7 (pushed 2026-12-26) | 786 stars; pushed 2026-12-26; Apache-2.0; Python; README + release notes; requires macOS 26.2+ / CUDA 13.2 / ROCm 10.0 |
| `inferzero` | `content/projects/inference-engines/inferzero.md` | https://github.com/rizagp/inferzero | Release 2026.12.28.01 dated 2026-12-28 | 214 stars; repo created 2026-10-16; pushed 2026-12-28; Apache-2.0; C++; README + metadata; Intel-focused, one-maintainer experimental project |
| `hipengine` | `content/projects/inference-engines/hipengine.md` | https://github.com/shisa-ai/hipEngine | v0.13.0 release tag 2026-12-27; changelog 2026-12-28 | 106 stars; pushed 2026-12-28; AGPL-3.0; Python; README + release notes; author-run benchmarks on Radeon 8060S and W7900 |

## Gap filled

- Foundation models: added weight-space modeling (`theta`), open diffusion TTS (`longcat-audiodit2`), asynchronous multi-agent RL research weights plus harness (`hydra-1-flash`), safety-trained computer-use agents (`agent-venus`), small multimodal decision outputs (`sensenova-decision-4b`), long-context multimodal MoE (`hy4-1-flash`), sub-100M reasoning training transparency (`superintelligence-1`), and an open robotics VLA policy (`dm1-flash`).
- Inference engines: added a Rust/CUDA reference engine with RDMA prefill/decode disaggregation (`infire`), a Zig Radeon-first GGUF engine (`zinc`), Meta's first-party Muse local runtime (`muse-inference`), an Intel iGPU/Arc engine with MoE SSD streaming (`inferzero`), and a ROCm-native RDNA3/Strix Halo server (`hipengine`).

## Rejected or deferred candidates

- `Ling-3.3-flash` — Hugging Face weights published 2026-12-24/25, but no official GitHub repository was located; project schema requires a GitHub URL. Deferred.
- `GLM-5.4` — weights published 2026-12-23 on `zai-org/GLM-5.4`, but the canonical code repo `zai-org/GLM-5` is already represented by the existing `glm-5` entry; skipped as family/URL duplicate in this slice.
- `Muse Glimmer 1.5` — model weights are Hugging Face-only; its official GitHub repo is `meta-models/muse-inference`, which is added as an inference-engine entry instead of duplicating the URL.
- `Nemotron-Labs Cascade-3-30B-A3B` — research page and HF weights published 2026-12-18; no official GitHub model repository located; a third-party GGUF repo was not treated as canonical. Deferred.
- `Olmo Research Preview 72B-A4B` — gated, non-commercial research preview with a publication embargo; not a public production model. Deferred.
- `Mistral 5 Nano` / `Mistral 5 Flash` previews — already covered by existing `mistral5-nemochonk`.
- `ZONOS3-Small` — already exists as `zonos3-small`.
- `WeMM-Embedding-Omni` — already covered by `wemm-embedding` and the related paper entry.
- `Qwen-Audio-3.1-Jev` — weights created 2026-11-30 and official blog published 2026-12-03, before the 2026-12-08 window start; also weights are CC-BY-NC-SA-4.0 while code is MIT. Deferred.
- `SPECTER3` — repo `allenai/specter3` is live and active, but had 8 stars and an embedding-model scope with less public signal in the window; deferred for quota.
- `SkyAudio-V1` — repo created 2026-12-03 and release news dated 2026-12-09, but clear open-weight release and licence details were not verified within the window; deferred.
- `TRELLIS.2 Turbo` — repo created 2026-12-16 and launch coverage 2026-12-24/25; weights depend on the separately licensed DINOv3 encoder; deferred for quota.
- `Bienenelfe-Mini` — HF weights and arXiv report 2026-12-12; no official GitHub model repository located. Deferred.
- `INTELLECT-4` — HF weights 2026-12-18 and stack repos (`prime-rl`, `verifiers`, `prime-agent`), but no dedicated GitHub model repo found. Deferred.
- `goinfer` v0.28.0 — release 2026-12-26, Apache-2.0, Go, pure-Go engine; repository had 32 stars, so deferred for limited public signal while stronger engine candidates met the target.
- `Kimi K3.2 Flash` — hosted/API announcement 2026-12-22; open weights announced only for the coming weeks, not live. Rejected as not yet available.
- `Qwen-Audio-Jev` Python package was checked but not added after the out-of-window decision above.
- Other repositories checked and rejected as duplicates or wrong phase included `hy4` (existing entry) and existing model entries for Qwen4, Kimi K3, DeepSeek V3/R1, and Gemma 3, which are referenced only as alternatives.

## Validation results

Run from `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal` on 2026-12-28 while other agents were writing to the shared tree.

| Command | Exit | Result for this slice |
|---|---:|---|
| `node scripts/validate-schema.js` | 1 | 0 findings on the 13 files. Global failures came from other agents' files (for example `content/projects/agent-systems/anydive.md`, `skyfall.md`, and `content/projects/frameworks/anydive.md`: `primary_language` enum). |
| `node scripts/validate-taxonomy.js` | 1 | 0 findings on the 13 files after replacing undeclared tags. Global failures came from other agents' files (for example `zerostack-client-sdk.md`). |
| `node scripts/validate-structure.js` | 0 | Passed; checked 2,214 content entries; 0 findings on this slice. |
| `node scripts/validate-paths.js` | 0 | Passed; 0 findings on this slice. |
| `node scripts/validate-references.js` | 0 | Passed; 0 findings on this slice. |
| `node scripts/validate-internal-links.js` | 1 | 0 findings on the 13 files after fixing two relative links. Global command failed on other agents' files. |
| `node scripts/check-duplicates.js` | 1 | 0 findings on the 13 files. Global failures were duplicate IDs in other agents' slices (`anydive`, `pirate-context-protocol`). |
| `node scripts/validate-editorial-quality.js --all` | 1 | 0 findings on the 13 files after reworking `hy4-1-flash` Limitations to remove frontmatter echo. Global findings remained on other agents' files. |

Fixes made during validation: replaced undeclared tags across the new files; pointed `sensenova-decision-4b` to `../inference-engines/semantic-router.md`; pointed `infire` to `../../tools/serving-and-deployment/mooncake.md`; rewrote the `hy4-1-flash` Limitations section to reduce overlap with `avoid_if` frontmatter.

External URL check: 72 unique URLs appear across the 13 files, including three localhost example endpoints in code blocks. All 69 external URLs returned HTTP 200 on retry; one GitHub documentation URL returned a transient 429 on the first sweep and 200 on retry.

## Flags for the coordinator

- `hy4-1-flash` uses `primary_language: Other` because GitHub reports no single detected language for the repository and the tree is mixed; its license is the custom Tencent Hy License 1.0.
- `agent-venus` has mixed licensing: `Agent-Venus-35BA3B` is Apache-2.0 while `Agent-Venus-125BA6B` uses a custom licence; the project-level repo is Apache-2.0.
- `hydra-1-flash` combines MIT model weights with an Apache-2.0 Rust harness; the project frontmatter records the MIT weight licence and the body states the code licence.
- `dm1-flash` uses the existing OpenDM repository (`github.com/dexmal/opendm`), which predates the window; the DM1-Flash HF model was created 2026-12-25 and release coverage is dated 2026-12-28.
- No taxonomy additions were proposed. Several useful tags (`weight-space`, `rocm`, `intel`, `robotics`) are not in `TAXONOMY.md`, so broader allowed tags were used.
- Full-repository checks are not green only because sibling agents' in-progress files currently include duplicate IDs, undeclared tags, primary-language enum errors, broken links, and editorial findings. The coordinator should rerun the full validators after all slices land.
