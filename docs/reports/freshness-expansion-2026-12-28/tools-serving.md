# Tools / serving-and-deployment slice — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


- **Assigned folder:** `content/tools/serving-and-deployment/` only
- **Target:** 10 new entries. **Actual:** 11 new entries (all `enrichment_status: draft`).
- No existing entries, generated files, scripts, schemas, or other agents' files were edited. No commit, push, or generation command was run.

## Created entries

All primary product, documentation, pricing, licence, release and Hacker News pages were fetched on 2026-12-28. Repository metadata came from `ungh.cc` and GitHub release Atom feeds. No hands-on install, benchmark, or API call was performed.

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `inference-cooperative` | `content/tools/serving-and-deployment/inference-cooperative.md` | https://inference.coop/ | Public launch discussion 2026-12-25 | HN item 51050669: 430 points, 146 comments; docs pricing confirms $5+/month dues, $15 monthly credit, OpenAI-compatible gateway; docs only |
| `tencent-cloud-ai-gateway` | `content/tools/serving-and-deployment/tencent-cloud-ai-gateway.md` | https://www.tencentcloud.com/products/aigw | Instance version 3.9.9 billing change mid-December 2026 | Official overview, billing, instance pricing and 3.9.9 billing-change pages fetched; spec 1 lists $1.27/hour or $457.10/month; product page returned 200 to curl; no console test |
| `lumo-api` | `content/tools/serving-and-deployment/lumo-api.md` | https://proton.me/lumo/api | Lumo Code and API launch 2026-12-10 | Proton launch post, product page and developer docs fetched; Lumo Lite $0.25/$1.00 and Max $1.50/$5.00 per 1M input/output; HN item 50854812: 8 points, 6 comments, 2026-12-11 |
| `buncha-ai` | `content/tools/serving-and-deployment/buncha-ai.md` | https://github.com/boristsr/buncha.ai | Repo created 2026-12-24; v0.2.1 released 2026-12-27 | AGPL-3.0-only; 4 stars; pushed 2026-12-28; Show HN 2026-12-26 (item 51068182, 6 points); README/docs fetched |
| `konyok` | `content/tools/serving-and-deployment/konyok.md` | https://oy-ai.dev/ | Repo created 2026-12-22; v0.1.0 released 2026-12-27 | Apache-2.0; 198 stars; pushed 2026-12-27; README and benchmark/limits docs fetched; benchmarks author-run on M5 Ultra |
| `inferground` | `content/tools/serving-and-deployment/inferground.md` | https://inferground.ai/ | Weekly releases 2026-12-14..2026-12-28; latest v2026.12.29 published 2026-12-28 | Apache-2.0; 502 stars; pushed 2026-12-27; README, docs and 2026.12.28/29 release pages fetched; benchmarks author-run on 8x B200 |
| `scuro` | `content/tools/serving-and-deployment/scuro.md` | https://scuro.io/ | Repo created 2026-12-26; alpha.1 2026-12-26, alpha.2 2026-12-27 | Apache-2.0; 22 stars; pushed 2026-12-28; Show HN 2026-12-26 (item 51057430, 10 points, 4 comments); README/docs fetched |
| `isolyn` | `content/tools/serving-and-deployment/isolyn.md` | https://isolyn.dev/ | 0.1.0 released 2026-12-11; 0.1.1 security release 2026-12-21 | Apache-2.0; 9 stars; repo created 2026-12-10; Show HN 2026-12-15 (item 50909334, 4 points); threat model and docs fetched |
| `zerogravity` | `content/tools/serving-and-deployment/zerogravity.md` | https://github.com/abird-ai/zerogravity | Show HN 2026-12-12; dev releases 2026-12-20..2026-12-26 | MIT; 8 stars; repo created 2026-10-12, pushed 2026-12-26; README/docs fetched; SDK and live-programming API marked previews |
| `qucelerate-ai-gateway` | `content/tools/serving-and-deployment/qucelerate-ai-gateway.md` | https://qucelerate.com/ai-gateway/ | v2026.12.24..28 releases published 2026-12-14..2026-12-16 | MIT; 2 stars; repo created 2026-11-23, pushed 2026-12-23; product page, gateway docs and README fetched; no hands-on run |
| `miser` | `content/tools/serving-and-deployment/miser.md` | https://github.com/rShetty/miser | Show HN 2026-12-27; pushed 2026-12-27 | MIT; 7 stars; created 2026-08-09, no GitHub releases; HN item 51071605 (4 points); README and docs fetched; benchmarks author-reported |

## Rejected or deferred candidates

- **Arbor (Callosum)** — launched 2026-12-16 and installs on Kubernetes, but public access is a waitlist and no pricing/docs package is available. It is not usable today; deferred.
- **Vercel Auto Routing and Batch processing** — features of the existing Vercel AI Gateway, not new standalone tools; rejected as umbrella duplicates.
- **Railway Sandboxes** — a new capability of the existing Railway platform; rejected as an umbrella duplicate.
- **OpenRouter TEE encrypted inference** — a privacy feature of the existing OpenRouter platform; rejected as a feature, not a new tool.
- **Pi Roam** — an agent runtime/platform, not serving-and-deployment; left to the orchestration slice.
- **E2B Firecracker vs gVisor article** — a comparison post about the existing E2B service, not a new product.
- **Pluralis decentralized serving post** — research blog on serving a 1T+ model, with no signup-able product or pricing verified; deferred.
- **QuCelerate was kept**, but its `v2026.12.x` release tags run ahead of their actual publish dates; the entry pins the event to the Atom feed's 2026-12-14..16 publish dates.

## Validation

Run from the repository root on 2026-12-28 against the shared tree:

| Command | Exit | Result for this slice |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | Passed; checked 2,275 entries. Zero findings on my 11 files; only pre-existing warnings on `vllm-ascend.md` and `vllm-tool.md`. |
| `node scripts/validate-taxonomy.js` | 1 | Zero findings on my 11 files. Global exit was caused by sibling files (`content/tools/orchestration/partite-mesh.md`, `taskade.md` and other in-progress entries). |
| `node scripts/validate-structure.js` | 0 | Passed; checked 2,293 entries. Zero findings on my files. |
| `node scripts/validate-internal-links.js` | 0 | Passed; checked 2,393 files and 13,010 relative links. |
| `node scripts/check-duplicates.js` | 0 | Passed; checked 2,297 entries. |
| `node scripts/validate-editorial-quality.js --all` | 1 | Zero findings on my 11 files after fixing two `body-section-echoes-frontmatter` findings. Global exit remained due to repeated-paragraph findings in sibling research files. |

Fixes made during validation: rewrote the `Limitations / When NOT to Use` sections in `inference-cooperative.md` and `lumo-api.md` to remove overlap with `avoid_when` (0.62 and 0.69 token overlap before the rewrite). Final editorial log contains no mention of my files.

### External URLs

Extracted 88 unique `http(s)` strings from the 11 files, including code examples. A plain fetch sweep reported 15 non-OK strings: six localhost URLs, API endpoints in code blocks (`POST`-only paths return 404/405 to `GET`), one raw GitHub directory base used inside a shell variable, two URLs with a trailing backtick from inline-code extraction, and the Tencent product page. `curl -L` returned HTTP 200 for the Tencent product page and all rendered Markdown resource links; the remaining strings are not clickable links.

## Gaps / notes for the coordinator

- The `tool.job` vocabulary has no sandbox or execution-isolation value, so `scuro` and `isolyn` use `deployment` plus `security-and-guardrails`.
- The `tags` vocabulary has no privacy, sandbox, or gateway tag; entries use existing values such as `security`, `self-hosted`, `mcp`, `tool-use`, `routing`, `local` and `new-arrival`.
- `inferground` includes `cpp` alongside `rust` for stack because its device layer uses CUDA/C++ kernels; `primary_language` is not part of the tool schema.
- The Tencent Cloud English release-notes page fetched on 2026-12-28 stopped at August 2026, while the billing-change page documents the mid-December 3.9.9 release. The entry flags this documentation gap and avoids unconfirmed launch feature claims.
- Sibling entries added concurrently in `content/tools/serving-and-deployment/` were not modified; the coordinator should rerun full CI and regeneration after all agents finish.
