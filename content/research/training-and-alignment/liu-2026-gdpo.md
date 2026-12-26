---
id: liu-2026-gdpo
title: 'GDPO: Group reward-Decoupled Normalization Policy Optimization for Multi-reward RL Optimization'
phase: training-and-alignment
venue: icml
year: 2026
authors:
  - 'Liu, S.'
  - 'Dong, X.'
  - 'Lu, X.'
  - 'Diao, S.'
  - 'et al.'
arxiv_id: '2601.05242'
arxiv_url: https://arxiv.org/abs/2601.05242
pdf_url: https://arxiv.org/pdf/2601.05242
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'GDPO decouples normalization of each reward in multi-reward group-relative policy optimization; simply applying GRPO collapses distinct reward combinations into identical advantages, while GDPO improves stability across tool, math and coding tasks.'
key_contribution: 'Identifies that applying GRPO unchanged to multiple rewards collapses distinct reward combinations into identical advantage values, and introduces Group reward-Decoupled Normalization Policy Optimization (GDPO), which normalizes each reward separately before aggregation.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - training
  - rlhf
  - reasoning
  - alignment
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2601.05242 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W7120177137 (292 citations; ICML 2026); Hugging Face Papers (https://huggingface.co/papers/2601.05242). Abstract/metadata check; no reproduction.'
---

## Overview

Multi-reward RL trains a language model against several signals at once, such as correctness plus format or length constraints. Recent pipelines often reuse Group Relative Policy Optimization (GRPO) by combining the rewards before group normalization. This paper shows that doing so can collapse different reward combinations into the same advantage value, reducing training-signal resolution and causing slow convergence or early failure. GDPO instead normalizes each reward independently before combining them.

## Why it's in the Arsenal

- It flags a concrete failure mode in multi-objective RLHF pipelines that reuse GRPO without checking how rewards are normalized.
- The fix is a targeted change to advantage computation, so teams can adopt it without replacing their RL stack or reward models.
- The evaluation spans tool calling, math reasoning and coding reasoning, covering both correctness and constraint adherence rather than one benchmark.

## Core Contribution

The paper contributes a diagnosis and a normalizer. The diagnosis is that group-relative normalization applied after summing or weighting multiple rewards can map distinct reward combinations to identical advantages, erasing the differences the optimizer needs. GDPO changes the order of operations: each reward is normalized separately within its group, and the normalized signals are then aggregated. The authors argue this preserves relative differences between reward components and stabilizes multi-reward training. They compare the method against a GRPO baseline on tool-calling, math and coding benchmark tasks, reporting better accuracy and constraint adherence.

## Key Results

- Applying GRPO directly in a multi-reward setting can collapse distinct rollout reward combinations into identical advantage values, reducing the training signal and in some cases causing early training failure (2026).
- GDPO decouples normalization of individual rewards so their relative differences are preserved, improving optimization accuracy and training stability compared with GRPO in the reported experiments (2026).
- Across tool calling, math reasoning and coding reasoning tasks, GDPO consistently outperformed GRPO on both correctness metrics and constraint-adherence metrics such as format and length (2026).

## Methodology

For each prompt, the method samples a group of rollouts and evaluates every reward separately. Instead of combining rewards first and normalizing the scalar total against the group, GDPO computes group-relative normalization per reward, then combines the normalized components into the final advantage. That preserves differences between rollouts with distinct reward profiles. Experiments compare GDPO and GRPO on three task families — tool calling, math reasoning and coding reasoning — and report accuracy or bug-ratio correctness metrics alongside format and length adherence.

## Practical Applicability

If you train with GRPO and more than one reward, inspect your advantage values for duplicate values across rollouts with different reward profiles; if they collapse, normalize per reward before aggregation. Keep reward scales interpretable and log each component separately so a drop in one objective is visible. Re-run your ablations after changing normalization: a setting tuned under combined-reward GRPO may need different weights when the normalization order changes.

## Limitations & Critiques

The abstract reports consistent improvements but no numeric scores, model sizes, reward weights or training budgets, so effect size is not verifiable from this entry. The study covers three task families; other multi-reward settings such as safety plus helpfulness or vision may behave differently. GDPO adds per-reward normalization and logging, and its behaviour when rewards are highly correlated or sparse is not described in the abstract. The paper is an NVIDIA technical report, and no code repository was linked on the arXiv page checked on 2026-12-26; no independent reproduction was identified. The ICML 2026 venue comes from an OpenAlex record.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page listed no code or dataset repository, so reproducing GDPO requires implementing the decoupled normalization inside an existing GRPO trainer from the paper's equations. Follow-up work may compare other multi-reward aggregation schemes; no such results are recorded here.

## Relation to the Arsenal

GDPO sits beside DeepSeekMath and GRPO, RLHF, PPO and related alignment training entries. It is directly relevant to teams combining verifiable-reward RL with style or constraint rewards, and pairs with RLVR research on what reward signals incentivize.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2601.05242)
- [arXiv](https://arxiv.org/abs/2601.05242)
