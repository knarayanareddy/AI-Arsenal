---
id: shenfeld-2026-sdft
title: 'Self-Distillation Enables Continual Learning'
phase: training-and-alignment
venue: icml
year: 2026
authors:
  - 'Shenfeld, I.'
  - 'Damani, M.'
  - 'Hübotter, J.'
  - 'Agrawal, P.'
arxiv_id: '2601.19897'
arxiv_url: https://arxiv.org/abs/2601.19897
pdf_url: https://arxiv.org/pdf/2601.19897
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Self-Distillation Fine-Tuning uses a demonstration-conditioned copy of the model as its own teacher to create on-policy training signals, reducing catastrophic forgetting compared with supervised fine-tuning when learning new skills.'
key_contribution: 'Introduces SDFT, an on-policy learning method that turns demonstrations into training signals via a demonstration-conditioned model as teacher, and shows less catastrophic forgetting and sequential skill accumulation compared with SFT.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - training
  - distillation
  - fine-tuning
  - llm
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2601.19897 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W7125915072 (437 citations; ICML 2026). Abstract/metadata check; no reproduction.'
---

## Overview

Continual learning asks a model to acquire new skills without losing old ones. Reinforcement learning can reduce forgetting but needs explicit reward functions, while supervised fine-tuning on demonstrations is off-policy and tends to overwrite prior capabilities. The paper introduces Self-Distillation Fine-Tuning (SDFT): the model uses a demonstration-conditioned version of itself as a teacher to generate on-policy training signals, letting the student learn new behaviour while staying closer to its original distribution.

## Why it's in the Arsenal

- It offers a continual-learning recipe that uses only demonstrations, not reward functions, which suits teams without an RL pipeline.
- It targets catastrophic forgetting directly, a core failure of sequential instruction tuning and domain adaptation.
- The same mechanism covers both skill learning and knowledge acquisition, and the paper tests sequential learning where a single model accumulates multiple skills.

## Core Contribution

SDFT converts demonstrations into on-policy supervision without a separate teacher model. It leverages in-context learning: by conditioning the model on a demonstration, that context-conditioned copy acts as a teacher whose outputs guide the same model without the demonstration. Training on the student's own generations against this self-teacher preserves more of the model's prior behaviour than standard SFT on demonstration text. The paper evaluates this on new skill learning, knowledge acquisition and sequential learning tasks.

## Key Results

- SDFT uses a demonstration-conditioned model as its own teacher to produce on-policy training signals, enabling on-policy learning directly from demonstrations without a reward function (2026).
- Across skill-learning and knowledge-acquisition tasks, SDFT reports higher new-task accuracy and substantially less catastrophic forgetting than supervised fine-tuning (2026).
- In sequential learning experiments, the method enables a single model to accumulate multiple skills over time without performance regression, according to the paper (2026).

## Methodology

For each demonstration, the model is run with the demonstration placed in context to form a teacher distribution; the student is the same model without that demonstration context. The student samples trajectories or completions on the target task, and training minimizes divergence between its output distribution and the demonstration-conditioned teacher on those on-policy states. This keeps training states close to what the model actually produces at inference while still supplying the demonstration's behavioural signal. Experiments compare SDFT with SFT on new-task accuracy and retention, including a sequence of tasks where prior skills are re-evaluated after later training.

## Practical Applicability

If you fine-tune a general-purpose model on new domains or skills and see general capability regression, test a self-distilled on-policy objective instead of plain SFT on demonstration text. Keep a held-out suite of prior tasks to measure forgetting, not only the new-task score. SDFT fits teams with demonstrations but no reward model; it does not remove the need for high-quality demonstrations, and it adds sampling and teacher-scoring overhead per step, so start with one task and a small model before sequential training.

## Limitations & Critiques

The abstract reports relative improvements but no absolute scores, benchmarks, model sizes or compute comparisons, so the cost of SDFT versus SFT cannot be sized here. The method depends on demonstrations that the base model can already use in context; very weak bases or highly novel skills may yield a poor teacher. Results cover skill learning, knowledge acquisition and sequential tasks, but the abstract does not detail task domains or retention metrics. No code repository was linked on the arXiv page checked on 2026-12-26 and no independent reproduction was identified; the ICML 2026 venue comes from OpenAlex.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page listed no code repository, so reproducing SDFT requires implementing the demonstration-conditioned teacher and on-policy distillation loss from the paper. Follow-up work might compare SDFT with replay or parameter-regularization methods; no such results are recorded here.

## Relation to the Arsenal

SDFT sits beside continual-learning entries such as RFT for forgetting and LoRA subspace geometry, and beside distillation entries such as OPSD and OPCD. It is a practical option when demonstrations exist but preference pairs or verifiable rewards do not.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2601.19897)
- [arXiv](https://arxiv.org/abs/2601.19897)
