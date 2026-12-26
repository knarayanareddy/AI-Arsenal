---
id: diffusionvl
name: "DiffusionVL"
version_tracked: "2025-12"
artifact_type: model
category: multimodal
subcategory: open-source-models
description: "ECCV 2026 framework that translates pretrained autoregressive language and vision-language models into diffusion VLMs"
github_url: "https://github.com/hustvl/DiffusionVL"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "HUST Vision Lab"
tags: [multimodal, vision, inference, research, transformers]
maturity: experimental
cost_model: open-source
github_stars: 169
trending_score: 0
last_commit: "2026-07-08"
docs_url: null
demo_url: null
paper_url: "https://arxiv.org/abs/2512.15713"
paper_id: null
hf_url: "https://huggingface.co/collections/hustvl/diffusionvl"
phase: foundation-model
domain: [vision, language, multimodal]
relation_to_stack: [study-and-reference, fork-and-adapt, deploy-as-is]
health_signals: [actively-maintained, research-origin]
ecosystem_role:
  - "Research reference for converting autoregressive VLMs into block-decoding diffusion VLMs while reusing pretrained weights and KV cache."
best_for:
  - "You research diffusion vision-language models and want a recipe that reuses pretrained autoregressive weights instead of training a diffusion VLM from scratch."
  - "You want to compare parallel or block-wise multimodal decoding against Qwen2.5-VL-style autoregressive baselines on the same evaluation harness."
avoid_if:
  - "You need a drop-in production VLM endpoint; this is a research repository organized around installation, data preparation, training, and evaluation docs."
  - "Your serving stack requires mature quantized kernels across many engines; DiffusionVL currently targets its own training and evaluation scripts rather than a broad server ecosystem."
alternatives: [qwen3-vl, deepseek-vl, llava-onevision-2]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26 against official repo, arXiv 2512.15713 and independent scime atlas summary (https://atlas.scime.ai/paper/125802/diffusionvl-translating-any-autoregressive-models-into-diffusion-vision-language), confirming ECCV 2026 and AR-to-diffusion translation. Performance gains are author-reported; no hands-on run.'
added_date: "2026-12-26"
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

DiffusionVL is the official implementation of a method that turns pretrained autoregressive language and vision-language models into diffusion VLMs. It introduces a diffusion fine-tuning framework plus a block-decoding strategy for arbitrary-length generation with KV-cache reuse. The repository was fully open-sourced in December 2025 and accepted at ECCV 2026.

## Why it's in the Arsenal

- It tests a different multimodal decoding path without requiring a diffusion VLM to be trained from scratch; the method reuses an existing autoregressive backbone.
- The block-decoding design addresses two weaknesses of earlier diffusion VLMs: fixed generation length and poor inference efficiency.
- The small training-data requirement makes the recipe feasible for academic and small-lab reproduction, not only large compute budgets.

## Architecture

The method performs a simple paradigm shift and modality shift on a pretrained autoregressive model, then diffusion fine-tunes it into a vision-language generator. Block decoding splits output generation into blocks, enabling arbitrary-length responses and reuse of the key-value cache across blocks. The README reports that the translated models use 738K samples versus 16.5M for previous methods, less than 5% of the training data, and deliver a 2.0x inference speedup over earlier diffusion VLMs.

## Ecosystem Position

DiffusionVL overlaps with Qwen3-VL, DeepSeek-VL, and LLaVA-OneVision-2 in multimodal understanding, but it competes on decoding method rather than being a new general-purpose VLM family. Compared with those autoregressive models, it explores diffusion-style parallel decoding; compared with earlier diffusion VLMs such as LLaDA-V, it starts from stronger autoregressive weights. It builds on Qwen2.5-VL, LLaDA-V, BD3LMs, and SDAR components.

## Getting Started

```bash
git clone https://github.com/hustvl/DiffusionVL.git
cd DiffusionVL
# Follow docs/INSTALLATION.md for environment, data, and model preparation.
# Then use docs/TRAINING_EVALUATION.md and docs/INFERENCE.md.
```

The repository separates installation, training/evaluation, and inference into three documents, and the released translated weights are collected on Hugging Face. Use the inference document to load a translated checkpoint rather than trying to run a base autoregressive model with the script defaults.

## Key Use Cases

1. **Diffusion VLM research**: extend or ablate block decoding, modality shift, and diffusion fine-tuning on public checkpoints.
2. **Latency experiments**: compare block-wise diffusion decoding with autoregressive decoding under matched model weights and hardware.
3. **Low-data adaptation**: test whether an existing autoregressive VLM can be converted with a small fine-tuning set.

## Strengths

- Reuses pretrained autoregressive models instead of training a multimodal diffusion model from random initialization.
- Block decoding allows variable-length output and KV-cache reuse, which are the two prerequisites for practical diffusion VLM inference.
- The repository releases model weights translated from Qwen2.5-VL and from autoregressive language models, plus installation and evaluation docs.

## Limitations

- The 2.0x speedup and training-data reduction are paper-reported claims; no independent reproduction was identified as of 2026-12-26.
- The code is organized as a research pipeline, so data preparation, environment setup, and evaluation need more manual work than a packaged inference server.
- Only the specific base models translated by the authors are released; applying the method to a different architecture requires following the training recipe rather than swapping a checkpoint.

## Relation to the Arsenal

DiffusionVL belongs beside Qwen3-VL, DeepSeek-VL, and LLaVA-OneVision-2 in the foundation-model phase as a method-focused alternative. Use those models when you need a supported multimodal endpoint; use DiffusionVL when the research question is diffusion-style decoding or weight reuse. Its training code can feed architecture and evaluation research in the research vertical.

## Resources

- [GitHub repository](https://github.com/hustvl/DiffusionVL)
- [Paper on arXiv](https://arxiv.org/abs/2512.15713)
- [Released model collection](https://huggingface.co/collections/hustvl/diffusionvl)
- [Installation guide](https://github.com/hustvl/DiffusionVL/blob/main/docs/INSTALLATION.md)
- [Inference guide](https://github.com/hustvl/DiffusionVL/blob/main/docs/INFERENCE.md)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
