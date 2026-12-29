---
id: evaluating-agent-benchmarks-with-adaptive-sampling
title: "Evaluating Agent Benchmarks with Adaptive Sampling"
entry_type: guide
section: skills
description: "Set an error tolerance before evaluating an agent, then sample tasks sequentially until that tolerance is met instead of running the full suite every time"
tags:
  - agents
  - evaluation
  - benchmark
  - efficiency
related_entries:
  - evaluation-methodology
  - evals-in-production
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Primary source: arXiv:2612.40453, Titrate: Evaluating LLM agents with fewer executions (Junda He et al.; posted 2026-12-24; ICLR 2027 per arXiv comment). Abstract and metadata checked; no code link was listed and no evaluation harness was run."
---

## Overview

Agent benchmarks are expensive because each task is an execution, sometimes with several attempts. *Titrate* (posted 2026-12-24) starts from a different question: how many more tasks are worth running depends on the error the evaluator is willing to tolerate. On SWE-bench Verified, an estimate can be off by twenty successes and still be within four percentage points of the full score; on CORE-bench Hard, an error of two successes is already too large. The paper lets the evaluator choose a tolerance in points, selects tasks successively, and stops when the calibrated estimate is accurate enough. On six benchmarks it reports lower mean absolute error than adaptive baselines at the same budget and different tradeoffs between coverage and runs.

## Why It's in the Arsenal

[Evaluation Methodology](../core-concepts/evaluation-methodology.md) explains what to measure; this guide addresses how many executions to buy. [Evals in Production](./evals-in-production.md) recommends regression gates, but a gate that runs every expensive agent task on every pull request is impractical. A tolerance-first stopping rule gives an engineering team a defensible way to trade eval cost against uncertainty, and it makes the uncertainty itself part of the report.

## Key Features

- The evaluator declares a tolerance in percentage points, and the number of tasks varies with the observed results instead of being fixed in advance.
- The procedure selects tasks successively. It calibrates its stopping decision by replaying on earlier agents with known full-suite answers, then uses the observed errors to predict whether the current estimate is within tolerance.
- A randomized version can dispense with historical agent records, and a conformal version provides a formal risk bound.
- Across six benchmarks and six baselines, the largest reduction in mean absolute error over an adaptive baseline at equal budget was 30%, as reported in the abstract.
- At a four-point tolerance, the target was 95% coverage; observed coverage was 91–97% across benchmarks on random splits, compared with as little as 73% for the strongest adaptive baseline.
- For benchmarks with multiple attempts per task, the procedure runs one complete pass, then decides which tasks deserve another attempt; the abstract reports about 20% fewer runs than uniform repeating.

## Architecture / How It Works

The stopping rule lives in the evaluation controller, outside the agent. First, define the metric and tolerance — for example, success-rate error within four points. The controller orders or samples tasks, runs an agent on one task, updates the estimate, and asks whether the predicted error is within tolerance. The calibration model uses earlier agents' full-run results to learn how partial-run errors relate to final errors. The randomized variant removes the need for historical agents at the cost of a different sampling scheme; the conformal variant wraps the procedure in a formal risk guarantee.

For multi-attempt benchmarks, the controller should not run the same number of attempts on every task. It can complete one pass over all tasks, estimate which tasks contribute most to uncertainty, and spend the remaining budget on those tasks. The paper notes that this saved roughly a fifth of runs for similar error, but the exact saving depends on the benchmark and tolerance. The output of an evaluation should include the point estimate, the tolerance target, the realised coverage or confidence statement, and the actual number of task executions.

## Getting Started

1. Choose the decision you need to make: a coarse regression check can tolerate a wider interval than a leaderboard submission.
2. Set the tolerance in metric points. Check how many task outcomes fit inside it on your benchmark; the paper's contrast between SWE-bench Verified and CORE-bench Hard shows the scale differs by benchmark.
3. Keep a small library of previous agent runs with full-suite answers. Use them to calibrate stopping risks instead of assuming partial-run error is independent of the agent.
4. Run tasks sequentially and report the stopping point and the estimated error. Do not compare a stopped estimate with a full-suite number from another run as if both had the same precision.
5. For multi-attempt setups, run one complete pass first, then allocate extra attempts to high-uncertainty tasks; record attempts per task so the saving can be audited.
6. Re-baseline when the agent harness, model family, or task mixture changes; historical calibration records from a very different agent may mislead the stopping rule.

## Use Cases

1. **Pull-request gate:** stop once the success-rate estimate is within a tolerance that is tight enough to catch a meaningful regression.
2. **Model selection:** compare candidate agents at equal execution budget while reporting uncertainty rather than a single point estimate.
3. **Leaderboard or report submission:** use the conformal version when a formal risk statement is needed, and disclose the tolerance and realised coverage.
4. **Multi-attempt sweeps:** avoid repeating all tasks uniformly by running one pass and concentrating retries where uncertainty is highest.

## Strengths

The method matches the actual cost structure of agent evaluation: executions are expensive and their variance differs by benchmark. Explicit tolerance makes the tradeoff between confidence and cost visible to decision makers. The coverage and mean-absolute-error results are more informative than a claim that a smaller sample "looks close" to the full run.

## Limitations / When NOT to Use

This is an abstract-level review; no code link was listed in the arXiv record, and no harness was run. The calibration assumes earlier agents are representative of the agent being evaluated, and the paper notes there are relatively few such agents. The conformal guarantee depends on its assumptions and exchangeability; a shift in task distribution can invalidate coverage. Stopping early is risky for rare failure classes, safety evaluations, or per-category reporting where a small subgroup needs enough samples. If the full suite is cheap or the decision is high-stakes, run it. The ICLR 2027 note is from the arXiv comment and is not a published proceedings claim.

## Integration Patterns

Use this guide with the CI gate and online sampling in [Evals in Production](./evals-in-production.md): the gate can use tolerance-based stopping, while online production scoring keeps watching for rare failures. Connect the reported uncertainty to [Evaluation Methodology](../core-concepts/evaluation-methodology.md) and pair it with [Verifying Agent Completion with Production Replay](./verifying-agent-completion-with-production-replay.md) when success requires post-deployment behaviour, not just a score on a static task set.

## Resources

- [Titrate: Evaluating LLM agents with fewer executions](https://arxiv.org/abs/2612.40453) — arXiv:2612.40453, posted 2026-12-24.
- [Paper PDF](https://arxiv.org/pdf/2612.40453)
- [Evaluation Methodology](../core-concepts/evaluation-methodology.md)
- [Evals in Production](./evals-in-production.md)
- [Verifying Agent Completion with Production Replay](./verifying-agent-completion-with-production-replay.md)

## Buzz & Reception

The paper was posted to arXiv on 2026-12-24 and lists ICLR 2027 in its arXiv comments. No official code link or independent reproduction was identified when checked on 2026-12-28.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
