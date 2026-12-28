---
id: llm-compressor
name: LLM Compressor
version_tracked: null
artifact_type: framework
category: llms
subcategory: quantization
description: Library for quantizing, compressing, and optimizing LLMs for production inference with vLLM using compressed-tensors
github_url: https://github.com/vllm-project/llm-compressor
license: Apache-2.0
primary_language: Python
org_or_maintainer: vLLM Project
tags:
  - llm
  - inference
  - quantization
  - efficiency
maturity: beta
cost_model: open-source
github_stars: 4057
github_stars_last_30d: 0
trending_score: 30
last_commit: "2026-12-25"
docs_url: null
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
  - Compression library that applies weight, activation, attention, and KV-cache quantization and exports vLLM-ready compressed-tensors checkpoints
best_for:
  - You need to quantize a Hugging Face model for vLLM and want a library that handles weights, activations, attention, and KV cache consistently
  - You want compressed checkpoints in the compressed-tensors format so the same artifact loads in vLLM
  - You need DDP or disk offloading to compress very large models with limited hardware
avoid_if:
  - You are serving with a runtime other than vLLM and cannot consume compressed-tensors checkpoints
  - Your task needs no quantization and the model already fits comfortably; adding calibration and compression steps introduces quality risk and work
  - You need a no-code service; LLM Compressor is a Python library with recipes, calibration, and command-line or code workflows
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - model-optimizer
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent measured comparison including LLM Compressor (https://theservingstack.com/quantization-tools, 2026-11-02) on 2026-12-25; no hands-on run.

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

LLM Compressor is the vLLM project's library for optimizing models for deployment with vLLM. The README lists quantization algorithms and transforms for weights, activations, KV cache, and attention, integration with Hugging Face models and repositories, output in the compressed-tensors format compatible with vLLM, and DDP or disk offloading for compressing very large models. It is installed as a Python package and used alongside vLLM.

## Why it's in the Arsenal

- It is the compression path aligned with vLLM, so a quantized artifact can be produced and served without a format conversion detour.
- It covers more than weight-only quantization: activations, attention, and KV cache are part of the compression surface.
- Support for DDP and disk offload makes very large models practical to compress on limited hardware.

## Architecture

LLM Compressor applies a recipe of quantization algorithms and transforms to a Hugging Face or PyTorch model, calibrates on data where required, and saves the result as a compressed-tensors checkpoint that vLLM loads. The README groups support by precision and algorithm, and examples cover weight-only, weight-and-activation, attention, KV-cache, architecture-specific, and non-uniform quantization. For huge models, distributed data parallel compression and disk offloading reduce the memory requirement. The library is Python and depends on PyTorch and vLLM-compatible model definitions; calibration data and recipe choice are central to the resulting quality.

## Ecosystem Position

LLM Compressor overlaps NVIDIA Model Optimizer on quantization and compression, but its output and integration target is the open vLLM ecosystem and compressed-tensors format rather than NVIDIA-specific deployment stacks. Compared with a generic quantization script, it provides recipes, calibration, and vLLM-validated output. It is complementary to vLLM serving and to evaluation tooling that checks quality after compression; it is not a serving engine itself.

## Getting Started

Install with `pip install llmcompressor` and `pip install vllm` in a compatible PyTorch environment, choose a recipe for your target precision and model architecture, and run the documented end-to-end examples with a calibration dataset. Save the compressed checkpoint, load it in vLLM, and compare task quality and latency against the unquantized baseline before deploying.

## Key Use Cases

1. **vLLM deployment compression**: quantize a Hugging Face model to FP8/INT4 or another supported recipe and serve the compressed-tensors checkpoint in vLLM.
2. **KV-cache and attention compression**: reduce memory for long-context serving with attention or KV-cache quantization recipes.
3. **Large-model compression**: use DDP or disk offload to quantize a model that exceeds a single GPU's memory.

## Strengths

- Because it is maintained inside the vLLM project, the compressed-tensors output format and the vLLM loader evolve together instead of through a third-party conversion step.
- The recipe surface goes beyond weight-only quantization: calibration-aware transforms can target activations and KV cache, which matters when long-context memory is the constraint.
- DDP and disk offload paths make compressing models larger than a single GPU feasible, though they add coordination time and storage overhead.

## Limitations

- Quantization can reduce accuracy or break edge cases; every recipe needs calibration data and task-level evaluation, and a lower memory footprint does not guarantee acceptable quality.
- Recipes and supported architectures depend on PyTorch, vLLM, and hardware compatibility; a checkpoint optimized for one precision or GPU family may not transfer cleanly.
- The library is a Python workflow with dependencies and calibration steps, not a one-click optimizer; no compression or serving test was performed here, and README results are documented examples rather than guarantees for your model.

## Relation to the Arsenal

LLM Compressor belongs in the inference-engine phase beside vLLM and Model Optimizer as the open compression path. Read it before deployment when memory, latency, or cost requires quantization; pair it with evaluation entries to verify quality after compression.

## Resources

- [GitHub repository](https://github.com/vllm-project/llm-compressor)
- [Getting started examples](https://github.com/vllm-project/llm-compressor#get-started)
- [vLLM](https://github.com/vllm-project/vllm)
