---
id: li-2026-gaipo
title: 'Group Advantage-Invariance Policy Optimization'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Li, H.'
  - 'Lv, T.'
  - 'He, X.'
  - 'Zhang, Z.'
  - 'et al.'
arxiv_id: '2612.40728'
arxiv_url: https://arxiv.org/abs/2612.40728
pdf_url: https://arxiv.org/pdf/2612.40728
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'GAIPO makes the discrete verifier set the update sign while a continuous preference reward scales advantage magnitude, preventing preference signals from suppressing verifier learning.'
key_contribution: 'Identifies rollout-level sign inversions when combining verifier and preference rewards and introduces Group Advantage-Invariance Policy Optimization (GAIPO) to preserve the verifier sign while using preference scores for magnitude.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - rlhf
  - alignment
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.40728 (submitted 2026-12-24) and arXiv metadata on 2026-12-28. Abstract-level check; no code link; no hands-on run.'
---

## Overview

Post-training models for verifiable tasks and conversational quality usually mixes two reward sources: a discrete verifier for correctness and a continuous preference reward model for user experience. Symmetric aggregation can let the preference signal interfere with the verifier signal. This paper identifies rollout-level sign inversions even after independent reward normalization, shows that they intensify as pass rates rise, and introduces GAIPO to give the verifier control of the update sign.

## Why it's in the Arsenal

- It names a concrete failure of multi-reward RLVR: as verifier advantages shrink, a normalized preference reward can flip the direction of an update.
- The hierarchy separates correctness from style instead of blending both into one scalar with fixed weights.
- The evaluation reports both verifiable accuracy and pairwise preference win rates, matching the two objectives being combined.

## Core Contribution

GAIPO is a hierarchical credit-assignment rule. The primary discrete verifier determines whether an update is positive or negative, while the continuous preference reward scales the advantage magnitude without reversing the sign. The authors analyze direct reward summation and independently normalized rewards, showing variance imbalance and rollout-level sign inversions. They instantiate GAIPO in coupled additive, decoupled, and soft bounded forms on GLM-4.5-Air and Qwen3-32B across five controlled instruction-following benchmarks. The reported results show consistent gains over symmetric reward aggregation baselines on both verifiable accuracy and pairwise UX win rate.

## Key Results

Across the five instruction-following benchmarks, GAIPO eliminates the verifier suppression seen in the compared baselines and consistently improves both verifiable accuracy and pairwise UX win rates (2026). The experiments cover GLM-4.5-Air and Qwen3-32B and three GAIPO instantiations: coupled additive, decoupled, and soft bounded settings. The abstract reports consistent direction of improvement but no numeric scores, reward model identity, or dataset sizes; the arXiv comment labels the paper a preprint technical report.

## Methodology

The paper first analyzes advantage aggregation for mixed rewards. Direct summation suffers variance imbalance, while independent normalization can still invert the sign of a rollout advantage as rising pass rates shrink positive verifier advantages. GAIPO instead uses the verifier reward to determine the update sign and the preference reward to modulate magnitude. The three instantiations vary how tightly the two advantages are coupled: additive coupling, decoupled scaling, and a soft bounded form. Training compares against symmetric reward aggregation on two model families and five instruction-following suites.

## Practical Applicability

If you train with both a correctness verifier and a preference or style reward, check for sign flips in rollouts where verifier advantage is small. GAIPO is a practical design pattern for keeping correctness in control while still using continuous UX feedback. Implement the sign rule in the advantage computation, log the fraction of rollouts where sign differs from a symmetric baseline, and evaluate pairwise UX win rate separately from task accuracy so one cannot hide regression in the other.

## Limitations & Critiques

The abstract gives no numeric results, reward-model details, data mixtures, or training cost, so the magnitude of the reported gain cannot be judged here. Only two model families and five instruction-following benchmarks are named, which leaves coding, math reasoning, tool use, and long-horizon agents outside the reported scope. A preference reward model introduces its own biases and can drift; controlling sign does not remove magnitude miscalibration. The three GAIPO variants may interact differently with group size and pass-rate schedules. No code was linked and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28, and no code repository was linked from the arXiv page. Reproducing GAIPO requires implementing the sign-preserving advantage rule in a multi-reward RLVR trainer, recreating the verifier-plus-preference setup, and comparing against both summation and normalized aggregation.

## Relation to the Arsenal

This paper extends GRPO-based RLVR and preference optimization by addressing what happens when both signals are active. It connects directly to DPO and RLHF entries in the Arsenal, where preference quality and capability retention are already central concerns.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40728)
- [arXiv](https://arxiv.org/abs/2612.40728)
