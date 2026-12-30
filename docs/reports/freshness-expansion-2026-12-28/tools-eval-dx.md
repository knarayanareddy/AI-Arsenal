# Tools — evaluation/observability and developer tooling slice (2026-12-28)

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


## Target and actual count

- Target: 10 new tool entries across `content/tools/evaluation-and-observability/` and `content/tools/dx-and-tooling/`.
- Actual: **10** new entries (7 evaluation/observability, 3 dx-and-tooling).
- Scope: 2026-12-08 through 2026-12-28, all `added_date` / `last_reviewed` = `2026-12-28`, `added_by: repo-maintainer`, `enrichment_status: draft`, `reviewed_by: null`.
- Only the ten new content files and this report were written. No existing content, generated files, scripts, schemas, taxonomy values or tests were edited. No generation, commit or push was run.

## Created entries

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `traceroot` | `content/tools/evaluation-and-observability/traceroot.md` | https://traceroot.ai/ | Changelog releases 2026-12-15 to 2026-12-25; repo pushed 2026-12-28 | Official site, pricing, docs and changelog checked; `traceroot-ai/traceroot` 1,743 stars, Apache-2.0 core, pushed 2026-12-28 (ungh.cc). No hands-on run. |
| `dash0-ai-observability` | `content/tools/evaluation-and-observability/dash0-ai-observability.md` | https://www.dash0.com/ai-observability | Agents, Conversations and Evals GA on 2026-12-17 | Official product page, Agents/Conversations/Evals docs, GA changelog and pricing page checked. Consumption prices and AI-credit rate recorded. No hands-on run. |
| `pingalert-agent-guard` | `content/tools/evaluation-and-observability/pingalert-agent-guard.md` | https://pingalert.io/agent-guard | Beta release v0.1.0-beta.1 and launch post on 2026-12-17; repo created 2026-12-08 | Product page, GitHub repo, beta guide, PyPI pre-release and release page checked; 1 star, Apache-2.0 core with separate enterprise directory, pushed 2026-12-20. No hands-on run. |
| `fast-prompt-guard` | `content/tools/evaluation-and-observability/fast-prompt-guard.md` | https://guard.anthod.com/ | Show HN and repo creation on 2026-12-24; last push 2026-12-25 | GitHub repo, README, package manifest, docs and live demo checked; 17 stars, MIT, npm 1.0.0, base 1.15 MB / tiny 296 KB models. Benchmark claims are author-run. No hands-on run. |
| `raven-1` | `content/tools/evaluation-and-observability/raven-1.md` | https://openrouter.ai/langchain/raven-1 | Launch on 2026-12-16; Vercel AI Gateway availability on 2026-12-18 | LangChain launch post and OpenRouter docs checked; OpenRouter listing and Vercel changelog checked. 5M-token trajectory limit, 1–10 typed questions, evidence spans; vendor benchmark and an independent Sulat test both recorded. No hands-on run. |
| `pydantic-logfire` | `content/tools/evaluation-and-observability/pydantic-logfire.md` | https://pydantic.dev/logfire | Frontend Observability GA on 2026-12-16 | Official AI observability docs, pricing, GitHub repo and launch post checked; `pydantic/logfire` 4,630 stars, MIT SDK, pushed 2026-12-28. Platform is commercial; no hands-on run. |
| `testkube` | `content/tools/evaluation-and-observability/testkube.md` | https://testkube.io/ | December 2026 release blog on 2026-12-08; changelog lists v2.16.0 on 2026-11-27 | Release blog, AI Agent Evals docs, changelog, pricing and `kubeshop/testkube` (1,695 stars, pushed 2026-12-26) checked. Window event is the 2026-12-08 post. No hands-on run. |
| `unrefuse` | `content/tools/dx-and-tooling/unrefuse.md` | https://github.com/day50-dev/unrefuse | Show HN and repo creation on 2026-12-22; last push 2026-12-23 | GitHub repo, README and LICENSE checked; 94 stars, TypeScript, MITNC-1.0 licence excluding Anthropic and affiliates; HN item 51001491 had 144 points and 12 top-level comments. No hands-on run. |
| `patchbay` | `content/tools/dx-and-tooling/patchbay.md` | https://github.com/ktataa/patchbay | Show HN on 2026-12-19; repo created 2026-12-17; last push 2026-12-24 | GitHub repo, README, package.json and LICENSE checked; 177 stars, MIT, Node.js 20+, JavaScript/CSS/HTML, local-only. HN item 50964416 had 29 points and 8 top-level comments. No hands-on run. |
| `agent-leak-scan` | `content/tools/dx-and-tooling/agent-leak-scan.md` | https://tools.imuxuan.com/agent-leak-scan/ | Show HN on 2026-12-23 | Product page, pricing/kit details and downloadable Python CLI checked; HN item 51016998 had 8 points and 1 top-level comment. Page claims MIT CLI and client-side scanning; no public GitHub repository or independent audit found. No hands-on run. |

## Gap fill

- Evaluation and observability: adds an open-source trace-to-fix agent platform (traceroot), an OpenTelemetry-native APM backend with GA agent views (Dash0), a self-hosted agent action-governance control plane (PingAlert Agent Guard), a tiny in-process prompt-injection classifier (fast-prompt-guard), a dedicated trajectory judge (raven-1), an OpenTelemetry-native full-stack platform with SQL/MCP access (Pydantic Logfire), and a Kubernetes test platform with agent answer evals (Testkube).
- Developer tooling: adds refusal-recovery routing for coding-agent clients (unrefuse), a local live map of parallel coding agents (patchbay), and a client-side secrets scan for agent transcripts (agent-leak-scan).

## Rejected or deferred candidates

| Candidate | Reason |
|---|---|
| Manifest / Harbor Hub | Harbor already has a project entry (`content/projects/benchmarks-and-evals/harbor.md`); avoided an umbrella duplicate. |
| PRBurn (https://prburn.pages.dev/) | Real client-side AI-PR auditor launched 2026-12-27, but only 1 HN point, no public repository or separate docs, and paid plans were still loading; deferred as low public signal and thin verifiable detail. |
| Coralogix AI Center "bring your own evaluations" (2026-12-23) | Established observability vendor feature; not in the catalog, but deferred for quota after choosing stronger standalone/window entries (Dash0, Logfire, Testkube). |
| OpenObserve v1.3.0 (2026-12-23) | General observability release; the AI angle was too thin for this LLM-tool vertical. |
| Langfuse v4.104.0 MCP guardrails (2026-12-23) | Langfuse is already covered in the catalog; this is an update, not a new entry. |
| LangSmith Engine free-tier opening and CLI rebuild (2026-12-15) | LangSmith already exists as a tool; this is an update to an existing product. |
| LiveKit Agent Evals (2026-12-11) | LiveKit Agents already has a project entry; avoided a duplicate feature/umbrella entry. |
| Hookclamp (2026-12-23), Coevon (2026-12-27), Oncebitten (2026-12-24) | Show HN projects with very small traction and little product or documentation surface; deferred as projects or low-signal tools. |
| Buncha.ai (2026-12-26) | Self-hosted AI router; fits a project/serving entry more than the two folders owned by this slice, and its repo had little evidence at check time. |
| AmpUp / AmpUp Memory | Product has a free/paid model and a local-memory repo; a sibling slice was already covering `ampup-memory` as a project, so avoided duplicate coverage. |

## Validation results

Run from the repository root on 2026-12-28 against the shared working tree; other agents' files were present.

| Command | Exit | Result |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | `Schema validation passed. Checked 2317 content entries.` No findings on these 10 files. |
| `node scripts/validate-taxonomy.js` | 0 | `Taxonomy validation passed. Checked 2317 content entries.` No findings on these 10 files. |
| `node scripts/validate-structure.js` | 0 | `Markdown structure validation passed. Checked 2317 content entries.` No findings on these 10 files. |
| `node scripts/validate-paths.js` | 0 | `Path validation passed.` |
| `node scripts/validate-references.js` | 0 | `Reference validation passed. Checked 2317 entries.` |
| `node scripts/validate-internal-links.js` | 0 | `Internal link validation passed. Checked 2408 file(s), 13010 relative link(s).` |
| `node scripts/check-duplicates.js` | 0 | `Duplicate ID check passed. Checked 2317 content entries.` |
| `node scripts/validate-editorial-quality.js --all` | 0 | Passed on the final run; no findings on these 10 files. Earlier passes found four `body-section-echoes-frontmatter` findings on these files (unrefuse, Dash0, fast-prompt-guard, PingAlert); all four Limitations sections were rewritten and rechecked. |

### External URL check

The ten files had 56 frontmatter or rendered markdown URLs after removing one bot-blocked npm resource link. All 56 returned HTTP 200 on 2026-12-28. The earlier broader extraction also found code-block-only strings (the OpenRouter Decisions endpoint, the Helm chart repository root, localhost and a placeholder ingress URL); those are stripped as non-rendered code by the repo link checker and are not counted in the 56. The OpenRouter Decisions endpoint is POST-only and returns 404 to a GET, while the Helm chart URL is a chart repository root, not an HTML page.

## Flags for the coordinator

- **Tag taxonomy is strict.** Several useful tags (`open-source`, `local-first`, `coding-agents`, `prompt-injection`, `governance`, `opentelemetry`, `testing`) are not in `TAXONOMY.md`; the entries use only declared tags. The coordinator may want to decide whether those gaps are worth a taxonomy change.
- **`stack` has no JavaScript enum.** Patchbay's GitHub languages are JavaScript, CSS and HTML, so it uses `stack: [polyglot]`; there is no `javascript` option in the tool stack enum.
- **`raven-1` is a model/API rather than a full platform.** It is filed as a tool under evaluation because it is a hosted judge API with a direct endpoint, not an open-source project; `alternatives` is empty because the closest comparison is a general LLM judge rather than an existing catalog tool. `integrates_with` points to the existing `langsmith` entry.
- **`agent-leak-scan` has no public GitHub repository.** `source_url` points to the distributed Python script and `github_url` is null; the MIT and client-side claims come from the vendor page and were not independently audited.
- **Testkube date nuance.** The release blog is dated 2026-12-08, while the documentation changelog lists v2.16.0 on 2026-11-27. The entry records both and treats the 2026-12-08 post as the window event.
- **No generation or commit was run for this slice.** The coordinator still needs to regenerate data and indexes and run the full repository CI on the combined tree.
