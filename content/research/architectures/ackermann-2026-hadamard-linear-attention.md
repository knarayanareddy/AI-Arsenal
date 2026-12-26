---
id: ackermann-2026-hadamard-linear-attention
title: 'HLA: Hadamard Linear Attention'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Ackermann, H.
  - Cai, H.
  - Ghafoorian, M.
  - Habibian, A.
arxiv_id: '2602.12128'
arxiv_url: https://arxiv.org/abs/2602.12128
pdf_url: https://arxiv.org/pdf/2602.12128
code_url: null
venue_url: null
practical_applicability: low
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Moves the nonlinearity of linear attention after query-key similarity, giving a higher-degree rational approximation to softmax without tensor reshaping; tested on a large video diffusion transformer.'
key_contribution: 'Applies a Hadamard-style nonlinearity to pairwise similarities instead of separately to queries and keys, yielding a higher-degree rational softmax approximation while retaining a linear-attention computational scheme.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - attention
  - transformers
  - vision
  - efficiency
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: checked arXiv:2602.12128 metadata and abstract via arXiv API; abs page HTTP 200. Abstract and metadata checked; no full paper or hands-on test. No code repository linked in the arXiv metadata. Independent: OpenAlex record https://openalex.org/W7128800426 lists 3 citations; title matched."
---

## Overview

Hadamard Linear Attention (HLA) changes where linear attention applies its nonlinearity. Standard linear attention applies a kernel feature map separately to queries and keys before computing similarities, which limits the resulting function to a low-degree rational approximation of softmax. HLA applies the nonlinearity after pairwise similarities are computed, increasing the approximation degree while keeping a linear-time computational scheme. The paper evaluates it on a large diffusion transformer for video generation.

## Why it's in the Arsenal

- It targets a specific theoretical weakness of linear attention — the low-degree rational approximation of softmax — rather than only reporting a new training recipe.
- The method is demonstrated on a very large-token video diffusion transformer, a setting where attention cost is a dominant constraint and tensor reshaping overhead matters.
- It provides a contrasting design point to `lu-2025-regla` and `guo-2025-log-linear-attention`, which refine gated linear attention and state capacity rather than changing where the nonlinearity sits.

## Core Contribution

In standard linear attention, kernel functions are applied independently to queries and keys so that the similarity computation can be reassociated into a linear-time form. HLA instead places a Hadamard-style nonlinearity after the pairwise similarity scores, analogous to how softmax operates on the score matrix. The paper shows this produces a higher-degree rational function to approximate softmax and derives an efficient computational scheme similar to standard linear attention. The authors also state that, unlike some alternatives, the method needs no time-consuming tensor reshaping to run.

## Key Results

- HLA applies its nonlinearity after pairwise similarities and gives a higher-degree rational approximation of softmax than kernel-separable linear attention.
- The paper derives an efficient computation scheme similar to standard linear attention and reports that it avoids time-consuming tensor reshaping.
- Effectiveness is demonstrated on a large diffusion transformer model for video generation, an application with very large token counts.
- The abstract reports no benchmark scores, throughput numbers, model size, or comparison table, so the practical gain over other linear-attention layers cannot be quantified from the summary.

## Methodology

Softmax attention computes pairwise scores and then normalizes them through an exponential nonlinearity. Separable linear attention moves the nonlinearity onto queries and keys individually so the product can be reassociated, but this bounds the functional form. HLA computes pairwise similarities first and applies a Hadamard-style nonlinear map before aggregation, giving a higher-degree rational approximation. The paper derives a linear-attention-like computational order for this operation and emphasizes the absence of tensor reshaping, which matters on accelerators where layout conversions dominate. The empirical demonstration is a video diffusion transformer.

## Practical Applicability

For most teams this is a research reference rather than an imminent replacement: it matters if you are designing a linear-attention layer for token-heavy diffusion or video models and need a closer approximation to softmax without giving up linear scaling. Test it against strong sliding-window or sparse-attention baselines on your resolution and sequence lengths. If you are serving a standard language model, the paper's lack of public code and numeric results makes it a design idea to track, not a drop-in optimization.

## Limitations & Critiques

The abstract is short and reports no quantitative evaluation: there are no benchmark scores, throughput measurements, parameter counts, or comparisons against full softmax attention. The only reported application is a single video diffusion transformer, so transfer to language modeling or other modalities is untested here. No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-26. The claim of a higher-degree rational approximation is a theoretical property; it does not guarantee better downstream quality or stable training at scale. The absence of tensor reshaping is stated as a benefit but not measured in the abstract.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Follow-up work may test whether placing the nonlinearity after similarity helps language models as well as video diffusion models. Related catalog entries include `lu-2025-regla`, which refines gated linear attention components, and `guo-2025-log-linear-attention`, which increases recurrent state capacity; neither is a replication of HLA.

## Relation to the Arsenal

HLA belongs in architectures with the linear-attention line: `lu-2025-regla` and `guo-2025-log-linear-attention`. It also touches video generation, where `rombach-2022-ldm` established the latent diffusion framework that later video transformers build on, and where attention cost grows quickly with token count. Pair it with inference-efficiency entries on sparse attention and KV-cache compression when judging whether a linear-attention approximation is preferable to keeping exact attention on a subset of tokens.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2602.12128)
- [arXiv](https://arxiv.org/abs/2602.12128) — abstract and metadata checked 2026-12-26.
