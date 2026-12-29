---
id: xie-2026-post-training-loops
title: 'Post-Training Loops Do Work in Hybrid LLMs'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Xie, B.'
  - 'Wei, Y.'
  - 'Dong, P.'
  - 'Zhang, T.'
  - 'et al.'
arxiv_id: '2612.36244'
arxiv_url: https://arxiv.org/abs/2612.36244
pdf_url: https://arxiv.org/pdf/2612.36244
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Post-training only the shared middle layers of hybrid 9B and 27B models to run them twice improves math and science accuracy over matched single-pass models at the same thinking length.'
key_contribution: 'Shows that post-training alone can activate looped reasoning in pretrained hybrid LLMs, with a small gate between passes and measurable gains on 9B and 27B models.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - reasoning
  - efficiency
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.36244 (submitted 2026-12-22) and arXiv metadata on 2026-12-28. Abstract-level check; no code link on the abs page; no hands-on run.'
---

## Overview

Looped transformers reuse layers so the same parameters run more than once per token. This paper asks whether a pretrained hybrid language model can learn to reason better by running its middle layers twice, using post-training alone rather than training a looped model from scratch. The authors train the shared middle layers, freeze the surrounding layers, and add a small gate to control what the first pass sends to the second. They report gains on math and science questions and a large score on a combined math, science, and code evaluation.

## Why it's in the Arsenal

- It shows a post-training method for changing inference depth without adding parameters, which is directly relevant to compute-constrained reasoning teams.
- The comparison matches thinking-token budgets, addressing the common objection that looping only helps by spending more tokens.
- The paper also studies a memory-sharing variant that keeps one attention cache across passes, connecting the training result to serving KV-cache design.

## Core Contribution

The paper demonstrates that post-training alone is enough to activate reuse of the middle layers in pretrained hybrid models at 9B and 27B scale. The method trains the shared middle layers, freezes the surrounding layers, and learns a small gate that controls the first pass's contribution to the second. It evaluates matched single-pass models at equal thinking length, measures performance with a larger 65K generation budget, and tests a variant with separate recurrent states sharing one attention cache. The contribution is both an empirical result about looping and a practical recipe for tuning it after pretraining.

## Key Results

On math and science problems where both runs use exactly 1,024 thinking tokens, looping beats matched single-pass models by 4.8 percentage points on the 9B model and 4.7 points on the 27B model (2026). With a 65K generation budget, the 27B model scores 88.3% across math, science, and code, up from 86.0% for the pretrained model, while using 50% fewer thinking tokens on average. On the 9B model, keeping separate recurrent states but sharing one attention cache preserves 91% of the second-pass gain at equal thinking length, with no retraining and no extra attention KV memory per token. These results are author-reported and have not been independently reproduced.

## Methodology

The starting point is a pretrained hybrid language model with looped middle layers. During post-training, only the shared middle layers are updated; the surrounding layers stay frozen. A small gate learns how much of the first pass to send into the second. The evaluation compares looped runs with matched single-pass models at identical thinking-token budgets and reports performance on math, science, and code tasks. A separate 9B experiment keeps separate recurrent states while sharing one attention cache, then measures how much of the second-pass gain remains. The abstract does not name the benchmarks, the pretraining corpus, or the exact hybrid architecture.

## Practical Applicability

If you already have a pretrained hybrid model with reusable middle layers, this paper suggests a relatively contained post-training experiment: freeze everything outside the looped block, train the middle layers with a gate, and compare against a single-pass baseline at the same thinking budget. Add a longer-generation evaluation to see whether the gain persists when the model has room to use the extra pass. For serving, test the shared-attention-cache variant if KV memory is the constraint; the 9B result suggests most of the gain can survive without per-token memory growth. Treat the 4.7 to 4.8 point gains as modest and verify them on your domain.

## Limitations & Critiques

The paper studies two hybrid model sizes at 9B and 27B, so the result may not transfer to standard non-looped transformers, other architectures, or much larger models. The abstract does not name the evaluation benchmarks, the training datasets, or the compute cost, and the 88.3% versus 86.0% comparison is against the pretrained model rather than a strong reasoning-tuned baseline. The 4.7 to 4.8 point gains at 1,024 thinking tokens are useful but small enough that benchmark variance or prompt formatting could matter. The shared-cache variant is tested only on the 9B model, and the claim of no extra attention KV memory per token applies to that specific configuration. No code link is listed, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28, and no public code repository was linked from the arXiv abstract page. A reproduction would need the hybrid checkpoints, the layer-freezing recipe, the gate parameterisation, and the exact 65K-generation evaluation settings. Follow-up work should test whether the approach helps other looping or recurrent architectures, whether it composes with reinforcement learning, and whether the shared-cache variant holds at larger scales.

## Relation to the Arsenal

This paper connects post-training with architecture-level looping and serving-level KV-cache reuse. It belongs beside the reasoning post-training papers in the training shelf and beside efficient inference work on layer reuse and attention caching. It is also relevant to teams comparing test-time compute strategies, because running a loop is an alternative to simply sampling more tokens.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.36244)
- [arXiv](https://arxiv.org/abs/2612.36244)
