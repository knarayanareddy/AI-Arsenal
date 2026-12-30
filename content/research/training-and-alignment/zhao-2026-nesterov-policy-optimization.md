---
id: zhao-2026-nesterov-policy-optimization
title: 'Nesterov Policy Optimization'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Zhao, Y.'
  - 'Jiang, L.'
  - 'Jia, Y.'
  - 'Wu, X.'
  - 'et al.'
arxiv_id: '2612.41057'
arxiv_url: https://arxiv.org/abs/2612.41057
pdf_url: https://arxiv.org/pdf/2612.41057
code_url: https://github.com/callsys/NPO
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'NPO uses a Nesterov-updated anchor policy to stabilize off-policy RLVR under stale rollouts and FP4 training, preventing accuracy collapse and preserving general-text perplexity.'
key_contribution: 'Introduces Nesterov Policy Optimization, a ratio-free policy mirror descent method with a slow-averaged, lookahead anchor policy that stabilizes asynchronous RLVR and agentic RL.'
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
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.41057 (submitted 2026-12-24), arXiv metadata and https://github.com/callsys/NPO on 2026-12-28. Abstract-level check; code link verified live, not run.'
---

## Overview

Real off-policy RL for language models involves asynchronous rollouts, stale policies, and mismatch between training and inference engines. In this regime, GRPO and score-centering variants can become unstable: task accuracy collapses while perplexity on general pre-training text drifts. Nesterov Policy Optimization is derived from policy mirror descent with a moving anchor policy designed to damp short-term drift without freezing learning.

## Why it's in the Arsenal

- It targets the asynchronous and quantized training setups that practitioners actually run, rather than assuming fresh on-policy rollouts.
- The evaluation tracks both task accuracy and general-text perplexity, which exposes capability erosion that accuracy alone misses.
- It is a ratio-free mirror-descent objective, avoiding importance-ratio instability from stale rollouts.

## Core Contribution

NPO uses an anchor policy built from slow parameter averaging plus a Nesterov-style lookahead toward the current policy. The objective is a ratio-free policy mirror descent update regularized toward that moving anchor. Slow averaging damps short-term drift, while lookahead lets the anchor follow genuine progress instead of staying pinned to an old checkpoint. This combination is designed to stabilize learning from stale and mismatched rollouts while keeping the policy near its general capability.

## Key Results

Across reasoning and multi-environment agentic RL benchmarks under FP4 asynchronous training, NPO prevents collapse, improves task accuracy over strong off-policy baselines, and keeps general-text perplexity close to the baseline model (2026). The abstract does not name the benchmarks, model sizes, or provide numerical accuracy and perplexity tables, so the size of the improvement cannot be quantified from this entry. The paper links an official implementation repository.

## Methodology

The authors start from policy mirror descent and replace a fixed reference with a Nesterov-updated anchor. The anchor combines slow parameter averaging with a lookahead term that tracks the current policy. Optimization regularizes updates toward this moving anchor through a ratio-free objective, which avoids importance-ratio corrections that become unstable when rollout and training policies diverge. Experiments run FP4 asynchronous RL on reasoning tasks and multi-environment agentic tasks, comparing against GRPO and score-centering variants on task accuracy and general-text perplexity.

## Practical Applicability

If your asynchronous RL pipeline shows accuracy collapse or rising general-text perplexity when rollouts lag, test a moving anchor as a stabilizer instead of simply lowering the learning rate. Keep both task benchmarks and a general-text perplexity probe in the training dashboard, because the paper optimizes that tradeoff explicitly. The implementation is available, but the ratio-free mirror-descent update must be integrated into your trainer and validated with your rollout lag and quantization setup.

## Limitations & Critiques

This entry relies on the abstract, which gives no numeric results, model sizes, task names, or training cost; the reported stability must be measured in your own regime. FP4 asynchronous training introduces hardware and kernel constraints that are not universal, and the interaction between anchor averaging and lookahead hyperparameters is not described in the abstract. General-text perplexity is a coarse proxy for capability retention and does not cover every downstream skill. No independent reproduction was identified as of 2026-12-28; the official NPO repository was live on that date but was not exercised.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The authors provide https://github.com/callsys/NPO, which returned HTTP 200 on 2026-12-28, but this review did not run the trainer or verify the reported FP4 experiments.

## Relation to the Arsenal

NPO connects to GRPO, PPO, and RLHF entries already in the Arsenal, with an emphasis on asynchronous serving and general-capability retention. It is a relevant reference for teams whose RL loop spans separate rollout and training engines.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.41057)
- [arXiv](https://arxiv.org/abs/2612.41057)
- [Official Code](https://github.com/callsys/NPO)
