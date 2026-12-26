---
id: xiao-2026-loom-attention
title: Rewirable Circuits in Transformers with Loom Attention
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Xiao, D.
  - Meng, Q.
  - Li, S.
  - Yuan, X.
arxiv_id: '2611.30634'
arxiv_url: https://arxiv.org/abs/2611.30634
pdf_url: https://arxiv.org/pdf/2611.30634
code_url: https://github.com/Caiyun-AI/LoomFormer
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: Loom attention lets a Transformer rewire circuits at every token by interweaving vertical attention over earlier heads with horizontal attention over tokens; LoomFormer matches Transformers trained with over 3x compute.
key_contribution: Introduces vertical attention over compressed earlier-head outputs stored in a per-token matrix memory, creating a dual-stream architecture that splits control and content between a vector stream and a matrix stream.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - transformers
  - attention
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Rewirable Circuits in Transformers with Loom Attention proposes loom attention, a mechanism that lets each head build its query, key and value by attending vertically over the outputs of earlier heads as well as horizontally over tokens. Vertical attention is implemented as normalized and gated linear attention over a per-token matrix memory that stores compressed head outputs and acts as a second residual stream. The resulting LoomFormer separates control and content information across two streams.

## Why it's in the Arsenal

- It is a concrete alternative to residual-stream modifications such as hyper-connections and MUDDFormer, with a matrix-memory mechanism rather than only extra skip paths.
- The comparison at matched training tokens and small extra FLOPs gives a useful reference for how much architecture work at fixed compute is realistic.

## Core Contribution

Loom attention dynamically rewires a Transformer's circuits at each token by making a head's vertical attention over earlier head outputs interact with its horizontal attention over tokens. The implementation stores compressed head outputs in a per-token matrix memory and uses normalized and gated linear attention to compute vertical query, key and value, creating a second residual stream. LoomFormer's dual-stream design assigns control and content to the vector and matrix streams.

## Key Results

- Across model sizes and training-token budgets in language modeling and downstream tasks, LoomFormer matched Transformers trained with over 3x compute and recent residual-stream baselines trained with about 1.7-2.8x compute.
- Trained on the same 300B tokens with only 2% extra FLOPs, LoomPythia-2.8B achieved about 1.6x the average downstream gain of mHC-Pythia-2.8B over Pythia-2.8B.
- LoomPythia-2.8B matched Pythia-12B in zero-shot comparisons or surpassed it with 5-shot examples, according to the abstract.

## Methodology

Each head computes vertical attention over outputs from earlier heads, stored as compressed vectors in a per-token matrix memory, and combines that with horizontal attention over tokens. Normalized and gated linear attention makes the vertical step efficient. The authors train LoomFormer at several sizes and token budgets, compare against Transformers and residual-stream baselines (HC/mHC, MUDDFormer, AttnRes), and report language-modeling and downstream evaluations.

## Practical Applicability

If you are experimenting with Transformer architectures at the few-billion-parameter scale, LoomFormer is a testable residual-stream variant: adding a compressed per-token memory stream costs about 2% extra FLOPs in the reported setup. Evaluate it against your own baseline with matched tokens and FLOPs, and profile the memory traffic of the matrix stream before assuming the 2% compute overhead translates to low wall-clock cost.

## Limitations & Critiques

The 2% extra FLOP figure excludes possible memory-bandwidth and kernel costs of the per-token matrix memory, and the abstract does not name every downstream task or report variance. Comparisons to Pythia-12B use zero-shot and 5-shot protocols rather than matched training compute, so they should not be read as a direct scaling-law claim. No independent reproduction was identified as of 2026-12-25; the GitHub code link returned HTTP 200, but its reproducibility was not tested here.

## Reproductions & Follow-up Work

Code is linked from the arXiv record at the Caiyun-AI LoomFormer repository, which was reachable on 2026-12-25. No third-party reproduction or follow-up evaluation was identified as of that date.

## Relation to the Arsenal

This architecture entry sits near other Transformer-efficiency work such as Recurloop and LoopTitan, and near attention-variant entries. Its matrix-memory second stream is also relevant to long-context and recurrent-memory designs.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2611.30634)
- [arXiv](https://arxiv.org/abs/2611.30634) — abstract and submission history checked 2026-12-25.
- [Official Code](https://github.com/Caiyun-AI/LoomFormer) — linked from the arXiv record; repository reachable on 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2611.30634)
