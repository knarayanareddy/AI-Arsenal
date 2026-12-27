---
id: tau2-bench
title: "tau2-bench"
entry_type: benchmark
category: agents
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Customer-service tool use where both the agent and the simulated user can act on shared state, including policy constraints, dual-control tasks, and multi-turn recovery."
metrics:
  - name: "pass^k"
    direction: higher
    notes: "Probability that all k trials of a task succeed, exposing reliability across repeated runs"
  - name: "task success rate"
    direction: higher
    notes: "Share of tasks completed within the domain policy and tool rules"
protocol:
  dataset: "tau2-bench domain tasks with tool definitions, user simulators, and policy documents"
  dataset_url: "https://github.com/sierra-research/tau2-bench"
  evaluation_setup: "Run the agent against a simulated user and domain tools, then check the final database state and policy compliance. Domains include retail, airline, and telecom; telecom includes dual-control tasks where both sides can modify state."
  version: "tau2-bench current; 1.x and 2.0 results use separate leaderboard tabs"
leaderboards:
  - name: "tau2-bench leaderboard"
    url: "https://taubench.com/"
    last_checked: '2026-12-25'
known_issues:
  - "Results depend on the simulated user, tool implementations, and policy text; a change in any of those can move scores"
  - "The 1.x and 2.0 releases are shown on separate leaderboard tabs and should not be merged into one comparison"
  - "pass^k is more demanding than pass@1 because a task must succeed on every trial, so small sample sizes produce wide uncertainty"
  - "The task is not a substitute for testing with real customers, real back-office systems, or adversarial user behaviour"
  - "An independent validity audit (arXiv:2607.02577) identifies brittle state matching and evaluator-human disagreements in tau2-bench; treat small gaps carefully and check task version, simulator, and evaluator code"
recommended_usage:
  - "Use tau2-bench to test policy adherence, tool state changes, and reliability under repeated trials in a tool-using assistant"
  - "Report domain, release version, trial count, and pass^k rather than a single pass@1 headline"
  - "Inspect failures where the user simulator and agent both modify state; these often reveal coordination and authorization gaps"
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [tau-bench, bfcl, appworld, gaia2]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: sierra-research/tau2-bench repo and taubench.com. Independent: validity audit arXiv:2607.02577 reports brittle state matching and evaluator-human disagreements on tau2-bench Retail (112 tasks, 11 disagreements); Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/tau2-bench). No hands-on run."
tags: [evaluation, agents, tool-use, benchmark]
---

## Overview

tau2-bench is the successor to tau-bench and evaluates tool-using assistants in customer-service domains with a simulated user in the loop. Its distinguishing feature is dual control: the user can take actions as well as send messages, so the agent must coordinate state changes and clarify intent instead of assuming it owns every operation.

The benchmark covers retail, airline, and telecom-style domains with policy documents and structured tools. It is designed to catch a failure that single-turn function-calling tests miss: an agent that calls valid tools but breaks policy or diverges from what the user actually did.

## What it Measures (and what it doesn’t)

Measures multi-turn task success, policy compliance, database state correctness, and reliability across repeated trials. Dual-control tasks add coordination with a user who can also mutate state.

Does not measure production latency, long-horizon planning across days, or open-ended assistant quality. It also does not isolate model capability from the simulator, prompt, tool schema, or domain policy text.

## Dataset & Protocol

- **Dataset:** domain tasks with tools, policies, initial database state, and simulated users.
- **Dataset URL:** https://github.com/sierra-research/tau2-bench
- **Evaluation setup:** run the agent against the simulator and tools, then check the final state and task outcome. Report pass^k over multiple trials and keep release versions separate.
- **Version:** current tau2-bench release; 1.x and 2.0 use separate leaderboard tabs.

## Metrics

- **pass^k:** all-k-trials success probability, the reliability-focused headline.
- **task success rate:** share of tasks solved under the policy and tools.
- **domain breakdown:** retail, airline, and telecom rows, including dual-control scenarios.

## How to Run

Install the tau2-bench harness and run the domain evaluator against your agent adapter. Use the leaderboard tabs to check the matching release before comparing scores.

```bash
git clone https://github.com/sierra-research/tau2-bench
cd tau2-bench
# Follow the README for domain setup, user simulator, and evaluating your agent.
```

## Known Issues, Leakage & Gaming Risks

- The user simulator can be inconsistent across runs; failures sometimes come from simulator behaviour rather than agent policy errors.
- Version changes to tools, policies, or domains alter the task distribution; 1.x and 2.0 are not directly comparable.
- Public tasks and domain policies can be memorized by models, especially after a benchmark has been available for months.
- pass^k requires multiple trials per task, so cheap single-run evaluations can look much better than the reliability picture.
- An independent validity audit (arXiv:2607.02577) identifies brittle state matching and evaluator-human disagreements in tau2-bench; verify the task version, simulator, and evaluator code before reading small gaps as real differences.

## How to Interpret Scores

Start with pass^k and the domain table. A high pass@1 with a low pass^k means the agent finds a working path once but does not repeat it. Check whether failures cluster on dual-control tasks or policy constraints. Treat the simulated-user model as part of the evaluation system and note it when comparing submissions.

## Recommended Usage

Use tau2-bench when an assistant must respect policies and change shared state with a customer or operator. It is a good companion to BFCL for tool-call formatting and to AppWorld for code-driven app tasks. For single-agent static tool use, tau-bench remains a simpler baseline.

## Related Benchmarks

- [TAU-bench](./tau-bench.md) — original tool-agent-user customer-service benchmark
- [BFCL](./bfcl.md) — function-calling and tool-schema accuracy
- [AppWorld](./appworld.md) — app environment with state unit tests
- [GAIA2](./gaia2.md) — dynamic scenarios with tool failures and time pressure

## Relation to the Arsenal

tau2-bench represents the policy-and-state side of agent evaluation. It connects to the orchestration tools, customer-service agent examples, and tips about tool idempotency, authorization, and testing repeated runs.

## Resources

- [tau2-bench repository](https://github.com/sierra-research/tau2-bench)
- [tau2-bench leaderboard](https://taubench.com/)
- [tau2-bench changelog](https://github.com/sierra-research/tau2-bench/blob/main/CHANGELOG.md)
- [Benchmark Almanac profile](https://www.benchmarkalmanac.com/benchmarks/tau2-bench)
- [Validity audit of tool-calling evaluation — arXiv:2607.02577](https://arxiv.org/abs/2607.02577)
