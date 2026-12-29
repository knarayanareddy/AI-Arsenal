---
id: jia-2026-isothermal-policy-gradients
title: 'Isothermal Policy Gradients: Eliminating Cross-Task Mode-Sharpening Collapse in Continual LLM Self-Improvement'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Jia, Z.'
  - 'Liang, H.'
  - 'Zhang, C.'
arxiv_id: '2612.34288'
arxiv_url: https://arxiv.org/abs/2612.34288
pdf_url: https://arxiv.org/pdf/2612.34288
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'L-IPG projects each layer RLVR gradient orthogonally to the entropy gradient, preserving exploration and improving sequential Pass@1 over GRPO on Qwen and Llama models.'
key_contribution: 'Finds that fixed-prefix token-entropy gradients align across reasoning tasks and derives Layer-Wise Isothermal Policy Gradients (L-IPG), a replay-free and reference-free projection that reduces forgetting in continual RLVR.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - rlhf
  - reasoning
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.34288 (submitted 2026-12-21) and arXiv metadata on 2026-12-28. Abstract-level check; one training seed per configuration; no code link; no hands-on run.'
---

## Overview

Training a language model with reinforcement learning with verifiable rewards on one task and then another can erase earlier skills and shrink exploration. This paper studies the gradient geometry behind that failure across four models and finds that token-level entropy gradients point in similar directions across domains. It turns that observation into Layer-Wise Isothermal Policy Gradients, a modification that projects the policy gradient so it does not sharply reduce conditional entropy.

## Why it's in the Arsenal

- It explains cross-task forgetting through entropy-gradient alignment instead of only measuring final benchmark scores.
- L-IPG needs neither replay data nor a reference policy, which removes two common costs in continual RLVR.
- The evaluation includes an unseen coding probe, making exploration loss visible beyond the three training tasks.

## Core Contribution

The paper measures fixed-prefix token-level entropy gradients on arithmetic search, grade-school math, science question answering, and Python coding. Their cosine similarity is higher in late transformer layers than in early layers and reaches 0.668 in the final RMSNorm of Qwen2.5-1.5B. The authors relate this alignment to radial logit scaling and derive a first-order cross-task entropy spillover law. L-IPG projects the policy gradient within each layer onto the subspace orthogonal to the entropy gradient, which preserves conditional entropy to first order and keeps a descent direction whenever the projected gradient is nonzero.

## Key Results

L-IPG trains sequentially on Countdown-3, GSM8K, and ARC-Challenge and evaluates MBPP as an unseen coding probe across four models from the Qwen2.5 and Llama-3.2 families with 1.5B to 7B parameters (2026). Compared with GRPO, final mean Pass@1 across the three training tasks improves by 9.44 percentage points on Qwen2.5-1.5B (95% CI [7.19, 11.75]), 9.77 on Qwen2.5-3B ([7.03, 12.50]), and 5.24 on Llama-3.2-3B ([3.29, 7.26]); gains over KL-regularized GRPO are 6.09 to 8.46 points. The confidence intervals use a paired bootstrap over evaluation prompts with one training seed per configuration.

## Methodology

The authors first probe entropy gradients under fixed prefixes across four task domains and compare layer-wise cosine similarity. They analyze how radial scaling of logits affects entropy, derive the first-order spillover relation, then define L-IPG: at each layer, subtract from the policy gradient its component along the entropy gradient. The method uses only the current gradient and needs no replay buffer or frozen reference model. They evaluate it in a sequential RLVR curriculum with an unseen coding benchmark and compare against GRPO and KL-regularized GRPO.

## Practical Applicability

If you run sequential RLVR on multiple reasoning domains and observe earlier-task regression or shrinking output diversity, test an entropy-orthogonal projection instead of adding a reference policy or replay data. Monitor both mean Pass@1 across earlier tasks and an unseen coding probe, because the reported gains are multi-task retention measurements. The projection is not a library that ships with the paper, so budget time to implement layer-wise gradient surgery in your RL trainer and check that it does not erase task-relevant descent.

## Limitations & Critiques

The results use one training seed per configuration, so run-to-run variance is not captured even though evaluation intervals are reported. Models range from 1.5B to 7B parameters on mostly small reasoning and science benchmarks, leaving frontier-scale and open-ended agentic tasks unexplored. The theory is first-order and assumes the entropy gradient direction is stable enough to project against; strong alignment could shrink the useful task gradient. The abstract does not report wall-clock or memory overhead from per-layer projections. No code link appeared on the arXiv page, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28 and no repository was linked on the arXiv page. Reproducing L-IPG means implementing layer-wise entropy-gradient projection inside an RLVR trainer, repeating the Countdown-3, GSM8K, and ARC-Challenge sequence, and testing MBPP retention across multiple seeds.

## Relation to the Arsenal

L-IPG extends the post-training forgetting thread already represented by RLVR and continual fine-tuning entries. It is relevant to teams that run multi-stage reasoning RL and want to preserve exploration without a replay corpus.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.34288)
- [arXiv](https://arxiv.org/abs/2612.34288)
