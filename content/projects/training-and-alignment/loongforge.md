---
id: loongforge
name: LoongForge
version_tracked: null
artifact_type: framework
category: llms
subcategory: fine-tuning
description: Baidu training framework for LLMs, VLMs, diffusion, and embodied models with configs for 40+ open models and large-scale runs
github_url: https://github.com/baidu-baige/LoongForge
license: Apache-2.0
primary_language: Python
org_or_maintainer: Baidu AI Cloud Baige
tags:
  - llm
  - training
  - fine-tuning
  - multimodal
  - efficiency
maturity: beta
cost_model: open-source
github_stars: 1161
github_stars_last_30d: 4
trending_score: 30
last_commit: "2026-12-28"
docs_url: https://loongforge.readthedocs.io/en/latest/index.html
demo_url: null
paper_url: null
paper_id: null
phase: training-and-alignment
domain:
  - general-purpose
  - vision
relation_to_stack:
  - build-on-top
  - deploy-as-is
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Baidu training stack spanning LLM, VLM, diffusion, and embodied-model pretraining, SFT, and LoRA on NVIDIA GPUs and Kunlun XPUs
best_for:
  - You need one training framework that covers language, vision-language, diffusion, and embodied models with ready configs for 40+ open models
  - You want pretraining, mid-training, SFT, and LoRA from a Megatron-LM and torch-native base with checkpoint conversion and data preprocessing tools
  - You are running on NVIDIA GPUs or Kunlun XPUs and want a Baidu-backed framework proven in enterprise-scale training environments
avoid_if:
  - You need a simple single-GPU fine-tuning script; this framework targets multi-GPU and cluster training with substantial configuration
  - You need a mature, globally adopted community with extensive third-party recipes; the repository is newer and smaller than the largest training stacks
  - Your hardware or model architecture falls outside the supported NVIDIA or Kunlun matrix
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and Hacker News discussion https://news.ycombinator.com/item?id=48221214 (2026-05-21; 10 points, 2 comments) on 2026-12-25; no hands-on run.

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

LoongForge is an open-source training framework from Baidu AI Cloud's Baige team. The README describes faster training for mainstream LLMs, VLMs, diffusion, and embodied models on NVIDIA GPUs and Kunlun XPUs, with ready configs for more than 40 open models, checkpoint conversion and data preprocessing tools, and support for pretraining, mid-training, SFT, and LoRA. It is built on Megatron-LM and torch-native backends and is derived from Baidu's internal training stack.

## Why it's in the Arsenal

- It covers four model families (LLM, VLM, diffusion, embodied) and several training stages in one framework rather than separate tools per modality.
- Configs for 40+ models and checkpoint conversion reduce the setup work for teams training open-weight models.
- Baidu's enterprise origin and support for both NVIDIA and Kunlun XPUs make it a distinct hardware-scale reference.

## Architecture

LoongForge layers configurations and launch scripts over Megatron-LM and torch-native backends. It supplies data preprocessing, checkpoint conversion, pretraining, mid-training, SFT, and LoRA workflows, with per-model configs for language, vision-language, diffusion, and embodied architectures. The README lists supported models such as Pi0.5, GR00T-N1.7, FastWAM, Cosmos3, DreamZero, DeepSeek-V4, GLM-5.3, and Kimi-K3, and documents Docker-based quick starts by hardware and modality. The framework reports training-loss alignment with baselines and throughput comparisons; distribution happens through PyPI packages and Docker images.

## Ecosystem Position

LoongForge overlaps general training frameworks such as Megatron-LM and fine-tuning tools such as Axolotl, but it spans LLM, VLM, diffusion, and embodied models in one stack with a vendor-backed run path. Compared with a single-GPU trainer, it is oriented to multi-node and accelerator-scale training; compared with a foundation-model library, it focuses on training execution, configs, and checkpoint conversion. It is not an inference server, and teams should compare supported models and hardware rather than assuming parity with larger training ecosystems.

## Getting Started

Use the Docker image as shown in the README, then pick a tutorial by hardware and modality, such as an LLM or VLM SFT config, and run the documented launch script against your dataset. Start with a small model and a short run to verify checkpoint conversion, loss behavior, and throughput before scaling to many GPUs or XPUs. The README links performance tables and model lists; check that your accelerator and model are in the supported matrix.

## Key Use Cases

1. **Multi-model post-training**: run SFT or LoRA on language and vision-language models with shared launch and data tooling.
2. **Diffusion or embodied-model training**: start from a provided config for generative or robotics policies instead of building a custom trainer.
3. **Large-scale Baidu-stack deployment**: train on NVIDIA or Kunlun XPUs with a framework whose origin is enterprise production training.

## Strengths

- Broad modality coverage and multiple training stages in one framework.
- Ready configs for many open models plus checkpoint conversion and preprocessing tools.
- Organization-backed Apache-2.0 project with Docker and cluster-oriented workflows.

## Limitations

- The repository is young and has a modest public star count relative to established training frameworks, so community support and third-party recipes are thinner.
- Cluster training, Megatron-based parallelism, and vendor hardware bring substantial configuration and operational complexity; README throughput and production-scale claims are self-reported and were not reproduced here.
- Supported models and accelerators are a curated matrix; custom architectures or unsupported hardware may require significant porting work.

## Relation to the Arsenal

LoongForge belongs in the training-and-alignment phase as a multi-modality training framework. Read it when the question is how to pretrain or fine-tune LLMs, VLMs, diffusion, or embodied models on NVIDIA or Kunlun hardware, not when choosing an inference server. Pair it with evaluation and checkpoint-management entries.

## Resources

- [GitHub repository](https://github.com/baidu-baige/LoongForge)
- [LoongForge documentation](https://loongforge.readthedocs.io/en/latest/index.html)
- [Model support and quick start](https://github.com/baidu-baige/LoongForge#-quick-start)
