# Tools / orchestration slice — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


- **Assigned folder:** `content/tools/orchestration/` only
- **Target:** 10 new tool entries. **Actual:** 10 new tool entries (all `enrichment_status: draft`).
- Evidence window: **2026-12-08 through 2026-12-28**.
- No existing entries, generated files, scripts, schemas, or other agents' files were edited. No commit, push, or generation command was run.

## Created entries

All product, pricing, documentation, repository and launch pages were fetched on 2026-12-28. No hands-on install, sign-up, MCP session, or production run was performed.

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `opennoe` | `content/tools/orchestration/opennoe.md` | https://opennoe.com/ | Show HN launch, 2026-12-24; MCP docs fetched | MCP docs list six core record kinds, OAuth 2.1 PKCE, versioning, evidence relations and export limits; site states free pilot, no SLA, records in Seoul, source not yet published. HN item 51036833 had 1 point. |
| `multica` | `content/tools/orchestration/multica.md` | https://multica.ai/ | v0.15.0 on 2026-12-11 and v0.17.3 on 2026-12-24 | Pricing page read; GitHub API: Go, 62,101 stars, pushed 2026-12-28, licence NOASSERTION (source-available); Open Orchestrators catch-up on 2026-12-25 confirms licence, pricing and November Cloud incident. |
| `openwork` | `content/tools/orchestration/openwork.md` | https://openworklabs.com/ | v0.18.80 on 2026-12-14 and v0.18.81 on 2026-12-15 | Pricing and docs read; GitHub API: TypeScript, 24,909 stars, pushed 2026-12-28, licence NOASSERTION (MIT core plus separate EE licence); Open Orchestrators catch-up on 2026-12-22 confirms release details. |
| `lamatic` | `content/tools/orchestration/lamatic.md` | https://lamatic.ai/ | Lamatic MCP launch post, 2026-12-22 | Pricing, docs and MCP post read; free tier 3,000 requests/month, Pro $99, Team $149, Enterprise custom; pricing page has conflicting Team request limits, noted in the entry. |
| `taskade` | `content/tools/orchestration/taskade.md` | https://www.taskade.com/ | v6.329.0 changelog, 2026-12-08 | Pricing, docs and hosted-MCP docs read; GitHub release note dated 2026-12-20 repeats v6.329.0 changes; free tier is 3 apps, 1 agent, 2 members, 10 runs/month and 0 starting AI credits. |
| `neptunememory` | `content/tools/orchestration/neptunememory.md` | https://github.com/aws/neptune-memory | AWS What's New announcement, 2026-12-10 | AWS announcement, README, LICENSE, getting-a-graph and deployment guides fetched; GitHub API: Python, Apache-2.0, 165 stars, created 2026-10-28, pushed 2026-12-24. |
| `muxlio` | `content/tools/orchestration/muxlio.md` | https://github.com/Muxlio/muxlio | Hacker News posts on 2026-12-10 and 2026-12-17 | GitHub README and docs site fetched; GitHub API: Go, Apache-2.0, 19 stars, pushed 2026-12-19; HN item 50940719 had 8 points. |
| `dockazor` | `content/tools/orchestration/dockazor.md` | https://www.dockazor.com/ | Show HN launch, 2026-12-17 | Site, docs, pricing and changelog fetched; site schema reports version 2.0.0-rc.1 and dateModified 2026-12-17; HN item 50936654 had 14 points. |
| `partite-mesh` | `content/tools/orchestration/partite-mesh.md` | https://www.partite.ai/ | Show HN launch, 2026-12-09 | Site, docs and README/LICENSE fetched; GitHub API: Go, Apache-2.0, 21 stars, created 2026-12-02, pushed 2026-12-24; HN item 50824680 had 3 points. |
| `chord` | `content/tools/orchestration/chord.md` | https://chord.xerus.ai/ | Show HN launch, 2026-12-28 | Site and docs fetched; Free up to 5 seats, Pro priced at launch per seat (amount not published), Custom above 50; HN item 51081274 had 16 points. |

## Rejected or deferred candidates

- **Vibe Kanban 0.1.47 and 0.1.48** — the Open Orchestrators story is dated 2026-12-18, but it covers releases from 2026-11-29 to 2026-12-05. Outside the window; deferred.
- **Widefleet 0.10.0** (2026-12-27) — open-source platform for agents to deploy apps and workflows with login, databases and storage. Better fit for agent infrastructure / serving-and-deployment than orchestration; deferred.
- **Tencent Cloud AI Gateway** (2026-12-23) — model, MCP and agent gateway with an AI Registry. Serves the gateway/serving phase; deferred to that slice.
- **Airia agent identity update** (2026-12-21) — control-plane governance and agent-identity expansion, not an orchestration workflow feature; deferred to the security/guardrails tools slice.
- **Easy Multi-Agent Workflow Orchestration Engine v2.0** (2026-12-13) — press-release-only evidence; pricing and documentation were not independently verified; deferred.
- **Nod multi-agent Bots** (2026-12-23) — `nod` already has a tool entry in this folder; this is an update, not a new entry.
- **OpenWork Cloud items, Mastra updates and Sim releases** — existing or already-covered tools; updates do not count as new entries.

## Validation results

Run from the repository root on 2026-12-28 against the shared working tree while sibling agents were still writing. Full-tree failures below mention only other agents' files; none mention the 10 files in this slice.

| Command | Exit | Result for this slice |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | Passed. Checked 2,281 entries; no findings on this slice (pre-existing `vllm-tool.md` warning only). |
| `node scripts/validate-taxonomy.js` | 1 | Zero findings on this slice after fixing undeclared tags. Remaining findings are in other slices, e.g. `content/tools/model-layer/zettabyte.md` and `ruskin.md`. |
| `node scripts/validate-structure.js` | 0 | Passed. Checked 2,283 entries. |
| `node scripts/validate-paths.js` | 0 | Path validation passed. |
| `node scripts/validate-references.js` | 0 | Passed. Checked 2,283 entries; warnings are on other files. |
| `node scripts/validate-internal-links.js` | 0 | Passed. Checked 2,379 files and 13,010 relative links. |
| `node scripts/check-duplicates.js` | 0 | Duplicate ID check passed. Checked 2,283 entries. |
| `node scripts/validate-editorial-quality.js --all` | 1 | Zero findings on this slice after rewriting three echo sections. Full run reported 443 findings, 425 suppressed by baseline; the remaining findings are other slices' in-progress files. |

Fixes made during validation:

- Replaced undeclared tags in all 10 files with values from `TAXONOMY.md` (Domain, Capability, Infrastructure and Quality tag lists).
- Rewrote the `Limitations / When NOT to Use` sections in `opennoe.md` and `openwork.md` and the `Use Cases` section in `dockazor.md` to remove frontmatter echo warnings.
- Corrected a `HELLM` typo to `Helm` in `openwork.md`.

### External URL check

Extracted and fetched all unique URLs in this slice with a browser user agent:

- Product, pricing, docs, GitHub repository, release, AWS announcement, Open Orchestrators and Lamatic Labs pages returned HTTP 200, apart from the exceptions below.
- `https://github.com/aws/neptune-memory/blob/main/docs/harnesses.md` returned HTTP 429 on the first pass and HTTP 200 on retry.
- Hacker News item URLs returned HTTP 419 to scripted requests (anti-bot); each item was verified through the Hacker News Algolia API, including date, points and canonical URL, and existing catalog entries cite HN URLs the same way.
- `https://mcp.opennoe.com/mcp` answers unauthenticated POST with HTTP 401 as documented; a plain GET returned 404. `https://mcp.lamatic.ai` answers a minimal JSON-RPC initialize with HTTP 200 and a validation error because `protocolVersion` was omitted; a GET returns 405. Both are code-literal endpoints, not resource links.

## Gaps and flags for the coordinator

- OpenNöe's site says the source code is "being prepared"; it is recorded as hosted, closed source, no SLA. Revisit if the repository is published.
- Multica is source-available (Multica License, not OSI). The entry sets `open_source: false` and `self_hostable: true`, and records the November 2026 Cloud credential incident from the Open Orchestrators report.
- OpenWork's core is MIT and its `ee/` features use a separate OpenWork Enterprise Edition Licence. The entry sets `open_source: true` with the split called out in limitations.
- Taskade's pricing page has a Team-plan request-limit inconsistency (card says 3,000, comparison table says 100,000); the entry flags it and does not present a single Team limit as settled.
- Chord's Pro price is not yet published; the entry records only the Free tier and the Custom threshold.
- The `coding-agents`, `desktop`, `git-worktrees`, `workflow`, `low-code`, `go`, `aws` and `automation` tags originally proposed are not in `TAXONOMY.md`; the finished entries use only declared tags. No taxonomy change was requested.
