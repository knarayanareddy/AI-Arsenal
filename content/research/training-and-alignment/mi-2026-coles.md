---
id: mi-2026-coles
title: 'CoLES: A Continual Learning Evaluation Suite for Forgetting and Plasticity in LLM Post-Training'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Mi, P.'
  - 'Wang, Z.'
  - 'Yang, E.'
  - 'Shen, L.'
  - 'et al.'
arxiv_id: '2612.40958'
arxiv_url: https://arxiv.org/abs/2612.40958
pdf_url: https://arxiv.org/pdf/2612.40958
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'CoLES is a continual-learning suite of six tasks and 520K examples; experiments show shared LoRA forgets more than full fine-tuning and format hijacking can mimic forgetting.'
key_contribution: 'Introduces CoLES, a six-task 520K-example continual post-training suite, and reports that shared LoRA forgets more than full fine-tuning, sequential full fine-tuning can beat joint training, and format shifts can mask retained knowledge.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - evaluation
  - fine-tuning
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.40958 (submitted 2026-12-24) and arXiv metadata on 2026-12-28. Abstract-level check; no dataset/code URL found on abs page; no hands-on run.'
---

## Overview

Continual post-training asks a model to acquire new capabilities in sequence without losing earlier ones. Existing continual-learning benchmarks often use small training sets and narrow task definitions, which makes post-training forgetting hard to study. CoLES provides six heterogeneous tasks with 520K curated training examples, then uses the suite to compare classical continual-learning methods with modern post-training recipes on four language models.

## Why it's in the Arsenal

- It gives a larger and more varied evaluation surface for forgetting and plasticity than narrow sequential-task benchmarks.
- One finding, format hijacking, separates apparent forgetting from actual knowledge loss, which changes how evaluation should be read.
- The results challenge two common defaults: shared LoRA as a safe continual update and joint training as the upper bound.

## Core Contribution

CoLES consists of six heterogeneous tasks and 520K curated training examples. Using four LLMs, the authors study forgetting and plasticity across classical continual-learning methods and modern post-training paradigms. They report four findings: shared LoRA learns less and forgets more than full fine-tuning; sequential full fine-tuning can produce positive backward transfer and beat joint training by 1.31 points on Qwen3-4B; format hijacking can mask retained capabilities and create apparent forgetting without knowledge loss; and an update-free, length-normalized gradient-based metric for task-specific plasticity is negatively correlated overall with task performance.

## Key Results

Sequential full fine-tuning outperforms joint training by 1.31 points on Qwen3-4B in the reported setting (2026). Shared LoRA learns less and forgets more than full fine-tuning across the experiments. Format hijacking produces apparent forgetting without knowledge loss, so output-format matching must be checked when measuring retention. The proposed gradient-based plasticity metric shows an overall negative correlation with task performance. The abstract omits per-task scores, model sizes for the four LLMs, and the individual task names.

## Methodology

The authors assemble six heterogeneous tasks with 520K curated training examples and evaluate four language models. They compare classical continual-learning methods with modern post-training approaches, including shared LoRA and full fine-tuning, across sequential and joint training settings. Retention is measured with task evaluations, with a format-hijacking analysis that checks whether apparent drops reflect prompt-format mismatch rather than lost knowledge. A length-normalized gradient-based plasticity metric is introduced and correlated with task performance.

## Practical Applicability

Use CoLES as a stress test before assuming a sequential post-training recipe preserves prior capabilities. Evaluate both the old tasks and the format behavior of their prompts, because apparent forgetting can come from format hijacking. If you rely on shared LoRA for continual updates, compare against full fine-tuning on retention; if you run sequential fine-tuning, verify whether positive backward transfer holds on your model and task order.

## Limitations & Critiques

This entry is drawn from the abstract, which does not list the six tasks, the four model checkpoints, training budgets, or per-task results. The suite uses curated training data, and its task mix may not represent your production distribution or contamination risks. A negative correlation for the proposed plasticity metric is an aggregate result; it does not establish that the metric is useless for every task pair. No dataset or code link was present on the arXiv page checked on 2026-12-28, and no independent reproduction was identified, so access and reproducibility of CoLES remain open questions.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The arXiv page did not expose a downloadable dataset or code link in this check. Reproducing the findings would require access to the six-task 520K corpus and the four model checkpoints, plus a reimplementation of the format-hijacking probes.

## Relation to the Arsenal

CoLES belongs with continual-learning and post-training entries in the Arsenal and with the evaluation suites used to judge fine-tuning. It adds a benchmark perspective to fine-tuning methods that otherwise report only final target-task quality.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40958)
- [arXiv](https://arxiv.org/abs/2612.40958)
