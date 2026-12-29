---
id: misra-2026-nonmonotone-best-of-n
title: "Nonmonotone Scaling of Best-of-N under Reward Misalignment"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Misra, U."
  - "Ananthakrishnan, N."
  - "Jagadeesan, M."
arxiv_id: "2612.37479"
arxiv_url: "https://arxiv.org/abs/2612.37479"
pdf_url: "https://arxiv.org/pdf/2612.37479"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Best-of-N true reward can turn downward and then upward as N grows; tail-alignment sign changes explain these turning points, and pooling proxy scores into intervals removes the nonmonotonicity."
key_contribution: "Characterizes nonmonotone Best-of-N scaling under reward misalignment through tail alignment between proxy quantile and true reward, and shows that coarsening the proxy reward into selected intervals eliminates turning points without losing expected true reward at any budget."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [evaluation, alignment, reasoning, inference]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.37479 abs metadata and abstract (posted 2026-12-22). Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Optimizing an imperfect proxy reward can lead to a decline in the true reward, also known as reward hacking, or to richer nonmonotone behavior. This paper studies that phenomenon in Best-of-N selection and asks how often expected true reward can change direction as the number of candidates N increases. It characterizes turning points through tail alignment between the proxy quantile and true reward, shows how coarsening the proxy reward removes them, and evaluates Best-of-N on two open-ended tasks with LLM judges.

## Why it's in the Arsenal

Test-time scaling assumes that generating more candidates and selecting with a judge improves quality. Under reward misalignment, the true-reward curve can turn downward and even have multiple turning points, so more samples may hurt. This paper explains why and gives a calibration fix for score-monotone selection rules.

## Core Contribution

The paper connects the number of Best-of-N turning points to tail alignment between proxy quantiles and true reward. Sign changes in tail alignment upper-bound the number of turning points, while sustained sign changes lower-bound the number of significant turning points. It then shows that pooling proxy scores within selected intervals yields a coarsened proxy reward that removes these nonmonotonicities without sacrificing performance at any budget; a single interval choice maximizes expected true reward for all N among a broad class of score-monotone selection rules. Empirical Best-of-N runs on two open-ended tasks with LLM judges exhibit instances with two turning points.

## Key Results

- The number of sign changes in tail alignment between proxy quantile and true reward upper-bounds the number of Best-of-N turning points, while sustained sign changes lower-bound the number of significant turning points (2026).
- Pooling proxy scores within selected intervals coarsens the proxy reward, eliminates nonmonotonicities, and does not sacrifice performance at any tested budget (2026).
- A single choice of score intervals maximizes expected true reward for all N among a broad class of score-monotone selection rules (2026).
- Empirical Best-of-N evaluations on two open-ended tasks with LLM judges find instances where the best-of-N curve exhibits two turning points, showing that richer nonmonotonicities than simple reward hacking emerge in practice (2026).

## Methodology

The authors formally analyze Best-of-N selection when the proxy reward used to choose among candidates is misaligned with the true reward. They express turning points in expected true reward through tail alignment between the proxy quantile and true reward, deriving upper and lower bounds. They then construct a coarsened proxy by pooling scores in selected intervals and prove performance properties for score-monotone selection rules. Finally, they run Best-of-N on two open-ended tasks using LLM judges and inspect the resulting true-reward curves for multiple turning points.

## Practical Applicability

If you use Best-of-N with an LLM judge or proxy scorer, do not assume that increasing N monotonically improves the true objective. Plot the selection outcome against N on a held-out calibration set and look for turning points; if the proxy is misaligned, coarsen scores into calibrated intervals before selection. Report the judge and interval choice alongside scores, and verify on a small true-reward sample that the pooled policy does not hide a new failure mode.

## Limitations & Critiques

The theoretical results depend on the tail-alignment characterization and on the class of score-monotone selection rules, so they may not cover non-monotone or context-dependent selection strategies. The interval coarsening needs a calibration signal or true-reward sample to choose intervals, and the paper does not report how sensitive results are to interval granularity. The empirical evaluation covers only two open-ended tasks with LLM judges; task names, dataset sizes and judge models are not reported in the abstract, and no code or artifact link was provided. No independent reproduction was identified on 2026-12-28. The analysis also assumes the proxy and true reward are well-defined scalar random variables over candidates, which can fail for multi-dimensional rubrics or context-dependent judges; the two-task empirical check illustrates turning points but does not estimate how common they are in production, and no code link is provided.

## Reproductions & Follow-up Work

No code or artifact link appears in the arXiv abstract checked on 2026-12-28, and no independent replication was identified. The paper was posted on 2026-12-22. A practical replication would trace Best-of-N true-reward curves with a held-out grader and compare raw versus interval-pooled proxy scores across several N budgets.

## Relation to the Arsenal

This paper connects to `schwinn-2026-coin-flip-safety` and `dev-2026-judge-reliability-harness` on judge reliability, and to `zheng-2023-llm-as-a-judge` on proxy scoring. It also relates to `chen-2026-longjudgebench` and `huang-2026-regression-accumulation` because proxy-selection errors can accumulate as inference-time sampling scales.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.37479)
- [arXiv](https://arxiv.org/abs/2612.37479)
