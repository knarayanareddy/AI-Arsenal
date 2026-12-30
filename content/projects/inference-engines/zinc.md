---
id: zinc
name: "ZINC"
version_tracked: "v0.7.0"
artifact_type: library
category: llms
subcategory: inference-engines
description: "Zig inference engine for GGUF models on AMD Radeon GPUs and Apple Silicon, with OpenAI API, browser chat and speculative drafting"
github_url: "https://github.com/zolotukhin/zinc"
license: "MIT"
primary_language: "Other"
org_or_maintainer: "zolotukhin"
tags: [llm, inference, local, self-hosted, efficiency]
maturity: experimental
cost_model: open-source
github_stars: 578
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://zolotukhin.ai/zinc/docs/"
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language, vision, multimodal]
relation_to_stack: [deploy-as-is, study-and-reference]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "A native Zig inference engine focused on fast GGUF local serving on AMD Radeon GPUs, with Apple Silicon, Vulkan, and experimental CUDA paths."
best_for:
  - "You have an AMD RDNA4 Radeon card such as the Radeon AI PRO R9700 or RX 9070 XT and need a native GGUF engine with long context and speculative drafting."
  - "You want a single native binary that provides a CLI, an OpenAI-compatible API, and a browser chat without Python or a heavy runtime stack."
  - "You are testing Qwen4, Muse Glimmer, Inkling 2, or Qwen 3.8 on consumer Radeon cards and need measured throughput and memory behavior."
avoid_if:
  - "You run NVIDIA GPUs, Intel Arc, or datacenter multi-GPU clusters; ZINC's CUDA path is experimental and its qualified release targets RDNA4 Radeon hardware."
  - "Your host cannot install ROCm 10.2.0 or newer for the HIP release; Vulkan is a legacy fallback and is not qualified for 0.7.0 on Intel."
  - "You need a multi-vendor, production-contracted runtime with broad model support; ZINC is a community project with a narrower hardware and model matrix."
upstream_dependencies: []
downstream_consumers: []
alternatives: [llama-cpp, vllm, ollama]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README and metadata (578 stars; v0.6.0 released 2026-12-26; v0.7.0 released 2026-12-27; pushed 2026-12-28; MIT; Zig), with benchmark tables measured by the author on R9700 and RX 9070 XT. ROCm/Vulkan releases; CUDA experimental; no local run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

ZINC is a Zig-based inference engine for running GGUF language models locally, released under the MIT license and maintained by zolotukhin. It ships as one native binary that provides a command-line chat, an OpenAI-compatible HTTP API, and a browser chat interface. The 0.7.0 release on 2026-12-27 followed 0.6.0 on 2026-12-26 and focuses on AMD Radeon RDNA4 GPUs, with an Apple Silicon Metal preview, Vulkan support for older AMD and Intel hardware, and an experimental CUDA path. The repository had 578 stars and a push on 2026-12-28.

## Why it's in the Arsenal

Most local inference stacks optimise for NVIDIA or CPU, while datacenter engines target multi-GPU servers. ZINC is a rare native-engine attempt aimed at AMD Radeon consumer and workstation cards, with measured results on 16 GB and 32 GB RDNA4 hardware. It also demonstrates aggressive long-context serving on a single consumer card: Qwen4 35B-A3B at its full 1,048,576-token context, with experts and KV pages managed across GPU and system memory, plus built-in drafters that preserve greedy output. That makes it a useful entry for AMD users and for engineers studying local inference performance on constrained hardware.

## Architecture

ZINC is written in Zig and built as a self-contained binary with one backend per build; the engine does not switch between HIP/ROCm and Vulkan at runtime. The HIP backend targets RDNA4 (gfx1201) with custom kernels; Vulkan covers RDNA3 and older AMD cards and Intel Arc Xe2/Battlemage; Metal is a preview on Apple Silicon; CUDA is experimental. It loads GGUF weights directly and supports a model catalog through `zinc model pull`. The 0.7.0 release keeps Qwen4's KV cache in 8-bit blocks, reserves the first 262,144 tokens on the GPU, spills further context into system memory, and supports up to eight concurrent requests with separate conversation slots. Drafting uses a small block drafter that proposes seven tokens, the model's own multi-token-prediction block, DFlash for Muse Glimmer, or DSpark for Inkling 2 Mini depending on the checkpoint. The server exposes an OpenAI-compatible `/v1` API, and `zinc chat` launches both the browser UI and the API on port 9090.

## Ecosystem Position

ZINC overlaps with [llama.cpp](../../projects/inference-engines/llama-cpp.md) and [Ollama](../../projects/inference-engines/ollama.md) for local GGUF inference, and with [vLLM](../../projects/inference-engines/vllm.md) for OpenAI-compatible serving. Its difference is a Zig-native, RDNA4-first design with a single installer, built-in drafting, and measured long-context results on consumer Radeon cards, whereas llama.cpp offers broader hardware and model coverage and vLLM targets datacenter batch throughput. It is complementary to model-specific quantisation work rather than a replacement for multi-node serving. Teams on NVIDIA or Intel should compare it with llama.cpp and vLLM before adopting it, and teams on RDNA4 should benchmark ZINC against their existing runtime on the same GGUF files.

## Getting Started

The Linux HIP/ROCm release installs from a published script and then runs the engine's self-check. The README's quickstart for a 32 GB Radeon card is:

```bash
curl -fL https://github.com/zolotukhin/zinc/releases/download/v0.7.0/install.sh -o install.sh
ZINC_VERSION=v0.7.0 ZINC_BACKEND=rocm bash install.sh
export PATH="$HOME/.local/bin:$PATH"
zinc --check
zinc model pull qwen4-35b-a3b-q4k-m
zinc chat --model-id qwen4-35b-a3b-q4k-m
```

`zinc serve` exposes the API without the browser UI. For a 16 GB RX 9070 XT, the README recommends a smaller Inkling 2 Mini checkpoint or Qwen4 with at least 26 GiB of system memory; `zinc --check` reports whether a model fits. The Vulkan archive uses `ZINC_BACKEND=vulkan` and requires an explicit install, while macOS and CUDA users must build from source with Zig 0.17.1.

## Key Use Cases

1. **Local Radeon serving**: run Qwen4 35B-A3B, Muse Glimmer 1.5, Inkling 2 Mini, or Qwen 3.8 27B on RDNA4 cards through an OpenAI-compatible endpoint.
2. **Long-context experiments**: test 1M-token Qwen4 prompts and measure KV-cache spillover to system memory on a consumer GPU.
3. **Agent and chat integration**: connect OpenAI-compatible agent harnesses or the built-in browser chat to a local model.
4. **Consumer-GPU benchmarking**: reproduce the published Greedy and temperature-1 throughput results for different drafting modes and concurrency levels.

## Strengths

- Native Zig binary with CLI, OpenAI-compatible API, and browser chat, without Python or a runtime framework.
- RDNA4-focused HIP kernels and RDNA4-specific memory management bring 1M-token Qwen4 context to 32 GB and 16 GB consumer cards.
- Built-in drafters for Qwen4, Qwen 3.8, Muse Glimmer, and Inkling 2 Mini, with published evidence that greedy text is unchanged in most cases.
- Frequent releases (0.6.0 and 0.7.0 in two days) and clear hardware qualification notes in the README.
- MIT license and 578 GitHub stars, with active development during the window.

## Limitations

Hardware coverage is narrow: the 0.7.0 HIP release was qualified only on a Radeon AI PRO R9700 with ROCm 10.2.0, and its Vulkan archive was not checked on Intel hardware. The Vulkan path is legacy on AMD, CUDA is experimental and source-only, and Apple Silicon is a preview. Each binary supports one backend, so users must choose and install the right archive in advance. Model support is narrower than llama.cpp's, and the 0.7.0 catalog is tested only on 16 GB and 32 GB RDNA4 cards. All throughput numbers are author-measured on one or two machines and were not independently reproduced here; long-context spillover and eight-request concurrency depend on system RAM and driver behavior. The repository is community-maintained, and no local install or run was performed for this entry.

## Relation to the Arsenal

ZINC sits in the inference-execution layer beside [llama.cpp](../../projects/inference-engines/llama-cpp.md), [Ollama](../../projects/inference-engines/ollama.md), and the datacenter engines [vLLM](../../projects/inference-engines/vllm.md) and [SGLang](../../projects/inference-engines/sglang.md). It is the Radeon-first option for local GGUF inference and long-context experiments on consumer cards. Use it when your hardware is RDNA4 or Apple Silicon; choose llama.cpp for broader hardware coverage and vLLM for high-concurrency server deployments.

## Resources

- [GitHub repository](https://github.com/zolotukhin/zinc)
- [ZINC documentation](https://zolotukhin.ai/zinc/docs/)
- [Benchmark dashboard](https://zolotukhin.ai/zinc/benchmarks/)
- [v0.7.0 release](https://github.com/zolotukhin/zinc/releases/tag/v0.7.0)
- [Hardware requirements](https://zolotukhin.ai/zinc/docs/hardware-requirements/)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft*
