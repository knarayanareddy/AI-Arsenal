---
id: hal
title: "HAL (Holistic Agent Leaderboard)"
entry_type: benchmark
category: evaluation-methods
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Agent performance across models, scaffolds, and benchmarks on a standardized, cost-aware leaderboard, with reliability dashboards for consistency and robustness."
metrics:
  - name: "benchmark accuracy"
    direction: higher
    notes: "Task success on each underlying benchmark, reported with confidence intervals"
  - name: "cost"
    direction: lower
    notes: "API cost for the run; some historical rows were corrected for a double-counting bug"
protocol:
  dataset: "HAL evaluation harness and leaderboard across agent benchmarks such as AssistantBench, GAIA, Cybench, and others; results include many model-scaffold-benchmark rollouts"
  dataset_url: "https://github.com/princeton-pli/hal-harness"
  evaluation_setup: "Run agents through the HAL harness on a benchmark, with standardized VM orchestration and recorded cost. Submit results to the public leaderboard; the site also publishes a reliability dashboard for consistency, robustness, and safety."
  version: "HAL leaderboard as of 2026; the ICLR 2026 paper reports the initial large rollout study"
leaderboards:
  - name: "HAL leaderboard"
    url: "https://hal.cs.princeton.edu/"
    last_checked: '2026-12-25'
known_issues:
  - "The maintainers paused adding new models to the main leaderboard in 2026 to focus on reliability measurement, so the board may not reflect the newest models"
  - "Reported costs exclude caching benefits, and a bug on October 5, 2026 inflated some token/cost counts by 2x for nested trace spans"
  - "Scaffold choice can dominate results; for example, a Claude Code scaffold dramatically outperformed HAL's CORE-Agent on CORE-Bench after grading fixes"
  - "Self-submitted runs and differing scaffold implementations can make head-to-head comparison imprecise"
recommended_usage:
  - "Use HAL to compare models and scaffolds under one standardized, cost-aware harness and to inspect reliability dashboards"
  - "Report scaffold, model, benchmark, run count, cost assumptions, and the HAL data access date"
  - "Pair with benchmark-specific leaderboards for the latest model rankings and with the HAL reliability dashboard for consistency and safety"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [assistantbench, gaia, cybench, gaia2]
enrichment_status: reviewed
enrichment_notes: "Verified against hal.cs.princeton.edu, the princeton-pli/hal-harness repository, and arXiv:2510.11977 on 2026-12-25. No hands-on run; site notes about paused updates, cost bug, and CORE-Bench scaffold results are from the leaderboard page."
tags: [evaluation, agents, monitoring, benchmark]
---

## Overview

HAL is a holistic agent leaderboard that compares models, scaffolds, and benchmarks in one standardized harness. It runs agents across multiple benchmarks using parallel VMs and records accuracy, cost, and traces.

The project's contribution is not a single benchmark but an evaluation infrastructure and analysis: it shows how scaffold choice, reasoning effort, and cost interact across coding, web, science, and customer-service tasks. The site also hosts a reliability dashboard for consistency, robustness, and safety.

## What it Measures (and what it doesn’t)

Measures agent task success across several benchmarks under a common harness, with cost and reliability breakdowns.

Does not provide the canonical score for each underlying benchmark; benchmark-specific leaderboards can be fresher or use different protocols. It also does not eliminate the influence of scaffold implementation differences, even when the harness is shared.

## Dataset & Protocol

- **Dataset:** HAL harness and leaderboard results across agent benchmarks, with model-scaffold-benchmark combinations.
- **Dataset URL:** https://github.com/princeton-pli/hal-harness
- **Evaluation setup:** run the agent through HAL on a benchmark, record accuracy, cost, and traces, and submit results to the leaderboard. Use the reliability dashboard for consistency and robustness analysis.
- **Version:** live HAL leaderboard in 2026; ICLR 2026 paper covers the initial rollout study.

## Metrics

- **benchmark accuracy:** task success with confidence intervals.
- **cost:** API cost per run, with caching and trace-count caveats.
- **reliability metrics:** consistency, robustness, safety, and related dashboards on the HAL site.

## How to Run

Use the HAL harness repository to evaluate an agent locally or on VMs, then follow the submission process for the public leaderboard.

```bash
git clone https://github.com/princeton-pli/hal-harness
cd hal-harness
# Follow the README to configure a model/scaffold and run a benchmark.
```

## Known Issues, Leakage & Gaming Risks

- Main leaderboard updates are paused while the team focuses on reliability; newer models may be missing.
- Cost numbers have a documented history of trace-counting bugs; check the note before using them for comparisons.
- Scaffold differences can outweigh model differences, so a model row without the scaffold name is incomplete.
- Results are self-submitted and may differ from benchmark-specific protocols.

## How to Interpret Scores

Read the scaffold and benchmark together. A row with a strong model but a weak scaffold may understate the model's potential, as the CORE-Bench example showed. Check the cost correction note and use confidence intervals rather than rank alone. For the latest model ranking, consult the benchmark-specific leaderboard.

## Recommended Usage

Use HAL for cost-aware agent comparisons, scaffold experiments, and reliability analysis. Pair it with benchmark-specific pages such as AssistantBench, GAIA, or Cybench for fresher rankings, and with your own internal harness for production-like tasks.

## Related Benchmarks

- [AssistantBench](../agents/assistantbench.md) — realistic web research tasks
- [GAIA](../agents/gaia.md) — general assistant tasks with tool use
- [Cybench](../safety/cybench.md) — cybersecurity CTF tasks
- [GAIA2](../agents/gaia2.md) — dynamic agent environments

## Relation to the Arsenal

HAL is the agent-evaluation infrastructure and leaderboard in the catalog. It complements agent projects, observability playbooks, and tips about scaffolding, cost tracking, and reliability measurement.

## Resources

- [HAL leaderboard](https://hal.cs.princeton.edu/)
- [HAL reliability dashboard](https://hal.cs.princeton.edu/reliability)
- [HAL harness repository](https://github.com/princeton-pli/hal-harness)
- [Paper](https://arxiv.org/abs/2510.11977)
