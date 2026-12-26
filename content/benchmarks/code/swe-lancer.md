---
id: swe-lancer
title: "SWE-Lancer"
entry_type: benchmark
category: code
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Freelance software engineering tasks valued at real Upwork payouts, covering independent bug fixes and features plus managerial proposal choices."
metrics:
  - name: "earned dollars"
    direction: higher
    notes: "Sum of task payouts for solved tasks in the evaluated subset"
  - name: "accuracy"
    direction: higher
    notes: "Share of tasks solved, reported separately for independent tasks and managerial decisions"
protocol:
  dataset: "SWE-Lancer: more than 1,400 real Upwork software engineering tasks worth $1 million in total payouts; the public leaderboard evaluates the 198-task diamond offline subset"
  dataset_url: "https://github.com/openai/SWELancer-Benchmark"
  evaluation_setup: "Run the agent on a task with repository access, grade independent coding tasks with end-to-end tests verified by engineers, and compare managerial choices with the original hiring manager's decision. The public leaderboard uses the diamond offline subset."
  version: "ICML 2025 release; public diamond offline leaderboard"
leaderboards:
  - name: "SWE-Lancer leaderboard"
    url: "https://swelancer.github.io/leaderboard/"
    last_checked: '2026-12-25'
known_issues:
  - "The public leaderboard covers only the 198-task diamond offline subset, not the full $1 million task set"
  - "Payout values are uneven and reflect real client prices, so earned dollars and task accuracy can rank agents differently"
  - "Managerial tasks require comparing proposals against one original manager's choice, which is a single judgement rather than an objective test"
  - "Real freelance task text and public repositories carry contamination and leakage risk"
recommended_usage:
  - "Use SWE-Lancer when you want a coding-agent benchmark weighted by economic value rather than equal task counts"
  - "Report earned dollars and accuracy together, and state that the public board is the diamond offline subset"
  - "Inspect independent coding tasks separately from managerial proposal tasks; they measure different skills"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [swe-bench, swe-bench-pro, bigcodebench, terminal-bench]
enrichment_status: reviewed
enrichment_notes: "Verified against the swelancer leaderboard, the openai/SWELancer-Benchmark repository, arXiv:2502.12115, and the ICML 2025 proceedings page on 2026-12-25. No hands-on run; the diamond subset count comes from the leaderboard page."
tags: [evaluation, code-gen, agents, benchmark]
---

## Overview

SWE-Lancer evaluates models on real freelance software engineering jobs from Upwork, with task values equal to the amounts clients actually paid. The full set has more than 1,400 tasks worth $1 million, spanning bug fixes, feature work, and managerial decisions about proposals.

The public leaderboard uses a 198-task diamond offline subset, which keeps evaluation manageable but means the board does not cover the full economic distribution. The benchmark is useful when you want to weigh agent performance by task value rather than count every task equally.

## What it Measures (and what it doesn’t)

Measures real-world issue resolution, code editing, test-passing ability, and managerial judgement on proposal selection. The dollar-weighted score captures the economic value of solved tasks.

Does not measure collaboration with a client, long-term project delivery, or production quality beyond test and rubric outcomes. It also does not remove the effect of the agent scaffold, repository setup, or test flakiness.

## Dataset & Protocol

- **Dataset:** more than 1,400 Upwork tasks valued at $1 million total; the public leaderboard uses the 198-task diamond offline subset.
- **Dataset URL:** https://github.com/openai/SWELancer-Benchmark
- **Evaluation setup:** run the agent in the task environment, grade independent tasks with end-to-end tests, and grade managerial tasks against the original manager's choice. Report earned dollars and accuracy.
- **Version:** ICML 2025 release; public leaderboard uses the diamond offline subset.

## Metrics

- **earned dollars:** total payout value of solved tasks.
- **accuracy:** solved share, split by independent and managerial tasks.

## How to Run

The SWE-Lancer benchmark repository provides the dataset, Docker image, and evaluation setup. The public leaderboard repository explains how to submit a folder of patches.

```bash
git clone https://github.com/openai/SWELancer-Benchmark
cd SWELancer-Benchmark
# Follow the README to run the offline subset and grade submissions.
```

## Known Issues, Leakage & Gaming Risks

- Public tasks and repositories may be in training data; the benchmark is not contamination-proof.
- The diamond subset is small and selected, so it may not represent the full $1 million distribution.
- Managerial task labels come from original hiring managers and can be subjective.
- Dollar values create a heavy-tailed score: a few high-value tasks can dominate earned dollars.

## How to Interpret Scores

Read earned dollars and accuracy together. An agent with high earned dollars but low accuracy solved a few expensive tasks; an agent with high accuracy but low earned dollars may only solve small tasks. Check whether managerial tasks are included in the headline and remember the board covers only the diamond subset.

## Recommended Usage

Use SWE-Lancer as an economic-value complement to SWE-bench and SWE-bench Pro. It is useful for showing how a coding agent might perform on paid freelance work, provided you report the subset and mix of task types. Pair it with BigCodeBench for function-level skill.

## Related Benchmarks

- [SWE-bench](./swe-bench.md) — repository issue resolution
- [SWE-bench Pro](./swe-bench-pro.md) — harder long-horizon repository tasks
- [BigCodeBench](../../projects/benchmarks-and-evals/bigcodebench.md) — function-level code generation
- [Terminal-Bench](../../projects/benchmarks-and-evals/terminal-bench.md) — terminal agent tasks

## Relation to the Arsenal

SWE-Lancer brings economic weighting into the benchmark catalog. It complements coding-agent projects, evaluation guidance, and tips about task-value weighting and test-based grading.

## Resources

- [SWE-Lancer leaderboard](https://swelancer.github.io/leaderboard/)
- [Leaderboard repository](https://github.com/swelancer/leaderboard)
- [Benchmark repository](https://github.com/openai/SWELancer-Benchmark)
- [Paper](https://arxiv.org/abs/2502.12115)
