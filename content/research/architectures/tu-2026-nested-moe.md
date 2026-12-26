---
id: tu-2026-nested-moe
title: 'Nested-MoE: Learning a Model Family Across Memory Budgets from One Pretrained MoE'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Tu, C.
  - Cheng, W.
  - Ye, P.
  - Rong, Y.
  - et al.
arxiv_id: '2612.37744'
arxiv_url: https://arxiv.org/abs/2612.37744
pdf_url: https://arxiv.org/pdf/2612.37744
code_url: https://github.com/Transl9/Nested-MoE
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: Adapts one pretrained MoE into a nested family of intact-expert sub-models; at half capacity Qwen3.5-35B-A3B kept 97.1% of teacher accuracy while using 45.9% less BF16 weight memory.
key_contribution: Combines recalibrated backward expert ordering, which removes intact experts across memory budgets while preserving reasoning closure, with verifier-protected joint distillation that blocks gradient interference when a smaller sub-model passes verification.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - efficiency
  - transformers
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Mixture-of-experts models activate few experts per token but keep all routed experts in memory, so one checkpoint cannot serve several memory tiers. Nested-MoE adapts one pretrained MoE into a strictly nested family of intact-expert sub-models across memory budgets. It contrasts this with training separate checkpoints, width-sliced supernets that distort pretrained projections, one-shot pruners, and conventional joint distillation.

## Why it's in the Arsenal

- It targets a real serving problem: deploying one trained MoE at several memory tiers without storing and maintaining separate checkpoints per tier.
- The method keeps experts intact rather than slicing widths, which is easier to reason about for kernels and for preserving pretrained expert behavior.

## Core Contribution

Nested-MoE has two stages. First, a recalibrated backward expert ordering removes intact experts across memory boundaries using signed cross-expert interactions, refreshed layer inputs and ending-position retention to preserve reasoning closure. Second, verifier-protected joint distillation trains pairs of sub-models on the same offline teacher responses; when the smaller sub-model passes verification, direct weight gradients on overlapping routed experts for the larger sub-model are blocked for that prompt.

## Key Results

- Across seven multimodal MoE backbones from the Qwen, GLM and DeepSeek families and nine benchmarks, Nested-MoE achieved higher average accuracy than static expert pruning baselines before recovery and exceeded width-sliced supernets by 10 to 36 points after recovery.
- It surpassed Sandwich KD on six of the models.
- At half capacity, Qwen3.5-35B-A3B retained 97.1% of teacher accuracy with 45.9% less BF16 weight memory, and DeepSeek-V4.1-Flash retained 98.4% with 134.5 GiB (28.8%) less memory.

## Methodology

Stage one orders experts and removes intact experts along memory boundaries using signed cross-expert interactions, refreshed layer inputs and ending-position retention. Stage two performs joint distillation of paired sub-models from offline teacher responses, with a verifier deciding when to block the larger sub-model's direct gradients on shared routed experts. Evaluation spans seven multimodal MoE backbones and nine benchmarks, comparing against static pruning, width-sliced supernets and Sandwich KD.

## Practical Applicability

If you serve a MoE model at more than one memory tier, Nested-MoE is a recipe for deriving smaller checkpoints from one pretrained model while keeping experts whole. Verify the accuracy-memory curve on your own benchmarks before choosing the tier split; the reported retention is high but is measured on the paper's nine multimodal benchmarks, not on every workload.

## Limitations & Critiques

Reported gains are on multimodal MoE backbones; transfer to purely text MoE models or to non-NVIDIA serving stacks is not established in the abstract. Verifier-protected distillation adds a verification step and requires offline teacher responses, and the abstract does not report training cost or the verifier's false-pass rate. No independent reproduction was identified as of 2026-12-25; the GitHub repository returned HTTP 200 on that date.

## Reproductions & Follow-up Work

Code and models are linked from the arXiv record at the Transl9 Nested-MoE repository and a Hugging Face collection; the repository was reachable on 2026-12-25. No third-party reproduction was identified as of that date.

## Relation to the Arsenal

This is an architectures and efficiency entry near other MoE work such as LoopTitan and inference-efficiency entries. It is most relevant to model-serving teams that trade memory for accuracy across deployment tiers.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.37744)
- [arXiv](https://arxiv.org/abs/2612.37744) — abstract and submission history checked 2026-12-25.
- [Official Code](https://github.com/Transl9/Nested-MoE) — linked from the arXiv record; repository reachable on 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.37744)
