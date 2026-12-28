---
id: wepocketmodel
name: "WePocketModel (WePM)"
version_tracked: "2026-11"
artifact_type: model
category: multimodal
subcategory: open-source-models
description: "Tencent WeChat Vision's 2B and 4B compact multimodal models combining embedding, generation, and decision in one shared backbone"
github_url: "https://github.com/Tencent/WePocketModel"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "Tencent WeChat Vision"
tags: [multimodal, vision, embeddings, reasoning, local, transformers]
maturity: beta
cost_model: open-source
github_stars: 1309
github_stars_last_30d: 3
trending_score: 30
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: "https://arxiv.org/abs/2611.27365"
paper_id: null
hf_url: "https://huggingface.co/tencent/WePocketModel1.0-4B"
model_sizes: ["2B", "4B"]
supports_quantization: true
supported_formats: ["Safetensors", "GGUF", "MLX"]
phase: foundation-model
domain: [multimodal, vision, language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Compact vision-language backbone that serves embeddings, generation, and typed decisions from one resident model instead of loading separate retrieval and vision services."
best_for:
  - "You need one local model for RAG retrieval, OCR, captioning, visual question answering, and routing or option-scoring decisions under a fixed memory budget."
  - "You deploy on-device or in-app on CPU, GPU, or Apple silicon and want 2B and 4B variants with Transformers, GGUF, and MLX paths."
avoid_if:
  - "You need top visual generation or VQA quality on its own; WePM optimizes capability breadth per resident megabyte rather than the peak score of a single task."
  - "You need video or audio input; WePM 1.0 focuses on text and images."
alternatives: [qwen3-vl, minicpm-v, bge-embeddings]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub README and arXiv:2611.27365 (1,306 stars, pushed 2026-12-25): WePM 1.0 2B/4B, GGUF/MLX, Apache-2.0. Independent: Neurohive (https://neurohive.io/en/news/wepocketmodel-tencent-on-device-multimodal-model) notes no independent evals yet and 0.03-0.58 point leads. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

WePocketModel, or WePM, is Tencent WeChat Vision's compact multimodal family with 2B and 4B variants. It is built around one shared vision-language backbone that serves three capability families: embeddings for retrieval, generation for OCR, captioning, visual question answering, and summarisation, and typed decisions for option selection, ordinal scoring, and binary judgment. Version 1.0 was open-sourced on 2026-11-23.

## Why it's in the Arsenal

- It combines retrieval, generation, and decision outputs in one resident model, reducing the need to load separate embedding, VLM, and classification services on constrained devices.
- The 2B and 4B sizes have concrete deployment paths for Transformers, GGUF CPU inference, and MLX on Apple silicon.
- Tencent publishes a technical report, a 4B model card, and a metric called Heterogeneous Capability Density that compares capability breadth against resident memory.

## Architecture

WePM uses a single vision-language backbone with two named mechanisms. MGVB (Multi-Granularity Visual Budgeting) organises visual evidence into global, regional, and fine-grained token banks under a fixed token budget, selecting regional and fine-grained tokens with text context. SEMO (Stable and Efficient Multitask Optimization) combines fixed task-loss weights with task-exposure schedules and accumulates gradients across sequential forward and backward passes to reduce activation memory. The 4B model has roughly 8.5 GiB of BF16 weights and recommends 16 GiB of VRAM.

## Ecosystem Position

WePM overlaps with Qwen3-VL and MiniCPM-V on visual understanding and with BGE embeddings on retrieval, but it bundles all three capability families into one 2B/4B checkpoint. Compared with a full-size VLM, it gives up peak single-task scores for a smaller resident footprint; compared with a pure embedding model, it also generates text and decision outputs. It is complementary to on-device assistants and local RAG pipelines.

## Getting Started

```bash
# Install the runtime for the 4B Transformers path
python -m pip install torch==2.10.0 torchvision==0.25.0
python -m pip install -r inference/requirements.txt
# Examples use tencent/WePocketModel1.0-4B by default; pass --model for another checkpoint
```

The README provides separate requirements files for GGUF and MLX paths. For 4B BF16 on an NVIDIA GPU it recommends 16 GiB VRAM; CPU FP32 uses about 17 GiB of weights and recommends 24 GiB of system RAM.

## Key Use Cases

1. **Local personal assistant**: retrieve relevant photos or notes, read an image, answer a question, and choose the next action without swapping models.
2. **On-device OCR and accessibility**: caption images, read interface text, and route interactions in apps that keep user data local.
3. **Visual RAG with decisions**: embed images and text for retrieval, then score or classify candidate answers in the same checkpoint.

## Strengths

- Three capability families in one model reduce memory pressure and integration overhead on phones and edge devices.
- The project provides 2B and 4B variants with Transformers, GGUF, and MLX runtimes, and publishes the technical report behind MGVB and SEMO.
- MGVB's explicit visual-token budget gives teams a direct control for trading image detail against compute and memory.

## Limitations

- The README reports that WePM-4B ranks first overall across its embedding, generation, and decision benchmark sets; these are author-run aggregates, not an independent benchmark.
- 4B BF16 needs a 16 GiB-VRAM GPU, and CPU FP32 is slow and memory-heavy; the 2B variant or GGUF quantization fits tighter devices.
- WePM 1.0 handles images and text only. Video and audio are outside scope, and the newer weight parser and tooling should be pinned by revision.

## Relation to the Arsenal

WePocketModel sits beside Qwen3-VL and MiniCPM-V in the foundation-model phase, and beside BGE embeddings for retrieval. Choose it when one small local model must span retrieval, generation, and decision-making; choose Qwen3-VL or MiniCPM-V when image understanding quality is the priority, and BGE when only embedding is needed.

## Resources

- [GitHub repository](https://github.com/Tencent/WePocketModel)
- [WePocketModel1.0-4B model card](https://huggingface.co/tencent/WePocketModel1.0-4B)
- [Technical report](https://arxiv.org/abs/2611.27365)
- [Licence](https://github.com/Tencent/WePocketModel/blob/main/LICENSE)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
