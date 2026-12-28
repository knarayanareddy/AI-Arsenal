---
id: xllm
name: xLLM
version_tracked: null
artifact_type: framework
category: llms
subcategory: inference-engines
description: "Inference engine for LLMs, VLMs, and DiT models optimized for Huawei Ascend and other non-NVIDIA AI accelerators"
github_url: "https://github.com/xLLM-AI/xllm"
license: Apache-2.0
primary_language: C++
org_or_maintainer: xLLM-AI (OpenAtom Foundation)
tags: [llm, inference, multimodal, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 1654
github_stars_last_30d: 2
trending_score: 30
last_commit: "2026-12-28"
docs_url: "https://docs.xllm-ai.com/"
demo_url: null
paper_url: "https://arxiv.org/abs/2510.14686"
paper_id: null
phase: inference-engine
domain: [language, vision, multimodal]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "An accelerator-diverse serving engine focused on Chinese AI hardware, with a service layer for scheduling and an engine layer for model computation."
best_for:
  - "You must serve LLMs, VLMs, or diffusion transformers on Huawei Ascend, Cambricon MLU, Moore Threads, Hygon DCU, MetaX, or Iluvatar hardware."
  - "You want a serving stack with a separate service layer for scheduling and availability and an engine layer for execution."
  - "You need day-zero or near-release support for Chinese open-weight model families such as GLM, Qwen, DeepSeek, and MiniMax."
avoid_if:
  - "You are standardized on NVIDIA GPUs and an existing vLLM, SGLang, or TensorRT-LLM deployment; those have larger ecosystems for NVIDIA-specific tuning."
  - "You need a supported hardware path that is not listed in xLLM's matrix; the project targets specific Chinese accelerators rather than every GPU or NPU."
  - "You want a minimal single-user local runner; xLLM is an enterprise serving framework with a larger deployment surface."
upstream_dependencies: []
downstream_consumers: []
alternatives: [vllm, sglang, lmdeploy]
integrates_with: [mooncake]
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: docs.xllm-ai.com, GitHub README and arXiv:2510.14686. Independent: Ylang Labs analysis of xLLM cluster architecture and Ascend benchmarks (https://ylanglabs.com/blogs/xllm-cluster-architecture-ai-inference) confirms service-engine split, Chinese accelerator support and narrow benchmark scope; no accelerator run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

xLLM is an open-source inference framework for large language models, vision-language models, and diffusion transformers. Its stated focus is efficient deployment on Chinese AI accelerators, and the project was donated to the OpenAtom Foundation in July 2026. The README lists support for Huawei Ascend NPUs, Cambricon MLUs, Moore Threads GPUs, Hygon DCUs, MetaX MACA hardware, and Iluvatar CoreX GPUs, alongside a service-and-engine architecture and day-zero support announcements for several model families.

## Why it's in the Arsenal

Most catalog inference engines are optimized first for NVIDIA GPUs. xLLM is a useful reference for teams deploying on Ascend or other accelerators where vLLM's support may be partial or community-maintained. It also demonstrates a service-engine split: scheduling and availability live in a service layer, while compute lives in the engine layer. That makes it relevant beyond one vendor because the architecture question, how to separate serving control from accelerator execution, recurs in multi-backend deployments.

## Architecture

xLLM consists of an engine layer that handles model computation and a service layer that handles scheduling and availability. The README calls this a service-engine decoupled architecture. The project lists accelerator backends for Ascend NPU, Cambricon MLU, Moore Threads MUSA, Hygon DCU, MetaX MACA, and Iluvatar CoreX, and it documents a hybrid KV-cache management path built on Mooncake with offloading and prefetching. Recent release notes emphasize day-zero or rapid support for model families such as GLM, Qwen, DeepSeek, and MiniMax. A published technical report describes the architecture and implementation; the README attributes production use at JD.com's retail business to the project, a claim not independently measured here.

## Ecosystem Position

xLLM overlaps with [vLLM](./vllm.md), [SGLang](./sglang.md), and [LMDeploy](./lmdeploy.md) as an LLM serving framework, but its hardware focus is the main differentiator. Compared with those projects, xLLM prioritizes Ascend and other Chinese accelerators and a decoupled service layer. It complements [Mooncake](../../tools/serving-and-deployment/mooncake.md) for KV-cache management and is not a direct replacement for a CUDA-only stack without testing on the target hardware. Teams choosing it should compare latency, supported operators, and model coverage on their actual accelerator rather than relying on GPU benchmarks from other engines.

## Getting Started

The README links a Quick Start, launch guide, online-service guide, offline-inference guide, and supported-model list under `docs.xllm-ai.com`, plus Docker images at `quay.io/xllm-ai/xllm`. Start from the repository and follow the documentation for your target accelerator:

```bash
git clone https://github.com/xLLM-AI/xllm.git
cd xllm
# Follow docs.xllm-ai.com "Quick Start" for the target accelerator and driver stack.
```

Model support and required driver versions are listed in the documentation; check the matrix before choosing an image or checkpoint.

## Key Use Cases

1. **Ascend or other non-NVIDIA deployment**: serve an open-weight model on hardware where the usual CUDA-first engines do not provide a supported path.
2. **Chinese model-family adoption**: test day-zero support for newly released GLM, Qwen, DeepSeek, or MiniMax checkpoints on your accelerator.
3. **Service and engine separation**: study or adopt a two-layer design in which scheduling is independent from model execution.
4. **Mooncake-backed KV cache**: evaluate hybrid KV-cache offloading for long-context or high-concurrency serving.

## Strengths

- Explicit multi-accelerator support matrix, including Ascend, Cambricon, Moore Threads, Hygon, MetaX, and Iluvatar.
- Service-engine decoupled architecture separates scheduling and availability from compute.
- OpenAtom Foundation governance, active day-zero model announcements, documentation, and a technical report.
- Apache-2.0 license and published container images.

## Limitations

- Hardware and driver compatibility is narrow and changes by accelerator; the listed support matrix is not a guarantee for a given chip SKU, driver, or operator.
- The JD.com production claim is the project's own statement and has not been independently validated in this entry.
- Most published benchmarks and model-support news focus on Chinese model families and accelerators; performance on other workloads needs local measurement.
- The ecosystem, integrations, and community size are smaller than vLLM's, so third-party examples and debugging answers are thinner.
- A two-layer service and engine architecture adds deployment components and observability requirements compared with a single-process server.

## Relation to the Arsenal

xLLM is the accelerator-diverse alternative beside [vLLM](./vllm.md), [SGLang](./sglang.md), and [LMDeploy](./lmdeploy.md). It pairs with [Mooncake](../../tools/serving-and-deployment/mooncake.md) for KV-cache management and reads alongside the inference-engine entries in this phase; for NVIDIA-only serving, vLLM or TensorRT-LLM remain the more common comparison points.

## Resources

- [GitHub repository](https://github.com/xLLM-AI/xllm)
- [xLLM documentation](https://docs.xllm-ai.com/)
- [xLLM quick start](https://docs.xllm-ai.com/en/getting_started/quick_start/)
- [xLLM technical report](https://arxiv.org/abs/2510.14686)
- [Container images](https://quay.io/repository/xllm-ai/xllm?tab=tags)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
