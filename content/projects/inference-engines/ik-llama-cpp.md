---
id: ik-llama-cpp
name: ik_llama.cpp
version_tracked: null
artifact_type: library
category: llms
subcategory: inference-engines
description: "llama.cpp fork with extra quantization formats, CPU-focused kernels, and serving features that diverged from upstream in 2024"
github_url: "https://github.com/ikawrakow/ik_llama.cpp"
license: MIT
primary_language: C++
org_or_maintainer: ikawrakow
tags: [llm, inference, quantization, local, efficiency]
maturity: beta
cost_model: open-source
github_stars: 3666
github_stars_last_30d: 10
trending_score: 31
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language]
relation_to_stack: [fork-and-adapt, deploy-as-is]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "A performance-focused llama.cpp fork that tests aggressive quantization types and MoE offload techniques on CPU and CUDA before, or instead of, they reach upstream."
best_for:
  - "You run quantized LLMs or MoE models mainly on a strong CPU or a CUDA GPU and want quantization formats and kernels beyond what mainline llama.cpp offers."
  - "You are willing to pin a specific fork and test model compatibility to gain features such as MLA, tensor parallel, MTP, or DFlash ahead of upstream."
  - "You want to experiment with hybrid CPU/GPU expert offload and specialized quant types on a workstation or single server."
avoid_if:
  - "You need broad backend support; the README says only CPU AVX2/ARM NEON and CUDA Turing-or-newer are fully functional and performant, and asks users not to file ROCm, Vulkan, or Metal issues."
  - "You need straightforward upstream compatibility or long-term maintenance guarantees; the fork diverged from llama.cpp in 2024 and has substantial differences."
  - "You cannot tolerate model-specific breakage, such as some Unsloth `_XL` quantized models with f16 tensors not working."
upstream_dependencies: [llama-cpp]
downstream_consumers: []
alternatives: [llama-cpp, koboldcpp, sonar-engine]
integrates_with: []
corresponding_tool_entry: null
added_date: "2026-12-26"
added_by: repo-maintainer
buzz_sources: []
featured: false
status: active
enrichment_status: reviewed
last_reviewed: '2026-12-26'
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official repo/README (MIT; 3,656 stars; pushed 2026-12-26) and noonghunna/club-3090 independent benchmark (https://github.com/noonghunna/club-3090/discussions/184). Confirms fork history, extra quantizations, CUDA/CPU focus and limited GPU backends; independent RTX 3090 test shows ~18-20% faster decode. No local build."
---

## Overview

ik_llama.cpp is a fork of llama.cpp started in June 2024 and last synced with upstream in August 2024. It runs GGUF language models with additional quantization types and features such as MLA, quant repacking, fused delta-net, tensor parallel, MTP, and DFlash, with a strong focus on CPU performance. By late 2026 the README says the fork has diverged substantially from llama.cpp, so it is best treated as its own runtime rather than as a drop-in patch.

## Why it's in the Arsenal

Mainline llama.cpp optimizes for portability across many backends. ik_llama.cpp takes the opposite tradeoff: concentrate on fast CPU and CUDA paths, advanced quantization, and large MoE models with partial GPU offload. That makes it relevant to engineers running local inference on workstations or CPU-heavy servers who need more aggressive quant formats than upstream ships. Readers should also see its limitations clearly; the fork is explicit that non-CPU/CUDA backends and some model formats are outside its support.

## Architecture

The codebase keeps llama.cpp's GGML-based inference core and adds model and quantization implementations on top. Its README highlights tensor parallelism, multi-token prediction, DFlash, MLA support, and row-interleaved quant repacking for CPU matrix multiplication. The build uses CMake with `GGML_NATIVE=ON` for CPU-native code, and optional CUDA builds. The fork changes how some tensors are laid out and scheduled: `-rtr` repacks RAM-resident tensors for row-interleaved CPU kernels, but some quantization types such as k-quants have no CUDA row-interleaved implementation, so those matrix multiplications stay on the CPU. That detail illustrates why benchmark and offload flags must be matched to the quantization type.

## Ecosystem Position

ik_llama.cpp overlaps with [llama.cpp](./llama-cpp.md), from which it is forked, and with [KoboldCpp](./koboldcpp.md), which packages a llama.cpp-derived engine for desktop users. Compared with upstream, ik_llama.cpp has a narrower GPU and accelerator matrix but adds quantization formats and MoE model optimizations for CPU and CUDA execution. It is not an alternative to a multi-user serving engine such as [vLLM](./vllm.md) or [Sonar](./sonar-engine.md) for cluster deployments. It complements local quantization research and single-user CPU or CUDA inference workflows.

## Getting Started

The README's CPU quickstart clones the repository, installs build dependencies, and compiles with CMake:

```bash
git clone https://github.com/ikawrakow/ik_llama.cpp
cd ik_llama.cpp
apt-get update && apt-get install build-essential git libcurl4-openssl-dev curl libgomp1 cmake
cmake -B build -DGGML_NATIVE=ON
cmake --build build --config Release -j$(nproc)
```

See the README for CUDA builds, Docker or Podman usage, quantization options, and model-specific parameters before running a benchmark.

## Key Use Cases

1. **CPU-heavy MoE inference**: test hybrid CPU/GPU expert offload on a large MoE checkpoint and compare throughput with upstream llama.cpp.
2. **Quantization experiments**: evaluate the fork's additional low-bit formats on a fixed prompt set and measure quality-loss against a higher-precision baseline.
3. **Trying early inference features**: experiment with MTP, DFlash, tensor parallel, or MLA implementations that landed in this fork.
4. **Single-user local generation**: run a quantized model on a workstation where CUDA or a modern CPU is the primary backend.

## Strengths

- Adds quantization formats, CPU kernels, and MoE optimizations that are not available or differ from mainline llama.cpp.
- Explicitly documents backend support boundaries, build steps, and known pitfalls rather than claiming universal hardware compatibility.
- MIT-licensed, actively maintained, and focused on a concrete performance niche.

## Limitations

- The fork diverged from llama.cpp in 2024 and now differs substantially; upstream fixes and features do not automatically arrive, and patches may not apply.
- Only CPU (AVX2 or newer; ARM NEON or newer) and CUDA (Turing or newer) are described as fully functional; ROCm, Vulkan, Metal, older NVIDIA GPUs, and AVX-only CPUs are not supported targets.
- `-rtr` can hurt performance for hybrid CPU/GPU MoE models when quantization types lack CUDA row-interleaved kernels; k-quants such as Q2_K through Q6_K are named as lacking that CUDA path.
- Some Unsloth `_XL` quantized models containing f16 tensors are likely to fail, and graph-parallel mode with partial GPU offload has known incoherent-output reports with a `-cuda graphs=0` workaround.
- The project depends on a small contributor base; test every model and quant combination before relying on it.

## Relation to the Arsenal

ik_llama.cpp is the performance-oriented fork beside [llama.cpp](./llama-cpp.md) within the local GGUF inference phase. Compare it with [KoboldCpp](./koboldcpp.md) for a packaged desktop UI, and with [Sonar](./sonar-engine.md) or [vLLM](./vllm.md) when moving from single-user local inference to multi-user serving.

## Resources

- [GitHub repository](https://github.com/ikawrakow/ik_llama.cpp)
- [ik_llama.cpp README and quickstart](https://github.com/ikawrakow/ik_llama.cpp#quickstart)
- [Upstream llama.cpp](https://github.com/ggml-org/llama.cpp)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
