# Slice 04 — projects 4

Summary: 25 entries, 25 refreshed, 0 source-unreachable, 8 notable corrections. All 25 now carry `last_reviewed: 2026-12-27`, `reviewed_by: ai-assisted`, refreshed `enrichment_notes`, and live-verified GitHub metadata (stars, last push, license, archived status).

| Path | What changed |
|---|---|
| content/projects/agent-systems/zero-agent.md | Repo and npm package moved to Twigpine/zero and `@twigpine/zero`; updated github_url, docs and resource links, install command, Go requirement to 1.26.12+, stars 1,797, last commit 2026-12-22, notes. |
| content/projects/benchmarks-and-evals/aisoc.md | License corrected MIT → AGPL-3.0; rule counts updated to 7,409 total / 3,524 executable; stars 9,668, last commit 2026-12-26, notes; AGPL note added to body. |
| content/projects/benchmarks-and-evals/arize-ai-openinference.md | Stars 1,383, last commit 2026-12-27, notes and body footer updated. |
| content/projects/benchmarks-and-evals/attackgen.md | Stars 1,287, last commit 2026-12-21, notes updated. |
| content/projects/benchmarks-and-evals/autocve.md | Stars 1,232; `health_signals` actively-maintained → community-driven (last push 2026-10-01), notes. |
| content/projects/benchmarks-and-evals/cve-mcp-server.md | Stars 1,875; `docs_url` changed from generic modelcontextprotocol.io to the project site; `health_signals` → community-driven (last push 2026-10-01); notes. |
| content/projects/benchmarks-and-evals/deepeval.md | Stars 20,509, last commit 2026-12-27, open issues 779 → 1,339 in body, notes. |
| content/projects/benchmarks-and-evals/evalplus-evalplus.md | Stars 1,855, notes and body footer updated; still no push since 2025-10-02. |
| content/projects/benchmarks-and-evals/helicone.md | Stars 6,335, last commit 2026-12-20, open issues 172 → 218 in body, notes. |
| content/projects/benchmarks-and-evals/huggingface-evaluate.md | Stars 2,503; `health_signals` → [org-backed, community-driven] (last push 2026-11-16); dead metric-gallery link replaced with Hugging Face metrics hub; notes and footer. |
| content/projects/benchmarks-and-evals/langfuse.md | Stars 39,106, last commit 2026-12-27, open issues 1,134 → 1,478, stars in body 36,000 → 39,000, notes; fixed missing blank line before Limitations heading. |
| content/projects/benchmarks-and-evals/langsmith-platform.md | Stars 40, last commit 2026-12-23, notes. |
| content/projects/benchmarks-and-evals/lighteval.md | Stars 2,620; `health_signals` dropped actively-maintained (last push 2026-11-18); replaced multi-line notes with one dated note. |
| content/projects/benchmarks-and-evals/lunary.md | Verified site, docs and pricing pages resolve and home page still states SOC 2 Type II, ISO 27001 and VPC self-hosting; notes and date updated only (pricing is JS-rendered; existing $20/user/month claim kept). |
| content/projects/benchmarks-and-evals/mcpkernel.md | Stars 2, last push 2026-06-16; `health_signals` → experimental; notes. |
| content/projects/benchmarks-and-evals/medusa.md | Stars 1,037; `health_signals` → community-driven (last push 2026-08-10); notes. |
| content/projects/benchmarks-and-evals/mteb.md | Stars 3,555, last commit 2026-12-26, notes, body footer. |
| content/projects/benchmarks-and-evals/opencompass.md | Stars 7,723, last commit 2026-12-25, overview star figure, notes; replaced stale footer that still said `enrichment_status: draft` and old commit date. |
| content/projects/benchmarks-and-evals/openlit.md | Stars 3,187, last commit 2026-12-27, open issues 170 → 160; removed dead CLI install script and `openlit coding install`/`openlit doctor` commands (raw script 404, `cli/` path absent) and described current SDK/trace setup; notes. |
| content/projects/benchmarks-and-evals/openllmetry.md | Stars 7,603, last commit 2026-12-27, open issues 809 → 520, stars/push in body, notes. |
| content/projects/benchmarks-and-evals/phoenix.md | Stars 12,825, last commit 2026-12-26, Elastic-2.0 confirmed in LICENSE, notes. |
| content/projects/benchmarks-and-evals/ragas-rag-evaluation.md | Stars 16,694; `docs_url` and Resources docs link changed to https://docs.ragas.io/ (repo URL was used twice); `health_signals` dropped actively-maintained (last push 2026-11-14); notes. |
| content/projects/benchmarks-and-evals/secure-code-game.md | Stars 2,878; `docs_url` set to https://github.com/skills/secure-code-game (the Security Lab page failed the PR link check with 404); `health_signals` → org-backed (last push 2026-11-01); notes. |
| content/projects/benchmarks-and-evals/swe-bench-swe-bench.md | Stars 6,378; `health_signals` → [community-driven, research-origin] (last push 2026-09-18); notes and body footer. |
| content/projects/benchmarks-and-evals/terminal-bench.md | Stars 2,638; `health_signals` dropped actively-maintained (last push 2026-07-11); removed duplicate second "Relation to the Arsenal" section; notes and footer. |

## Notable corrections

- `zero-agent`: upstream repository and npm package moved (`Gitlawb/zero` → `Twigpine/zero`, `@gitlawb/zero` → `@twigpine/zero`); install command and all links updated. Minimum Go version is now 1.26.12+.
- `aisoc`: license was wrong (MIT) — repository LICENSE and badge are AGPL-3.0. Rule library numbers and version also advanced (7,409 rules / 3,524 executable, v25.0.0).
- `openlit`: the `curl .../cli/scripts/install.sh` command and `openlit coding install` / `openlit doctor` steps return 404; the `cli/` directory no longer exists on `main`. Replaced with current SDK/trace setup from the docs.
- `huggingface-evaluate`: the "Evaluate metric gallery" Space returns HTTP 401; replaced with https://huggingface.co/metrics (HTTP 200).
- `ragas-rag-evaluation`: `docs_url` pointed at the repository and duplicated the GitHub link; docs live at https://docs.ragas.io/ (HTTP 200).
- `langfuse`, `deepeval`, `helicone`, `openlit`, `openllmetry`: current open-issue counts updated in body text (1,478 / 1,339 / 218 / 160 / 520).
- `health_signals`: eight entries marked `actively-maintained` had no push in 30 days, which contradicts TAXONOMY.md. Replaced with accurate signals (community-driven, org-backed, research-origin, or experimental) on autocve, cve-mcp-server, huggingface-evaluate, lighteval, mcpkernel, medusa, ragas-rag-evaluation, secure-code-game, swe-bench, terminal-bench.
- `opencompass`: footer still claimed `enrichment_status: draft` with stale star/commit values; corrected.

## Sources unreachable

None for this slice. All 52 external URLs in the entries were fetched; the only failures were expected local endpoints (`localhost`/`127.0.0.1`) and bot-blocked pages (Reddit 403, ai-gateway 405 without key), which did not block verification. Repo checks used ungh.cc plus the GitHub repository pages, with GitHub API calls for the five open-issue counts above.
