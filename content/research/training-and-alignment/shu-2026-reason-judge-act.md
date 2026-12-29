---
id: shu-2026-reason-judge-act
title: "Safety Is Discernment, Not Refusal: Teaching Large Reasoning Models to Judge Before They Act"
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - "Shu, J."
  - "Wang, C."
  - "Ma, J."
  - "Lu, Y."
  - "et al."
arxiv_id: "2612.38635"
arxiv_url: "https://arxiv.org/abs/2612.38635"
pdf_url: "https://arxiv.org/pdf/2612.38635"
code_url: "https://github.com/JunyiShu/RJA"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "Aligned reasoning models can be safe but over-refuse; Reason-Judge-Act trains a pre-action risk judgement with symmetric rewards, improving harmful-versus-benign discernment without an inference scaffold."
key_contribution: "Introduces Reason-Judge-Act, a multi-turn reinforcement learning scaffold that inserts a risk judgement slot before acting and pairs harmful prompts with wording-matched benign counterparts, improving intent discernment while penalizing over-refusal and unsafe compliance equally."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [alignment, reasoning, training, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.38635 abs metadata and abstract (posted 2026-12-23). Comment: ICLR 2027. Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Aligned large reasoning models can reach high safety on harmful benchmarks while refusing many sensitive but benign requests. The authors report that among evaluated DeepSeek-R1-Distill checkpoints, every model above 80% safety answers under half as many such requests as its base model. They reframe safety as discernment, meaning the ability to refuse harmful requests and answer benign ones, and train it with Reason-Judge-Act (RJA), a multi-turn reinforcement learning scaffold used only during training.

## Why it's in the Arsenal

A safety score that rewards refusal can hide over-refusal that makes a model less useful. RJA matters for alignment teams because it defines a joint objective, pairs harmful prompts with wording-matched benign counterparts, and tests whether a reasoning model can judge intent before choosing to refuse or answer.

## Core Contribution

RJA inserts a judgement slot before the model acts on a request. Training pairs harmful prompts with benign counterparts matched in wording, and a symmetric outcome reward penalizes over-refusal as heavily as unsafe compliance. Selective corrective turns revise safe non-refusals of harmful requests. The scaffold is removed at inference, so the desired discernment must be learned by the model rather than enforced by an external controller.

## Key Results

- Every evaluated DeepSeek-R1-Distill checkpoint above 80% safety answers under half as many sensitive benign requests as its base model (2026).
- Across five backbones from 1.5B to 8B parameters and two model families, RJA attains the highest discernment without any inference scaffold, leading the strongest aligned baseline by 6.8 to 14.7 points (2026).
- The lead holds across three judges and two other over-refusal benchmarks, while average reasoning capability is preserved (2026).
- Ablations indicate that the judgement slot and corrective turns raise intent separability rather than only shifting the refusal threshold (2026).

## Methodology

The authors formulate RJA as multi-turn reinforcement learning over paired harmful and benign prompts matched in wording. A judgement slot before action asks the model to make a risk decision, and a symmetric outcome reward penalizes over-refusal as much as unsafe compliance. Selective corrective turns revise safe non-refusals of harmful requests during training. They evaluate five backbones from 1.5B to 8B across two families, compare against supervised and reinforcement-learning baselines, and test across three judges and two over-refusal benchmarks, with ablations on the judgement slot and corrective turns.

## Practical Applicability

If you tune a reasoning model for safety, measure harmful refusal and benign acceptance together using wording-matched pairs, and do not optimize only a refusal score. Train a pre-action judgement step with a symmetric reward so the model is penalized for over-refusing benign requests as well as for complying with harmful ones. Keep the training scaffold out of inference, then verify that gains hold across multiple judges and that general reasoning capability has not regressed.

## Limitations & Critiques

The experiments cover five backbones from 1.5B to 8B across two model families, so the effect on much larger frontier models is not established in the abstract. The method needs paired harmful and benign prompts matched in wording, which requires careful dataset construction and may not cover every domain. Evaluation relies on three judges and two over-refusal benchmarks; judge bias remains a confound despite the multi-judge check. Training uses multi-turn reinforcement learning, which has compute and stability costs not quantified here. Code, data and checkpoints are released, but no independent reproduction or production deployment was identified on 2026-12-28.

## Reproductions & Follow-up Work

The authors release code, data and checkpoints at [JunyiShu/RJA](https://github.com/JunyiShu/RJA); the repository returned HTTP 200 on 2026-12-28. No independent reproduction was identified on that date. The preprint was posted on 2026-12-23 and is accepted at ICLR 2027 according to the arXiv comment; proceedings were not checked.

## Relation to the Arsenal

This work complements safety-alignment entries such as `zhu-2025-safetyflow` and adversarial evaluation work like `wei-2023-jailbroken` and `schwinn-2026-coin-flip-safety`. It also relates to `hu-2026-saber` and `li-2026-agent-safety-benchmark-taxonomy` for structuring safety evaluation around specific failure modes instead of a single refusal score.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.38635)
- [arXiv](https://arxiv.org/abs/2612.38635)
- [Official Code and Data](https://github.com/JunyiShu/RJA)
