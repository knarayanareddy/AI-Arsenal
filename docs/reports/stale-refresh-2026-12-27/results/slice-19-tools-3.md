# slice-19-tools-3 — refresh report (2026-12-27)

25 entries checked, 25 refreshed, 0 left unchanged for unreachable sources, 14 with substantive corrections.

All 25 files now have `last_reviewed: "2026-12-27"`, `reviewed_by: ai-assisted`, and a dated `enrichment_notes` record (all under 400 characters). YAML parsed and local field checks passed for all 25 files.

| Path | Change |
|---|---|
| `content/tools/dx-and-tooling/tencentdb-agent-memory.md` | Repo re-verified (31,698 stars, last push 2026-12-27, now a team-level memory hub with Chat Memory/Skill/LLM-Wiki/Code-Graph assets); star prose and buzz updated from 7.4k/July; license ambiguity still recorded. |
| `content/tools/dx-and-tooling/vaani.md` | Corrected from closed-source freemium app to the MIT-licensed `Onkarj012/Vaani` macOS app (cloud STT with own keys or local whisper.cpp; repo is TypeScript, 2026-12-25 push). `vaani.app` shows "Coming Soon". |
| `content/tools/evaluation-and-observability/agentops.md` | Stars 5,685 → 6,041; plans corrected (Basic free to 5,000 events, Pro from $40/mo, Enterprise self-hosted); self-hostable set true; noted slowed development (last push 2026-06-25, latest PyPI release Aug 2025); dead `/pricing` URL not linked. |
| `content/tools/evaluation-and-observability/astra-autonomous-pentest.md` | Placeholder GitHub-search URL replaced with the real Astra Security product page (`getastra.com/autonomous-pentesting`); waitlist/credit pricing and Nov 2026 MCP launch recorded. |
| `content/tools/evaluation-and-observability/code-arena.md` | Identified as Arena's (formerly LMArena) Code Arena at `arena.ai/code`; free to use; Battle/leaderboard/Fullstack behaviour documented; placeholder framing removed. |
| `content/tools/evaluation-and-observability/conan.md` | Placeholder URL replaced with `conan.sh`; product is a macOS Claude Code HUD (free tier + $29 one-time Premium; repo `thewhatmatters/conan`, v1.4.0); stack corrected to TypeScript; service/billing claims replaced with real limits. |
| `content/tools/evaluation-and-observability/evidently.md` | Stars 7,671 → 8,177; last push 2026-09-29; notes/footer refreshed. |
| `content/tools/evaluation-and-observability/langwatch.md` | Stars ~3.3k → 5,108; last push 2026-12-27; cloud Developer plan free, paid from €29/month; notes/prose updated. |
| `content/tools/evaluation-and-observability/monako-glass.md` | Marked **deprecated**: `monako.ai` now sells Monako Glass Linux smart glasses (Q1 2027 shipping target, reservations closed); no trace of the "Pulse Rings" output-visualization product; verdict set to deprecated with explanation. |
| `content/tools/evaluation-and-observability/pyrit.md` | Stars 4,074 → 5,459; last push 2026-12-27; added web UI/automated scans feature. |
| `content/tools/evaluation-and-observability/skillspector.md` | Stars 12.2k → 30,727; last push 2026-12-18; notes/prose updated. |
| `content/tools/evaluation-and-observability/spotlight-by-backplanes.md` | Placeholder URL replaced with `backplanes.com`; corrected to session reports for Claude Code/Codex (free for individuals/teams, org pricing on request); backplanes.ai is not the site; body rewritten from generic filler to the real product. |
| `content/tools/evaluation-and-observability/superlog.md` | Domain moved to `superlog.sh`; now open-core (Apache-2.0 community edition, repo `superloglabs/superlog`) plus hosted Cloud ($100/$200 per month, $0.04/GB telemetry after trial); description/prose updated from "serverless log aggregation". |
| `content/tools/model-layer/deepspeed.md` | Stars 42,672 → 43,515; last push 2026-12-27. |
| `content/tools/model-layer/dvc.md` | Stars 15,942 → 16,066; last push 2026-12-25; notes/footer updated; still `verified`. |
| `content/tools/model-layer/hugging-face-hub.md` | Client repo 4,170 stars, push 2026-12-23; docs resolve; notes/footer updated; still `verified`. |
| `content/tools/model-layer/ideogram.md` | Pricing corrected: free starter credits, paid plans and API credits from $10; notes/footer updated. |
| `content/tools/model-layer/liger-kernel.md` | Stars 6,489 → 6,748; last push 2026-12-16. |
| `content/tools/model-layer/lm-format-enforcer.md` | Stars 2,024 → 2,047; last push corrected from 2026-04-04 to 2026-12-03 (project active again). |
| `content/tools/model-layer/openpipe-art.md` | Stars 10,981; last push 2026-12-18; body/buzz updated from ~10.3k. |
| `content/tools/model-layer/sentence-transformers.md` | Stars 18,887 → 19,433; last push 2026-12-24. |
| `content/tools/model-layer/torchtune.md` | Stars 5,844; last push 2026-11-19; still unmaintained per README; stale "469 open issues" counts replaced with qualitative wording; still `verified`. |
| `content/tools/model-layer/trl.md` | Stars 18,795 → 20,098; last push 2026-12-26. |
| `content/tools/orchestration/adk-go.md` | Stars 9,130; last push 2026-12-26; `reviewed_by` set to `ai-assisted`; `docs_url` set to `google.github.io/adk-docs/`. |
| `content/tools/orchestration/agno.md` | Stars 43,625; last push 2026-12-26; license pricing corrected from MPL-2.0 to Apache-2.0 per LICENSE; control plane pricing ($150/month) documented. |

## Notable corrections

- **Closed/shifted products:** Monako Glass deprecated (domain now smart glasses); Vaani corrected to its open-source GitHub product (`vaani.app` is "Coming Soon"); Superlog moved to `superlog.sh` and is now open-core; Spotlight by Backplanes is at `backplanes.com`; Astra's placeholder URL fixed; Conan's placeholder URL fixed.
- **Pricing/licensing:** AgentOps free tier and Pro price documented; Agno license corrected to Apache-2.0; Ideogram free-credit model; LangWatch paid plans from €29/month.
- **Star/freshness figures:** TencentDB Agent Memory jumped from 7.4k to 31.7k stars and expanded its memory-asset model; SkillSpector 12.2k → 30.7k; four tools gained updated pricing/positioning.

## Sources unreachable

- None left unchecked. `getastra.com/autonomous-pentesting` returns HTTP 403 to plain curl (bot protection); content verified via web search/reader. `agentops.ai/pricing` now returns 404; plan data verified from the AgentOps homepage and two independent December 2026 sources. GitHub API rate-limited during checks; metadata came from `ungh.cc` plus GitHub HTML pages.
