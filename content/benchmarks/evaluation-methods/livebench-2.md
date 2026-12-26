---
id: livebench-2
title: "LiveBench 2.0"
entry_type: benchmark
category: evaluation-methods
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Agentic language-model work in a Linux sandbox with tools, covering decks, research reports, bug fixes, apps, browser use, data analysis, design, and reasoning with objective grading."
metrics:
  - name: "overall score"
    direction: higher
    notes: "Aggregate across the current LiveBench 2.0 categories"
  - name: "cost per successful task"
    direction: lower
    notes: "Spend required to reach a successful outcome; reported alongside capability"
protocol:
  dataset: "LiveBench 2.0 private scored task sets plus public examples and sandbox harness; v1 task sets are frozen separately"
  dataset_url: "https://github.com/LiveBench/LiveBench"
  evaluation_setup: "Give the model a Linux sandbox, fixed tools, and a task; let it work until it stops or exhausts turns, then grade the artifacts with task graders. The leaderboard reports overall, category scores, browser-use results, and cost per successful task."
  version: "LiveBench 2.0 (harness release 2026-12-01; current board release 2026-12-16); v1 is frozen and not comparable"
leaderboards:
  - name: "LiveBench 2.0 leaderboard"
    url: "https://livebench.ai/"
    last_checked: '2026-12-25'
known_issues:
  - "LiveBench 2.0 and v1 are different benchmarks; v1 scores should not be compared with 2.0 scores"
  - "Scored task sets are private to reduce contamination; public examples are for harness development"
  - "Scores depend on sandbox image, tool set, turn limits, and agent harness"
  - "The benchmark is sponsored by Abacus AI, and costs are reported in the leaderboard context; check independence assumptions"
recommended_usage:
  - "Use LiveBench 2.0 for agentic work evaluation across multiple artifact types with objective grading"
  - "Report overall and category scores, sandbox settings, turn limits, and cost per successful task"
  - "Pair with Terminal-Bench for CLI depth and with a coding-specific benchmark for repository patching"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [terminal-bench, lmarena, ifbench, livecodebench]
enrichment_status: reviewed
enrichment_notes: "Verified against livebench.ai, the LiveBench GitHub repository and changelog, and arXiv:2406.19314 (v1 paper) on 2026-12-25. No hands-on run; the 2.0 harness date comes from the changelog and the current board release date from livebench.ai; task categories come from the site."
tags: [evaluation, agents, llm, benchmark]
---

## Overview

LiveBench 2.0 turns the benchmark into an agentic evaluation. A model gets a Linux sandbox, a fixed set of tools, and a real task such as building an app, fixing a bug, producing a research report, or analysing data, then works until it stops or runs out of turns.

LiveBench 2.0 arrived in December 2026. The 2.0 harness was released on 2026-12-01, and the current leaderboard release is dated 2026-12-16. The update replaced the older question-answer format with sandboxed deliverables. The scored task sets are private to reduce contamination, while public examples and the harness remain available for inspection.

## What it Measures (and what it doesn’t)

Measures an agent's ability to complete multi-step work in a sandbox and leave behind artifacts that graders can check. Categories span agentic work, design, coding, browser use, data analysis, research, and reasoning.

Does not measure user preference, production reliability, or safety. It also does not isolate model capability from the harness, sandbox image, or tool policy, because the environment is part of the task.

## Dataset & Protocol

- **Dataset:** private scored task sets with public examples and a released sandbox/harness; v1 data is separate and frozen.
- **Dataset URL:** https://github.com/LiveBench/LiveBench
- **Evaluation setup:** run the model in the Linux sandbox with fixed tools and a turn limit, then grade the resulting files or actions with task graders. Report overall, category, browser-use, and cost metrics.
- **Version:** LiveBench 2.0 (harness 2026-12-01; current board release 2026-12-16).

## Metrics

- **overall score:** aggregate across the current categories.
- **category scores:** agentic, design, coding, browser use, data analysis, research, reasoning.
- **cost per successful task:** spend divided by successful outcomes.

## How to Run

Use the LiveBench repository and its sandbox image. For comparable leaderboard results, use the official harness settings rather than a custom agent wrapper.

```bash
git clone https://github.com/LiveBench/LiveBench
cd LiveBench
# Follow the 2.0 README for the sandbox image, public demo suite, and grading.
```

## Known Issues, Leakage & Gaming Risks

- The v1→v2 change breaks historical continuity; do not plot them on one trend line.
- Private tasks reduce contamination but prevent full outside audit of every task.
- Turn limits and tool access can dominate outcomes for long tasks.
- Cost measurements depend on provider pricing and cache assumptions.

## How to Interpret Scores

Read the category table and cost per successful task. A high overall score with weak browser-use or coding categories may not fit your application. Check whether the harness used the same sandbox and turn limit, and treat cost as part of the capability result.

## Recommended Usage

Use LiveBench 2.0 as a broad agentic deliverable benchmark when you want objective grading across several work types. Pair it with Terminal-Bench for command-line tasks and SWE-bench Pro for repository editing. For human preference, use LMArena as a separate signal.

## Related Benchmarks

- [Terminal-Bench](../../projects/benchmarks-and-evals/terminal-bench.md) — command-line agent tasks
- [LMArena](../evaluation-methods/lmarena.md) — human-preference arena
- [IFBench](../evaluation-methods/ifbench.md) — precise instruction following
- [LiveCodeBench](../code/livecodebench.md) — contamination-limited coding benchmark

## Relation to the Arsenal

LiveBench 2.0 is the agentic, contamination-limited evaluation in the catalog. It complements evaluation projects, agent harness guidance, and tips about sandbox cost and graded deliverables.

## Resources

- [LiveBench 2.0 leaderboard](https://livebench.ai/)
- [GitHub repository](https://github.com/LiveBench/LiveBench)
- [LiveBench 2.0 changelog](https://github.com/LiveBench/LiveBench/blob/main/changelog.md)
- [LiveBench v1 paper](https://arxiv.org/abs/2406.19314)
- [LiveBench v1 site](https://livebench.github.io/)
