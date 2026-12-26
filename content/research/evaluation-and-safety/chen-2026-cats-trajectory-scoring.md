---
id: chen-2026-cats-trajectory-scoring
title: 'CATS: Evaluating Agentic LLMs Without Rollouts via Capability-Aware Trajectory Scoring'
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - Chen, W.
  - Li, T.
  - Huang, W.
  - Yin, Y.
  - et al.
arxiv_id: '2612.11019'
arxiv_url: https://arxiv.org/abs/2612.11019
pdf_url: https://arxiv.org/pdf/2612.11019
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Zero-rollout agent evaluation that scores capability-specific spans in verified teacher trajectories; it recovered the exact rollout ranking of seven instruction-tuned models, matched capability rankings at macro Spearman 0.975 and cut evaluation compute over 30x.
key_contribution: Introduces Capability-Aware Trajectory Scoring (CATS), which localises capability spans offline, projects them onto a candidate model's tokens and aggregates next-token rank signals to diagnose fine-grained agent capabilities without live rollouts.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - evaluation
  - reasoning
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Standard LLM agent evaluation relies on costly live rollouts that capture coarse-grained capability and are impractical for unadapted base models. Static trajectory scoring with next-token prediction is cheaper but struggles with fine-grained diagnosis and efficiency. CATS (Capability-Aware Trajectory Scoring) is a zero-rollout framework for capability diagnosis across both instruction-tuned and base models. It works by scoring verified teacher trajectories instead of running new agent episodes.

## Why it's in the Arsenal

- Agent evaluation is often bottlenecked by rollout cost; CATS offers a way to screen models and diagnose capabilities before full rollouts.
- It can evaluate base checkpoints as well as instruction-tuned models, which is useful for tracking capability emergence during pre-training.

## Core Contribution

CATS localises distinct capability spans offline in verified teacher trajectories, projects them onto each candidate model's tokens, and aggregates next-token rank signals to quantify each capability. For efficiency, it uses span-anchored First-k selection: it evaluates the union of each capability's earliest k evidence turns, scoring roughly one-tenth of turns while aiming to preserve diagnostic fidelity. This makes capability-level evaluation possible without invoking the model in a live environment.

## Key Results

- On multi-turn agent tasks, CATS recovered the exact rollout ranking of seven cross-family instruction-tuned models in the 2026 evaluation.
- It aligned closely across ten capabilities with a macro Spearman rho of 0.975, while cutting total evaluation compute by more than 30x.
- Across pre-training base checkpoints, it tracked capability-specific emergence and predicted downstream agentic potential, supporting pre-rollout screening.

## Methodology

The framework starts from verified teacher trajectories and labels spans associated with distinct capabilities. Candidate models are scored by next-token rank signals projected onto those spans, not by generating new rollouts. Span-anchored First-k selection keeps only the union of each capability's earliest k evidence turns to bound prefill cost. Validation compares CATS rankings with live rollout rankings across seven instruction-tuned models and examines ten capabilities and base checkpoints.

## Practical Applicability

If you need to compare many agent checkpoints or diagnose which capability changed after a training run, CATS offers a cheap pre-rollout screen. Use it as a filter before spending on full environment rollouts, and validate its rankings on your own task suite; the paper's multi-turn tasks may not cover tool-heavy or long-horizon domains where live execution reveals failures static scoring misses.

## Limitations & Critiques

CATS depends on verified teacher trajectories and capability-span labels, so its quality is bounded by that supervision and by whether the spans transfer to a different model family. The abstract reports ranking agreement and compute savings but not absolute performance or false-positive rates. No code link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code repository; reproducing the scores requires the capability-span annotations, verified trajectories and selection procedure described in the paper.

## Relation to the Arsenal

This evaluation-and-safety entry fits with agent evaluation benchmarks such as Gaia2 and Terminal-Bench, but focuses on cheap capability diagnosis rather than environment-based scoring. It is also relevant to training teams tracking capability emergence across checkpoints.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.11019)
- [arXiv](https://arxiv.org/abs/2612.11019) — abstract and submission history checked 2026-12-25.
- [alphaXiv](https://www.alphaxiv.org/abs/2612.11019) — third-party paper page; reachable 2026-12-25.
