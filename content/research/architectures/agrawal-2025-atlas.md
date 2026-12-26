---
id: agrawal-2025-atlas
title: 'Atlas: Multi-Scale Attention Improves Long Context Image Modeling'
phase: architectures
venue: arxiv-preprint
year: 2025
authors:
  - Agrawal, K. K.
  - Lian, L.
  - Liu, L.
  - Harguindeguy, N.
  - Li, B.
  - et al.
arxiv_id: '2503.12355'
arxiv_url: https://arxiv.org/abs/2503.12355
pdf_url: https://arxiv.org/pdf/2503.12355
code_url: https://github.com/yalalab/atlas
venue_url: null
practical_applicability: low
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'Atlas uses multi-scale attention with O(log N) image scales and bidirectional cross-scale communication; at 1024px on high-res ImageNet-100 it reaches 91.04% while running 4.3x faster than ConvNeXt-B.'
key_contribution: 'Defines Multi-Scale Attention (MSA) over O(log N) hierarchical image scales with bidirectional cross-scale attention, then builds the Atlas architecture and measures compute-performance gains for long-context high-resolution image classification.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - vision
  - multimodal
  - attention
  - efficiency
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: checked arXiv:2503.12355 metadata/abstract via arXiv API; abs page HTTP 200; code repo HTTP 200. Abstract and metadata checked; no training run or benchmark reproduction. Independent: OpenAlex record https://openalex.org/W6891878986 lists 9 citations; title matched."
---

## Overview

Atlas is a vision architecture built on Multi-Scale Attention (MSA) for high-resolution image modeling. Instead of running attention over all image patches at one scale, MSA builds O(log N) progressively coarser representations and uses bidirectional cross-attention to move information between scales. The paper reports classification accuracy and runtime comparisons against ConvNeXt, FasterViT, LongViT, and MambaVision at resolutions from 1024px to 4096px.

## Why it's in the Arsenal

- It is a concrete case of multi-scale attention: cross-scale attention reduces the effective context length while keeping global communication, an idea useful beyond image classification.
- The paper reports both accuracy and speed against named vision baselines at several resolutions, rather than only a single top-line accuracy number.
- It has public code and pretrained models, so the architecture can be inspected and reused; it fills the vision-architecture slot in a catalog otherwise heavy on language attention.

## Core Contribution

MSA combines two elements: multi-scale representations, which create O(log N) levels of progressively coarser image features, and bidirectional cross-scale communication, which uses cross-attention to pass information in both directions between scales. Atlas is the network built around this operator. The architecture is designed to improve the compute-performance tradeoff for long-context image modeling, where a flat patch sequence at high resolution makes global attention expensive. The public repository provides experiment code and pretrained models.

## Key Results

- At 1024px resolution on a high-resolution variant of ImageNet-100, Atlas-B reaches 91.04% accuracy, comparable to ConvNeXt-B at 91.92% while being 4.3x faster.
- Atlas is reported as 2.95x faster and 7.38% better than FasterViT, and 2.25x faster and 4.96% better than LongViT.
- Against MambaVision-S, Atlas-S reports 5%, 16%, and 32% higher accuracy at 1024px, 2048px, and 4096px respectively while obtaining similar runtimes.
- The headline comparisons come from the authors' runs on the named baselines; independent reproduction across other datasets or pretraining corpora is not part of the abstract.

## Methodology

An input image is represented at several resolutions, from fine patch grids to coarse summaries. Cross-attention propagates information bidirectionally between adjacent scales, so local fine detail can inform global representations and coarse context can guide fine features. The number of scales grows logarithmically with the number of patches, keeping the attention cost lower than applying global attention at full resolution. Atlas stacks these MSA blocks into a vision backbone, and the paper evaluates classification accuracy and runtime at 1024px, 2048px, and 4096px on a high-resolution ImageNet-100 variant.

## Practical Applicability

For teams building high-resolution vision encoders or image generation models, Atlas is a reference design for trading flat patch attention for cross-scale attention. The public code and pretrained models make it feasible to test the backbone or borrow the MSA block. For most language-model or RAG engineers, the direct applicability is low; the transferable idea is the multi-scale cross-attention pattern, which can inform long-context encoders in other modalities. Benchmark against your own resolution and batch size, since the reported speedups are architecture- and hardware-dependent.

## Limitations & Critiques

The evaluation focuses on a high-resolution ImageNet-100 variant, not standard full ImageNet-1K or detection and segmentation tasks, so the generalization of the accuracy-runtime tradeoff is not established in the abstract. Baseline numbers come from the authors' measurements, and no independent reproduction was identified as of 2026-12-26. The paper reports single accuracy values without variance or multiple seeds in the abstract, making small gaps such as 91.04% versus 91.92% hard to interpret. Multi-scale attention adds cross-scale routing and memory for multiple resolutions, so its advantage may shrink at small image sizes or on hardware with abundant memory. No vision-language or generative evaluation is reported.

## Reproductions & Follow-up Work

The official code and pretrained models are linked at https://github.com/yalalab/atlas, which returned HTTP 200 on 2026-12-26; this makes the architecture reproducible, but no independent reproduction was identified in the metadata we checked. Follow-up work may apply cross-scale attention to other long-context vision tasks or combine it with modern vision-language encoders. Related catalog entries on vision and multimodal encoders include `radford-2021-clip` and `li-2023-blip2`; they use different vision backbones and training objectives.

## Relation to the Arsenal

Atlas sits in architectures with `radford-2021-clip`, `li-2023-blip2`, and `liu-2023-llava` as a vision-backbone design rather than a multimodal alignment model. It also relates to efficiency work on sparse and linear attention, because the core question — how to avoid quadratic attention over a long sequence of image patches — is shared with language long-context research such as `yuan-2025-native-sparse-attention` and `lai-2026-minimax-sparse-attention`. Its distinguishing axis is hierarchy in space rather than sparsity in tokens.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2503.12355)
- [arXiv](https://arxiv.org/abs/2503.12355) — abstract and metadata checked 2026-12-26.
- [Official Code](https://github.com/yalalab/atlas) — repository checked 2026-12-26.
