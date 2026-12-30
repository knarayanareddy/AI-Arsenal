---
id: miele-2026-basil-1b
title: 'Basil 1B: Building a Reasoning Diffusion Language Model with Resource-Efficient Training'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Miele, A.'
  - 'Tripodi, R.'
  - 'Faro, R.'
  - 'Protopapas, K.'
  - 'et al.'
arxiv_id: '2612.37545'
arxiv_url: https://arxiv.org/abs/2612.37545
pdf_url: https://arxiv.org/pdf/2612.37545
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'A 1B block-diffusion reasoning model trained with 89B tokens and about 1,500 H200 GPU-hours matches larger diffusion models trained with far more compute and runs at roughly 900 tokens per second on one H200.'
key_contribution: 'Provides a full training and post-training recipe for a 1B block diffusion language model with looped middle layers, domain-expert merging, and self-speculative decoding, reporting compute, benchmark, and throughput results.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - reasoning
  - efficiency
  - transformers
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.37545 (submitted 2026-12-22) and arXiv metadata on 2026-12-28. Abstract-level check; no code link on the abs page; no hands-on run.'
---

## Overview

Basil 1B is a one-billion-parameter block diffusion language model trained from scratch to reason about mathematics, code, and science. Unlike autoregressive models that emit one token at a time, Basil denoises blocks of tokens jointly. The paper describes the complete recipe: pretraining and supervised fine-tuning, reinforcement-learning post-training, merging three domain experts, and a self-speculative inference engine. Its main claim is resource efficiency at the 1B scale.

## Why it's in the Arsenal

- It is an end-to-end training report for a small diffusion language model, with token counts, GPU-hours, FLOPs, and inference throughput rather than only a model card.
- The looped middle layers and block-diffusion design connect architecture work with post-training and serving, bridging the training and inference shelves.
- The reported throughput makes this a useful reference for teams exploring diffusion language models that can commit several tokens per forward pass.

## Core Contribution

The paper introduces Basil 1B, a block diffusion language model that uses uniform-state diffusion inside blocks of 32 tokens, a diffusion transformer with looped middle layers, and self-conditioning between denoising passes. It contributes a complete training pipeline: pretraining on about 89B tokens, supervised fine-tuning, reinforcement-learning post-training, and training three domain experts followed by a merged update with rescaling so the sum does not break the model. It also describes self-speculative decoders and a dedicated inference engine that commit several tokens per forward pass, and reports benchmark and throughput results from that full stack.

## Key Results

According to the 2026 report, pretraining and fine-tuning used about 89B tokens and 1,500 H200 GPU-hours on a single node, and the whole pipeline including reinforcement learning used about 2×10^21 FLOPs. On four reasoning benchmarks, Basil matches diffusion models of 1.7B to 8B parameters trained with 55 to 185 times more compute and outperforms autoregressive models of its size. With self-speculative decoding and its inference engine, Basil generates about 900 tokens per second on one H200 at its best accuracy and more than 1,400 tokens per second in FP8. These are author-reported results, not independent reproductions.

## Methodology

Pretraining uses block diffusion with a 32-token block size and a diffusion transformer whose middle layers are looped. Self-conditioning feeds information between denoising passes. After supervised fine-tuning, the authors apply reinforcement-learning post-training, train three domain experts, and merge them with a rescaling step applied to each merged update so that summing the experts does not destabilise the model. A self-speculative decoder and a custom inference engine then commit multiple tokens per forward pass. The abstract does not list the four benchmark names, the data mixtures in detail, or the reinforcement-learning hyperparameters; it says the full recipe is in the paper.

## Practical Applicability

If you are evaluating small reasoning models under a fixed compute budget, Basil is a useful reference point because it reports data, GPU-hours, FLOPs, and tokens per second together. Teams building diffusion language models can study the block size, looped layers, and expert-merging rescale as separate design choices, then test each ablation on their own hardware. The throughput numbers apply to the described H200 and FP8 setup, so reproduce them on your serving stack before using them for capacity planning. The paper does not provide code, so treat the recipe as a design guide rather than a ready-to-run training release.

## Limitations & Critiques

The paper reports author-run results on four unnamed reasoning benchmarks, with no third-party reproduction identified as of 2026-12-28. The compute budget is large for many academic labs, and the single-node H200 setup is specific hardware; the 1,400 tokens-per-second FP8 number is a best-case serving claim that depends on the self-speculative decoder and custom engine. The abstract gives limited detail on data mixtures, benchmark contamination checks, RL hyperparameters, and expert-merging failure modes. Diffusion language models can have different failure patterns from autoregressive models, especially on long-form or tool-use tasks that are not covered by the four reasoning benchmarks. No code link appears on the arXiv page, so independent verification of the training recipe is limited.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28, and no code repository was linked from the arXiv abstract page. A reproduction would need the model architecture, training mixtures, three expert checkpoints, the update-rescaling formula, and the self-speculative inference engine. Follow-up work should test whether the recipe transfers to other hardware, larger parameter counts, and non-reasoning tasks, and should compare against strong autoregressive baselines at the same token budget.

## Relation to the Arsenal

Basil sits with open-model training reports and efficient inference work in the Arsenal. It connects architecture decisions about looped transformers and diffusion to the training shelf by showing a full post-training pipeline around them. It is also relevant to serving entries on speculative decoding because the throughput result depends on self-speculation and a dedicated engine.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.37545)
- [arXiv](https://arxiv.org/abs/2612.37545)
