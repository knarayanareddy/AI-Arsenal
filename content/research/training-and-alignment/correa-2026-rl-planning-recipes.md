---
id: correa-2026-rl-planning-recipes
title: 'Experts, Generalists, or Distillation? Reinforcement Learning Post-Training Recipes for Planning'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Corrêa, A. B.'
  - 'Melo, L. C.'
  - 'Pereira, A. G.'
  - 'Lelis, L. H. S.'
arxiv_id: '2612.36734'
arxiv_url: https://arxiv.org/abs/2612.36734
pdf_url: https://arxiv.org/pdf/2612.36734
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'On IPC 2023 planning domains, generalist RL and multi-teacher on-policy distillation both beat domain experts; distillation is cheaper and keeps shorter reasoning, while joint RL generalizes further.'
key_contribution: 'Compares three RL post-training recipes for planning with open-weight models, covering domain experts, a joint generalist, and multi-teacher on-policy distillation, and reports that both generalist recipes beat experts on compute-normalized comparisons.'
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
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.36734 (submitted 2026-12-22) and arXiv metadata on 2026-12-28. Abstract-level check; no code link; no hands-on run.'
---

## Overview

Frontier reasoning models plan better than earlier language models, but the RL post-training recipes and data mixtures behind that improvement are rarely public. This paper compares three recipes with open-weight models on the IPC 2023 Learning Track: train a separate expert for each domain, train one generalist on multiple domains, or train domain experts and then distil them into a generalist with multi-teacher on-policy distillation. The comparison asks which recipe gives better planning capability per unit of compute and how each handles new domains.

## Why it's in the Arsenal

- It makes the expert-versus-generalist tradeoff concrete on a shared planning benchmark rather than on mixed chat evaluations.
- The multi-teacher on-policy distillation route is cheaper than training a single generalist and yields shorter reasoning traces.
- It reports compute- and update-normalized comparisons, which matter when choosing a post-training budget.

## Core Contribution

The study instantiates three recipes with Gemma 4 E4B and Ministral 3 3B Reasoning on IPC 2023 Learning Track planning domains. Expert training allocates one model per domain; generalist training mixes multiple domains in one RL run; multi-teacher on-policy distillation first trains domain experts and then distils their behaviour into a single generalist student. The authors compare planning performance across these recipes, normalize by compute and training updates, measure reasoning trace length, and test generalization to larger tasks and unseen domains.

## Key Results

Both the generalist and the distilled models outperform domain experts across all tested comparisons, including after normalization for compute and the number of training updates (2026). Between the two, multi-teacher on-policy distillation offers a low-cost way to unify existing experts while preserving shorter reasoning traces. Joint RL post-training generalizes further, especially on larger tasks and fresh unseen domains. The abstract reports no numeric planning success rates, training budgets, or per-domain breakdowns.

## Methodology

The authors train domain-expert models on individual IPC 2023 Learning Track planning domains, a joint generalist on multiple domains, and a multi-teacher on-policy distillation student that learns from the trained experts. Two open-weight models, Gemma 4 E4B and Ministral 3 3B Reasoning, serve as base models. Evaluation compares planning performance under compute and update normalization, measures the length of reasoning traces, and tests transfer to larger and unseen planning domains.

## Practical Applicability

If you already run separate expert agents for planning subdomains and want one deployable model, test multi-teacher on-policy distillation first: the reported tradeoff is lower cost and shorter reasoning traces. If generalization to fresh domains matters more than trace length, compare against a single joint RL run. Use compute-matched comparisons rather than raw scores, because the paper normalizes for both compute and training updates.

## Limitations & Critiques

This entry relies on the abstract, which gives no numeric results, domain count, training token budget, or exact compute normalization. The study covers classical IPC 2023 planning domains and two small open-weight models, so transfer to web agents, tool APIs, or long-horizon software work is unverified. Multi-teacher on-policy distillation depends on the quality and coverage of the expert pool, while joint RL needs multi-domain data in one run. No code repository was linked on the arXiv page, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. No implementation link appeared on the arXiv page. Repeating the comparison requires the IPC 2023 Learning Track environment, the two named open-weight base models, and matched compute budgets for all three recipes.

## Relation to the Arsenal

This paper connects to RL post-training, on-policy distillation, and planning-agent entries already in the Arsenal. It is useful for teams deciding between specialist models and one generalist planner.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.36734)
- [arXiv](https://arxiv.org/abs/2612.36734)
