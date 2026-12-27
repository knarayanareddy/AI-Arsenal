---
id: swe-rebench
title: "SWE-rebench"
entry_type: benchmark
category: code
modality: [code, text]
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "Continuously refreshed, decontaminated evaluation of software-engineering agents on real GitHub issue-resolution tasks, with time-windowed leaderboards and a large task corpus for training."
metrics:
  - name: "resolved rate"
    direction: higher
    notes: "Share of evaluated issues resolved by the agent in a fixed time window"
  - name: "cost per problem"
    direction: lower
    notes: "Inference spend per attempted problem on the leaderboard"
protocol:
  dataset: "SWE-rebench: over 21,000 interactive Python SWE tasks from more than 3,400 GitHub repositories, with a curated time-windowed leaderboard subset"
  dataset_url: "https://huggingface.co/datasets/nebius/SWE-rebench"
  evaluation_setup: "Run the agent with the SWE-bench-fork harness on tasks from a chosen time window. Apply the generated patch and run the task tests to determine resolution. The leaderboard restricts evaluation to freshly collected tasks and flags possible contamination when a task predates the model release. Report resolved rate, cost per problem, the selected window and the scaffold version."
  version: "SWE-rebench (paper May 2025, NeurIPS 2025 D&B). The leaderboard is a continuously updated series with selectable time windows; the site marks a final SWE-rebench update and points to a v2 collection as research shifts"
leaderboards:
  - name: "SWE-rebench leaderboard"
    url: "https://swe-rebench.com/leaderboard"
    last_checked: "2026-12-26"
known_issues:
  - "Leaderboard scores are tied to a selected task time window and evaluation snapshot; comparing different windows or dates is invalid"
  - "The site marks the current leaderboard as the final SWE-rebench update and points to a v2 collection; the benchmark line is evolving"
  - "Tasks are mined automatically from GitHub; environment setup and test validity can fail for reasons unrelated to the agent"
  - "The original 21,000-task corpus is Python-only, while newer leaderboard windows include other languages, so corpus and leaderboard results do not cover the same distribution"
  - "An agent's results still depend on its scaffold, context window, step limit and compute budget"
recommended_usage:
  - "Use SWE-rebench to test coding agents on fresh, less-contaminated issues, and report results inside a single fixed time window"
  - "Report resolved rate and cost per problem together with the time window, task count, harness and model release date"
  - "Pair it with SWE-bench-Live for an alternative live benchmark and SWE-bench Pro for a fixed, harder public set"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [swe-bench, swe-bench-pro, swe-bench-live, multi-swe-bench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: SWE-rebench/SWE-bench-fork, Hugging Face datasets, swe-rebench.com/leaderboard, arXiv:2505.20411 (21,000+ Python tasks, rolling windows). Independent: Auto Benchmark Audit (https://autobenchaudit.com/benchmark/swe_bench_fork) reports 49 major findings in documentation, contamination analysis and reproducibility. No hands-on run."
tags: [evaluation, code-gen, agents, benchmark]
---

## Overview

SWE-rebench is a continuously updated benchmark and training corpus for software-engineering agents. Its pipeline mines real GitHub issues and pull requests, sets up executable environments, validates tests and adds fresh tasks on a rolling basis. The 2025 paper reports more than 21,000 interactive Python tasks from over 3,400 repositories.

The main idea is contamination resistance. Static benchmarks become stale as models are trained on their public issues and fixes. SWE-rebench evaluates each model on tasks from a selectable time window and compares its release date with task dates, so the leaderboard can flag likely contaminated tasks and show performance on fresher work.

## What it Measures (and what it doesn’t)

- **Measures:** an agent's ability to resolve real GitHub issues in the time window chosen for evaluation, plus the inference cost of doing so.
- **Does not measure:** code review quality, deployment safety, user satisfaction, or repository-level engineering beyond the issue and its tests.
- It does not measure a model alone. The scaffold, step limit, context length, Docker environment and time window all shape the reported score.

## Dataset & Protocol

- **Dataset:** over 21,000 interactive Python SWE tasks from more than 3,400 repositories in the original corpus. A curated subset forms the leaderboard tasks for each time window; the leaderboard dataset and task-specific images are hosted on Hugging Face.
- **Dataset URL:** https://huggingface.co/datasets/nebius/SWE-rebench
- **Evaluation setup:** run the agent with the SWE-bench-fork harness on issues from one time window, apply the generated patch and run the task tests. Report resolved rate, cost per problem, window start and end, task count, scaffold and model release date. Keep potential contamination flags visible.
- **Version:** SWE-rebench (arXiv:2505.20411; NeurIPS 2025 Datasets & Benchmarks). The leaderboard is a rolling series with selectable windows; the site describes the current leaderboard as a final update and points to a SWE-rebench v2 collection.

## Metrics

- **resolved rate:** higher is better; share of attempts whose patch makes the task tests pass in the selected window.
- **cost per problem:** lower is better; reported inference cost per attempted task. Compare with resolved rate, never alone.

## How to Run

The SWE-bench fork includes a sample evaluation command for the leaderboard dataset using prebuilt Docker images. The example runs the gold patch on one instance to validate the harness.

```bash
git clone https://github.com/SWE-rebench/SWE-bench-fork.git
cd SWE-bench-fork
python -m swebench.harness.run_evaluation \
    --dataset_name nebius/SWE-rebench-leaderboard \
    --predictions_path gold \
    --instance_ids biopython__biopython-5005 \
    --cache_level instance \
    --run_id validate-gold \
    --namespace "swerebench"
```

## Known Issues, Leakage & Gaming Risks

- Time windows and snapshots are the unit of comparison. A score on a 2025 window cannot be compared with a 2026 window or with SWE-bench Verified.
- The leaderboard itself says the current series is being closed out and points to SWE-rebench v2. Record which benchmark generation and window a number came from.
- The automated pipeline can produce tasks with flaky setup or weak tests. A failed run may reflect the task environment rather than the agent.
- The original corpus is Python-only, while newer leaderboard releases include additional languages. Do not assume a corpus-level result applies to multi-language work.
- The cost figure depends on provider pricing and scaffold token use, not only on the model.

## How to Interpret Scores

- Read the task window, task count and model release date first. A high score on tasks that predate the model needs the contamination flag alongside it.
- Compare resolved rate and cost together. A small gain at much higher inference cost is a different tradeoff.
- Use the same scaffold, step limit and window for every model in a table.
- Treat the score as the result of a full agent system on a specific time slice, not as a permanent capability rank.

## Recommended Usage

- Use SWE-rebench for rolling evaluation of coding agents on fresh issues and for tracking whether gains hold outside static benchmarks.
- Report resolved rate, cost per problem, window, task count, scaffold and contamination flags; preserve the exact harness revision.
- Pair it with SWE-bench-Live for a second continuously updated benchmark and SWE-bench Pro for a fixed, difficult comparison set.

## Related Benchmarks

- [SWE-bench](./swe-bench.md) — static Python issue-resolution benchmark
- [SWE-bench Pro](./swe-bench-pro.md) — harder repository-level tasks with refreshed public split
- [SWE-bench-Live](./swe-bench-live.md) — automatically updated multi-language SWE benchmark
- [Multi-SWE-bench](./multi-swe-bench.md) — multilingual issue resolution with expert annotation

## Relation to the Arsenal

SWE-rebench is the freshness-focused member of the SWE benchmark family. It complements SWE-bench-Live and SWE-bench Pro and connects to catalog entries for coding agents, Docker-based evaluation harnesses and cost-tracking tools.

## Resources

- [Leaderboard](https://swe-rebench.com/leaderboard)
- [About the benchmark](https://swe-rebench.com/about)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/nebius/SWE-rebench)
- [Leaderboard task subset (Hugging Face)](https://huggingface.co/datasets/nebius/SWE-rebench-leaderboard)
- [SWE-bench fork harness](https://github.com/SWE-rebench/SWE-bench-fork)
- [Paper (arXiv:2505.20411)](https://arxiv.org/abs/2505.20411)
- [Nebius announcement](https://nebius.com/blog/posts/introducing-swe-rebench)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
