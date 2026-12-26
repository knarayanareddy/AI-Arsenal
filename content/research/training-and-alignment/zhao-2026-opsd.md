---
id: zhao-2026-opsd
title: 'Self-Distilled Reasoner: On-Policy Self-Distillation for Large Language Models'
phase: training-and-alignment
venue: icml
year: 2026
authors:
  - 'Zhao, S.'
  - 'Xie, Z.'
  - 'Liu, M.'
  - 'Huang, J.'
  - 'et al.'
arxiv_id: '2601.18734'
arxiv_url: https://arxiv.org/abs/2601.18734
pdf_url: https://arxiv.org/pdf/2601.18734
code_url: https://github.com/siyan-zhao/OPSD
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'OPSD makes one LLM serve as both teacher and student: the teacher sees verified reasoning traces plus the question while the student sees only the question, and training minimizes per-token divergence on the student’s own rollouts.'
key_contribution: 'Introduces On-Policy Self-Distillation (OPSD), where a single model conditions on privileged solved traces as teacher and on the plain question as student, avoiding a separate larger teacher while exploiting ground-truth reasoning data.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - training
  - distillation
  - reasoning
  - llm
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2601.18734 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W7125861034 (888 citations; ICML 2026). Code https://github.com/siyan-zhao/OPSD resolved. Abstract/metadata check; no reproduction.'
---

## Overview

On-policy distillation usually pairs a smaller student with a larger separate teacher that provides token-level supervision on the student's own trajectories. OPSD asks why a capable model cannot teach its weaker self using the ground-truth reasoning traces already present in training data. The same LLM acts as teacher when conditioned on a verified solution trace and as student when conditioned only on the question; training minimizes per-token divergence between the two distributions over the student's rollouts.

## Why it's in the Arsenal

- It removes the need for a separate larger teacher model while still using on-policy token-level supervision.
- It connects two common resources — a reasoning dataset with solved traces and a single model — into a training recipe that can improve reasoning and token efficiency.
- The method is a practical alternative to reinforcement learning when verifiable reasoning traces exist but reward engineering is undesirable.

## Core Contribution

OPSD reframes self-distillation as a context split rather than a second model. The teacher policy is the same weights conditioned on privileged information such as a verified reasoning trace and the question; the student policy is the same weights conditioned on only the question. On rollouts sampled from the student, training minimizes per-token divergence between student and teacher distributions. Because the teacher's advantage comes from privileged context, the student learns to reproduce better reasoning without access to the trace at inference.

## Key Results

- OPSD uses a single LLM as both teacher and student, with the teacher conditioned on privileged verified reasoning traces and the student seeing only the question; the objective minimizes per-token divergence on the student's own rollouts (2026).
- On multiple mathematical reasoning benchmarks, the paper reports superior token efficiency compared with reinforcement learning methods and better performance than off-policy distillation methods (2026).
- A public code repository is linked from the arXiv record and provides the implementation for reproducing the method (2026).

## Methodology

Training pairs a question with a verified reasoning trace from a math dataset. The student samples a rollout using the question alone. The same model then scores that rollout twice: once as the student without the trace and once as the teacher with the trace prepended as privileged context. The loss reduces per-token divergence between the teacher and student distributions at each position of the rollout. This uses on-policy states to avoid the distribution mismatch of off-policy distillation while leveraging solved traces that would otherwise be used only for supervised fine-tuning.

## Practical Applicability

If you have a reasoning dataset with verified traces and one model strong enough to follow those traces in context, test OPSD before standing up a separate teacher or a full RL pipeline. Keep the privileged trace out of the student's inference context and audit for leakage. Check token efficiency and accuracy on held-out math problems, and use a separate capability suite to confirm the self-distillation objective does not narrow the model to the trace style. The recipe fits teams that can control training data and sampler but lack a larger teacher checkpoint.

## Limitations & Critiques

The abstract reports comparisons on mathematical reasoning benchmarks without numbers, model sizes or training compute, so the size of the efficiency gain is unknown here. OPSD depends on high-quality verified traces; noisy or incomplete solutions would teach the student the wrong reasoning. Results are concentrated on math, leaving coding, tool use and open-ended reasoning unverified. The code repository resolved on 2026-12-26 but was not run, and no independent reproduction was identified. Privileged-context distillation can also amplify stylistic artefacts of the traces, a risk not quantified in the abstract.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page links the siyan-zhao/OPSD repository, which resolved on 2026-12-26 but was not exercised. Follow-up work may extend the method beyond math or compare it directly with verifiable-reward RL at matched compute; no such results are recorded here.

## Relation to the Arsenal

OPSD joins on-policy distillation entries such as RIDE and rethinking-OPD, and connects to reinforcement learning for reasoning. Compare it with DeepSeek-R1-style RL when solved traces are available but reward functions are not.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2601.18734)
- [arXiv](https://arxiv.org/abs/2601.18734)
- [Official Code](https://github.com/siyan-zhao/OPSD)
