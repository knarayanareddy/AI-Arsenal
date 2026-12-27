# Stale-content refresh — 2026-12-27

## Summary

- Refreshed and checked every catalogue entry older than 60 days as of 2026-12-27: **675 entries** in the backlog.
- **674 entries refreshed** (646 editorial entries across 27 agent slices plus 28 generated routing guides) and set to `last_reviewed: 2026-12-27`.
- **1 entry excluded** on purpose: the July 2026 monthly digest (`content/digests/2026-07/digest.md`) is a historical snapshot. Its schema has no review-date field and no `last_reviewed`; its date comes from `published_date`. It stays in the 90-day stale report as history, not as unreviewed content.
- Source-based review only: no hands-on installs, runs, or reproductions. Agents read each entry, fetched its primary source live, corrected stale facts and links, and recorded what they checked.
- All 27 slices closed with 0 source-unreachable entries. Bot-blocked pages (403/timeouts from Reddit, Product Hunt, OpenReview, some vendor sites) were checked through the browser reader or web search, or documented in the entry notes.

## Backlog by type

| Type | Stale >60d | Refreshed |
|---|---:|---:|
| project | 398 | 398 |
| tool | 101 | 101 |
| benchmark | 50 | 50 |
| guide (generated routing pages) | 28 | 28 |
| tip | 24 | 24 |
| paper (research) | 24 | 24 |
| community | 20 | 20 |
| architecture | 14 | 14 |
| build-example | 7 | 7 |
| observability | 5 | 5 |
| trend | 3 | 3 |
| digest (historical) | 1 | 0 |
| **Total** | **675** | **674** |

## Method

- 27 review agents worked disjoint slices of 22–25 entries each (16 project slices, 5 tool slices, 2 benchmark slices, 4 mixed slices covering tips, papers, community, architecture, build examples, observability and trending). Shared rules are in [BRIEF.md](./BRIEF.md); slice list in [slices.json](./slices.json); per-slice evidence in [results/](./results/).
- Projects: live GitHub metadata (`ungh.cc` plus the GitHub page/HTML) for stars, last push, canonical URL, archive state and license. `github_stars`, `last_commit`, `status`, `github_url` and stale prose figures were updated from that evidence.
- Tools: live product, docs, pricing and free-tier pages; renamed, archived, acquired or shut-down products were corrected.
- Papers: arXiv API record checks (title, authors, year, ID, links). Benchmarks: leaderboard, paper and harness links re-checked.
- Community: live URL and activity evidence, with `last_checked` set with `last_reviewed`. Architecture: `tradeoffs_as_of` set to 2026-12-27. Trending: source checks and `as_of` date.
- The 28 generated routing pages (`by-job`, `by-cost`, `by-stack`) were refreshed by updating their review date and regenerating their tables; nothing in their generated tables needed a manual edit.
- `enrichment_status` was left unchanged everywhere (`reviewed` stayed `reviewed`, `verified` stayed `verified`).

## Notable corrections

- **Shutdowns, acquisitions and archives recorded**: PromptLayer closed permanently on 2026-12-22 after a breach (deprecated; key-revocation steps added); Cline acquired by Replit and Continue acquired by Cursor (deprecated); Gemini CLI is now scoped to Code Assist enterprise workflows; Flowise is EOL; OrchestraML, Monako Glass and Recursi deprecated; Tabby (2026-12-09), microsoft/autogen, NVIDIA NeMo Agent Toolkit, Transformer Lab (2026-12-13), LlamaParse, LlamaDeploy, Jina-serve, Cognita and exllamav2 archive/end-of-life facts documented.
- **Wrong or dead products fixed**: Google Pomelli was a dataset entry and now describes the actual Google Labs marketing tool; Memoriq moved to `memoriq.me` (open-source encrypted vault); Vaani corrected to the MIT macOS dictation app; Superlog moved to `superlog.sh` (open-core); Spotlight by Backplanes moved to `backplanes.com`; Cloudskill, SeaTicket, Astra, Conan, ShellMate, Qursor, Code Arena, Taste Lab and XiuRouter (now XiuAI) re-verified or rewritten; Recursi and Finsight-AI marked deprecated after dead sites/repos.
- **Repository moves and renames**: `codewhale-hq/Codewhale`, `iFurySt/open-computer-use`, `LibreChat-AI/LibreChat` (wrong owner before), `OpenMontageInc/OpenMontage`, `OpenBMB/MiniCPM-o`, `HKUDS/PhoneGo` (formerly OpenPhone), `Twigpine/zero`, `data-privacy-stack/presidio`.
- **Licenses corrected**: airunner (Apache-2.0), aisoc (AGPL-3.0), orama (Apache-2.0), SenseVoice (MIT), SurrealDB (BSL-1.1), wav2letter (BSD-3-Clause), caveman (Apache-2.0), Qwen (Apache-2.0), MinerU (Apache-2.0 with additional terms), Chrome DevTools MCP (BSD-3-Clause).
- **Research and benchmarks**: fixed wrong arXiv IDs for `do-not-answer`, RGB and JailbreakBench; corrected SEED-Bench title, `SALAD-Bench` owner and `OSWorld` leaderboard; replaced dead Papers with Code URLs with Hugging Face/EvalPlus pages; fixed paper IDs, author/year fields and dead links across papers and benchmarks.
- **Broken links and stale claims**: removed dead CLI scripts and docs URLs (OpenLIT, ColPali, Coqui TTS, H2O, SkyPilot, pyannote), refreshed star/open-issue/pricing figures that had drifted (for example Memvid 1,600 → 17,564 stars; ONNX Runtime and GPT-SoVITS star resets), and replaced stale `actively-maintained` signals when the last push was older than 30 days.
- **Editorial cleanup**: removed fixed boilerplate that the freshness pass exposed (12 resolved baseline entries pruned from `docs/editorial-baseline.json`; three more pruned after the duplicate consolidation), fixed missing or renamed required tool sections in PromptLayer and Recursi, and merged the two duplicate ComfyUI entries.

## Verification

- `pnpm run generate:all` and `node scripts/check-generated-fresh.js` pass (data layer, quality grades, README stats, feed, changelog, stale/enrichment reports, content-debt report, generated-prose audit, web build copies and OG image counts).
- `pnpm run validate:all` passes all 8 gates, including full-catalog editorial validation with the pruned baseline (428 suppressed, 0 new, 0 stale).
- `check:duplicates`, `check:counts`, `check:tool-facets`, `check:tools-by-job` and all migration gates pass.
- Web build succeeds (2,153 entry pages + 13 collection roots, 5,194 sitemap URLs).
- `data/stale-report.json` (90-day threshold) now lists 1 entry: the historical 2026-07 digest. No reviewed entry is older than 60 days.

## Known limits and follow-ups

- Reviews were source-based, not hands-on. Historical benchmark score snapshots dated 2026-07 and approximate paper citation counts were not re-sampled; links were re-verified and the notes say so.
- Two overlapping pairs were consolidated after the refresh: `comfyui` absorbed `comfy-org-comfyui` (both `Comfy-Org/ComfyUI`) and `text-generation-webui` absorbed `oobabooga-textgen` (both `oobabooga/textgen`). The canonical entry IDs remain; the duplicate files were removed and incoming `alternatives` references repointed to `comfyui`. Catalogue count is now 2,151 entries.
- `finsight-ai` has a deleted upstream repository with no successor; it is marked `deprecated`, but the schema requires a `github_url`, so the dead URL remains in that field.
- `docs/freshness-worklist.md` still shows the 2026-10-24 triage until the triage script is re-run with a GitHub token (it needs one even for the single remaining no-repo entry).
