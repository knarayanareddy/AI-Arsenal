---
id: minicpm-v
name: MiniCPM-V
version_tracked: null
artifact_type: model
category: multimodal
subcategory: models
description: Efficient open vision-language model series from OpenBMB that runs strong image/video/OCR understanding on-device, including phones
github_url: https://github.com/OpenBMB/MiniCPM-o
license: Apache-2.0
primary_language: Python
org_or_maintainer: OpenBMB
tags:
  - multimodal
  - vision
  - inference
  - self-hosted
maturity: production
cost_model: open-source
github_stars: 27434
github_stars_last_30d: 1446
trending_score: 55
last_commit: '2026-12-23'
docs_url: https://github.com/OpenBMB/MiniCPM-o
demo_url: null
paper_url: https://arxiv.org/abs/2408.01800
paper_id: null
hf_url: https://huggingface.co/openbmb
model_sizes: []
benchmark_scores: []
supports_quantization: true
supported_formats:
  - gguf
api_compatible: null
phase: foundation-model
domain:
  - multimodal
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - org-backed
  - research-origin
  - actively-maintained
ecosystem_role:
  - Efficiency-focused open VLM series; the reference option when you need capable image/video/OCR understanding at a small parameter count that can run on edge devices, versus large VLMs that require server GPUs
best_for:
  - You need strong vision-language understanding (image, multi-image, video, OCR) at a small enough size to run on-device or on modest GPUs, where large VLMs are impractical
  - You want open weights with quantized/GGUF builds so you can deploy through llama.cpp/Ollama-style runtimes on constrained hardware
avoid_if:
  - You need the absolute frontier of multimodal reasoning and have server-class GPUs — a larger VLM (or a frontier hosted model) will outperform a compact model
  - Your task is pure text with no visual input — a text-only LLM is a better fit than paying for unused vision capacity
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - llama-cpp
  - ollama
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: repo moved to OpenBMB/MiniCPM-o (27,434 stars, last push 2026-12-23, Apache-2.0), covering the MiniCPM-V and o models; arXiv 2408.01800 title checked. Source-based check; no hands-on run."
added_date: '2026-07-08'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
buzz_sources:
  - source: github-trending
    url: https://github.com/OpenBMB/MiniCPM-o
    date: '2026-12-27'
    description: 27,434 stars on GitHub as of 2026-12-27 (GitHub API)
featured: false
status: active
---

## Overview

MiniCPM-V is an open vision-language model series from OpenBMB focused on efficiency: it delivers strong single-image, multi-image, video, and OCR understanding at small parameter counts, with builds designed to run on-device — including phones — via quantization and GGUF. The repository now lives at OpenBMB/MiniCPM-o, which covers the MiniCPM-V and MiniCPM-o models.

## Why it's in the Arsenal

It anchors the "capable VLM on constrained hardware" niche: teams that can't run frontier server-class multimodal models can still get solid vision understanding on edge devices or modest GPUs. It is a comparison point in the multimodal foundation-model space, not an unconditional recommendation over larger VLMs.

## Architecture

Like most modern VLMs, it pairs a vision encoder with an LLM via a projector, but the series emphasizes efficient encoding of high-resolution/multi-image/video inputs and compact backbones. Quantized and GGUF releases let it run through lightweight runtimes (llama.cpp / Ollama-style), trading some accuracy for on-device feasibility.

## Ecosystem Position

It competes with other open VLMs (Qwen-VL, InternVL, Llama-based VLMs) and, at the small end, with edge-oriented models. Its distinguishing axis is strong quality-per-parameter and genuine on-device deployment.

## Getting Started

```bash
# pull weights from Hugging Face (openbmb); run via transformers,
# or use a GGUF build through llama.cpp / Ollama for on-device inference
```

## Key Use Cases

1. **Scenario**: on-device image/OCR understanding in a mobile or embedded app
2. **Scenario**: cost-efficient VLM inference on modest GPUs for document/image pipelines
3. **Scenario where this is NOT the right fit**: frontier multimodal reasoning with ample server GPUs — a larger model wins

## Strengths

- Strong quality-per-parameter across image/video/OCR
- On-device capable (quantization + GGUF)
- Open weights, org-backed, actively maintained

## Limitations

- Compact size caps peak visual reasoning versus large VLMs and frontier hosted models — for the hardest multimodal tasks a bigger model wins
- On-device quantization (GGUF) trades some accuracy for feasibility on constrained hardware
- Multimodal serving is still heavier than text-only, so for pure-text workloads a text-only LLM is the better fit

## Relation to the Arsenal

- Compare against other open VLMs and frontier hosted models before adopting.
- Reference this project by its canonical ID `minicpm-v`.
- Benchmark on your own images/documents; VLM quality is task-specific.

## Resources

- [GitHub Repository](https://github.com/OpenBMB/MiniCPM-o)
- [Paper (arXiv)](https://arxiv.org/abs/2408.01800)
