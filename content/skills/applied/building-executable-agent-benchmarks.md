---
id: building-executable-agent-benchmarks
title: "Building Executable Agent Benchmarks from Plain-Language Requests"
entry_type: guide
section: skills
description: "Use a skill library, independent plan review, and execution-based verification to build agent benchmarks that discriminate between models"
tags:
  - agents
  - evaluation
  - benchmark
  - code-gen
  - research
related_entries:
  - evaluation-methodology
  - evals-in-production
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Primary source: arXiv:2612.40707, BenchSage (Yixuan Tang, Yi Yang; posted 2026-12-24); abstract and metadata checked. No code link was listed, and no pipeline was run. Results are the authors' on 30 constructed benchmarks and 14 solver models."
---

## Overview

Building a useful agent benchmark by hand is slow, but asking a single LLM to generate questions and answers often produces easy tests that do not separate models. *BenchSage* (posted 2026-12-24) turns a plain-language request into a verified agent benchmark by combining a reusable skill library with a four-role pipeline. The paper reports distilling 1,167 existing benchmark papers and repositories across 15 domains into 269 reusable skills, then using independent agents to review the plan before construction and to verify the finished tasks through execution. The authors evaluated 14 solver models across 30 benchmarks for Coding and Scientific Discovery and found that baseline methods produced easy tasks where most models scored above 81% and ranking reliability fell near zero.

## Why It's in the Arsenal

[Evaluation Methodology](../core-concepts/evaluation-methodology.md) gives the concepts; this paper addresses the construction problem. [Evals in Production](./evals-in-production.md) assumes a golden set already exists. BenchSage is useful when the domain is new and no public benchmark fits, because it structures how to borrow skills, require independent review, and verify tasks by running them rather than by asking another model whether they look good.

## Key Features

- A skill library distilled from 1,167 benchmark papers and repositories across 15 domains into 269 reusable skills.
- A four-role pipeline in which independent agents review the plan before construction and verify finished tasks through execution.
- An evaluation with 14 solver models on 30 constructed benchmarks across Coding and Scientific Discovery.
- Reported outcomes: BenchSage achieved the highest task discrimination, split-half reliability, and LLM-judged validity in the study, compared with baselines that produced tasks where most models scored above 81%.
- Trajectory inspection found two recurring failure modes: coding agents often stop when existing tests pass, leaving edge cases or existing functionality broken; scientific-discovery agents run scripts cleanly but skip data cleaning or state conclusions that contradict their own output.
- The arXiv record lists a CC BY-NC-SA 4.0 licence for the paper.

## Architecture / How It Works

A plain-language request first selects from or adapts the skill library, so the builder does not start from an empty prompt. The plan phase defines the task, environment, tools, and success checks. A separate reviewer role inspects that plan before construction; separation matters because a builder that checks its own plan tends to confirm its own assumptions. The construct phase creates the executable task and any fixtures. A verifier role then runs the task through execution, checking that it is solvable and that success can be measured. Finally, the benchmark is evaluated against a panel of solvers: useful tasks should discriminate between stronger and weaker models, remain reliable across halves of the task set, and expose failure trajectories that a domain expert can inspect. The pipeline's check is not "does this question sound hard" but "do solvers actually fail, and does the failure trace make sense".

An internal version can follow the same control flow without the full Benchmark paper corpus. Build a small library of task patterns from your own postmortems and bug reports, require a second reviewer agent or engineer to approve each plan, and run the verifier against at least one known-good solution and one known-bad solution. Report per-task pass rates across multiple agents; drop tasks that all solvers pass or all fail for reasons unrelated to the skill being measured.

## Getting Started

1. Collect 10–20 source tasks, papers, or postmortems in your target domain and extract reusable skill notes: environment setup, tools, common traps, and verification methods.
2. Write a plain-language benchmark request with scope and output format; have a planner turn it into a task specification.
3. Add an independent review step that checks solvability, ambiguity, hidden assumptions, and whether the proposed success check measures the intended skill.
4. Build the task and run a verifier against it. Reject tasks that fail setup, have flaky checks, or can be solved by trivial behaviour.
5. Evaluate with at least five solver configurations, including weak and strong models. Keep tasks that discriminate and drop those where every model passes; inspect trajectories for the two failure modes the paper names.
6. Record split-half reliability and review a sample of tasks manually. LLM-judged validity is a signal, not a substitute for reading the tasks.

## Use Cases

1. **New domain benchmark:** create coding or data-analysis tasks for an internal language, tool, or workflow that no public benchmark covers.
2. **Trajectory diagnosis:** find where agents stop early or skip data-cleaning steps by inspecting verification and solver traces.
3. **Benchmark refresh:** reuse skill notes to generate fresh variants when public tasks become contaminated or saturated.
4. **Team onboarding:** turn senior engineers' troubleshooting patterns into executable scenarios that new hires or agents can attempt.

## Strengths

The skill library reduces duplicated effort across benchmark construction. Independent plan review and execution verification target two common benchmark defects: plausible but broken tasks, and tasks that cannot distinguish capable solvers. The paper's solver-trajectory inspection connects scores to concrete failure modes such as premature stopping after existing tests pass.

## Limitations / When NOT to Use

This review is abstract-level; the arXiv record listed no code repository, and the pipeline was not run. The 30 benchmarks and 14 solver models are the authors' evaluation, and "highest LLM-judged validity" is itself partly model-judged. The paper's CC BY-NC-SA licence may limit reuse of its text or artifacts; check before adapting material. Synthesised tasks can encode the builder's assumptions or benchmark contamination, and automated verification can confirm a task is runnable without proving it measures the intended skill. If a reputable public benchmark already measures your capability, use that instead; this approach is for gaps, not for replacing validated benchmarks with homemade ones.

## Integration Patterns

Use this construction pipeline before the CI gate in [Evals in Production](./evals-in-production.md). Validate the resulting tasks with [Evaluation Methodology](../core-concepts/evaluation-methodology.md) and use adaptive sampling from [Evaluating Agent Benchmarks with Adaptive Sampling](./evaluating-agent-benchmarks-with-adaptive-sampling.md) to control solver cost. For production-operation tasks, add the forward replay design in [Verifying Agent Completion with Production Replay](./verifying-agent-completion-with-production-replay.md).

## Resources

- [BenchSage: Building Executable Agent Benchmarks from Plain-Language Requests](https://arxiv.org/abs/2612.40707) — arXiv:2612.40707, posted 2026-12-24.
- [Paper PDF](https://arxiv.org/pdf/2612.40707)
- [Evaluation Methodology](../core-concepts/evaluation-methodology.md)
- [Evals in Production](./evals-in-production.md)
- [Evaluating Agent Benchmarks with Adaptive Sampling](./evaluating-agent-benchmarks-with-adaptive-sampling.md)

## Buzz & Reception

BenchSage was posted to arXiv on 2026-12-24. The arXiv metadata listed no official code link when checked on 2026-12-28. No independent reproduction or production deployment report was identified.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
