---
id: weers-2026-cips
title: 'CIPS: Correct-Incorrect Prefix Score as a Baseline for RL with Verifiable Rewards'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Weers, A.'
  - 'Rueckert, D.'
  - 'Menten, M. J.'
arxiv_id: '2612.36549'
arxiv_url: https://arxiv.org/abs/2612.36549
pdf_url: https://arxiv.org/pdf/2612.36549
code_url: https://github.com/aweers/cips
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'CIPS uses likelihood of plausible incorrect answers as a control for prefix progress, improving RLVR and reaching Dr. GRPO final performance in about 25% less training time.'
key_contribution: 'Introduces Correct-Incorrect Prefix Score (CIPS), a prefix-dependent RLVR baseline contrasting correct-answer likelihood with plausible incorrect answers, requiring no learned reward model or additional rollouts.'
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
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.36549 (submitted 2026-12-22), arXiv metadata and https://github.com/aweers/cips on 2026-12-28. Abstract-level check; code link verified live, not run.'
---

## Overview

Reinforcement learning with verifiable rewards typically gives one sequence-level reward, which leaves credit assignment coarse. Prefix-level baselines based on the likelihood of the correct answer are cheaper than process reward models or Monte Carlo sampling, but that likelihood also reflects spurious context and answer syntax. CIPS addresses this by comparing the likelihood of correct answers with plausible incorrect answers from the same rollout group.

## Why it's in the Arsenal

- It adds finer credit assignment without a learned reward model or extra rollouts, which keeps training cost close to outcome-only RLVR.
- The control for plausible incorrect answers targets a specific measurement problem: prefix likelihood rising for reasons unrelated to reasoning progress.
- The paper reports both accuracy gains and a training-time comparison, making the efficiency claim concrete.

## Core Contribution

CIPS defines prefix progress as an increase in the likelihood of correct answers relative to plausible incorrect answers from the same rollout group. This contrasts correct and incorrect continuations so that context and syntax effects shared by both are subtracted. The authors show the score retains prompt-difficulty information from the group-mean baseline while distinguishing rollouts within a group and steps along a reasoning trace. CIPS replaces the group-mean baseline in a prefix-dependent policy update using the same sampled rollouts as outcome-only training.

## Key Results

Across several model scales, two model families, and multiple reasoning tasks, CIPS outperforms outcome-only training and prior dense-credit methods (2026). With essentially unchanged step time, the abstract reports that CIPS reaches the final performance of Dr. GRPO with about 25% shorter training time. The abstract does not name the benchmarks or report numerical accuracy tables, and it notes multiple model scales without listing model names or parameter counts.

## Methodology

For each prompt, the method samples a rollout group from the current policy and keeps the verifiable outcome rewards used by standard RLVR. During scoring, it computes the likelihood of correct answer candidates and of plausible incorrect answer candidates following each prefix. The difference between these likelihoods serves as a prefix-dependent baseline instead of the group mean. The authors compare against outcome-only RLVR and dense-credit methods, including Dr. GRPO, and report step-time and training-time measurements. They provide the implementation in a public repository.

## Practical Applicability

If you train reasoning models with GRPO-style RLVR and cannot afford a process reward model or extra rollouts, test CIPS as a drop-in baseline replacement. Construct the plausible incorrect answer set carefully from the same rollout group or task distribution, then compare held-out task accuracy, step time, and tokens to target performance against your current baseline. The code is available, so start with the published implementation and verify the incorrect-answer construction on your task rather than copying settings blindly.

## Limitations & Critiques

CIPS depends on how plausible incorrect answers are generated; poorly chosen negatives could make the prefix score noisy or too easy. The abstract reports aggregate results without benchmark names, numeric scores, or ablation details, so the gain may vary by task and model scale. The 25% shorter training time is relative to Dr. GRPO under the paper setup and includes unchanged step time, not necessarily lower total compute under every implementation. No independent reproduction was identified as of 2026-12-28; the official code repository was live on that date but was not run for this entry.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The official repository https://github.com/aweers/cips returned HTTP 200 on 2026-12-28 and supplies the implementation, but this review did not execute training or check the code against the paper.

## Relation to the Arsenal

CIPS joins GRPO and RLVR entries already in the Arsenal, including DeepSeekMath and reasoning-training work. It also complements process-reward and credit-assignment methods because it offers a lighter alternative when extra rollouts or a learned reward model are too expensive.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.36549)
- [arXiv](https://arxiv.org/abs/2612.36549)
- [Official Code](https://github.com/aweers/cips)
