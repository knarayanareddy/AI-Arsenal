---
id: sensenova-loop
name: "SenseNova-Loop-9B"
version_tracked: "2026-11"
artifact_type: model
category: llms
subcategory: open-source-models
description: "SenseTime's 9B looped multimodal decoder that reuses middle layers, expands 32 layers to 56 executions, and supports 512K context"
github_url: "https://github.com/OpenSenseNova/SenseNova-Loop"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "SenseTime / OpenSenseNova"
tags: [llm, multimodal, vision, reasoning, efficiency, transformers]
maturity: beta
cost_model: open-source
github_stars: 376
github_stars_last_30d: 1
trending_score: 28
last_commit: "2026-12-02"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/sensenova/SenseNova-Loop-9B"
model_sizes: ["SenseNova-Loop-9B (14.6B inference-equivalent)"]
supports_quantization: true
supported_formats: ["Safetensors", "AWQ", "GGUF"]
phase: foundation-model
domain: [language, vision, multimodal, reasoning]
relation_to_stack: [deploy-as-is, study-and-reference]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Looped multimodal model that increases effective depth without adding parameters and targets 256K-512K context on a single GPU."
best_for:
  - "You want stronger reasoning and agent performance from a 9B-class multimodal model without paying for a larger checkpoint, using weight-shared looped layers and 512K context."
  - "You need 256K-context multimodal inference around 15 GiB of GPU memory with the official AWQ build and can pin a custom model implementation."
avoid_if:
  - "You need a standard architecture that runs unchanged in every inference engine; the loop range, passes, and mHC routing parameters must be preserved by the runtime."
  - "You need mature third-party support and independent benchmarks; this release is new, and its 9B scale trails larger Qwen4 or Kimi models on harder tasks."
alternatives: [qwen3-vl, qwen-2-5, minicpm-v]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub and API (375 stars, pushed 2026-12-02, Apache-2.0): 9B, 32 layers looped to 56, 512K context. Independent: InferenceKey tested on an RTX 4000 Ada (https://inferencekey.com/research/sensenova-loop-9b-looped-one-gpu): fits 20 GB, 2-3 tok/s, correct short answers. No hands-on run here."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

SenseNova-Loop-9B is SenseTime's compact multimodal language model built around looped computation. It repeatedly runs shared middle layers so that 32 physical decoder layers produce 56 effective layer executions, increasing depth without increasing parameter count. The model accepts text and images, generates text, supports a 512K-token context, and ships an official AWQ 4-bit build alongside BF16 and GGUF weights.

## Why it's in the Arsenal

- Looped computation is a different efficiency lever from sparsity or quantization: it spends more compute per token while holding parameter count near 9B, which is attractive for reasoning-heavy tasks.
- The release is multimodal and long-context, with text and image input, 512K context, and a quoted ~15 GiB requirement for 256K inference using 4-bit weights and an 8-bit KV cache.
- SenseTime publishes the architecture code, AWQ and GGUF quantizations, and integration PRs for vLLM and SGLang, so the model can be tried in common serving stacks.

## Architecture

SenseNova-Loop-9B uses a 32-layer multimodal decoder with two-stream manifold-constrained hyper-connections (mHC) and a looped block. By default the model executes two loops, and the loop range, pass count, and mHC routing parameters are stored in the checkpoint; the README estimates about 14.6B inference-equivalent parameters from a 9B physical footprint. It uses hybrid attention and a custom `sensenova_loop` architecture, and context length extends to 512K tokens with text, images, code, and tool-use trajectories in training.

## Ecosystem Position

SenseNova-Loop-9B overlaps with Qwen3-VL and Qwen2.5 on multimodal reasoning, and with MiniCPM-V on the compact vision-language tier. Compared with a dense 9B model, it spends more layer passes per token rather than more parameters; compared with Qwen3-VL or Qwen4, it offers a smaller memory footprint but less scale. It is complementary to custom vLLM and SGLang branches rather than a drop-in checkpoint for stock engines.

## Getting Started

```bash
python -m pip install "transformers==5.18.0" accelerate safetensors
# Load sensenova/SenseNova-Loop-9B from Hugging Face with the repository's example code.
# For serving, apply the linked vLLM or SGLang PR that adds sensenova_loop support.
```

The repository recommends a CUDA-compatible PyTorch build, warns that the model directory must include the custom model code and all weight shards, and links an AWQ 4-bit model plus an MTP draft for speculative decoding. GGUF conversions are also listed.

## Key Use Cases

1. **Single-GPU multimodal agents**: run a 9B-class model with image input and long context on one GPU for local assistants or tool-using workflows.
2. **Long-document and visual data analysis**: use the 512K context window for codebases, reports, and image collections that do not fit smaller windows.
3. **Looped-architecture research**: compare deeper loop counts and mHC variants against conventional depth and mixture-of-experts scaling.

## Strengths

- Roughly 15 GiB of GPU memory for 256K-context multimodal inference with 4-bit weights and an 8-bit KV cache, according to SenseTime.
- Official AWQ and GGUF releases make the model usable in memory-constrained environments without third-party quantisation.
- The README reports large gains over the Preview on agentic tasks, including GAIA rising from 37.86 to 69.90 and Terminal-Bench 2.1 from 40.45 to 59.55.

## Limitations

- The model needs a custom implementation: vLLM PR #64832 and SGLang PR #47281 add `sensenova_loop`, so stock releases may fail to load it.
- Benchmark figures, including comparisons with Qwen3.8-27B, are project-reported and the model is recent; no independent reproduction was identified as of 2026-12-26.
- The architecture stores loop and routing parameters that a compatible runtime must preserve; changing loop counts without retraining can degrade output.

## Relation to the Arsenal

SenseNova-Loop-9B sits beside Qwen3-VL, Qwen2.5, and MiniCPM-V in the foundation-model phase. Choose it when single-GPU memory and a 512K multimodal context matter more than ecosystem maturity; choose Qwen3-VL for broader tooling, Qwen4 for stronger serving support at larger scale, and MiniCPM-V for smaller vision-language deployments.

## Resources

- [GitHub repository](https://github.com/OpenSenseNova/SenseNova-Loop)
- [SenseNova-Loop-9B weights](https://huggingface.co/sensenova/SenseNova-Loop-9B)
- [AWQ 4-bit build](https://huggingface.co/sensenova/SenseNova-Loop-9B-AWQ)
- [GGUF build](https://huggingface.co/sensenova/SenseNova-Loop-9B-GGUF)
- [SenseTime release note](https://www.sensetime.com/en/news/sensenova-loop-9b-release-20261118-1435)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
