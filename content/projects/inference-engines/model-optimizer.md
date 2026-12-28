---
id: model-optimizer
name: NVIDIA Model Optimizer (ModelOpt)
version_tracked: null
artifact_type: framework
category: llms
subcategory: quantization
description: NVIDIA library for quantization, pruning, distillation, NAS, speculative decoding, and sparsity across PyTorch, ONNX, and Hugging Face models
github_url: https://github.com/NVIDIA/Model-Optimizer
license: Apache-2.0
primary_language: Python
org_or_maintainer: NVIDIA
tags:
  - inference
  - quantization
  - distillation
  - efficiency
  - llm
maturity: beta
cost_model: open-source
github_stars: 5880
github_stars_last_30d: 12
trending_score: 31
last_commit: "2026-12-28"
docs_url: https://nvidia.github.io/Model-Optimizer
demo_url: null
paper_url: null
paper_id: null
phase: inference-engine
domain:
  - general-purpose
  - language
relation_to_stack:
  - build-on-top
  - deploy-as-is
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - NVIDIA model compression toolkit that composes quantization, pruning, distillation, NAS, and sparsity into deployable checkpoints
best_for:
  - You need to quantize or sparsify a Hugging Face, PyTorch, or ONNX model for an NVIDIA deployment stack
  - You want to compose techniques such as quantization, pruning, distillation, and speculative decoding through Python APIs
  - You are preparing models for TensorRT-LLM, TensorRT, or vLLM and want NVIDIA-supported optimization recipes
avoid_if:
  - Your deployment target is CPU-only, Apple Silicon, or a non-NVIDIA accelerator path where these techniques may not be supported
  - You need a simple weight-only quantizer with no NVIDIA runtime; a smaller community tool may be enough
  - You cannot run calibration or validate accuracy regressions after optimization
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - llm-compressor
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent experiments with NVIDIA Model Optimizer (https://torus.ai/blog/smaller-faster-still-accurate-a-look-at-nvidia-model-optimizer, 2026-12-19) on 2026-12-25; no hands-on run.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

NVIDIA Model Optimizer, or ModelOpt, is a Python library of model optimization techniques. The README lists quantization, pruning, neural architecture search, distillation, speculative decoding, and sparsity, with support for Hugging Face, PyTorch, or ONNX inputs and exports intended for deployment in NVIDIA stacks such as TensorRT-LLM, TensorRT, and vLLM. It is part of NVIDIA's tooling for compressing models before serving.

## Why it's in the Arsenal

- It bundles several optimization families in one library rather than requiring a separate tool for quantization, pruning, distillation, and speculative decoding.
- The README documents integration with NVIDIA deployment frameworks, so it is relevant when the serving target is TensorRT-LLM or TensorRT.
- Python APIs let teams compose techniques and export optimized checkpoints instead of hand-editing model weights.

## Architecture

ModelOpt accepts a PyTorch, ONNX, or Hugging Face model and applies configurable transformations such as quantization, pruning, sparsity, distillation, NAS, or speculative decoding. The README describes Python APIs for composing techniques and exporting an optimized checkpoint, and names integrations with NVIDIA deployment tools and model frameworks. Recipes and model support vary by technique and hardware; some methods require calibration or teacher models, and the resulting artifact must be loaded by a compatible runtime. The documentation site is the source for the model support matrix, deprecation policy, and per-technique examples.

## Ecosystem Position

Model Optimizer overlaps LLM Compressor on quantization, but it is broader and NVIDIA-centric: LLM Compressor targets the vLLM compressed-tensors path, while ModelOpt covers a larger family of optimization techniques and NVIDIA deployment stacks. Compared with a single-purpose quantization script, it offers a unified API and documented model support matrix. It is not a serving engine, and teams targeting non-NVIDIA hardware should check that the chosen technique is supported before adopting it.

## Getting Started

Install with `pip install -U nvidia-modelopt[all]` in a compatible Python/PyTorch environment, choose a technique and recipe from the documentation, and run it on a small model first. Export an optimized checkpoint and load it in the intended runtime; compare accuracy and latency against the original. The README links the support matrix, technique docs, and examples; start with a supported model and a simple quantization recipe.

## Key Use Cases

1. **Quantization for TensorRT-LLM or vLLM**: produce an optimized checkpoint in a format the serving runtime understands.
2. **Pruning and sparsity experiments**: reduce model size or computation while measuring quality and hardware speedups.
3. **Distillation or speculative decoding**: train or attach auxiliary components to accelerate inference under NVIDIA tooling.

## Strengths

- Wide technique coverage under one Python API.
- NVIDIA-backed documentation, model support matrix, and deployment integrations.
- Accepts PyTorch, ONNX, and Hugging Face models and exports optimized checkpoints.

## Limitations

- Benefits depend on NVIDIA hardware and runtime compatibility; a checkpoint optimized for one precision or accelerator family may not port cleanly.
- Optimization can reduce accuracy, and several techniques require calibration data, teacher models, or careful hyperparameters; NVIDIA's recipes still need task-level evaluation.
- The library has a large API surface and a model support matrix that changes by release; no optimization run was performed here, so check the matrix and test your exact model and serving stack.

## Relation to the Arsenal

Model Optimizer belongs in the inference-engine phase beside LLM Compressor as the NVIDIA-centric optimization path. Read it when preparing models for TensorRT-LLM, TensorRT, or vLLM on NVIDIA hardware, and pair it with evaluation entries to verify post-optimization quality.

## Resources

- [GitHub repository](https://github.com/NVIDIA/Model-Optimizer)
- [Model Optimizer documentation](https://nvidia.github.io/Model-Optimizer)
- [Technique and support matrix](https://nvidia.github.io/Model-Optimizer/)
