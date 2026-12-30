---
id: inferzero
name: "inferzero"
version_tracked: "2026.12.28.01"
artifact_type: library
category: llms
subcategory: inference-engines
description: "From-scratch C++ inference engine for Intel integrated and Arc GPUs, with GGUF loading, MoE SSD streaming and compatible APIs"
github_url: "https://github.com/rizagp/inferzero"
license: "Apache-2.0"
primary_language: "C++"
org_or_maintainer: "rizagp"
tags: [llm, inference, local, edge, quantization]
maturity: experimental
cost_model: open-source
github_stars: 214
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://rizagp.github.io/inferzero/"
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language, vision, multimodal]
relation_to_stack: [deploy-as-is, study-and-reference]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "An Intel-centric C++ inference engine that runs GGUF models on integrated and discrete Arc GPUs, including MoE models whose experts stream from SSD."
best_for:
  - "You have an Intel Core Ultra laptop with Arc integrated graphics and want to run GGUF models locally without Python or a discrete GPU."
  - "You need to run large mixture-of-experts models on a 16-32 GB Intel machine by streaming inactive experts from SSD into a GPU cache."
  - "You want an OpenAI-, Anthropic-, and Ollama-compatible local server with a web UI and a direct integration for the Pi coding agent."
avoid_if:
  - "Your hardware is NVIDIA, AMD, or Apple silicon; inferzero targets Intel integrated and Arc GPUs through Level Zero and OpenCL kernels."
  - "You need multi-vendor production support or a vendor SLA; this is an independent one-maintainer project, not an Intel product."
  - "You rely on Gemma 4; the README says the current version does not yet run Gemma 4, and older releases up to 2026.12.25.01 are needed."
upstream_dependencies: []
downstream_consumers: []
alternatives: [llama-cpp]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README and metadata (214 stars; created 2026-10-16; pushed 2026-12-28; Apache-2.0; C++) and release 2026.12.28.01 dated 2026-12-28. Speed and accuracy tables are author-measured on Intel Arc/iGPU hardware; one-maintainer project; no run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

inferzero is a from-scratch C++ inference engine for local LLMs on Intel integrated and Arc GPUs, created on 2026-10-16 and pushed through its 2026.12.28.01 release on 2026-12-28. It targets Intel integrated graphics such as Meteor Lake Arc Graphics and Lunar Lake or Panther Lake Xe2/Xe3 graphics, with experimental support for discrete Arc A-series, B-series, and Data Center GPU Max cards. The engine loads GGUF files, streams mixture-of-experts weights from SSD, offers speculative decoding, and exposes OpenAI-, Anthropic-, and Ollama-compatible APIs alongside a web UI and a Pi coding-agent integration.

## Why it's in the Arsenal

Intel laptops and Arc cards are widely available but under-served by inference runtimes built around NVIDIA CUDA. inferzero fills that gap with a Level Zero and OpenCL implementation tuned for DP4a int8 matrix products, MoE expert streaming, and long contexts on shared memory. It is also a useful study in local engine engineering: the repository documents real measurements on an Arc A770 and B580 and compares results against an f32 CPU reference. For teams with Intel hardware that need an OpenAI-compatible endpoint, it is one of the few open, actively developed options.

## Architecture

The engine, called `inferzero` and shipped as `serverz.exe` and `runz.exe`, compiles OpenCL kernels through Intel's Level Zero driver. Dense prompt GEMMs use the GPU's int8 DP4a units and can fall back to XMX matrix engines on cards that have them after a startup accuracy check. For MoE models, experts are streamed from SSD into a GPU cache: only the experts used by the current layer stay resident, and the next layer's missing experts are read while the GPU computes. Drafting uses a model's MTP block, a DFlash2 drafter, or both; the project says drafters do not change greedy answers. The automatic context is 131,072 tokens for 35B-class models, and a dense model that nearly fills a discrete card can keep part of its weights in system RAM. Multiple Arc cards can split one model by tensors or by layers. The package includes `zero-launcher`, a headless server, a web UI with search and voice conversation, Docker and Kubernetes files, and a Pi integration.

## Ecosystem Position

inferzero overlaps with [llama.cpp](../../projects/inference-engines/llama-cpp.md) for local GGUF inference, and its README compares prompt speed against llama.cpp's Vulkan and SYCL backends on the same Intel laptop. It is not a datacenter engine like [vLLM](../../projects/inference-engines/vllm.md) or [SGLang](../../projects/inference-engines/sglang.md), and it does not compete with NVIDIA-first runtimes. Its boundary is Intel hardware plus a local single-user or small-team workflow; llama.cpp remains the broader multi-vendor alternative, while inferzero adds Intel-specific kernels and MoE SSD streaming. Teams choosing between them on Intel hardware should compare accuracy, prompt speed, and model support on their own card.

## Getting Started

On Windows 11 64-bit with Intel graphics drivers, download the release zip, unpack it, and run the launcher; no compiler or Python is required:

```powershell
# Download inferzero-2026.12.28.01-win64.zip and unpack it, then:
.\zero-launcher.cmd
```

On Ubuntu 24.04 or newer, download the Linux tarball and run `./zero-launcher.sh`. The launcher downloads a model and starts the server; the kit archive adds sources, benchmarks, and tests. For desktop Arc cards, the README recommends Linux with the `xe` kernel driver for A-series, Meteor Lake, and Arrow Lake GPUs; using the older `i915` driver reduces speed. The full option and server docs are in `USAGE.md` and `docs/server.md`.

## Key Use Cases

1. **Intel laptop local LLM**: run Qwen3.5/3.6/3.8 or Qwen4 models on an integrated Arc GPU with a small launcher.
2. **MoE on limited memory**: stream Qwen3.6 35B-A3B or Qwen3.8 Flash Next experts from SSD on a 32 GB laptop.
3. **Discrete Arc evaluation**: test one model across an Arc B580, A770, or Pro card, or split it across multiple cards by tensors or layers.
4. **Local agent backend**: expose a local OpenAI-compatible endpoint to the Pi coding agent or a web UI with search and voice features.

## Strengths

- Purpose-built for Intel Level Zero hardware, with int8 DP4a kernels and optional XMX acceleration instead of a CUDA port.
- Streams MoE experts from SSD, letting a 32 GB machine run models with far more total weights than fit in GPU memory.
- Supports GGUF formats, multiple quantisation types (IQ1-IQ4, Q2-Q6, Q4/Q5/Q8, MXFP4, NVFP4), and speculative decoding with MTP or DFlash2.
- Exposes OpenAI-, Anthropic-, and Ollama-compatible APIs, a web UI, Docker and Kubernetes manifests, and a Pi integration.
- Accuracy is checked against an independent f32 CPU implementation, and the README publishes per-model KL and throughput tables.

## Limitations

inferzero is an experimental one-maintainer project, not an Intel product, and its 2026-12-28 README says the project is built by one person on one laptop with a borrowed test machine. Discrete Arc support is experimental, and the 2026.12.28.01 release notes show Qwen4 and other features still under active tuning. Gemma 4 is not supported in the current version, and Linux users with A-series, Meteor Lake, or Arrow Lake GPUs must switch to the `xe` kernel driver or accept much slower generation. Performance and accuracy numbers are author-measured on specific machines and were not independently reproduced; GPU-hang handling, multi-GPU splitting, and Windows behaviour need validation in each environment. The default materials list warns that some hardware paths remain untested, and no local install or run was performed for this entry.

## Relation to the Arsenal

inferzero belongs in the inference-engine phase as the Intel-focused local option beside [llama.cpp](../../projects/inference-engines/llama-cpp.md). Read it when the deployment target is an Intel iGPU or Arc card and the workload is a single-user assistant, coding agent, or local MoE experiment. For multi-vendor hardware coverage or server-scale throughput, prefer llama.cpp, vLLM, or SGLang; for Intel-specific local inference, evaluate inferzero against llama.cpp's Vulkan and SYCL paths on your own GPU.

## Resources

- [GitHub repository](https://github.com/rizagp/inferzero)
- [Project documentation](https://rizagp.github.io/inferzero/)
- [Usage guide](https://github.com/rizagp/inferzero/blob/main/USAGE.md)
- [Latest release](https://github.com/rizagp/inferzero/releases/latest)
- [Measured results](https://github.com/rizagp/inferzero/blob/main/docs/before-after.md)
- [Supported models](https://github.com/rizagp/inferzero/blob/main/docs/models.md)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft*
