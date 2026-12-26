---
id: ye-2026-opcd
title: 'On-Policy Context Distillation for Language Models'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Ye, T.'
  - 'Dong, L.'
  - 'Wu, X.'
  - 'Huang, S.'
  - 'et al.'
arxiv_id: '2602.12275'
arxiv_url: https://arxiv.org/abs/2602.12275
pdf_url: https://arxiv.org/pdf/2602.12275
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'On-Policy Context Distillation trains a student on its own trajectories with a reverse-KL objective against a context-conditioned teacher, internalizing experiential knowledge from solution traces and optimized system prompts.'
key_contribution: 'Bridges on-policy distillation and context distillation by minimizing reverse KL against a context-conditioned teacher on student-generated trajectories, and demonstrates experiential-knowledge and system-prompt distillation, including cross-size transfer.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - training
  - distillation
  - llm
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2602.12275 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W7128814765 (272 citations; arXiv preprint). Abstract/metadata check; no reproduction.'
---

## Overview

Context distillation lets a model internalize information or instructions given in context into its weights. OPCD adds an on-policy loop: the student generates its own trajectories, and training minimizes reverse Kullback-Leibler divergence against a teacher that sees additional context. The paper applies the framework to two uses: experiential knowledge distillation, where the model consolidates transferable lessons from its own historical solution traces, and system-prompt distillation, where a smaller or cheaper model internalizes behaviours encoded in an optimized prompt.

## Why it's in the Arsenal

- It offers a way to bake long prompts or accumulated solution experience into weights without keeping that context at inference.
- Running on the student's own trajectories addresses exposure bias that affects off-policy context distillation.
- The paper tests cross-size distillation, where a smaller student internalizes experiential knowledge from a larger teacher, which matters for deployment cost.

## Core Contribution

OPCD's contribution is a training formulation that combines context-conditioned teaching with on-policy student rollouts. A teacher receives the task plus a context that carries useful experience or prompt instructions; the student sees only the task and generates a trajectory. The objective is reverse KL from the student to the teacher on those student-visited states, so the student learns to behave as if it had the context. The authors demonstrate the recipe in experiential-knowledge and system-prompt settings and study transfer to smaller students.

## Key Results

- OPCD trains a student on its own generated trajectories while minimizing reverse KL divergence against a context-conditioned teacher, combining on-policy states with context distillation (2026).
- Across mathematical reasoning, text-based games and domain-specific tasks, the paper reports higher task accuracy and better preservation of out-of-distribution capabilities than baseline methods (2026).
- The experiments show effective cross-size distillation, where smaller student models can internalize experiential knowledge from larger teachers under the OPCD objective (2026).

## Methodology

For each task, a context-conditioned teacher is formed by supplying extra material — prior solution traces or an optimized system prompt — alongside the input. The student samples trajectories without that context. Training minimizes reverse KL between the student's token distribution and the teacher's distribution at the student's visited tokens and states. Because the student generates the states, the objective avoids the train-inference mismatch of distilling on fixed expert text. The evaluation spans math reasoning, text games and domain tasks, and compares against baseline distillation or context-removal methods with OOD capability checks.

## Practical Applicability

If you have a long system prompt or a growing library of solution traces that works well but is expensive to include on every call, test OPCD as a way to absorb that context into a smaller deployment model. Freeze the prompt or trace set used to form the teacher so improvement is measurable, and keep an out-of-distribution suite because reverse-KL training can narrow outputs. Cross-size distillation is worth testing when a large model can generate the experiential context but only a small model fits the serving budget.

## Limitations & Critiques

The abstract names no specific benchmarks, model sizes, baselines or numeric deltas, so the reported accuracy and OOD gains cannot be sized from this entry. Reverse KL is mode-seeking and can under-cover the teacher's distribution; the abstract does not compare forward-KL or alternative divergences or report diversity metrics. Building a context-conditioned teacher adds a second forward pass over student trajectories, increasing training memory and compute. The work focuses on knowledge consolidation and prompt internalization; safety alignment or tool-use behaviours are not covered in the abstract. No code link was listed on the arXiv page and no independent reproduction was identified as of 2026-12-26.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page listed no official repository, so reproducing OPCD requires implementing the context-conditioned teacher and reverse-KL objective from the paper. Follow-up work might test forward-KL variants or prompt-distillation safety properties; no such results are recorded here.

## Relation to the Arsenal

OPCD connects to context distillation, on-policy distillation entries such as RIDE and rethinking-OPD, and prompt-management practice. It is relevant when a prompt or accumulated experience should become a model capability rather than remaining an inference-time asset.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2602.12275)
- [arXiv](https://arxiv.org/abs/2602.12275)
