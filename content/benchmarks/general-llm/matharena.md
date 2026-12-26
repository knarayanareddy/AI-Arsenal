---
id: matharena
title: "MathArena"
entry_type: benchmark
category: general-llm
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Mathematics reasoning on recent, uncontaminated competitions, including final-answer olympiads, proof-based contests, research-level questions, and Lean formal proofs."
metrics:
  - name: "competition score"
    direction: higher
    notes: "Average score across four runs per problem, reported per competition"
  - name: "cost"
    direction: lower
    notes: "Average cost to run a model once over all problems in a competition"
protocol:
  dataset: "MathArena competition suites, including AIME, HMMT, USAMO, IMO, Putnam, research-level arXiv problems, and Lean proof tasks"
  dataset_url: "https://github.com/eth-sri/matharena"
  evaluation_setup: "Run each model four times on each problem from a recent competition and average the score. Final-answer problems are checked by answer extraction; proof problems use criterion-based judging or Lean verification. The leaderboard reports per-problem outcomes and cost."
  version: "MathArena platform as of late 2026; original final-answer benchmark plus expanded proof and Lean suites"
leaderboards:
  - name: "MathArena leaderboard"
    url: "https://matharena.ai/"
    last_checked: '2026-12-25'
known_issues:
  - "Per-competition problem counts are small, so confidence intervals are wide and rankings within a few points are unstable"
  - "Contamination risk depends on the gap between competition date and model release; the leaderboard marks some late-released models"
  - "Proof-based competitions use LLM-assisted or jury grading, which is less objective than final-answer comparison"
  - "The platform has expanded from final-answer competitions to multiple task types; scores from different suites should not be combined without care"
recommended_usage:
  - "Use MathArena for fresh, competition-style math evaluation where contamination is a primary concern"
  - "Report the competition, number of problems, runs per problem, grading method, and cost"
  - "Compare models within the same competition and date window; do not merge proof and final-answer scores into one ranking"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [math-500, gpqa-diamond, frontiermath, arc-agi-2]
enrichment_status: reviewed
enrichment_notes: "Verified against matharena.ai, the eth-sri/matharena repository, the 2026 platform paper, and arXiv:2505.23281 on 2026-12-25. No hands-on run; competition coverage comes from the leaderboard and repository config list."
tags: [evaluation, reasoning, benchmark]
---

## Overview

MathArena evaluates models on mathematics problems from recent competitions and research sources, with an emphasis on problems that were not available during training. It started with final-answer competitions and has expanded into proof-based contests, research-level arXiv problems, and Lean theorem proving.

The platform runs each model multiple times per problem and publishes per-competition leaderboards with cost. That design makes it useful for checking whether a model's math score reflects robust reasoning or a lucky single run.

## What it Measures (and what it doesn’t)

Measures mathematical problem solving on fresh competition problems, including answer accuracy on final-answer tasks and criterion-based or formal verification on proof tasks.

Does not measure general reasoning outside mathematics, applied coding, or teaching quality. It also does not remove all contamination risk, because a model released after a competition may still have seen discussion or solutions.

## Dataset & Protocol

- **Dataset:** competition suites such as AIME, HMMT, USAMO, IMO, Putnam, research-level arXiv problems, and Lean proof tasks.
- **Dataset URL:** https://github.com/eth-sri/matharena
- **Evaluation setup:** run four attempts per problem, average the score, and report per-competition results and cost. Use answer extraction for final-answer tasks and the declared judge or Lean comparator for proofs.
- **Version:** MathArena platform (late 2026), including the original benchmark and expanded suites.

## Metrics

- **competition score:** average score over four runs per problem.
- **cost:** average spend to run a model once over a competition's problems.
- **problem-level outcomes:** individual answers and judge feedback where published.

## How to Run

The MathArena repository contains competition configuration files and the evaluation pipeline. The website links datasets and outputs for each competition.

```bash
git clone https://github.com/eth-sri/matharena
cd matharena
# Follow the README to run a model on a competition config and grade outputs.
```

## Known Issues, Leakage & Gaming Risks

- Small per-competition sets can flip rankings; use per-problem results and confidence intervals.
- LLM juries for proofs can reward plausible but wrong arguments unless calibrated.
- Cost reporting depends on provider prices and cache assumptions.
- Late-released models can see competition problems online; compare within the same release window.

## How to Interpret Scores

Read the specific competition and date. A high AIME score does not imply strong proof-writing or Lean performance. Look at the four-run average and variance, and check whether a model was released after the competition. Treat cost as part of the operating point, not a tiebreaker after the fact.

## Recommended Usage

Use MathArena to evaluate fresh math reasoning and to track contamination-resistant progress. Pair it with FrontierMath for harder private problems and with MATH-500 for a stable public baseline. For proof-heavy work, inspect the judge or Lean protocol before trusting a score.

## Related Benchmarks

- [MATH-500](../general-llm/math-500.md) — stable public competition-style math set
- [GPQA Diamond](../general-llm/gpqa-diamond.md) — graduate-level science questions
- [FrontierMath](../general-llm/frontiermath.md) — very hard private math problems
- [ARC-AGI-2](../general-llm/arc-agi-2.md) — abstract reasoning puzzles

## Relation to the Arsenal

MathArena is the fresh-competition math benchmark in the catalog. It complements reasoning-model projects, evaluation guidance, and tips about contamination and repeated runs.

## Resources

- [MathArena leaderboard](https://matharena.ai/)
- [GitHub repository](https://github.com/eth-sri/matharena)
- [Original MathArena paper](https://arxiv.org/abs/2505.23281)
- [MathArena platform paper](https://arxiv.org/abs/2605.00674)
- [Hugging Face organization](https://huggingface.co/MathArena)
