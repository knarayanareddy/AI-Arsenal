---
id: tian-2026-looptitan
title: 'LoopTitan: What Does Parameter Revisit Buy a Mixture-of-Experts?'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Tian, Z.
  - Lu, Y.
  - Wu, X.
  - Zou, N.
  - et al.
arxiv_id: '2611.34821'
arxiv_url: https://arxiv.org/abs/2611.34821
pdf_url: https://arxiv.org/pdf/2611.34821
code_url: https://github.com/datamllab/LoopTitan
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'Controlled experiments find parameter revisit in looped MoE buys almost nothing: removing revisit preserved all gains, which came from network shape, residual scale (a lower learning rate on revisited layers) and added compute.'
key_contribution: Decomposes looped-Mixture-of-Experts gains with matched non-revisit controls and proposes LoopTitan-Base, a standard MoE baseline built under Muon that matches the strongest looped recipe without revisit or residual scale.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - transformers
  - training
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

LoopTitan separates what parameter revisit itself contributes to looped Mixture-of-Experts (MoE) models from other choices bundled into looped recipes, such as network shape and residual scaling. Using matched non-revisit controls, the authors find that revisit alone buys almost nothing. They argue revisit mainly gives an MoE a different way to trade experts for depth at fixed parameters, and release a stronger standard MoE baseline plus 17 pretrained models.

## Why it's in the Arsenal

- It is a rare pre-registered, controlled decomposition of an architecture claim, useful when deciding whether a looped MoE is worth adopting over a deeper standard MoE.
- The optimizer interaction (AdamW versus Muon) matters to anyone comparing MoE recipes across training stacks, and the released models allow the controls to be re-run.

## Core Contribution

The paper first decomposes the state-of-the-art looped recipe with a non-revisit control placed last. The control keeps all the gain; most comes from network shape and the rest from residual scale. The authors prove that residual scale acts as a lower learning rate on revisited layers, helping under AdamW's uneven per-layer step sizes but disappearing under Muon, which keeps layer step sizes close. They then propose LoopTitan-Base, a standard MoE baseline that matches the strongest looped recipe under Muon without revisit or residual scale.

## Key Results

- At matched parameter, FLOP and KV-cache budgets, removing parameter revisit from the state-of-the-art looped recipe retained all of its gain; network shape and residual scale accounted for the improvement.
- Beyond matched budgets, one extra visit gained more than doubling the experts, yet a deeper standard MoE at equal parameters and compute obtained 90.2% of that gain under Muon without revisit.
- The release includes LoopTitan-Base, the control, 17 pretrained models and a public experiment record with pre-registered predictions and full exploration history.

## Methodology

The study compares looped MoE recipes with matched non-revisit controls at fixed parameters, FLOPs and KV cache, then isolates network shape and residual scale. It analyses residual scale as an effective learning-rate change on revisited layers under AdamW and Muon. It also tests adding compute through extra visits at fixed parameters against increasing expert count or depth without revisit, and reports the full exploration history as public GitHub issues with pre-registered predictions.

## Practical Applicability

If you are choosing between a looped MoE and a deeper standard MoE, this paper says to compare architecture shape, optimizer and compute allocation directly; do not attribute gains to weight reuse without a non-revisit control. Under Muon, a standard MoE baseline may match the looped recipe, which simplifies the implementation and avoids revisit-specific scheduling. Use the released models and control checkpoints to reproduce the comparison on your training stack.

## Limitations & Critiques

The study is labelled a Phase 1 technical report, and the experiments focus on specific MoE sizes and optimizers; the abstract does not give the full model scales or token counts. The finding that revisit buys almost nothing is a within-budget result, and the authors show revisit still helps when extra visits add compute without adding parameters. No independent reproduction was identified as of 2026-12-25; the GitHub repository returned HTTP 200 on that date.

## Reproductions & Follow-up Work

The GitHub repository and 17 pretrained models are linked from the arXiv record and were reachable on 2026-12-25. The experiment record is public with pre-registered predictions. No third-party reproduction was identified as of that date.

## Relation to the Arsenal

LoopTitan is an architectures and training entry that pairs with LoopMax (speculative decoding for looped Transformers) and Recurloop, while cautioning against assuming loop reuse is the cause of reported gains. It also belongs near optimizer and MoE-training material.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2611.34821)
- [arXiv](https://arxiv.org/abs/2611.34821) — abstract and submission history checked 2026-12-25.
- [Official Code](https://github.com/datamllab/LoopTitan) — linked from the arXiv record; repository reachable on 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2611.34821)
