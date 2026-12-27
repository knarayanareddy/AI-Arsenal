---
version_tracked: null
demo_url: null
paper_url: null
paper_id: null
model_sizes: []
benchmark_scores: []
supports_quantization: false
supported_formats: []
api_compatible: null
org_or_maintainer: transformerlab
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
reviewed_by: ai-assisted
buzz_sources: []
featured: false
github_stars_last_30d: 93
trending_score: 22
added_date: '2026-07-12'
last_reviewed: '2026-12-27'
added_by: maintainer
status: archived
id: transformerlab
name: Transformer Lab
artifact_type: platform
category: tooling
subcategory: fine-tuning
description: "Archived 2026-12-13: open desktop research environment to download, train, fine-tune, evaluate, and chat with LLMs and diffusion models"
github_url: https://github.com/transformerlab/transformerlab-app
license: AGPL-3.0
primary_language: Python
tags:
  - fine-tuning
  - evaluation
  - llm
  - self-hosted
maturity: beta
cost_model: open-source
github_stars: 5195
last_commit: '2026-12-13'
docs_url: "https://github.com/transformerlab/transformerlab-app#readme"
phase: training-and-alignment
domain:
  - language
  - multimodal
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - org-backed
ecosystem_role:
  - A GUI research workbench that unifies model download, fine-tuning, evaluation, and inference across local and remote hardware.
best_for:
  - You want a desktop app to experiment with fine-tuning, evaluation, and inference without stitching CLIs together
  - You need to move workloads seamlessly between local hardware and a remote GPU cluster from one UI
avoid_if:
  - You need headless, scriptable automation in CI, where a GUI workbench is the wrong shape
  - AGPL-3.0 licensing conflicts with how you intend to distribute derivatives
enrichment_notes: "Refreshed 2026-12-27: GitHub verified 5,195 stars, last push 2026-12-13. Upstream repository archived by its owner on 2026-12-13 and marked no longer maintained; lab.cloud now describes Transformer Lab Primus. Source-based check; no hands-on run."
---

## Overview

> **Archived:** the upstream repository was archived by its owner on 2026-12-13 and is marked no longer maintained. Use it as a historical reference only; the lab.cloud site now describes a different product (Transformer Lab Primus).

Transformer Lab is an open-source desktop research environment for working with LLMs and diffusion models. Through a graphical app it lets researchers download models, run fine-tuning and reinforcement-style training, evaluate on benchmarks, generate data, and chat with models, and it can orchestrate these workloads on local hardware or scale them out to remote GPU clusters from the same interface.

## Why it's in the Arsenal

It consolidates the fragmented experiment loop, download, train, evaluate, infer, into one workbench with a plugin system, which is a distinct, accessible contribution for researchers who otherwise juggle many separate CLIs.

## Architecture

The application is an Electron-style desktop front end talking to a Python backend that manages model downloads, training jobs (including LoRA/full fine-tuning and preference methods), evaluation harnesses, and an inference server for chat. A plugin architecture adds trainers, evaluators, and data generators, and a remote-execution layer lets the same UI dispatch jobs to a GPU server or cluster rather than only the local machine.

## Ecosystem Position

Transformer Lab competes with GUI tools like H2O LLM Studio and with code-first training stacks, differentiating by covering the whole experiment loop (including evaluation and inference) in one desktop app that serves models for chat, with local-to-cluster GPU orchestration. Compared with headless libraries it favors interactive exploration, and compared with single-purpose GUIs it is broader across the lifecycle.

## Getting Started

Download and install the desktop app, connect local or remote compute, use the UI to download a base model, then run a fine-tuning or evaluation plugin and open the chat tab to interact with the resulting model.

## Key Use Cases

Interactive fine-tuning and evaluation; hands-on model experimentation; local-to-cluster job orchestration from a GUI; teaching and exploratory research on open models.

## Strengths

End-to-end experiment loop in one app, plugin extensibility, local and remote execution, LLM and diffusion support, active organizational backing, and cross-platform desktop packaging.

## Limitations

The GUI workbench is unsuited to headless CI automation, the AGPL-3.0 license has real distribution implications for derivatives, meaningful training still needs local or remote GPU resources, and the plugin ecosystem and remote-execution features are still maturing.

## Relation to the Arsenal

It is an interactive workbench spanning the training-and-alignment and evaluation areas alongside the code-first tools.

## Resources

- [Archived GitHub repository](https://github.com/transformerlab/transformerlab-app)
- [Archived project README](https://github.com/transformerlab/transformerlab-app#readme)
