# Projects / agent-systems slice — 2026-12-28

> **Post-review update (2026-12-29):** 331 of the original 334 entries remain after independent review (3 removed, 15 moved). See [review-2026-12-29.md](./review-2026-12-29.md); paths and counts in this slice report describe the initial agent batch.


Owner: `projects-agents`. Scope: new files in `content/projects/agent-systems/` only.

## Result

- Target: 13 new project entries.
- Actual: **13** new entries, all `enrichment_status: draft` with `added_date: 2026-12-28`, `last_reviewed: 2026-12-28`, `added_by: repo-maintainer`.
- No existing entries, generated files, scripts, schemas, taxonomy values, or tests were edited. No commit, push, or generation command was run.

All metadata was read from the GitHub API and `ungh.cc` on 2026-12-28. Stars and `last_commit` come from that day's GitHub API snapshot. READMEs and release lists were fetched from the repositories. No app, installer, benchmark, lab, or device run was performed.

## Created entries

| ID | Path | Primary URL | Window event + date | Verification note |
|---|---|---|---|---|
| `alma` | `content/projects/agent-systems/alma.md` | https://github.com/yetone/alma | Repository created 2026-12-24; 7,658 stars by 2026-12-28 | GitHub API, ungh, README fetched; MIT, Go; installers and mobile relay documented; no run |
| `skyfall` | `content/projects/agent-systems/skyfall.md` | https://github.com/PycKamil/skyfall | Repository created 2026-12-19; v0.4.0 released 2026-12-25 | GitHub API, ungh, README and releases checked; MIT, Other (Swift); local Gemma/LiteRT-LM and MCP bridge; no run |
| `t3os` | `content/projects/agent-systems/t3os.md` | https://github.com/pingdotgg/t3os | Repository created 2026-12-21; v0.0.8 released 2026-12-27 | GitHub API, ungh, README and releases checked; MIT, Python; alpha Ubuntu-based image; no install or VM run |
| `werk` | `content/projects/agent-systems/werk.md` | https://github.com/n8n-io/werk | Repository created 2026-12-10; v0.1.103 released 2026-12-25 | GitHub API, ungh, README checked; Apache-2.0, TypeScript; n8n GmbH; no app run |
| `plumb` | `content/projects/agent-systems/plumb.md` | https://github.com/Exploit-Garbage/Plumb | Repository created 2026-12-12; v1.0.0 released 2026-12-12 and v1.0.1 on 2026-12-17 | GitHub API, ungh, README checked; Apache-2.0, Python; dual-use lab workflow and Docker commands documented; no lab run |
| `droidpod` | `content/projects/agent-systems/droidpod.md` | https://github.com/HyunSeob/droidpod | Repository created 2026-12-10; v1.2.0 released 2026-12-28 | GitHub API, ungh, README checked; MIT, Java; APK, OAuth and Tailscale setup documented; no device install |
| `dardo` | `content/projects/agent-systems/dardo.md` | https://github.com/manurueda/dardo | Repository created 2026-12-22; v0.5.3 released 2026-12-27; Show HN 97 points on 2026-12-22 | GitHub API, ungh, README checked; MIT, Rust; author-reported 27/30 spoken tasks; no run |
| `funes` | `content/projects/agent-systems/funes.md` | https://github.com/huggingface/funes | v1.15.0 released 2026-12-09; repository pushed 2026-12-25; 1,795 stars by 2026-12-28 | GitHub API, ungh, README checked; Apache-2.0, Rust; repository created 2026-06-18, so the window event is the release; no install or recall run |
| `knowledge-compiler` | `content/projects/agent-systems/knowledge-compiler.md` | https://github.com/GoogleCloudPlatform/knowledge-compiler | v1.4.5 on 2026-12-18, v1.4.6 on 2026-12-22 and v1.4.7 on 2026-12-27 | GitHub API, ungh, README and release notes checked; Apache-2.0, Python; repository created 2026-11-04; no CLI run |
| `ai-iam` | `content/projects/agent-systems/ai-iam.md` | https://github.com/huizhi-ai/AI-IAM | Repository created 2026-12-16; v0.2.0 released 2026-12-16 | GitHub API, ungh, README checked; MIT, Java; token exchange and MCP gateway architecture documented; no deployment run |
| `gascity` | `content/projects/agent-systems/gascity.md` | https://github.com/gastownhall/gascity | v1.5.2 released 2026-12-10 and v1.5.3 on 2026-12-16 | GitHub API, ungh, README checked; MIT, Go; repository created 2026-02-22, so the window event is the release series; no formula run |
| `miniskydive` | `content/projects/agent-systems/miniskydive.md` | https://github.com/MiG-NJU/MiniSkydive | Repository created 2026-12-16; v0.2.0 released 2026-12-21; Windows preview on 2026-12-24 | GitHub API, ungh, README checked; Apache-2.0, Python; README links arXiv:2612.35593 and Skydive-Arena; no app or benchmark run |
| `skyphone` | `content/projects/agent-systems/skyphone.md` | https://github.com/qybaihe/skyphone | Repository created 2026-12-20; v0.3.4 released 2026-12-28; README notes Trendshift #18 on 2026-12-22 | GitHub API, ungh, README checked; MIT, Rust; live Skydive access needs a paid ChatGPT plan per README; no device or session run |

## Replaced due to sibling overlap

Two strong candidates were removed from this slice after a sibling agent created the same projects in `content/projects/frameworks/`:

- `jd-opensource/AnyDive` — initial draft `content/projects/agent-systems/anydive.md` removed; `content/projects/frameworks/anydive.md` exists in the shared tree.
- `thom-heinrich/piratecontextprotocol` — initial draft `content/projects/agent-systems/pirate-context-protocol.md` removed; `content/projects/frameworks/pirate-context-protocol.md` exists in the shared tree.

Replacement entries are `miniskydive` and `skyphone`. The sibling PCP file also has an internal link finding in the current shared tree (`docs/applications/reference-server.md`); that file is outside this slice.

## Rejected / deferred candidates

| Candidate | Reason |
|---|---|
| `jd-opensource/AnyDive` | Duplicate collision with sibling frameworks entry; removed from this slice. |
| `thom-heinrich/piratecontextprotocol` | Duplicate collision with sibling frameworks entry; removed from this slice. |
| `mirabase/mirabase` | Already present in the catalog (same GitHub URL); duplicate. |
| `stablyai/orca` | Already present in the catalog (same GitHub URL); duplicate. |
| `walidboulanouar/freefall`, `future-agi/omega`, `pingdotgg/t3code`, `affaan-m/ECC` | Already present in the catalog under existing agent-systems entries; duplicates. |
| `1clawAI/redclaw` | Created 2026-12-18 but had 0 stars and an HN Show post on 2026-12-28; too little signal to meet the project bar. |
| `second-moment-ai/shmem` | HN Show on 2026-12-09 but only 40 stars; lower signal than selected memory projects. |
| `zachgrayio/freehands` | HN Show on 2026-12-23 but 30 stars; deferred as low signal. |
| `arden-hq/arden` | HN Show on 2026-12-16 but 29 stars; deferred as low signal. |
| `xibe-ai/xibe` | 585 stars and frequent 0.9.x releases; deferred on quota after stronger candidates were verified. |
| `githubnext/pdd-kit` | 1,172 stars, MIT, active 0.0.x releases; deferred on quota because it is closer to a formal-verification skill/tool pack than an agent system. |
| `A79-ai/ampup-memory` | 76 stars; lower signal than funes and Knowledge Compiler. |
| `manus?` / other HN launches without a live repo or verifiable window event | Rejected as unverifiable or out of scope. |

## External URL check

After replacing the placeholder model URL in the Plumb example, the 13 files contained **75 unique external URLs**. A concurrent GET check with a browser user agent returned **0 non-2xx responses**.

## Validation commands and results

Run from `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal` on 2026-12-28 against the shared tree. Other agents were writing concurrently, so global failures on files outside this slice are recorded rather than hidden.

| Command | Exit | Result |
|---|---:|---|
| `node scripts/validate-schema.js` | 0 | `Schema validation passed. Checked 2224 content entries.` No findings on this slice. |
| `node scripts/validate-taxonomy.js` | 1 | Failed on other agents' files, chiefly undeclared tags in `content/projects/frameworks/` (for example `shmem.md`, `skill-validator.md`, `worldaakit.md`, `yoagent.md`, `zerostack-client-sdk.md`). A scan of the log found **no taxonomy findings on any of this slice's 13 files**. |
| `node scripts/validate-structure.js` | 0 | `Markdown structure validation passed. Checked 2224 content entries.` |
| `node scripts/validate-paths.js` | 0 | `Path validation passed.` |
| `node scripts/validate-internal-links.js` | 0 | `Internal link validation passed. Checked 2320 file(s), 13003 relative link(s).` |
| `node scripts/validate-references.js` | 0 | `Reference validation passed. Checked 2224 entries.` Warnings only on unrelated existing entries. |
| `node scripts/validate-editorial-quality.js --all` | 1 | 427 findings, 425 suppressed by baseline; the 2 new findings were in other agents' files (`content/projects/frameworks/shmem.md` and `yoagent.md`, both `ecosystem-position-missing-comparison`). No findings on this slice. |
| `node scripts/check-duplicates.js` | 1 | Failed on two unrelated sibling collisions: `ampup-memory` (data-and-retrieval vs frameworks) and `webxtract` (data-and-retrieval vs tools-ingestion). **No duplicate findings for this slice.** |

Fixes made during validation on this slice: narrowed tags to the declared `TAXONOMY.md` tag list, changed Swift to `Other` for `skyfall`, removed a broken `Graphify` relative link from `knowledge-compiler`, rewrote the Plumb `Limitations` opening to remove a frontmatter echo, and removed the two sibling-colliding IDs.

## Flags for the coordinator

- Resolve the sibling `anydive` and `pirate-context-protocol` overlap by keeping one copy of each in the catalog. The frameworks copies currently exist; this slice keeps `miniskydive` and `skyphone` instead.
- The shared tree also needs sibling fixes for undeclared tags in frameworks entries, two duplicate IDs outside this slice, and two editorial findings outside this slice. Those are not owned by this agent.
