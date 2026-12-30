# Tools / data-ingestion slice — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


- **Assigned folder:** `content/tools/data-ingestion/` (new files only)
- **Target:** 10 new tool entries. **Actual:** 10 new tool entries, all `enrichment_status: draft`.
- **Window:** 2026-12-08 through 2026-12-28 inclusive.
- No existing entries, generated files, scripts, schemas, taxonomy, tests, or other agents' files were edited. No generation command, commit, or push was run.

All primary and source pages below were fetched on 2026-12-28. Repository stars, creation dates, and push dates came from `ungh.cc`; release dates came from GitHub release metadata; Hacker News points and comments came from the Firebase item API. No product install, Docker run, OCR run, or annotation test was performed.

## Created entries

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `extruct` | `content/tools/data-ingestion/extruct.md` | https://github.com/expandai/expand-extruct | Blog launch 2026-12-16; repo created 2026-12-16; Show HN 2026-12-17 | README and LICENSE (Apache-2.0); 1 star; 3 Gemma 4-based sizes; HN 4 points, 0 comments; no independent reproduction |
| `officekit` | `content/tools/data-ingestion/officekit.md` | https://www.extend.ai/officekit | Launch and repo creation 2026-12-22; Show HN 2026-12-22 | Product pricing, docs, README and LICENSE (MIT); 65 stars; free core + $149/mo or $1,200/yr Pro; HN 4 points, 0 comments |
| `trawl` | `content/tools/data-ingestion/trawl.md` | https://trawltools.com/ | v2.0.0 2026-12-08; v2.0.1 2026-12-16; Show HN 2026-12-22 | README, LICENSE (AGPL-3.0), docs; 1,418 stars; HN 27 points, 16 comments; no Docker or challenge test |
| `webxtract` | `content/tools/data-ingestion/webxtract.md` | https://webxtract.taekim.dev/ | Repo created 2026-12-21; Show HN 2026-12-21; v0.0.7 2026-12-24 | README, LICENSE (MIT), release metadata; 990 stars; project-run benchmarks; HN 9 points, 2 comments |
| `ocr-arena` | `content/tools/data-ingestion/ocr-arena.md` | https://www.ocrarena.ai/ | Launch 2026-12-18; Show HN 2026-12-18 | Home, FAQ, MCP docs; free bring-your-own-key model; 16 models listed; HN 8 points, 2 comments; no hands-on eval |
| `opendataloader-accessure` | `content/tools/data-ingestion/opendataloader-accessure.md` | https://opendataloader.org/accessure | v1.0.1 2026-12-16; v1.0.2 2026-12-17; v1.0.3 2026-12-23; Hancom announcement 2026-12-18 | README and LICENSE (Apache-2.0); 21 stars; core CLI/library plus custom-priced Enterprise edition; no tagging run |
| `ocrd` | `content/tools/data-ingestion/ocrd.md` | https://github.com/mortada7-11/OCRd | Repo created 2026-12-26; one commit on 2026-12-26 | README and LICENSE (MIT); 1 star; service, CLI, UI, API, MCP; primary OCR needs GPU/vLLM; no Docker or OCR run |
| `docvortex` | `content/tools/data-ingestion/docvortex.md` | https://github.com/myhloli/DocVortex | PyPI 0.8.7 on 2026-12-11; GitHub v0.10.0 2026-12-26, v0.10.1 2026-12-27, v0.11.0 2026-12-28 | README and LICENSE.md (MIT); 96 stars; 21 formats, 7 outputs, no OCR; no install test |
| `vistlabel` | `content/tools/data-ingestion/vistlabel.md` | https://github.com/It4innovations/VISTLabel | v1.1.1 2026-12-08; v1.2.0 2026-12-16; v1.3.0 2026-12-22 | README, user guide, LICENSE (MIT); 1 star; SAM-based video labeling; no install or annotation run |
| `docnano` | `content/tools/data-ingestion/docnano.md` | https://github.com/afizs/docnano | Repo created 2026-12-12; v0.3.0 documented 2026-12-22; MCP PR merged 2026-12-25 | README, DOCUMENTATION.md, LICENSE (Apache-2.0), PR #6; 70 stars; no GitHub releases; no install or parse run |

## Rejected or deferred candidates

- **Cohere Parse 5.1** (`https://cohere.com/blog/parse-5-1`, 2026-12-16) — rejected as duplicate/umbrella: the catalog already has a `cohere` tool entry; this is a model update.
- **Datalab MCP server** (`https://docs.datalab.to/mcp`, 2026-12-22) — rejected as duplicate/umbrella: Marker, Surya, and Chandra already represent Datalab projects; the MCP server is a platform feature, not a separate tool.
- **Browse AI MCP update** (`https://browse.ai/pricing`, 2026-12-18) — deferred: pricing and docs are live, but this is an established product's MCP update rather than a new launch, and the slice already had ten stronger recent tools.
- **NeuLume OCR** (`https://ocr.neulume.ai/en/`, launch 2026-12-26) — deferred for quota: live pricing, free trial, and local MCP server verified, but it is an image/video OCR utility rather than a general document-parsing tool.
- **PerfectParser** (`https://perfectparser.com/`, launch 2026-12-23) — deferred for quota: official pricing and 20-page free trial verified; launch traction was very low (0 upvotes on the Awesome Indie listing), and the slice already covered hosted document extraction with Extruct.
- **elDoc IDP OSS** (`https://github.com/elDocAI/elDoc-idp-oss`) — rejected as out of window: public release was 2026-11-08; the 2026-12-17 item is a distributor press release, not a new release.
- **Nutrient Data Extraction API** (`https://www.nutrient.io/api/data-extraction-api`) — rejected as out of window: the changelog entry is from 2026-11-09; the December item is a promotion.
- **Scrape.ly** (`https://scrape.ly/`) — rejected as out of window: press release dated 2026-12-07, one day before the window.
- **Label Studio Interfaces GA** (`https://humansignal.com/blog/label-studio-interfaces-generally-available`, 2026-12-16) — rejected as duplicate/update: Label Studio is already in the catalog, and this is a feature release.
- **Snowflake AI_EXTRACT GA** (2026-12-10) and **Databricks Document Parsing** (2026-12-22) — rejected as vendor platform features rather than standalone tools.
- **Caspian OCR Mini** (2026-12-23) and **DT-OCR-1.0** (2026-12-28) — rejected as model releases; they belong in projects/research, not tools.
- **Open Scraping Benchmark** (2026-12-15) — rejected as a benchmark, not a tool.

## Validation

Run from `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal` on 2026-12-28 against the shared working tree. Other agents were writing concurrently; the full commands reported the unrelated findings listed below. Scripts were not modified.

| Command | Exit | Result for this slice |
|---|---:|---|
| `node scripts/validate-schema.js` | 1 | **0 findings on the 10 files.** Global failure: 2 errors in other agents' files (`skyfall.md`, `anydive.md`). |
| `node scripts/validate-taxonomy.js` | 1 | **0 findings on the 10 files.** Global failure: 56 undeclared tags/values in other slices. Initial run found invalid tags in this slice; fixed and re-run clean. |
| `node scripts/validate-structure.js` | 0 | Passed; 2,191 content entries. No findings on this slice. |
| `node scripts/validate-internal-links.js` | 1 | **0 findings on this slice.** Global failure: 2 broken relative links in other agents' files (`sensenova-decision-4b.md`, `pirate-context-protocol.md`). |
| `node scripts/validate-editorial-quality.js --all` | 1 | **0 findings on this slice.** Global failure: 2 new findings in other agents' files (`plumb.md`, `hy4-1-flash.md`). Initial run found 3 issues in this slice (two frontmatter echoes and one section lacking a technical term); fixed and re-run clean. |
| `node scripts/check-duplicates.js` | 1 | **0 findings on this slice.** Global failure: duplicate IDs `anydive` and `pirate-context-protocol` across other agents' folders. |
| `node scripts/validate-paths.js` | 0 | Passed. No findings on this slice. |
| `node scripts/validate-references.js` | 0 | Passed; warnings on unrelated files only. |
| External URL check | — | 40 unique external URLs extracted from the 10 files. 38 returned HTTP 200 on the first pass; two GitHub blob URLs returned 429 rate-limit responses and both returned HTTP 200 on retry. Localhost URLs appear only in example commands, not as external links. |

## Gaps and flags for the coordinator

- The tool `job` enum has no document-parsing or OCR value. This slice mapped document and OCR tools to `web-scraping`, `structured-output`, `evaluation`, or `data-labeling` as the closest allowed values. A dedicated `document-parsing` job would remove that ambiguity if taxonomy changes are planned.
- `ungh.cc` returned no license field for these repositories; licenses were verified from each repository's `LICENSE` or `LICENSE.md` file instead. DocVortex uses `LICENSE.md` (MIT), not `LICENSE`.
- `opendataloader.org/accessure` is the product page; the open-source release was covered by a Hancom announcement, while the GitHub release tags are the verifiable window events.
- Several candidates are early projects with 1–70 stars and no independent benchmarks. Their entries say so explicitly and use `verdict: watching` where evidence is thin.
