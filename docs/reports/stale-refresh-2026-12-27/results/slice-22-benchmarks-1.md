# Slice 22 — benchmarks-1

Summary: 25 entries, 25 refreshed, 0 source-unreachable, 5 notable corrections (link/structure fixes).

All 25 entries were re-read, their primary links checked live on 2026-12-27 (URLs returned HTTP 200; all 13 referenced arXiv IDs resolved to the expected titles), and every entry now has `last_reviewed: 2026-12-27`, leaderboard `last_checked: 2026-12-27`, a dated `enrichment_notes` record under 400 characters, and updated body footers where present. All 25 files parse and pass the benchmark JSON schema.

## Per-entry changes

| Path | Change |
|---|---|
| content/benchmarks/agents/agentbench.md | Dates/notes/footer only; repo, paper, and FC leaderboard sheet live. |
| content/benchmarks/agents/browsecomp.md | Dates/notes only; simple-evals repo and paper live. |
| content/benchmarks/agents/gaia.md | Dates/notes; added `enrichment_notes`; added missing `related_benchmarks` and body Related Benchmarks list (browsecomp, mind2web, osworld, tau-bench, webarena). |
| content/benchmarks/agents/mind2web.md | Dates/notes only; site, repo, HF dataset, paper live. |
| content/benchmarks/agents/osworld.md | Fixed dead `osworld.dev` link (now redirects to an unrelated portfolio) to the official v1 leaderboard `https://osworld-v1.xlang.ai/`; documented OSWorld 2.0 as a separate, non-comparable suite with its link; version field filled; dates/notes/footer. |
| content/benchmarks/agents/tau-bench.md | Dates/notes/footer only; repo, CodeSOTA, paper live. |
| content/benchmarks/agents/webarena.md | Dates/notes/footer only; site, repo, CodeSOTA, paper live. |
| content/benchmarks/code/bird-sql.md | Dates/notes only; site, repo, paper live. |
| content/benchmarks/code/crux-eval.md | Dates/notes only; site, repo, paper live. |
| content/benchmarks/code/humaneval.md | Replaced Papers with Code leaderboard row (now redirects to HF Trending) with EvalPlus Leaderboard; removed PwC resource link; fixed "Related Benchmarks" from "None yet" to MBPP/LiveCodeBench/SWE-bench; dates/notes. |
| content/benchmarks/code/livecodebench.md | Dates/notes/footer only; site, repo, CodeSOTA, paper live. |
| content/benchmarks/code/mbpp.md | Replaced Papers With Code leaderboard row (redirects to HF Trending) with EvalPlus Leaderboard; updated source label in the snapshot wording; dates/notes/footer. |
| content/benchmarks/code/swe-bench.md | Dates/notes/footer only; swebench.com, repo, CodeSOTA, paper live. |
| content/benchmarks/evaluation-methods/alpacaeval.md | Dates/notes only; repo, leaderboard, paper live. |
| content/benchmarks/evaluation-methods/arena-hard.md | Repo moved: updated all `lmarena/arena-hard-auto` URLs to `Arena-OSS/arena-hard-auto` (dataset, leaderboard rows, clone command, Resources); verified `#leaderboard` anchor, HF viewer Space, paper; dates/notes/footer. |
| content/benchmarks/evaluation-methods/mt-bench.md | Dates/notes/footer only; FastChat harness path, HF human judgments, paper live. |
| content/benchmarks/evaluation-methods/rewardbench.md | Dates/notes only; repo, HF Space, paper live. |
| content/benchmarks/evaluation-methods/wildbench.md | Dates/notes/footer only; repo, HF Space (V2), paper live. |
| content/benchmarks/general-llm/arc-agi.md | Dates/notes only; arcprize.org, repo, paper live. |
| content/benchmarks/general-llm/bbh.md | Dates/notes only; repo and paper live. |
| content/benchmarks/general-llm/gpqa-diamond.md | Dates/notes only; HF dataset, Artificial Analysis, IntuitionLabs overview, paper live. |
| content/benchmarks/general-llm/gsm8k.md | Replaced Papers With Code dataset row (redirects to HF) with canonical HF `openai/gsm8k`; updated snapshot source label and Resources link; dates/notes/footer. |
| content/benchmarks/general-llm/hle.md | Dates/notes only; lastexam.ai, HF dataset, CAIS repo, paper live. |
| content/benchmarks/general-llm/ifeval.md | Dates/notes only; HF dataset, Open LLM Leaderboard, community Space, paper live. |
| content/benchmarks/general-llm/math-500.md | Dates/notes only; HF dataset and paper live. |

## Notable corrections

1. `osworld.md`: `osworld.dev` no longer belongs to the project; switched to `https://osworld-v1.xlang.ai/` and added the separate OSWorld 2.0 suite (`https://osworld-v2.xlang.ai/`).
2. `arena-hard.md`: repository renamed/moved from `lmarena` to `Arena-OSS`; all links updated.
3. `humaneval.md`, `mbpp.md`, `gsm8k.md`: Papers with Code URLs now redirect to Hugging Face Trending; replaced with EvalPlus / HF dataset links.
4. `gaia.md` and `humaneval.md`: "Related Benchmarks: None yet" prose was stale; added real related entries.
5. Snapshot wording updated where leaderboard names changed; historical score values were left unchanged (not re-verified).

## Sources unreachable

None. All checked URLs returned HTTP 200 (with expected redirects, e.g. `lastexam.ai` → `lastexam.ai/`). Third-party leaderboard rows (CodeSOTA, IntuitionLabs) were live and kept; their independence was not re-judged in this pass.

## Notes for coordinator

- `github.com/lmarena/arena-hard-auto` still appears in the upstream README badge, but the entry no longer links it.
- Snapshot numbers in the "SOTA-safe wording" blocks were not re-validated; only source labels and dates were touched where the source page itself had moved.
