---
id: agencybench
title: "AgencyBench"
entry_type: benchmark
category: agents
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Long-horizon autonomous agent work across real-world scenarios, measured with deliverable rubrics over tasks that require many tool calls and million-token contexts."
metrics:
  - name: "task score"
    direction: higher
    notes: "Rubric-based score over the task's deliverable and constraints"
  - name: "capability score"
    direction: higher
    notes: "Breakdown across six agentic capability groups"
protocol:
  dataset: "AgencyBench V2, 32 real-world scenarios and 138 tasks across six agentic capabilities, with queries, deliverables, rubrics, and evaluation scripts"
  dataset_url: "https://huggingface.co/datasets/GAIR/AgencyBench"
  evaluation_setup: "Run the agent on each long-horizon scenario, collect the required deliverable, and grade it against the task-specific rubric. Scenarios average roughly 90 tool calls and about one million tokens, with multi-hour runs."
  version: "AgencyBench V2 (ACL 2026 main); V1 had 10 tasks"
leaderboards:
  - name: "AgencyBench website"
    url: "https://agencybench.opensii.ai/"
    last_checked: '2026-12-25'
known_issues:
  - "The suite is small in task count (138 tasks) and each task is expensive, so run counts and variance are critical when comparing agents"
  - "Rubric grading introduces judge-model and rubric-interpretation noise; inspect the rubric and grader configuration"
  - "The benchmark emphasizes long context and many tool calls, which makes harness limits, context management, and spending part of the result"
  - "V1 and V2 are different releases with different task counts; do not compare them directly"
recommended_usage:
  - "Use AgencyBench for stress-testing context management, decomposition, and deliverable quality in long-running agents"
  - "Report cost, wall-clock time, tool-call count, and grader configuration next to the task score"
  - "Inspect failed deliverables and trajectories to distinguish planning failures from context-window failures"
last_reviewed: '2026-12-25'
reference_paper: "li-2026-agencybench"
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [theagentcompany, terminal-bench, gaia2, appworld]
enrichment_status: reviewed
enrichment_notes: "Verified against the GAIR-NLP/AgencyBench repository, the GAIR Hugging Face dataset, the ACL 2026 anthology entry, and arXiv:2601.11044 on 2026-12-25. No hands-on run.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, agents, planning, memory, benchmark]
---

## Overview

AgencyBench targets the long-horizon end of agent evaluation. Tasks are derived from daily AI usage scenarios and require planning, dozens of tool calls, large context windows, and deliverables such as documents, code, or structured artifacts.

The V2 release contains 32 scenarios and 138 tasks across six capability groups. Its design point is to push agents beyond short tool-use chains into multi-hour work where context management and persistence matter as much as the base model.

## What it Measures (and what it doesn’t)

Measures long-horizon execution, tool orchestration, context retention, and deliverable quality under task-specific rubrics. It also exposes cost and time required to finish realistic long tasks.

Does not measure user preference, production reliability, or safety. It also does not isolate a model from its context-management scaffold, tool set, or runtime limits, which are central to long-horizon performance.

## Dataset & Protocol

- **Dataset:** AgencyBench V2 with 32 scenarios and 138 tasks, including queries, deliverables, rubrics, and evaluation scripts.
- **Dataset URL:** https://huggingface.co/datasets/GAIR/AgencyBench
- **Evaluation setup:** run the agent on each scenario, collect the deliverable, and grade against the rubric with the official scripts. Report task and capability scores and record the harness, budget, and grader model.
- **Version:** V2 (ACL 2026). V1 is a smaller 10-task release.

## Metrics

- **task score:** rubric-based score for each long-horizon deliverable.
- **capability breakdown:** six groups covering planning, tool use, and related long-horizon capabilities.

## How to Run

Use the repository and Hugging Face dataset, then run the official evaluation scripts against the collected deliverables. Plan for large token budgets and long execution windows.

```bash
git clone https://github.com/GAIR-NLP/AgencyBench
cd AgencyBench
# Follow the README to load V2 data, run an agent, and score deliverables.
```

## Known Issues, Leakage & Gaming Risks

- Rubric graders can be sensitive to formatting and judge-model choice; do not treat a small score gap as decisive.
- Public tasks, rubrics, and deliverables can leak into training data and inflate later runs.
- Context limits are part of the test: an agent that truncates its own history may fail for scaffold reasons rather than reasoning quality.
- Long runs are hard to reproduce exactly; report the model version, tool versions, and spend.

## How to Interpret Scores

Read the capability breakdown and the cost/time columns together. A high score with very high spend may not be better than a slightly lower score at a fraction of the cost. Look at whether failures cluster in late stages of tasks, which suggests context or memory degradation rather than initial planning errors.

## Recommended Usage

Use AgencyBench to evaluate long-running agents, context compaction, and memory strategies. It is a good complement to TheAgentCompany for simulated workplace tasks and to Terminal-Bench for shorter command-line work. Keep an internal task subset for repeated regression checks.

## Related Benchmarks

- [TheAgentCompany](./theagentcompany.md) — simulated company tasks with colleagues and tools
- [Terminal-Bench](../../projects/benchmarks-and-evals/terminal-bench.md) — command-line agent tasks
- [GAIA2](./gaia2.md) — dynamic tool-use scenarios with time pressure
- [AppWorld](./appworld.md) — stateful app API tasks

## Relation to the Arsenal

AgencyBench anchors the long-horizon agent evaluation theme in the catalog. It pairs with context-engineering projects and tips on compaction, checkpoints, and cost budgets.

## Resources

- [AgencyBench website](https://agencybench.opensii.ai/)
- [GitHub repository](https://github.com/GAIR-NLP/AgencyBench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/GAIR/AgencyBench)
- [Paper (ACL 2026)](https://arxiv.org/abs/2601.11044)
