---
id: teoh-2026-soft-mtp
title: Multi-Token Prediction Done Right
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Teoh, J.
arxiv_id: '2610.38331'
arxiv_url: https://arxiv.org/abs/2610.38331
pdf_url: https://arxiv.org/pdf/2610.38331
code_url: https://github.com/JaydenTeoh/Soft-MTP
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: Shows standard Multi-Token Prediction gradients contain a noisy residual that interferes with NTP; Soft-MTP isolates the KL self-distillation term via a gradient-recovery trick, adds no parameters and improves NTP perplexity and speculative decoding from 167M to 1.2B.
key_contribution: Decomposes the MTP cross-entropy gradient into a KL self-distillation term and a low-SNR residual, then recovers the KL gradient exactly using a straight-through combination of shared-head cross-entropy gradients without vocabulary-sized logit matrices.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - inference
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Multi-Token Prediction (MTP) is increasingly used in language-model pretraining because it improves downstream quality and can speed inference through speculative decoding. Multi-Token Prediction Done Right identifies a flaw in standard MTP training: the MTP cross-entropy gradient contains a residual component that interferes with both next-token and multi-token learning, and the interference grows with scale. The paper introduces Soft-MTP to remove that residual.

## Why it's in the Arsenal

- MTP is already used in production-oriented pretraining recipes, and the proposed fix is a one-line code change with no new parameters.
- The gradient decomposition explains both why standard MTP works for speculative decoding and where its noisy training signal comes from, which is useful beyond this specific implementation.

## Core Contribution

The paper decomposes the MTP cross-entropy gradient exactly into two parts: a KL self-distillation term that pulls each MTP head toward the model's own next-token distribution and helps speculative decoding, and a low-signal-to-noise residual that can bury that useful signal. It introduces the KL gradient-recovery trick, which combines existing NTP and MTP cross-entropy gradients through straight-through gradient routing when the distributions share a linear output head. Unlike direct KL minimisation, the trick needs no vocabulary-sized logit matrices and works with fused cross-entropy kernels.

## Key Results

- From 167M to 1.2B parameters, Soft-MTP improved over standard MTP with lower NTP perplexity, faster speculative decoding and higher zero-shot accuracy at every scale.
- It achieved lower MTP perplexity from 689M onward and stronger math and code reasoning after fine-tuning at 1.2B.
- Soft-MTP matched or exceeded direct KL divergence minimisation on most metrics, adds no parameters and incurs no measurable overhead according to the paper.

## Methodology

The analysis decomposes the MTP cross-entropy gradient into a KL self-distillation component and a residual. Soft-MTP routes gradients so only the KL self-distillation signal is backpropagated, reusing the existing NTP and MTP cross-entropy computations through a shared linear output head. Experiments train models from 167M to 1.2B parameters, comparing NTP and MTP perplexity, speculative-decoding speed, zero-shot accuracy and post-fine-tuning math/code reasoning against standard MTP and direct KL minimisation.

## Practical Applicability

If your pretraining stack already uses MTP, Soft-MTP is worth testing as a low-risk change: it reuses existing cross-entropy computations and adds no parameters. Check both pretraining metrics and speculative-decoding acceptance on your model sizes, because the reported gains start at small scale and extend to 1.2B, while larger-scale behavior is not established in the abstract.

## Limitations & Critiques

The experiments top out at 1.2B parameters and the paper is a single-author preprint, so transfer to frontier-scale training and different MTP head designs is not demonstrated. The abstract does not report training-compute or wall-clock overhead beyond saying there is none measurable. No independent reproduction was identified as of 2026-12-25; the GitHub repository returned HTTP 200 on that date.

## Reproductions & Follow-up Work

Code is linked from the arXiv record at JaydenTeoh/Soft-MTP, which was reachable on 2026-12-25. No third-party reproduction was identified as of that date.

## Relation to the Arsenal

Soft-MTP connects training-and-alignment and inference-and-efficiency work: it changes pretraining to improve next-token quality and speculative decoding. It is relevant to teams using MTP-style objectives and to inference stacks that rely on MTP draft heads.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.38331)
- [arXiv](https://arxiv.org/abs/2610.38331) — abstract and submission history checked 2026-12-25.
- [Official Code](https://github.com/JaydenTeoh/Soft-MTP) — linked from the arXiv record; repository reachable on 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2610.38331)
