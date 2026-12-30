# Projects / data-and-retrieval slice — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


- **Assigned folders:** `content/projects/data-and-retrieval/` only
- **Target:** 13 new entries. **Actual:** 13 new entries (all `enrichment_status: draft`).
- **No existing entries, generated files, scripts, schemas, or other agents' files were edited.** No commit, push, or generation command was run.
- **Window:** 2026-12-08 through 2026-12-28 inclusive. Every entry has at least one dated window event: a launch, release, repository creation or attention signal. Older repositories were accepted only with a release or measurable attention event in the window.

## Created entries

All primary GitHub repositories, docs, releases, licenses and source pages were fetched on 2026-12-28. Stars and push dates come from `https://ungh.cc/repos/<owner>/<repo>` unless noted. No local build, deployment, benchmark or agent run was performed; every benchmark number in the entries is attributed to its author or project.

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `k-graph-saas` | `content/projects/data-and-retrieval/k-graph-saas.md` | https://github.com/KrisWuli006/k-graph-saas | Created 2026-12-10; release `v0.8.0.beta8` on 2026-12-19 | MIT; Python; Yuxi 0.8 derivative; GitHub API live returned 1,929 stars (ungh snapshot showed 949); pushed 2026-12-26. README is Chinese with an English README. |
| `neug` | `content/projects/data-and-retrieval/neug.md` | https://github.com/alibaba/neug | `v0.4.0` and `v0.4.1` releases in the window; release feed shows 2026-12-22/23 | Apache-2.0; C++; Alibaba GraphScope; 186 stars; pushed 2026-12-25; PyPI and docs fetched. |
| `latticedb` | `content/projects/data-and-retrieval/latticedb.md` | https://github.com/jeffhajewski/latticedb | `v0.20.0` on 2026-12-25; `v0.21.0`–`v0.23.0` on 2026-12-26/28 | MIT; Zig (recorded as `Other`; schema has no Zig enum); 772 stars; created 2025-12-20; pushed 2026-12-26; docs and benchmarks fetched. |
| `agent-memory` | `content/projects/data-and-retrieval/agent-memory.md` | https://github.com/tigerless-labs/agent-memory | PR #147 merged 2026-12-23; attention signal: +89 stars over 7 days to 2026-12-28 (MakerRelay) | MIT; Python; Tigerless Labs; 3,070 stars; created 2026-09-01; pushed 2026-12-16; no PyPI release; author-run LongMemEval-S result with bounded haystack. |
| `gno` | `content/projects/data-and-retrieval/gno.md` | https://github.com/gmickel/gno | Releases `v2.21.0`–`v2.24.0` from 2026-12-15 to 2026-12-26 | MIT; TypeScript/Bun; 120 stars; created 2025-12-16; pushed 2026-12-26; gno.sh docs and project benchmark caveats fetched. |
| `luxir` | `content/projects/data-and-retrieval/luxir.md` | https://github.com/luxir-search/luxir | HN story on 2026-12-20 (176 points); nightly release on 2026-12-28 | Apache-2.0; C++; 450 stars; created 2026-09-08; pushed 2026-12-28; pre-release scope and docs fetched. |
| `nemo-retriever` | `content/projects/data-and-retrieval/nemo-retriever.md` | https://github.com/NVIDIA/NeMo-Retriever | Release `26.12.1` on 2026-12-10 | Apache-2.0; Python; NVIDIA; 3,146 stars; created 2024-08-22; pushed 2026-12-19; docs and separate component license notes fetched. |
| `trajectdb` | `content/projects/data-and-retrieval/trajectdb.md` | https://github.com/future-agi/trajectdb | Created and open-sourced 2026-12-14/16 (`v1.12.0` on 2026-12-16); `v1.13.2` on 2026-12-23 | Apache-2.0; Rust; Future AGI; 214 stars; pushed 2026-12-27; architecture and launch blog fetched. |
| `memkernel` | `content/projects/data-and-retrieval/memkernel.md` | https://github.com/flufy3d/MemKernel | Created 2026-12-17; `v1.0.0` on 2026-12-20; `v1.2.0`/`v1.2.1` on 2026-12-23 | MIT; C++; 341 stars; pushed 2026-12-28; benchmark caveats from README and release notes recorded. |
| `pdfctx` | `content/projects/data-and-retrieval/pdfctx.md` | https://github.com/StanislavV01/pdfctx | `v0.2.0` on 2026-12-12; `v0.4.0` on 2026-12-13; `v0.4.1` on 2026-12-14; DEV write-up on 2026-12-21 | MIT; Python; 1,219 stars; created 2026-11-27; pushed 2026-12-27; author-run FinanceBench figures and parser limits recorded. |
| `searchcli` | `content/projects/data-and-retrieval/searchcli.md` | https://github.com/volcengine/SearchCLI | Repository updated/pushed 2026-12-14; listed in directories 2026-12-23 | Apache-2.0; TypeScript; Volcengine (ByteDance); 1,201 stars; created 2026-05-08; no tagged release; requires Volcengine AK/SK; docs and InfoQ tuning article fetched. |
| `docspeaker` | `content/projects/data-and-retrieval/docspeaker.md` | https://github.com/stxnext/docspeaker | Open-source launch and repository creation on 2026-12-10 | Apache-2.0; Python; STX Next; 15 stars; created and pushed 2026-12-10; no release tag; press release, blog and README onboarding fetched. |
| `pretrain-index` | `content/projects/data-and-retrieval/pretrain-index.md` | https://github.com/Sudhendra/pretrain-index | Created and `v0.1.0` released 2026-12-19; `v0.7.1` on 2026-12-23 | Content CC0-1.0, code MIT; TypeScript; 1,826 stars; pushed 2026-12-27; site, API docs, Hugging Face dataset and Zenodo DOI fetched. |

## Replaced during integration

Two candidates were written first and then removed because sibling agents had already created entries for the same projects under the shared `id` space. `check-duplicates.js` flagged the collisions; the sibling files were left untouched.

| Removed entry | Reason | Replacement |
|---|---|---|
| `ampup-memory` | Duplicate `id` with `content/projects/frameworks/ampup-memory.md` (sibling slice) | `docspeaker` |
| `webxtract` | Duplicate `id` with `content/tools/data-ingestion/webxtract.md` (sibling slice) | `pretrain-index` |

## Rejected or deferred candidates

- `emberian/swarmholler` — 2,914 stars, created 2026-12-16; rejected. The repository had no license file detected in the fetched defaults, and it is an offline book/paper piracy-catalog search and BitTorrent retrieval tool rather than an AI retrieval project.
- `kasimlohar/engram` — created 2026-12-09, 38 stars, `v0.7.1` on 2026-12-23, Show HN 2026-12-10; deferred. Interesting hash-anchored Markdown knowledge graph, but below the adoption bar and not selected over pretrain-index and DocSpeaker.
- `Peasac/DejaRAG` — created 2026-12-20, 10 stars, `v0.5.0` on 2026-12-21; deferred as low adoption.
- `binadit/RustSearch` — created 2026-12-14, 1 star, `v0.2.0-beta.3` on 2026-12-25; rejected as low signal.
- `Flux-Frontiers/doc_kg` — `v0.32.1` on 2026-12-21, 2 stars; rejected as low signal.
- `cognigraphdb/cognigraph` — `v2.15.0` on 2026-12-26, 3 stars; rejected as low signal.
- `max337-228/HyperTreeSearch` — created 2026-12-24, 10 stars, Show HN 2026-12-27; rejected as unproven and low adoption.
- `dhanush6261/NeuraXAi` — 0 stars on review; rejected as low signal.
- `knightzeng8-web/rag-lab` — `v1.0.0` on 2026-12-15; not selected; small standalone lab skeleton.
- `jillesvangurp/local-rag` — 1 star; rejected as low signal.
- `opendatalab/MinerU` — major `4.5.x` releases on 2026-12-24/26; rejected as an existing catalog entry (`mineru`).
- `Tencent/WeKnora`, `VectifyAI/PageIndex` — active in the window but already in the catalog; not duplicated.
- `NVIDIA/NeMo-Retriever` was checked against existing names/URLs for `nv-ingest` and `NeMo Retriever` and found uncatalogued; the current name is `NVIDIA/NeMo-Retriever`.

## Validation results

Run from the repository root on 2026-12-28 against the shared working tree. Other agents' files were in progress during earlier runs; these are the final runs after the two duplicates were replaced.

| Command | Exit | Final output |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | `Schema validation passed. Checked 2226 content entries.` |
| `node scripts/validate-taxonomy.js` | 0 | `Taxonomy validation passed. Checked 2226 content entries.` |
| `node scripts/validate-structure.js` | 0 | `Markdown structure validation passed. Checked 2226 content entries.` |
| `node scripts/validate-internal-links.js` | 0 | `Internal link validation passed. Checked 2322 file(s), 13010 relative link(s).` |
| `node scripts/validate-editorial-quality.js --all` | 0 | `Full-catalog editorial validation: 425 findings, 425 suppressed by baseline (docs/editorial-baseline.json).` `No new findings; baseline is current.` |
| `node scripts/check-duplicates.js` | 0 | `Duplicate ID check passed. Checked 2226 content entries.` |

No finding in any validator mentioned the 13 final files. A direct external-URL check extracted 74 unique non-localhost URLs from the 13 entries: **74 returned HTTP 200, 0 non-200**. Localhost commands inside code blocks were excluded from that check.

## Gaps and flags for the coordinator

- **Star-count discrepancy:** GitHub's live repository API returned 1,929 stars for `KrisWuli006/k-graph-saas`, while `ungh.cc` returned 949 and a 2026-12-27 directory page listed 946. The entry uses the live GitHub API value and records both in `enrichment_notes`. Recheck before publishing counts.
- **Thin adoption on several picks:** `docspeaker` (15 stars; org-backed), `gno` (120), `neug` (186), `trajectdb` (214), `memkernel` (341) and `luxir` (450) are below a 500-star threshold but have an org backer, a December release, or strong attention evidence. `searchcli` (1,201 stars) had no tagged release; its window event is a 2026-12-14 update plus a 2026-12-23 listing.
- **Schema language enum:** `LatticeDB` is Zig and the project schema has no Zig value; it is recorded as `Other`. No other final entry needed a language workaround.
- **License nuance:** `pretrain-index` uses CC0-1.0 for the knowledge base and MIT for new software; the combined string passed schema validation. `NeMo-Retriever` code is Apache-2.0, but optional components and some models have separate terms that are documented in the entry.
- **Benchmarks:** All benchmark numbers in these entries are author-run or project-run, not independently reproduced. The entries state the setup and caveats for `pdfctx`, `agent-memory`, `gno`, `memkernel`, `ampup-memory` (removed), and `trajectdb`.
- **No generation run:** `data/`, indexes, stats and search index were not regenerated by this slice; the coordinator must run the generation and full CI.
