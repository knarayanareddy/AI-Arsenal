---
id: bhat-2026-tool-calling-validity-audit
title: "Benchmarking the Benchmarks: A Validity Audit of Tool-Calling Evaluation"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Bhat, V."
  - "Vaghasiya, J."
  - "Mohsin, M. A."
  - "Aali, A."
arxiv_id: "2607.02577"
arxiv_url: "https://arxiv.org/abs/2607.02577"
pdf_url: "https://arxiv.org/pdf/2607.02577"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "An audit of 496 tasks from BFCL v4, tau2-Bench, LiveMCPBench and MCP-Atlas finds 18.5% evaluator-human disagreement; repeated LiveMCPBench runs span 57.9% to 76.8% for the same setup."
key_contribution: "A validity and reproducibility audit of four tool-calling benchmark families, a taxonomy of deterministic and LLM-judge evaluator failures, and two proposed components, Tool-Veritas and Harness Lab, for auditable evaluation."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - agents
  - tool-use
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2607.02577 (abstract and conclusion) on 2026-12-26. Full HTML checked; no public code repository for Tool-Veritas or Harness Lab was linked in the arXiv record. Independent: OpenAlex record https://openalex.org/W7167621924 lists 27 citations; title matched."
---

## Overview

Tool-calling benchmarks are used to rank agents, but their evaluators are rarely audited as measurement instruments. This paper reviews 496 tasks across four tool-calling benchmark families and compares evaluator verdicts with expert human review. It finds 92 disagreements, a wide spread across repeated runs of the same setup, and distinct failure modes for deterministic graders and LLM judges.

## Why it's in the Arsenal

- It gives a concrete error rate for evaluator validity in tool-calling benchmarks, rather than treating their scores as ground truth for agent capability.
- The authors separate deterministic-grader failures from LLM-judge failures, so benchmark users can see which artifacts affect a given score.
- It introduces a decomposed reporting approach, separating tool invocation, task completion and outcome verification, which is more actionable than one aggregate success rate.

## Core Contribution

The paper contributes a validity and reproducibility audit of four major tool-calling benchmark families: BFCL v4, tau2-Bench, LiveMCPBench and MCP-Atlas. Across 496 expert-reviewed tasks, the authors identify 92 evaluator-human disagreements and build a failure taxonomy that spans deterministic and LLM-judge evaluators. Deterministic graders fail through brittle state matching, trajectory lock-in, incorrect ground truth, substring-based checks and reward-basis mismatch; LLM judges fail through rubric drift, hallucinated completion, answer-only scoring and run-to-run variance. The paper then proposes Tool-Veritas, which separates deterministic outcome verification from optional qualitative judging, and Harness Lab, which records versioned runs, traces, diagnostics, repeated-run comparisons and human adjudication. The pair turn the audit findings into reusable evaluation infrastructure.

## Key Results

- Expert review of 496 tasks found 92 evaluator-human disagreements, an 18.5% misalignment rate across the four benchmark families.
- Deterministic evaluators failed through brittle state matching, trajectory lock-in, incorrect ground truths, substring checks and reward-basis misalignment. LLM-judge evaluators failed through rubric drift, hallucinated completion, answer-only scoring and run-to-run variance.
- In LiveMCPBench, 23 repeated evaluations of the same setup produced scores from 57.9% to 76.8%, a spread of 18.9 percentage points, enough to change leaderboard conclusions.
- Tool-Veritas decomposes evaluation into tool invocation, task completion and outcome verification, while Harness Lab records trace-level artifacts and repeated-run comparisons for audit.

## Methodology

The authors select four widely used tool-calling benchmark families and sample 496 tasks for expert human review. Reviewers compare each benchmark's evaluator verdict with a human judgment of task success and classify disagreements by failure mechanism. For reproducibility, they rerun the same setup repeatedly on LiveMCPBench and record the score spread. From the failure taxonomy they design Tool-Veritas, a configurable evaluator that checks deterministic state outcomes and optionally adds qualitative judging, and Harness Lab, an execution and analysis system that preserves traces and supports selective retry, repeated-run comparison and human adjudication. The audit is evaluator-side: it evaluates the benchmark instrument, not a new agent model.

## Practical Applicability

If you use a tool-calling score to choose an agent or report progress, inspect the evaluator before comparing models. Prefer benchmarks that report repeated-run variance, publish trace-level artifacts and allow state-based verification of task outcomes instead of answer-only or substring scoring. When you build an internal agent eval, separate tool invocation accuracy, task completion and final-state verification, and preserve the raw trace so a human can adjudicate disagreements. A single aggregate success rate can hide compensating errors; report the decomposed metrics and rerun the same configuration enough times to estimate variance.

## Limitations & Critiques

The audit covers four benchmark families and 496 expert-reviewed tasks, so the 18.5% disagreement rate is a sample from those instruments rather than a universal rate for all tool-calling evaluations. Expert review itself involves judgment, and the paper does not report inter-rater agreement for the audit labels. The LiveMCPBench score spread is measured on one benchmark, so the 18.9-point range should not be assumed for every harness. The proposed Tool-Veritas and Harness Lab components are design responses to the audit, and no public code repository for them was linked in the arXiv record checked on 2026-12-26. The audit also does not cover agent benchmarks that use execution-only harnesses outside these four families, and it does not test whether Tool-Veritas or Harness Lab reduces the disagreement rate in a live evaluation. No independent reproduction was identified on that date.

## Reproductions & Follow-up Work

No code repository for Tool-Veritas or Harness Lab was linked in the arXiv HTML checked on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-06-30, and its audit artifacts are described in the paper rather than linked to a public repository in the record reviewed here.

## Relation to the Arsenal

This audit is a direct evaluator-side companion to BFCL, tau2-Bench and other tool-calling benchmarks, and to `verma-2026-agentjudgebench`, which tests LLM judges on DAG-structured tool-calling tasks. It overlaps with `psychias-2026-eval-discrepancies`, which audits reporting fields across a much larger corpus of evaluation records, and with `chen-2026-cats-trajectory-scoring`, which proposes a trajectory-scoring alternative to rollout-heavy evaluation. Use it when reading tool-calling leaderboards rather than as an agent benchmark itself.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2607.02577)
- [arXiv](https://arxiv.org/abs/2607.02577)
