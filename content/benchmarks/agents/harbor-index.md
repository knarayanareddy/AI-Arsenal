---
id: harbor-index
title: "Harbor-Index"
entry_type: benchmark
category: agents
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "A compact, difficulty-filtered sample of agent tasks drawn from many benchmarks, scored with each source task's own verifier to compare frontier agents across domains."
metrics:
  - name: "task resolution rate"
    direction: higher
    notes: "Share of tasks solved, with multiple trials required for leaderboard submissions"
  - name: "cost and tokens"
    direction: lower
    notes: "Reported per run because the suite is intentionally expensive at the frontier"
protocol:
  dataset: "Harbor-Index, 82 tasks in release 1.0 and 80 tasks in revision 1.4, drawn from 29 source benchmarks"
  dataset_url: "https://github.com/harbor-framework/harbor-index"
  evaluation_setup: "Run the pinned Harbor-Index dataset revision through Harbor with the default task verifiers and execution settings; leaderboard submissions must run every task for at least five trials and expose trajectories for review."
  version: "Harbor-Index 1.4 (80 tasks); the launch paper describes 1.0 (82 tasks)"
leaderboards:
  - name: "Harbor-Index leaderboard"
    url: "https://hub.harborframework.com/datasets/harbor-index/harbor-index/latest?tab=leaderboard"
    last_checked: '2026-12-25'
known_issues:
  - "The launch paper describes 82 tasks while the current repository and Hub dataset have 80; revisions 1.1 to 1.4 change the pinned set and leaderboard, so rows are version-bound"
  - "Most source tasks are graded by external verifiers or judges; a failure can be a task defect as well as a model limit, which is why audits and trajectory review are part of the protocol"
  - "The suite is small and selected to be hard, so a one- or two-task difference can move a rank"
  - "Leaderboard submissions must use default execution settings; custom budgets or harness overrides are rejected, so results do not express all operating points"
recommended_usage:
  - "Use Harbor-Index as a fast screening suite for frontier agents before running larger benchmark-specific evaluations"
  - "Pin the exact dataset revision and report it with scores, trials, token cost, and the Harbor version"
  - "Read task-level failures and trajectories to tell broken-task failures from capability failures"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [terminal-bench, skillsbench, hle]
enrichment_status: reviewed
enrichment_notes: "Verified against harbor-index.org, the harbor-framework repository and release 1.4 notes, the Harbor Hub leaderboard, and arXiv:2609.04298 on 2026-12-25. No hands-on run.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, agents, benchmark]
---

## Overview

Harbor-Index is a small evaluation suite assembled from tasks across dozens of agent benchmarks. The builders filtered a much larger Harbor trial pool for tasks that are difficult for current agents but not broken, then audited instructions, environments, and verifiers.

The result is a low-cost screening instrument in task count but not in token cost: each task can still take long, and leaderboard runs are expensive. It is designed for teams that already use Harbor or want one hard suite spanning software, science, security, math, and optimization work.

## What it Measures (and what it doesn’t)

Measures an agent's ability to complete a compact set of hard tasks under a common harness and default execution settings, using each source task's verifier. It also captures the cost of reaching those outcomes.

Does not measure broad capability coverage, user preference, or safe behaviour. Because tasks come from many sources, the suite is a portfolio score; it cannot diagnose a specific weakness without task-level inspection.

## Dataset & Protocol

- **Dataset:** Harbor-Index 1.0 had 82 tasks across 29 source benchmarks; revision 1.4 has 80 oracle-gated tasks.
- **Dataset URL:** https://github.com/harbor-framework/harbor-index
- **Evaluation setup:** run the pinned revision with Harbor and default timeouts/resources; submit at least five trials per task and publish readable trajectories for CI and maintainer review.
- **Version:** 1.4; the paper covers 1.0.

## Metrics

- **task resolution rate:** share of tasks whose verifier passes, across the required trials.
- **cost and tokens:** total spend and token volume for the run, reported with the score.

## How to Run

Use Harbor and the pinned dataset revision referenced by the leaderboard code. Do not substitute a different task release or custom timeouts if the result is meant to be comparable.

```bash
git clone https://github.com/harbor-framework/harbor-index
cd harbor-index
# Follow the leaderboard submission instructions and use the pinned dataset revision.
```

## Known Issues, Leakage & Gaming Risks

- Version drift is explicit: 1.0 and 1.4 do not have the same task list or leaderboard.
- A task can pass an automated audit and still be brittle; broken-task risk is the main reason Harbor-Index invests in oracle checks and human review.
- Task verifiers can be gamed if an agent discovers shortcuts; reward-hacking supervision is part of the build process, but public tasks remain exposed.
- The aggregate hides domain mix and difficulty distribution; report per-domain results when making a decision.

## How to Interpret Scores

Compare only rows on the same Harbor-Index revision with the same Harbor version and default settings. Treat a single task as low signal; use confidence intervals across trials. A lower cost at similar resolution is meaningful, but do not compare cost across different provider pricing dates without noting the date.

## Recommended Usage

Use Harbor-Index as a compact screening gate before a larger evaluation, or as a challenging suite for an internal agent harness. Inspect trajectories for audit failures. Pair it with Terminal-Bench for CLI depth and with a domain benchmark such as SWE-bench Pro for code work.

## Related Benchmarks

- [Terminal-Bench](../../projects/benchmarks-and-evals/terminal-bench.md) — command-line agent tasks with versioned suites
- [SkillsBench](./skillsbench.md) — paired evaluation of agent Skills
- [Humanity's Last Exam](../general-llm/hle.md) — broad expert-level question benchmark

## Relation to the Arsenal

Harbor-Index is a meta-benchmark for the catalog's agent evaluation section. It connects Harbor as infrastructure with the broader set of agent benchmarks and gives teams a concrete example of version-pinned suites and trajectory review.

## Resources

- [Harbor-Index website](https://harbor-index.org/)
- [Harbor-Index repository](https://github.com/harbor-framework/harbor-index)
- [Leaderboard (Harbor Hub)](https://hub.harborframework.com/datasets/harbor-index/harbor-index/latest?tab=leaderboard)
- [Paper](https://arxiv.org/abs/2609.04298)
