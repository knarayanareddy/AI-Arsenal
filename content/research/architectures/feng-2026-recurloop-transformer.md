---
id: feng-2026-recurloop-transformer
title: 'Recurloop Transformer: Superposition Across Depth and Tokens'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Feng, W.
  - Shen, Y.
  - Liu, H.
  - Sun, J.
  - et al.
arxiv_id: '2612.03907'
arxiv_url: https://arxiv.org/abs/2612.03907
pdf_url: https://arxiv.org/pdf/2612.03907
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Combines vertical depth loops and horizontal cross-token loops with gated RMS-rescaled feedback and two-stream multiplexing; at matched tokens and FLOPs it reports up to 2.39x FLOP efficiency and 1.64x-1.85x H100 training speedups.
key_contribution: Unifies depth looping and cross-token looping in one Transformer while resolving the representation conflict between token identity and carried history through gated RMS-rescaled feedback, asymmetric two-stream multiplexing and a periodic multi-pass schedule.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - transformers
  - efficiency
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Recurloop Transformer asks how far efficiency can be pushed at a fixed parameter count by reusing weights for multiple computation steps. It combines two loops: vertical depth loops that iterate shared layers within a token, and horizontal cross-token loops that pass each position's final state to the next token. The paper reports that naive single-stream composition creates a representational conflict between token identity and carried history, and builds a two-stream design to fix it.

## Why it's in the Arsenal

- It is a clean controlled study of weight reuse across depth and tokens, with matched-token and matched-FLOP comparisons rather than only parameter-count claims.
- The architectural fixes (separate token pathway, gated feedback, periodic multi-pass schedule) are concrete ingredients that other efficient-Transformer projects can test.

## Core Contribution

The paper introduces the Recurloop Transformer, which combines gated RMS-rescaled feedback, asymmetric two-stream multiplexing and a periodic multi-pass schedule. Keeping an unperturbed token pathway separate from carried history lets the model fuse current-token information with looped state more cleanly than a single stream. The authors support the design with ablations and mechanistic analysis, then evaluate scaling from 113M to 1.3B parameters and report an inference schedule using full-prefix decoding with Parallel KV caching.

## Key Results

- Across 113M-1.3B parameters, Recurloop outperformed standard and looped baselines at every scale under matched tokens and FLOPs, reporting up to 2.39x FLOP efficiency (2.0x without data repetition) and 1.64x-1.85x H100 wall-clock training speedups.
- At 1.3B, it surpassed Qwen3.5-2B-Base on the ten-task mean and all four math and coding benchmarks, and showed stronger entity tracking and scratchpad-free code execution.
- Full-prefix decoding with Parallel KV caching aligned inference with training and added 7.6 points at 1.3B while retaining 87%-93% of single-pass decode speed.

## Methodology

The architecture applies vertical loops over shared layers inside each token and horizontal loops that feed a position's final state into the next token. Ablations and mechanistic analysis identify conflict between token identity and carried history in naive single-stream composition. Recurloop adds gated RMS-rescaled feedback, asymmetric two-stream multiplexing and a periodic multi-pass schedule, preserves an unperturbed token pathway, and evaluates scales from 113M to 1.3B under matched training budgets; inference uses full-prefix decoding with Parallel KV caching.

## Practical Applicability

If you are exploring efficient pre-training at fixed parameter budgets, this paper offers a concrete two-stream looping design and a matched-FLOP evaluation protocol to copy. The inference result also matters for serving: the Parallel KV caching schedule recovers most of the speed of single-pass decoding, so any adoption should measure decode throughput on the target hardware rather than FLOP counts alone.

## Limitations & Critiques

The abstract reports relative efficiency and selected benchmark comparisons but not absolute task scores, training-token totals or wall-clock costs for inference variants. Looped architectures can be sensitive to training schedule and caching implementation, and the custom Parallel KV cache is an additional serving dependency. The abstract says models, data and code are released, but the arXiv metadata checked on 2026-12-25 contained no code URL; no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The abstract states that all models, data and code are released, but no repository link was present in the arXiv metadata; check the paper's release section before planning a replication.

## Relation to the Arsenal

This entry belongs in architectures alongside attention and Mixture-of-Experts efficiency work. It connects to the looped-MoE debate in LoopTitan and the sparse-attention co-design papers, since all of them ask whether architectural reuse or sparsity actually produces speedups at matched budgets.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.03907)
- [arXiv](https://arxiv.org/abs/2612.03907) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.03907)
