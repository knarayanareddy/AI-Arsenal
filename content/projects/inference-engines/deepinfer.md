---
id: deepinfer
name: DeepInfer
version_tracked: null
artifact_type: framework
category: llms
subcategory: inference-engines
description: "DeepSeek's open-source inference framework for DeepSeek-V4.1-Flash, focused on offline large-scale serving on NVIDIA SM100 and Ascend 950"
github_url: "https://github.com/deepseek-ai/DeepInfer"
license: Apache-2.0
primary_language: Python
org_or_maintainer: deepseek-ai
tags: [llm, inference, caching, batching, quantization, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 28282
github_stars_last_30d: 41
trending_score: 33
last_commit: "2026-12-16"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain: [language, vision, reasoning]
relation_to_stack: [deploy-as-is, study-and-reference]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "DeepSeek's production-derived, open-source offline inference framework for its own V4.1-Flash model, exposing kernel, parallelism, scheduling, and deterministic-execution choices for study and deployment."
best_for:
  - "You are serving or studying DeepSeek-V4.1-Flash specifically and need the kernel and scheduling stack that DeepSeek uses for large-scale prefill and decode."
  - "You need batch-invariant inference or deterministic sampling for reproducible evaluation and regression testing."
  - "You operate NVIDIA SM100 GPUs or Huawei Ascend 950 NPUs and want an open framework tuned for those accelerators."
avoid_if:
  - "You need a general multi-model server; the initial open-source release supports only DeepSeek-V4.1-Flash."
  - "You expect a complete production platform out of the box; the README states that KV-cache store, prefill/decode disaggregation, and cross-replica load balancing are not included in this release."
  - "You are on older GPUs, other NPUs, or a platform without CUDA 13.2 or CANN 9.3 and a C++13-or-newer toolchain."
upstream_dependencies: [vllm]
downstream_consumers: []
alternatives: [vllm, sglang, tensorrt-llm]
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
enrichment_notes: "Reviewed 2026-12-26. Official repo/README (Apache-2.0; 28,241 stars; pushed 2026-12-16) and warmctl benchmark on 8xB300 (https://warmctl.io/blog/deepseek-b300-vllm-vs-deepinfer). Confirms single-model DeepSeek-V4.1-Flash focus, offline engine limits and lower single-node throughput than vLLM in that test. No production serving test."
---

## Overview

DeepInfer is DeepSeek's open-source inference framework for its large-scale production services, released in October 2026. This first public release provides offline inference for DeepSeek-V4.1-Flash and exposes the core kernels, parallelism, scheduling, and sampling features used for serving at scale. It targets NVIDIA SM100 GPUs and Huawei Ascend 950 NPUs. The README is explicit that a complete inference service also needs a KV-cache system, prefill/decode disaggregation, and data-parallel load balancing that this release does not include.

## Why it's in the Arsenal

DeepSeek's model releases have driven many inference-kernel changes, but the serving stack behind them was previously internal. DeepInfer is a primary source for studying how DeepSeek combines kernels, mixture-of-experts parallelism, speculative verification, and scheduling for one large model. Its batch-invariant and deterministic modes are also directly useful for reproducible evaluation, where batching order can otherwise change outputs. It is not a general-purpose engine yet, so the entry focuses on what the release actually contains.

## Architecture

The framework builds on optimized kernels including FlashMLA, DeepGEMM, DeepEP, TileKernels, DeepSelect, and custom TileLang kernels. It supports attention data parallelism and balanced context parallelism, MoE expert parallelism with EPLB, DSpark and confidence-scheduled draft verification, and sliding-window-attention bounded replay for decoder prefill. Asynchronous scheduling overlaps CPU batch scheduling with device execution. Batch-invariant inference keeps results identical across batch compositions when `DEEPINFER_BATCH_INVARIANT=1`; deterministic sampling additionally requires disabling variable draft length and passing a fixed `seq_seed`. Structured outputs accept regex, JSON schema, or EBNF constraints. The README notes the framework was originally built primarily on vLLM, with ideas from SGLang and TensorRT-LLM.

## Ecosystem Position

DeepInfer overlaps with [vLLM](./vllm.md), [SGLang](./sglang.md), and [TensorRT-LLM](./tensorrt-llm.md), but it is much narrower: one model family, two accelerator classes, and offline inference. Compared with vLLM, it is a reference implementation for DeepSeek's own kernels and scheduling rather than a broad multi-marketplace server. It complements vLLM in the sense that its optimizations may inform or migrate into general engines, and it is a study reference for MoE serving. Teams with other models should default to vLLM or SGLang and read DeepInfer for specific techniques such as batch invariance and expert load balancing.

## Getting Started

The README requires Linux, GCC 13 or newer, Python 3.12, CUDA 13.2 or newer for NVIDIA, or CANN 9.3 for Ascend. Build from source, then run the offline inference example; the first run downloads DeepSeek-V4.1-Flash-1017 from Hugging Face:

```bash
export DEEPINFER_ACCELERATOR=nvidia   # use "ascend" for Ascend
./build.sh
python examples/offline_inference.py
```

Set `DEEPINFER_MODEL_DIR` to a local checkpoint if you do not want to download from Hugging Face. See the deployment Q&A for the missing pieces needed to turn this into a full service.

## Key Use Cases

1. **DeepSeek-V4.1-Flash research and evaluation**: run the reference framework to inspect kernel and parallelism behavior on supported hardware.
2. **Reproducible batch evaluation**: use batch-invariant inference and fixed seeds so results do not change with batch composition.
3. **Structured generation on SM100 or Ascend**: test regex, JSON-schema, and EBNF constraints with the framework's sampler and verification path.
4. **Studying MoE serving techniques**: examine expert parallelism, EPLB, DSpark verification, and bounded SWA replay as inputs to your own engine or deployment.

## Strengths

- Open-sources DeepSeek's own serving framework for one of its frontier models, with named kernels and a detailed feature list.
- Includes batch-invariant inference and deterministic sampling controls that are useful for regression testing.
- Supports both NVIDIA SM100 GPUs and Huawei Ascend 950 NPUs.
- Apache-2.0 license, thorough build prerequisites, and deployment Q&A documentation.

## Limitations

- The open-source code covers offline execution for one checkpoint family; operators must still add persistent cache storage, split prefill and decode scheduling, and traffic distribution across replicas.
- Build requirements are demanding: Linux, GCC 13 or newer, CUDA 13.2 for NVIDIA, CANN 9.3 for Ascend, and specific accelerator generations. Older hardware is not a supported target.
- Kernel and parallelism tuning are tied to DeepSeek-V4.1-Flash; adapting the framework to another architecture would require model code, kernel coverage, and numerical validation.
- The project has limited public deployment documentation and a small third-party ecosystem compared with vLLM or SGLang, so debugging unusual failures may require reading source and kernel repositories.
- The README's throughput and parity charts are author-reported. Treat them as hypotheses to reproduce on your own SM100 or Ascend cluster, not as independent benchmarks.

## Relation to the Arsenal

DeepInfer is a reference engine beside [vLLM](./vllm.md), [SGLang](./sglang.md), and [TensorRT-LLM](./tensorrt-llm.md). For a full serving stack around vLLM, see [vLLM Production Stack](./vllm-production-stack.md); for transport when adding disaggregation, see [NIXL](./nixl.md).

## Resources

- [GitHub repository](https://github.com/deepseek-ai/DeepInfer)
- [DeepInfer README and getting started](https://github.com/deepseek-ai/DeepInfer#getting-started)
- [Inference deployment Q&A](https://github.com/deepseek-ai/DeepInfer/blob/main/doc/inference_deployment_qa.md)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed; source documents fetched 2026-12-26.*
