---
id: hipengine
name: "hipEngine"
version_tracked: "v0.13.0"
artifact_type: library
category: llms
subcategory: inference-engines
description: "ROCm-native local inference engine for AMD Radeon GPUs with custom HIP kernels, continuous batching and OpenAI-compatible serving"
github_url: "https://github.com/shisa-ai/hipEngine"
license: "AGPL-3.0"
primary_language: "Python"
org_or_maintainer: "Shisa AI"
tags: [llm, inference, local, self-hosted, efficiency]
maturity: beta
cost_model: open-source
github_stars: 106
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://github.com/shisa-ai/hipEngine/blob/main/docs/API.md"
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language, multimodal]
relation_to_stack: [deploy-as-is, study-and-reference]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "A ROCm-native, PyTorch-free local inference engine tuned for AMD RDNA3 and Strix Halo GPUs, with custom HIP kernels and an OpenAI-compatible server."
best_for:
  - "You have an AMD Radeon Pro W7900, RX 7900 XTX, or Strix Halo Radeon 8060S and want a local engine with custom HIP kernels and no PyTorch runtime."
  - "You need an OpenAI-compatible server with continuous batching, radix prefix caching, tool calling, and structured-output validation for AMD local agents."
  - "You are testing Qwen4, Hy4.1 Flash, Muse Glimmer 1.5, Gemma 4, or ParoQuant checkpoints on RDNA3/RDNA3.5 hardware."
avoid_if:
  - "You need multi-GPU inference; hipEngine uses one GPU per process and has not implemented multi-GPU serving."
  - "Your organisation cannot accept AGPL-3.0-or-later obligations for a network-facing server or model-serving product."
  - "You run NVIDIA or Intel hardware; the tested and automatically detected backends are gfx1100 and gfx1151 Radeon GPUs, with a narrow NVIDIA Blackwell path for Maple only."
upstream_dependencies: []
downstream_consumers: []
alternatives: [vllm, llama-cpp]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README and metadata (106 stars; v0.13.0 release tag 2026-12-27; pushed 2026-12-28; AGPL-3.0; Python) and v0.13.0 release notes. Performance numbers are author-run on Radeon 8060S and W7900; one GPU per process; no local run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

hipEngine is a ROCm-native local inference engine from Shisa AI for AMD Radeon GPUs, with a small Python host, custom HIP kernels, and no PyTorch runtime dependency. It targets RDNA 3 gfx1100 cards such as the Radeon Pro W7900 and RX 7900 XTX, and RDNA 3.5 gfx1151 Strix Halo systems with Radeon 8060S graphics. The v0.13.0 release, tagged on 2026-12-27 with release notes dated 2026-12-28, completes an engine refactor and adds support for Hy4.1 Flash and NemoChonk models on AMD hardware, plus 256K context for Qwen4-35B-A3B on 24 GB cards.

## Why it's in the Arsenal

AMD Radeon users often rely on NVIDIA-first engines or CPU-focused GGUF runtimes. hipEngine fills that gap with HIP kernels written from scratch for RDNA 3 and Strix Halo instead of a CUDA port, while keeping an OpenAI-compatible server, continuous batching, and agent-friendly features such as tool calling and structured-output validation. It is also a useful case study in building a lightweight serving stack without PyTorch and in running long-context models on 24 GB unified-memory systems. The release had 106 stars and an active push on 2026-12-28, making it a timely entry for AMD local serving.

## Architecture

The engine pairs a Python process with custom HIP kernels that handle torch-free model loading, generation, and OpenAI-compatible serving. It implements continuous batching, a shared KV pool, and radix prefix caching aligned to 256-token prefixes; multi-turn conversations reuse KV pages and hybrid state from repeated prefixes. Supported formats include BF16 safetensors, GGUF, ParoQuant W4, and compact DMS checkpoints, with model-specific kernels for Qwen3.5/3.6/3.8, Qwen4, Gemma 4 26B-A4B, Hy4 and Hy4.1 Flash, Muse Glimmer 1.5, Llama, Laguna S 2.1, and Maple-Preview. The API server supports completions, chat, token-level SSE, logprobs, tools, structured-output validation, Qwen thinking controls, and request diagnostics. `hipengine serve` exposes port 8000 by default, `hipengine chat` connects a terminal client, and the Python `LLM` API selects a backend automatically for gfx1100 or gfx1151. v0.13.0 refactors shared code for prefix caching, speculative decoding, sampling, and request batching.

## Ecosystem Position

hipEngine overlaps with [vLLM](../../projects/inference-engines/vllm.md) and [SGLang](../../projects/inference-engines/sglang.md) on OpenAI-compatible serving, but it is scoped to a small, tested set of AMD Radeon GPUs rather than datacenter clusters. It also overlaps with [llama.cpp](../../projects/inference-engines/llama-cpp.md) on local GGUF execution; llama.cpp supports more hardware and model types, while hipEngine adds RDNA-specific HIP kernels, continuous batching, prefix caching, and ParoQuant/DMS support. It is not an alternative for multi-GPU inference or NVIDIA production fleets. Its AGPL-3.0-or-later licence also separates it from Apache-2.0 engines, so teams should compare deployment constraints before choosing it over vLLM or llama.cpp.

## Getting Started

The package installs from PyPI or a source checkout on Linux x86-64 with Python 3.11 or newer, ROCm with `hipcc`, and glibc 2.39 or newer. Download a supported model first, because hipEngine does not fetch weights during startup:

```bash
pip install hipengine huggingface_hub
hf download shisa-ai/Qwen3.6-35B-A3B-PARO-packed
hipengine serve \
  --model shisa-ai/Qwen3.6-35B-A3B-PARO-packed \
  --served-model-name qwen-paro
```

For a local GGUF file, pass `--model /path/to/Qwen3.6-35B-A3B-Q4_K_M.gguf`. The first model load compiles and caches HIP kernels, so it takes longer than later starts. Use `hipengine chat` to talk to the server from a terminal, and check `hipengine serve --help` and `docs/API.md` for authentication and endpoint limits.

## Key Use Cases

1. **Strix Halo local assistant**: serve Qwen3.6/3.8 27B, Hy4.1 Flash, or NemoChonk models on a Radeon 8060S with a 256K-context option on 24 GB systems.
2. **AMD workstation serving**: run a Radeon Pro W7900 or RX 7900 XTX as a local OpenAI-compatible endpoint for coding agents and tools.
3. **Prefix-heavy agent loops**: reuse radix prefix caches across multi-turn tool calls to avoid re-prefilling repeated transcripts.
4. **Quantisation and kernel research**: compare GGUF, ParoQuant W4, and DMS checkpoints and inspect the HIP kernel implementation.

## Strengths

- Native HIP kernels for RDNA 3 and Strix Halo, with no PyTorch runtime dependency.
- Continuous batching, radix prefix caching, a shared KV pool, and agent-oriented server features such as tool calls, structured-output validation, and reasoning controls.
- Broader recent model support on AMD hardware, including Hy4.1 Flash, NemoChonk, Muse Glimmer 1.5, Qwen4-35B-A3B, Gemma 4, and ParoQuant checkpoints.
- Clear hardware and model support tables, a published DMS checkpoint, and external benchmark campaign documentation.
- Backed by Shisa AI with an active v0.13.0 release on 2026-12-27/28 and 106 GitHub stars.

## Limitations

hipEngine uses one GPU per process and has not implemented multi-GPU inference. Automatic hardware detection recognises only gfx1100 and gfx1151; other AMD architectures are not treated as compatible without manual overrides and validation. Speculative decoding depends on model and cache format, and compact DMS supports only one request at a time. Concurrent long-context requests on a 24 GB card are untested, and the README recommends conservative context limits. AGPL-3.0-or-later is a significant licence constraint for commercial network-facing services. Performance numbers are author-run on named hosts and were not independently reproduced here, and the project is a focused single-vendor effort rather than a broad multi-vendor engine. No local install or serving run was performed for this entry.

## Relation to the Arsenal

hipEngine belongs in the inference-engine phase as the AMD ROCm-focused local option beside [llama.cpp](../../projects/inference-engines/llama-cpp.md), [vLLM](../../projects/inference-engines/vllm.md), and [SGLang](../../projects/inference-engines/sglang.md). Read it when the target is a Radeon Pro W7900, RX 7900 XTX, or Strix Halo system and the workload is local agent serving. For multi-GPU clusters, NVIDIA hardware, or Apache-2.0 licensing, the broader engines remain the better fit.

## Resources

- [GitHub repository](https://github.com/shisa-ai/hipEngine)
- [Server API documentation](https://github.com/shisa-ai/hipEngine/blob/main/docs/API.md)
- [Model support reference](https://github.com/shisa-ai/hipEngine/blob/main/docs/MODELS.md)
- [v0.13.0 release](https://github.com/shisa-ai/hipEngine/releases/tag/v0.13.0)
- [Strix Halo external survey](https://github.com/shisa-ai/hipEngine/blob/main/docs/campaigns/QWEN38-STRIX-HALO-EXTERNAL-SURVEY.md)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft*
