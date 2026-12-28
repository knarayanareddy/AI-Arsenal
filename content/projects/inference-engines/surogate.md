---
id: surogate
name: Surogate Engine
version_tracked: null
artifact_type: framework
category: llms
subcategory: inference-engines
description: Native C++/CUDA toolkit that combines LLM fine-tuning and serving with GGUF, FP4, BF16, and FP8 support
github_url: https://github.com/invergent-ai/surogate
license: Apache-2.0
primary_language: C++
org_or_maintainer: Invergent AI
tags:
  - llm
  - inference
  - fine-tuning
  - quantization
  - local
maturity: beta
cost_model: open-source
github_stars: 905
github_stars_last_30d: 2
trending_score: 30
last_commit: "2026-12-24"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain:
  - general-purpose
  - language
relation_to_stack:
  - deploy-as-is
  - study-and-reference
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Dual native training and serving toolkit that carries a model from fine-tuning to HTTP serving in one C++/CUDA stack
best_for:
  - You want one native C++/CUDA stack for fine-tuning a model and serving the result on NVIDIA GPUs without switching runtimes
  - You need GGUF, NVFP4, BF16, or FP8 support with LoRA, QLoRA, GRPO, DPO, or distillation in the training path
  - You are benchmarking training and serving throughput on consumer or datacenter NVIDIA GPUs and want an inspectable implementation
avoid_if:
  - You need a mature training ecosystem with broad model coverage and community recipes; Surogate is new and lists a narrower model set
  - You do not have NVIDIA CUDA hardware or need CPU/Apple Silicon support
  - You need a managed service or a long-term stability guarantee; this is an early project with self-reported benchmarks
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - llama-cpp
integrates_with: []
corresponding_tool_entry: null
added_date: '2026-12-25'
added_by: repo-maintainer
buzz_sources: []
featured: false
status: active
enrichment_status: reviewed
last_reviewed: '2026-12-26'
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official repo (Apache-2.0; 903 stars; pushed 2026-12-24) and porsync independent RTX 5060 Ti benchmark (https://www.porsync.com/research/surogate-llama-cpp-9b-16gb-wsl-comparison). Confirms README training/serving claims and shows Surogate 1.5.15 at ~78% of llama.cpp correct answers/hour on a 9B model; no local run."
---

## Overview

Surogate Engine is a native C++/CUDA LLM training and serving toolkit from Invergent AI. The README describes two engines under one workflow: a training engine that handles pretraining, LoRA/QLoRA fine-tuning, GRPO or DPO optimization, and distillation, and a serving engine that exposes familiar HTTP APIs. It supports GGUF, NVFP4, BF16, and FP8, and publishes training and serving throughput comparisons against Unsloth and llama.cpp.

## Why it's in the Arsenal

- It covers the fine-tune-to-serve path in one native stack instead of requiring separate training and inference tools and a conversion step.
- The combination of multiple training methods and multiple numeric formats makes it an interesting option for NVIDIA GPU experimentation.
- A single codebase in C++/CUDA is easier to inspect for kernel and memory behavior than a stack of Python wrappers.

## Architecture

Surogate contains a training engine and a serving engine written in C++/CUDA. The training side supports pretraining, LoRA and QLoRA, GRPO, DPO, and teacher distillation, and exports models for serving; the serving side runs HTTP APIs and handles text generation under concurrent requests. The README lists supported formats (GGUF, NVFP4, BF16, FP8), a model and GPU compatibility table, and links its benchmark methodology. Installation is available through a prebuilt wheel or Docker image, and models can be served directly or fine-tuned and then served in the same workflow.

## Ecosystem Position

Surogate overlaps llama.cpp and vLLM on serving, and Unsloth on fine-tuning, but it combines both sides in a native C++/CUDA toolkit rather than a Python-centric training library or a multi-backend serving engine. Compared with a single-purpose trainer, it carries a model straight to HTTP serving; compared with mature runtimes, its hardware and model coverage is narrower. It is not a managed cloud service, and teams should compare training throughput, serving throughput, and model support on their hardware rather than relying only on README tables.

## Getting Started

Install a prebuilt wheel or run the Docker image with GPU access, then follow the README quick-start to serve a supported model or train an adapter. Start with a small LoRA experiment on one GPU, serve the result through the HTTP API, and compare throughput and quality against your current training and serving stack. The docs link benchmarks, models, and examples.

## Key Use Cases

1. **Adapter iteration on one GPU**: run a LoRA or QLoRA experiment and serve the adapter immediately to inspect behavior before committing to a larger training run.
2. **Numeric-format evaluation**: compare BF16, FP8, NVFP4, and GGUF behavior and throughput on the same model and prompt set.
3. **Throughput benchmarking**: reproduce the README training and serving comparisons against Unsloth and llama.cpp on your own NVIDIA GPU and workload.

## Strengths

- Unified training and serving toolkit in one native codebase.
- Multiple training methods and numeric formats, with prebuilt wheel and Docker install paths.
- Organization-backed Apache-2.0 project with published benchmark links.

## Limitations

- The project is young with under a thousand stars; model coverage, API stability, and production hardening are far below mature training and serving stacks.
- NVIDIA CUDA hardware is required, and building or tuning native kernels can be sensitive to GPU architecture, driver versions, and numeric formats.
- README throughput claims are self-reported on selected hardware and models; independent reproduction is needed, and no training or serving run was performed here.

## Relation to the Arsenal

Surogate belongs in the inference-engine phase as a combined training and serving toolkit. Read it beside llama.cpp for local serving and Unsloth or other fine-tuning frameworks for training, when you want one native stack for both. It is a study-and-reference entry for NVIDIA GPU efficiency experiments, not a default production platform.

## Resources

- [GitHub repository](https://github.com/invergent-ai/surogate)
- [Surogate benchmarks](https://github.com/invergent-ai/surogate/tree/main/docs/reference)
- [Surogate website](https://surogate.ai)
