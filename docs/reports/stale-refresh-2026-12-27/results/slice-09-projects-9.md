# Slice-09 projects-9 — result

Summary: 25 entries, 25 refreshed, 0 source-unreachable, 6 notable corrections. All 25 now carry `last_reviewed: 2026-12-27`, `reviewed_by: ai-assisted`, live-verified stars/last push, and a dated `enrichment_notes` record (source-based; no hands-on run).

| Path | What changed |
|---|---|
| content/projects/foundation-models/minicpm-v.md | Repo moved to OpenBMB/MiniCPM-o; links, stars (27,434), last_commit (2026-12-23), notes, buzz_sources, overview |
| content/projects/foundation-models/mistral-models.md | Stars (10,828), notes, dates; confirmed repo archived; removed `actively-maintained` from health_signals |
| content/projects/foundation-models/moshi.md | Stars (11,757), notes, dates, buzz_sources; removed `actively-maintained` (last push 2026-09-09) |
| content/projects/foundation-models/mova.md | Stars (1,160), last_commit (2026-12-25), notes, dates |
| content/projects/foundation-models/nvidia-isaac-gr00t.md | Stars (8,532), notes, buzz_sources, footer; README now N1.7 |
| content/projects/foundation-models/openphone.md | Repo renamed to HKUDS/PhoneGo; name/description/links/overview/getting-started/resources, license note (MIT LICENSE), stars (1,537), notes, dates |
| content/projects/foundation-models/openvoice.md | Stars (38,492), notes, dates |
| content/projects/foundation-models/phi-4.md | HF card verified (MIT, last modified 2026-07-14, 283,706 downloads); notes, dates; removed `actively-maintained` |
| content/projects/foundation-models/phi-cookbook.md | Stars (3,917 via GitHub API), last_commit (2026-12-24), open issues 18 → 10 in prose, notes, dates |
| content/projects/foundation-models/qwen-2-5.md | Stars (27,838), notes resolve the github_url flag (Qwen2.5 redirects to QwenLM/Qwen3), dates; removed `actively-maintained` |
| content/projects/foundation-models/qwen.md | Stars (4,569), notes, dates; corrected "no licence file" claims (Apache-2.0 LICENSE verified) |
| content/projects/foundation-models/segment-anything.md | Stars (55,331), notes, dates |
| content/projects/foundation-models/sensevoice.md | Stars (10,001), last_commit (2026-12-24), license NOASSERTION → MIT (LICENSE verified), prose/notes/dates |
| content/projects/foundation-models/stanford-futuredata-colbert.md | Stars (3,972), notes, dates, buzz_sources, footer |
| content/projects/foundation-models/styletts2.md | Stars (6,398), notes, dates |
| content/projects/foundation-models/unilm.md | Stars (22,254), last_commit (2026-12-23), notes, dates |
| content/projects/foundation-models/voxcpm.md | Stars (44,726), notes, dates; removed `actively-maintained` (last push 2026-11-09); README now VoxCPM2 |
| content/projects/foundation-models/whisper.md | Stars (115,772), notes, dates, buzz_sources, stale draft footer fixed to reviewed |
| content/projects/foundation-models/yi.md | Stars (7,821), notes, dates; family remains frozen upstream |
| content/projects/frameworks/2fastlabs-agent-squad.md | Stars (7,823), last_commit (2026-12-16), notes, dates, buzz_sources, footer |
| content/projects/frameworks/567-labs-instructor.md | Stars (14,224), last_commit (2026-12-22), notes, dates, buzz_sources, footer |
| content/projects/frameworks/agent-memory-techniques.md | Stars (1,188), notes, dates; health_signal `actively-maintained` → `community-driven` |
| content/projects/frameworks/agent-rules-books.md | Stars (3,574), notes, dates; health_signal `actively-maintained` → `community-driven` |
| content/projects/frameworks/agents-best-practices.md | Stars (2,482), notes, dates; health_signal `actively-maintained` → `community-driven` |
| content/projects/frameworks/aimhubio-aim.md | Stars (6,312), notes, dates, buzz_sources, footer; health_signal `actively-maintained` → `community-driven` |

## Notable corrections

- **minicpm-v**: `OpenBMB/MiniCPM-V` now redirects to `OpenBMB/MiniCPM-o`; entry links, docs URL, and buzz source updated.
- **openphone**: repo renamed `HKUDS/OpenPhone` → `HKUDS/PhoneGo`; README now centers the PhoneGo Android app (v0.4.10) and cites PhoneCLI arXiv 2609.35671. Entry renamed to "PhoneGo (formerly OpenPhone)", MIT LICENSE verified (earlier non-standard licence note corrected), OpenPhone model/dataset and arXiv 2510.22009 still resolve.
- **sensevoice**: GitHub LICENSE is MIT; schema field and prose corrected from NOASSERTION.
- **qwen**: `QwenLM/Qwen3.8` carries an Apache-2.0 LICENSE file; the "no licence file" limitation/avoid_if text corrected.
- **qwen-2-5**: `QwenLM/Qwen2.5` redirects to `QwenLM/Qwen3`, so the stored github_url is canonical; notes and body flag updated.
- **phi-cookbook**: open-issue count in Strengths updated from 18 to 10; last push 2026-12-24.
- **whisper**: stale `enrichment_status: draft` footer text corrected to reviewed with current star/commit data.

## Sources unreachable

None. Two non-GitHub links returned bot-blocking codes on direct curl (Reddit 403, chat.qwen.ai 405); both are pre-existing links and the products are confirmed reachable by other means.

## Verification

- All 25 files parse and validate against `schemas/project.schema.json` (Ajv 2020).
- All 25 have `last_reviewed: "2026-12-27"`, `reviewed_by: ai-assisted`, and `enrichment_notes` ≤ 400 chars.
- Stars and last_commit match the live probe for every repo except phi-cookbook (3,917 via GitHub API vs 3,916 in the ungh.cc probe; API value used).
- External URLs in the slice returned 200 except the two bot-blocked links noted above; arXiv IDs were confirmed against the arXiv API.
- No generators, validators, tests, or git commands were run.
