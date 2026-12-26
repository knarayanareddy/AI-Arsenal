# Benchmarks — agents and code slice (2026-12-26)

Owner: `benchmarks-agents` agent. Scope: `content/benchmarks/agents/` and
`content/benchmarks/code/` only.

## Result

Target: 25 new benchmark entries. Actual: **25** (13 agents, 12 code).
All entries are `enrichment_status: draft` with `last_reviewed: 2026-12-26`.

The benchmark schema (`schemas/benchmark.schema.json`) has
`additionalProperties: false` and does not define `added_date` or `added_by`.
The brief asks for those fields on every entry, but adding them would fail
schema validation. I omitted them and followed the schema, matching existing
benchmark entries. The coordinator may want to update the brief or schema.

## Entries

| # | ID | Path | Primary URL | Verification note |
|---|---|---|---|---|
| 1 | `mcp-universe` | `content/benchmarks/agents/mcp-universe.md` | https://mcp-universe.github.io/ | Verified site, GitHub, arXiv:2508.14704; 231 tasks, 11 MCP servers, six domains |
| 2 | `mcpmark` | `content/benchmarks/agents/mcpmark.md` | https://mcpmark.ai/ | Verified site, leaderboard, Verified board, GitHub, arXiv:2509.24002; 127 tasks, 38 initial states |
| 3 | `mcp-bench` | `content/benchmarks/agents/mcp-bench.md` | https://github.com/Accenture/mcp-bench | Verified GitHub, HF Space, arXiv:2508.20453; 28 live MCP servers, 250 tools |
| 4 | `toolathlon` | `content/benchmarks/agents/toolathlon.md` | https://toolathlon.xyz/ | Verified site, leaderboard, README, arXiv:2510.25726; 108 tasks, 32 apps, 604 tools; suspended public eval service noted |
| 5 | `vitabench` | `content/benchmarks/agents/vitabench.md` | https://vitabench.github.io/ | Verified site, HF dataset, GitHub, arXiv:2509.26490; 100 cross-scenario + 300 single-scenario tasks, 66 tools |
| 6 | `apex-agents` | `content/benchmarks/agents/apex-agents.md` | https://mercor.com/apex/apex-agents-leaderboard/ | Verified rendered leaderboard, HF dataset, arXiv:2601.14242; 480 tasks, 33 worlds; curl gets 403 from Cloudflare |
| 7 | `owe-bench` | `content/benchmarks/agents/owe-bench.md` | https://openworldengineer.mercor.com/ | Verified site, GitHub, HF dataset, arXiv:2611.30017; 26 tasks, hidden verifiers, 8 attempts |
| 8 | `long-horizon-terminal-bench` | `content/benchmarks/agents/long-horizon-terminal-bench.md` | https://github.com/zli12321/LHTB | Verified repo, HF dataset, leaderboard, arXiv:2607.08964; LHTB 2.0 has 77 tasks (46 + 31) |
| 9 | `deepresearch-bench` | `content/benchmarks/agents/deepresearch-bench.md` | https://deepresearch-bench.github.io/ | Verified site, GitHub, HF dataset/leaderboard, arXiv:2506.11763; 100 tasks, 50 Chinese/English, RACE + FACT |
| 10 | `mind2web-2` | `content/benchmarks/agents/mind2web-2.md` | https://osu-nlp-group.github.io/Mind2Web-2/ | Verified site, leaderboard, gated HF dataset, arXiv:2506.21506; 130 tasks (10 dev, 120 test) |
| 11 | `core-bench` | `content/benchmarks/agents/core-bench.md` | https://github.com/siegelz/core-bench | Verified repo, HF dataset, HAL leaderboard, arXiv:2409.11363; 270 tasks from 90 papers |
| 12 | `agentworld` | `content/benchmarks/agents/agentworld.md` | https://agentworld.io/leaderboard | Verified site, leaderboard, dataset, GitHub, arXiv:2609.31590; 100 tasks + 100 variants, 3–20 agents |
| 13 | `legal-agent-benchmark-2` | `content/benchmarks/agents/legal-agent-benchmark-2.md` | https://www.harvey.ai/blog/introducing-legal-agent-benchmark-2-0 | Verified announcement and HF public sample; 100 tasks (40/40/10/10), private split/GRM, two public matters; no public LAB 2.0 leaderboard |
| 14 | `swe-polybench` | `content/benchmarks/code/swe-polybench.md` | https://amazon-science.github.io/SWE-PolyBench/ | Verified site, GitHub, HF datasets, arXiv:2504.08703; 2,110 tasks, 21 repos, 4 languages; split-count discrepancy noted |
| 15 | `swe-rebench` | `content/benchmarks/code/swe-rebench.md` | https://swe-rebench.com/leaderboard | Verified site, GitHub fork, HF datasets, arXiv:2505.20411; 21,000+ Python tasks, time-windowed leaderboard |
| 16 | `swe-bench-live` | `content/benchmarks/code/swe-bench-live.md` | https://swe-bench-live.github.io/ | Verified site, GitHub, HF datasets, arXiv:2505.23419; initial 1,319 tasks, live MultiLang/Windows updates |
| 17 | `multi-swe-bench` | `content/benchmarks/code/multi-swe-bench.md` | https://multi-swe-bench.github.io/ | Verified site, GitHub, HF dataset, arXiv:2504.02605; 1,632 tasks, 7 languages, 68 annotators |
| 18 | `kernelbench` | `content/benchmarks/code/kernelbench.md` | https://scalingintelligence.stanford.edu/KernelBenchLeaderboard/ | Verified leaderboard, GitHub, HF dataset, blog, arXiv:2502.10517; 250 workloads, fast_p metric |
| 19 | `commit0` | `content/benchmarks/code/commit0.md` | https://commit-0.github.io/analysis/ | Verified site, leaderboard, GitHub, HF dataset, arXiv:2412.01769; all/lite splits; library-count drift noted |
| 20 | `autocodebench` | `content/benchmarks/code/autocodebench.md` | https://autocodebench.github.io/leaderboard.html | Verified site, leaderboard, GitHub, HF dataset, arXiv:2508.09101; 3,920 problems, 20 languages; V2 1,000 problems |
| 21 | `swe-atlas` | `content/benchmarks/code/swe-atlas.md` | https://labs.scale.com/leaderboard/swe-atlas | Verified leaderboard, GitHub, HF subset, arXiv:2605.08366; 284 tasks across QnA/test writing/refactoring; v1.1 protocol |
| 22 | `mceval` | `content/benchmarks/code/mceval.md` | https://mceval.github.io/leaderboard.html | Verified site, leaderboard, GitHub, HF dataset, arXiv:2406.07436; 40 languages, 16,031 samples; leaderboard stale |
| 23 | `fullstackbench` | `content/benchmarks/code/fullstackbench.md` | https://github.com/bytedance/FullStackBench | Verified repo, HF dataset, arXiv:2412.00535; 3,374 problems, 16 languages, 11 domains; no live leaderboard |
| 24 | `apps` | `content/benchmarks/code/apps.md` | https://github.com/hendrycks/apps | Verified repo, HF dataset, arXiv:2105.09938; 10,000 Python problems; no maintained leaderboard |
| 25 | `bigcodebench-eval` | `content/benchmarks/code/bigcodebench-eval.md` | https://bigcode-bench.github.io/ | Verified site, GitHub, HF dataset, arXiv:2406.15877; 1,140 tasks, 139 libraries; leaderboard appears stale |

## Dedupe and flags

- `BigCodeBench` already has a project entry (`bigcodebench`, ID `bigcodebench`).
  The benchmark entry uses the distinct ID `bigcodebench-eval` and
  `benchmark_suite_project: bigcodebench`, so IDs stay unique and the two
  records are linked.
- `MLE-bench` and `EvalPlus` also already exist as project entries
  (`mle-bench`, `evalplus-evalplus`); I did not add duplicate benchmark
  entries for them. If the benchmark vertical wants linked records for those
  two, the coordinator can add them with distinct IDs and
  `benchmark_suite_project` set to the project ID.
- `AgentWorld` is not the same as the project entry `qwen-agentworld`; the
  Qwen model is named after the benchmark, not the benchmark itself.
- `LAB 2.0` uses the announcement URL as its reported-results source because
  no public interactive LAB 2.0 leaderboard exists. The separate Kaggle public
  Harvey LAB leaderboard predates LAB 2.0 (evaluated 2026-11-27) and is named
  as such in the entry.
- `MCP-Universe` leaderboard 200; its page now also hosts MCPMark and other
  content, so the entry states that track separation matters.

## Rejected / deferred candidates

| Candidate | Why not added |
|---|---|
| Vending-Bench 2 | Retired/deprecated in December 2026 after reward exploit; failed the active/not-superseded bar |
| MisalignmentBench (Antinuous, 2026) | Name collides with an earlier AIM-Intelligence benchmark (arXiv:2508.04196); identity ambiguous |
| ScienceAgentBench | Official site has no live public leaderboard link (leaderboard link is commented out); deferred |
| LiveCodeBench Pro | `livecodebenchpro.com` and its leaderboard returned 404 on 2026-12-26; dead leaderboard URL, deferred |
| Design2Code | Official site returned 404 on 2026-12-26; deferred |
| OmniaBench | Project page returned 404; official source links not stable |
| CrossCodeEval | Site and GitHub are live but no maintained public leaderboard or HF dataset owner page was verified; deferred |
| TritonBench | `tritonbench.com` is a placeholder and the expected HF dataset returned 404; deferred |
| GTA-2 | HF datasets and GitHub are live, but no dedicated leaderboard URL was verified; deferred |
| LAB 1.x / Kaggle earlier Harvey leaderboard | Different task set and grading from LAB 2.0; only referenced as caveat, not used as LAB 2.0 leaderboard |
| SWE-bench Pro V2 | Existing benchmark entry already covers SWE-bench Pro and its V2 update |

## Validation

Run from `/workspace/chats/3fdd487fb7c4365b2f483222/AI-Arsenal` on 2026-12-26
with the shared tree:

- `node scripts/validate-schema.js` — exit 0; `Schema validation passed. Checked 2152 content entries.` No warning mentions my 25 files.
- `node scripts/validate-taxonomy.js` — exit 0; `Taxonomy validation passed. Checked 2152 content entries.`
- `node scripts/validate-structure.js` — exit 0; `Markdown structure validation passed. Checked 2152 content entries.`
- `node scripts/validate-internal-links.js` — exit 0; `Internal link validation passed. Checked 2248 file(s), 10463 relative link(s).`
- `node scripts/validate-editorial-quality.js --all` — exit 0; `Full-catalog editorial validation: 454 findings, 454 suppressed by baseline ... No new findings; baseline is current.`
- `node scripts/check-duplicates.js` — exit 0; `Duplicate ID check passed. Checked 2152 content entries.`

The entry counts above include files written concurrently by sibling agents in
the shared worktree. I did not modify sibling files, generated files, scripts,
schemas, tests or existing entries, and did not run any generation command.

I also extracted the 105 unique external URLs from my 25 files and fetched
them on 2026-12-26: 104 returned HTTP 200. The exception was
`https://mercor.com/apex/apex-agents-leaderboard/`, which returned 403 to
`curl` through Cloudflare; I verified the page content with a browser-style
fetch before using it.

## Suggested follow-ups

1. The benchmark schema/brief mismatch on `added_date` and `added_by` should
   be resolved consistently for future benchmark agents.
2. The APEX-Agents leaderboard is behind Cloudflare; the repo link checker may
   need a browser-style user agent or allowlist for Mercor.
3. A coordinator pass should regenerate `data/`, indexes and stats and run the
   full `pnpm run ci` on the combined tree; I did not run generation.
