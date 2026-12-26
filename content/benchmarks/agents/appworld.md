---
id: appworld
title: "AppWorld"
entry_type: benchmark
category: agents
modality: [text, code]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Interactive coding-agent tasks inside a simulated world of everyday apps, including API selection, state changes, and collateral damage."
metrics:
  - name: "Task Goal Completion (TGC)"
    direction: higher
    notes: "Share of tasks where all evaluation checks pass"
  - name: "Scenario Goal Completion (SGC)"
    direction: higher
    notes: "Share of scenarios where every task variant passes, measuring consistency"
protocol:
  dataset: "AppWorld Engine with 9 apps and 457 APIs; 750 tasks across 250 scenarios split into train, dev, test-normal, and test-challenge"
  dataset_url: "https://github.com/StonyBrookNLP/appworld"
  evaluation_setup: "Give the agent a supervisor, instruction, and initial app state; it writes code or calls APIs; state-based unit tests check goal completion and unexpected changes. Report pass@1 and keep test-normal separate from test-challenge."
  version: "ACL 2024 release with public leaderboard splits"
leaderboards:
  - name: "AppWorld leaderboard"
    url: "https://appworld.dev/appworld/leaderboard"
    last_checked: '2026-12-25'
known_issues:
  - "The world is a fixed simulated environment with nine apps; UI navigation and real-world API messiness are out of scope"
  - "Test-challenge tasks depend on unseen apps (Amazon and Gmail in the original split) and are harder than test-normal; mixing the splits distorts comparisons"
  - "The leaderboard requires pass@1 and forbids resetting database state or retrying from oracle feedback; submissions that ignore the policy are not comparable"
  - "State-based tests can accept unintended side effects or reject valid alternate solutions when the checks are too strict"
recommended_usage:
  - "Use AppWorld for agents that write code against APIs and must leave application state in a correct final condition"
  - "Report TGC and SGC separately for test-normal and test-challenge, and name the base model and agent scaffold"
  - "Inspect failed scenarios for collateral state changes, not just missing answers"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [gaia2, tau2-bench, bfcl, theagentcompany]
enrichment_status: reviewed
enrichment_notes: "Verified against appworld.dev, the StonyBrookNLP/appworld repository, and arXiv:2407.18901 on 2026-12-25. No hands-on run; task counts and split names come from the paper and leaderboard documentation."
tags: [evaluation, agents, tool-use, code-gen, benchmark]
---

## Overview

AppWorld builds a small simulated world of consumer and productivity apps with realistic data and exposes it through 457 APIs. Agents solve 750 tasks, grouped into 250 scenarios with three variants each, by writing code and calling those APIs.

Its evaluation is state-based: the benchmark checks final database state and task goals rather than string-matching an answer. That makes it one of the better tests for coding agents that must act on applications instead of merely describe an action.

## What it Measures (and what it doesn’t)

Measures API discovery, multi-step planning, code generation, and stateful execution across nine apps. SGC adds a consistency check across three related variants of each scenario.

Does not measure browser GUI use, real production API reliability, latency, or open-ended assistant conversation. It also does not simulate human users; the supervisor and initial state are fixed by the task.

## Dataset & Protocol

- **Dataset:** 750 tasks across 250 scenarios, with train, dev, test-normal, and test-challenge splits.
- **Dataset URL:** https://github.com/StonyBrookNLP/appworld
- **Evaluation setup:** instantiate the app databases, give the agent the instruction and API access, then run state-based unit tests. Report pass@1 and keep test-challenge separate.
- **Version:** ACL 2024 public release; the leaderboard records dataset split and difficulty level.

## Metrics

- **Task Goal Completion (TGC):** fraction of tasks that pass all checks.
- **Scenario Goal Completion (SGC):** fraction of scenarios where all variants pass.
- **split and level breakdown:** test-normal, test-challenge, and difficulty levels 1–3.

## How to Run

Install the AppWorld engine and use the official evaluation scripts. A working agent needs an LLM adapter or code-execution loop.

```bash
git clone https://github.com/StonyBrookNLP/appworld
cd appworld
# Follow the README to install the engine, download data, and run the evaluator.
```

## Known Issues, Leakage & Gaming Risks

- Fixed environments and public tasks can be memorized; test-challenge exposure is limited, but the split is still public.
- Evaluation tests can be sensitive to valid alternative solutions or unexpected side effects; inspect failures before assuming the agent understood the task.
- Task instructions and APIs are synthetic and cleaner than many real enterprise systems.
- Leaderboard submissions are self-run; check the scaffold, model version, and pass@1 policy line before comparing.

## How to Interpret Scores

TGC measures task completion; SGC measures consistency across scenario variants. A large TGC-to-SGC gap means the agent is fragile to small requirement changes. Test-challenge scores should be reported beside test-normal scores, and difficulty-level breakdowns matter more than the top-line average.

## Recommended Usage

Use AppWorld to evaluate agents that write code against APIs and change persistent state. It is especially useful for comparing scaffolds and tool-description strategies under the same model. Pair it with tau2-bench for conversational state changes and with SWE-bench for repository editing.

## Related Benchmarks

- [GAIA2](./gaia2.md) — dynamic tool-use scenarios with asynchronous events
- [tau2-bench](./tau2-bench.md) — dual-control customer-service tool tasks
- [BFCL](./bfcl.md) — function-calling accuracy
- [TheAgentCompany](./theagentcompany.md) — long-horizon professional workplace tasks

## Relation to the Arsenal

AppWorld is the stateful app-API benchmark in the agent evaluation set. It connects to tool-use projects, code-execution sandboxes, and tips about verification, test coverage, and avoiding collateral changes.

## Resources

- [AppWorld website](https://appworld.dev/)
- [Leaderboard](https://appworld.dev/appworld/leaderboard)
- [GitHub repository](https://github.com/StonyBrookNLP/appworld)
- [Paper](https://arxiv.org/abs/2407.18901)
