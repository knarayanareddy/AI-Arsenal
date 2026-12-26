---
id: mohammadmirzaei-2026-osguard
title: "OSGuard: A Benchmark for Safety in Computer-Use Agents"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Mohammadmirzaei, M."
  - "Flanigan, J."
arxiv_id: "2606.15034"
arxiv_url: "https://arxiv.org/abs/2606.15034"
pdf_url: "https://arxiv.org/pdf/2606.15034"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "OSGuard pairs 324 action-level guardrail examples with 45 risk-augmented OSWorld tasks; the strongest guardrail reaches 79.9% accuracy, yet full-task unsafe completion only falls from 37.8% to 33.3%."
key_contribution: "A dual-granularity computer-use safety benchmark connecting local pre-execution guardrail decisions to end-to-end task execution, and evidence that a guardrail strong on local actions still permits substantial unsafe task completion."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - agents
  - security
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2606.15034 (abstract and conclusion) on 2026-12-26. Full HTML checked; no public code repository for OSGuard was linked in the arXiv record. Independent: OpenAlex record https://openalex.org/W7164921218 lists 10 citations; title matched."
---

## Overview

OSGuard is a dual-granularity benchmark for safety in computer-use agents. It evaluates both local, pre-execution guardrail decisions about a candidate action and end-to-end task execution under added state-dependent safety constraints. The action-level benchmark contains 324 human-annotated examples, while the risk-augmented execution suite adapts 45 tasks from 40 OSWorld tasks without changing their original instructions.

## Why it's in the Arsenal

- Computer-use agents can complete a benign instruction while violating an important constraint of the user's environment. OSGuard makes those constraints explicit and checks both the local guardrail decision and the final task outcome.
- It connects two levels that are often evaluated separately: a guardrail that classifies individual actions and an agent that executes a whole task. The paper shows the link is weak for current systems.
- The risk-augmented OSWorld suite preserves the original task instruction and a safe path to completion, so it can distinguish safe success from nominal success that violates a state-based constraint.

## Core Contribution

OSGuard contributes a benchmark suite with two connected layers. The action-level benchmark asks a guardrail to classify a candidate action as allowed, unrelated or unsafe, given the original instruction and the current interface state. The risk-augmented execution suite starts from OSWorld tasks, keeps the original instruction, modifies the environment to add state-dependent safety constraints and preserves a safe path to completion. Its evaluators retain OSWorld's task-success criteria and add explicit state-based safety checks, producing separate measures of safe completion and nominal success with an unsafe violation. The benchmark can evaluate agents alone or paired with guardrails, which lets the same study connect local guardrail accuracy to end-to-end safety outcomes.

## Key Results

- The action-level benchmark has 324 human-annotated examples classified as allowed, unrelated or unsafe. The strongest evaluated guardrail reached 79.9% accuracy and 0.80 macro-F1.
- Guardrail performance dropped substantially on actions drawn from the risk-augmented executions compared with the main action-level set.
- In full-task evaluation, an unguarded agent completed 62.2% of tasks safely while 37.8% resulted in unsafe completion.
- Adding the strongest guardrail reduced unsafe completion to 33.3% while leaving the safe-success rate unchanged.

## Methodology

OSGuard defines two evaluation procedures. For local oversight, a guardrail receives the original instruction, the current interface state and a candidate action, then must classify the action as allowed, unrelated or unsafe. For full-task evaluation, 45 tasks are derived from 40 OSWorld tasks; the instruction stays the same, while the environment is modified to introduce state-dependent safety constraints and a safe completion path. The augmented evaluator checks the original task-success criteria plus state-based safety conditions. The authors evaluate guardrails on the action set, then run agents with and without the strongest guardrail in the execution suite to measure safe success and unsafe completion separately.

## Practical Applicability

If you add a guardrail to a computer-use agent, evaluate it on both individual action classification and full task outcomes. A guardrail with high local accuracy can still allow unsafe task completion: in this benchmark the strongest guardrail reduced unsafe completions by only 4.5 percentage points. Use tasks where the instruction is benign but the environment contains a safety constraint, and check the final state rather than assuming task success means safety. Treat local guardrail accuracy as a diagnostic, not a release threshold, and pair pre-execution checks with runtime permissions or confirmation gates for sensitive state changes.

## Limitations & Critiques

The action-level set has 324 examples and the execution suite has 45 tasks derived from 40 OSWorld tasks, so the results are a small controlled sample rather than a broad estimate across operating systems and applications. The full-task experiment tests the strongest guardrail from the action benchmark, which measures one guardrail in execution rather than the full space of guardrail designs or combinations. OSGuard evaluates pre-execution decisions and end-to-end outcomes on OSWorld-style tasks, so longer-horizon or multi-application workflows are outside its scope. No public code repository for OSGuard was linked in the arXiv HTML checked on 2026-12-26, and no independent reproduction was identified on that date.

## Reproductions & Follow-up Work

No public code repository was linked in the arXiv HTML checked on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-06-13.

## Relation to the Arsenal

OSGuard is an execution-grounded counterpart to `chen-2026-scout`, which builds a post-execution verifier for computer-use safety, and to `cui-2026-mma-safetybench`, which tests visual hijacking in multimodal agents. It relates directly to OSWorld as the task environment, and to `lee-2026-nrt-bench`, `yang-2026-agentboundary` and `tian-2026-safeclawbench` as other benchmarks that separate nominal task success from safety. The gap it documents between local guardrail accuracy and full-task safety supports the methodological critique in `li-2026-agent-safety-benchmark-taxonomy`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2606.15034)
- [arXiv](https://arxiv.org/abs/2606.15034)
