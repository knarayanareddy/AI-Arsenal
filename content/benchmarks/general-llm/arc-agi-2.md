---
id: arc-agi-2
title: "ARC-AGI-2"
entry_type: benchmark
category: general-llm
modality: [text, vision]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Abstract reasoning and fluid intelligence on novel grid-transformation puzzles that humans solve with a handful of examples and no prior task-specific training."
metrics:
  - name: "pass@2 accuracy"
    direction: higher
    notes: "Share of puzzles solved within two attempts, the primary ARC Prize scoring rule"
  - name: "cost per task"
    direction: lower
    notes: "Reported alongside accuracy because solving approaches vary sharply in compute"
protocol:
  dataset: "ARC-AGI-2: 1,000 public training tasks, 120 public evaluation tasks, 120 semi-private evaluation tasks, and 120 private evaluation tasks"
  dataset_url: "https://github.com/arcprize/ARC-AGI-2"
  evaluation_setup: "Give the system a small set of input/output grid examples and a test input; it returns grid predictions for the test output. The verified leaderboard uses the semi-private set with two attempts and records cost per task; the public set is for local development."
  version: "ARC-AGI-2 (2025); ARC-AGI-1 and ARC-AGI-3 are separate benchmarks"
leaderboards:
  - name: "ARC Prize leaderboard"
    url: "https://arcprize.org/leaderboard"
    last_checked: '2026-12-25'
known_issues:
  - "The public evaluation set is small and public; the leaderboard relies on semi-private and private sets to reduce contamination"
  - "ARC-AGI-2, ARC-AGI-1, and ARC-AGI-3 use different task families and leaderboards; do not compare across them without naming the version"
  - "Leaderboard rows differ by mode (standard versus adapter) and by compute budget; cost per task is part of the result"
  - "The benchmark measures grid-based abstract reasoning, not language understanding, tool use, or general assistant capability"
recommended_usage:
  - "Use ARC-AGI-2 as a reasoning stress test for novel-pattern generalization, not as a general model quality score"
  - "Report the dataset split (public, semi-private, or private), attempt rule, and cost per task"
  - "Compare into standard leaderboard rows with standard rows; adapter-based runs are a different protocol"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [arc-agi, bbh, hle, frontiermath]
enrichment_status: reviewed
enrichment_notes: "Verified against arcprize.org/arc-agi/2, the ARC Prize leaderboard and FAQ, the arcprize/ARC-AGI-2 repository, and arXiv:2505.11831 on 2026-12-25. No hands-on run.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, reasoning, llm, benchmark]
---

## Overview

ARC-AGI-2 is the second generation of the Abstraction and Reasoning Corpus, a benchmark of visual grid puzzles designed to test fluid intelligence. Each puzzle gives a few input-output examples and asks the system to infer the transformation and produce the test output.

The 2025 release made the puzzles harder than ARC-AGI-1 while keeping them understandable to humans. ARC Prize evaluates the benchmark with semi-private and private sets, a two-attempt rule, and cost reporting, which makes it both a capability and an efficiency test.

## What it Measures (and what it doesn’t)

Measures pattern induction, rule composition, and generalization from a few examples in a grid world. It targets reasoning that is difficult to solve by memorizing surface patterns.

Does not measure knowledge breadth, natural-language reasoning, tool use, or multi-turn agent behaviour. It also does not cover all forms of general intelligence; success on grid puzzles is one narrow signal.

## Dataset & Protocol

- **Dataset:** 1,000 training tasks, 120 public evaluation tasks, and 240 held-out evaluation tasks split into semi-private and private sets.
- **Dataset URL:** https://github.com/arcprize/ARC-AGI-2
- **Evaluation setup:** supply few-shot input/output examples and a test input; the system outputs a grid prediction. The verified leaderboard uses the semi-private set with two attempts and reports cost per task.
- **Version:** ARC-AGI-2 (2025).

## Metrics

- **pass@2 accuracy:** task success within two attempts.
- **cost per task:** compute or API spend per solved task, reported with the score.

## How to Run

The official ARC-AGI-2 repository contains the public data, and ARC Prize publishes benchmarking code. Local runs on the public set are useful for development but not equivalent to the verified semi-private leaderboard.

```bash
git clone https://github.com/arcprize/ARC-AGI-2
# Use arcprize/arc-agi-benchmarking for the official evaluation format.
```

## Known Issues, Leakage & Gaming Risks

- Public tasks are exposed and may enter training data; the private sets are the defense against contamination.
- The standard and adapter modes use different tool access and budgets, so their leaderboard rows are not interchangeable.
- Test-time program search or brute-force enumeration can solve some tasks with large compute; cost per task is needed to interpret the score.
- The benchmark is limited to grid transformations and cannot stand in for broad reasoning or agent evaluation.

## How to Interpret Scores

Read the split, mode, and cost together. A high semi-private score with very high cost is a different result from a lower-cost solution. Compare ARC-AGI-2 only with ARC-AGI-2 rows, and treat small differences as noisy unless the leaderboard confidence intervals separate them.

## Recommended Usage

Use ARC-AGI-2 to track novel-pattern reasoning and to test whether a model can learn a new rule from a few examples. It is a useful complement to GPQA or Humanity's Last Exam for knowledge-heavy evaluation and to SWE-bench for applied engineering.

## Related Benchmarks

- [ARC-AGI](../general-llm/arc-agi.md) — the original abstraction and reasoning corpus
- [BIG-Bench Hard](../general-llm/bbh.md) — challenging reasoning tasks
- [Humanity's Last Exam](../general-llm/hle.md) — broad expert-level questions
- [FrontierMath](../general-llm/frontiermath.md) — advanced mathematics problems

## Relation to the Arsenal

ARC-AGI-2 is the abstract-reasoning benchmark in the catalog. It complements reasoning-model projects, evaluation guidance, and tips about test-time compute and cost reporting.

## Resources

- [ARC-AGI-2 page](https://arcprize.org/arc-agi/2)
- [ARC Prize leaderboard](https://arcprize.org/leaderboard)
- [GitHub repository](https://github.com/arcprize/ARC-AGI-2)
- [Technical report](https://arxiv.org/abs/2505.11831)
