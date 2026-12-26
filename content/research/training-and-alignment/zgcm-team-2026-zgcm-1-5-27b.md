---
id: zgcm-team-2026-zgcm-1-5-27b
title: 'ZGCM-1.5-27B: A Fully Open Study of the Gains and Limits of Benchmaxxing in Post-Training'
phase: training-and-alignment
venue: technical-report
year: 2026
authors:
  - ZGCM Team
  - Guan, H.
  - He, J.
  - Shen, Y.
  - et al.
arxiv_id: '2612.09708'
arxiv_url: https://arxiv.org/abs/2612.09708
pdf_url: https://arxiv.org/pdf/2612.09708
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Fully open Qwen3.8-27B derivative trained with Environment-Task RSI on contamination-screened tasks; gains on in-distribution benchmarks, near GLM-5.2 on held-out ALE and OfficeQA-Pro V2, and 3.23x faster training and 3.16x faster MXFP4 inference.
key_contribution: 'Studies benchmaxxing openly: converts failures into executable tasks and environments, reports where benchmark gains transfer and where they cost user experience (longer reasoning, redundant tool calls, context exhaustion), and states that weights, data, environments and infrastructure code are released.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - benchmark
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

ZGCM-1.5-27B is a fully open study of benchmaxxing: using public benchmarks to diagnose capability gaps and guide post-training on newly constructed tasks screened for contamination. The model is built from Qwen3.8-27B and trained through Environment-Task RSI, an iterative process that converts model failures into new executable tasks and environments and collects verified successful trajectories. Training tasks span software engineering, terminal operation and scientific or professional workflows.

## Why it's in the Arsenal

- It is one of the more transparent reports on benchmark-guided post-training, including where benchmark gains fail to translate into user experience.
- The failure-to-environment loop and the stated release of data and environments make it a useful reference for teams designing their own agentic post-training data pipeline.

## Core Contribution

The paper contributes a fully open model and training study built around Environment-Task RSI: failures become executable tasks and environments, verified successful trajectories are collected, and training covers software engineering, terminal operation and scientific workflows. It also distils seven findings into three lessons: rollout-time skills help teacher and self-distillation without being required at inference; complementary tasks can improve targeted benchmarks and transfer to similar capabilities; and higher benchmark scores can cost user experience through longer reasoning, redundant tool calls and failure to deliver before the context window ends.

## Key Results

- On in-distribution evaluations, ZGCM-1.5-27B outperformed Ornith-1.5-122B and Nex-N2.5-397B and exceeded publicly reported GLM-5.2 scores on most benchmarks.
- On held-out out-of-distribution benchmarks such as ALE and OfficeQA-Pro V2, it was competitive with GLM-5.2.
- AI4AI infrastructure optimization and quantization-aware post-training delivered 3.23x faster training and 3.16x faster MXFP4 inference, according to the report.

## Methodology

Starting from Qwen3.8-27B, the authors run an iterative Environment-Task RSI loop: failures on public benchmark-derived diagnostics become new executable tasks and environments, verified successful trajectories are collected, and training covers software engineering, terminal work and scientific/professional workflows. They also apply infrastructure optimization and quantization-aware post-training. Evaluation reports in-distribution benchmark results, held-out OOD benchmarks and training/inference speedups.

## Practical Applicability

If you post-train agents on benchmark-derived tasks, track held-out OOD performance and user-facing behaviour alongside benchmark scores; this report found that scores can rise while reasoning gets longer, tool calls become redundant and the model fails to finish before the context limit. Converting failures into verified executable environments is a reusable data recipe, but budget for human or automated verification of the new tasks.

## Limitations & Critiques

The report is by the model's own team, and the abstract lists comparisons without absolute scores or confidence intervals. Its central finding that benchmaxxing can hurt user experience is reported qualitatively rather than as a measured product metric. Although the authors state that weights, training data, environments and infrastructure code are released, no release URL appeared in the arXiv metadata checked on 2026-12-25; no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code, data or model URL; locate the release links in the full report before planning to reuse ZGCM-1.5-27B or its environments.

## Relation to the Arsenal

This entry belongs in training-and-alignment with other agentic RL and post-training reports such as ArtRL and MiMo-V2.6. It also connects to evaluation-and-safety entries about benchmark validity and contamination, because its lesson is that benchmark-guided gains need independent checks.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.09708)
- [arXiv](https://arxiv.org/abs/2612.09708) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.09708)
