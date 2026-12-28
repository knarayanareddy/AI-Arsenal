---
id: sana
name: SANA
version_tracked: null
artifact_type: model
category: multimodal
subcategory: open-source-models
description: NVlabs family of efficient generative models and training/inference engines for image, video, world modeling, and robotics
github_url: https://github.com/NVlabs/Sana
license: Apache-2.0
primary_language: Python
org_or_maintainer: NVIDIA Labs
tags:
  - multimodal
  - vision
  - inference
  - training
  - efficiency
maturity: beta
cost_model: open-source
github_stars: 10097
github_stars_last_30d: 8
trending_score: 31
last_commit: "2026-12-26"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: foundation-model
domain:
  - vision
  - multimodal
relation_to_stack:
  - study-and-reference
  - build-on-top
health_signals:
  - actively-maintained
  - org-backed
  - research-origin
ecosystem_role:
  - NVIDIA Labs generative model family with efficient image, video, audio-video, world-model, and robotics training and inference code
best_for:
  - You want an open generative model family spanning image, video, synchronized audio-video, world modeling, and robotics experiments
  - You need efficient diffusion or flow-model training and inference code that integrates with diffusers, ComfyUI, and SGLang
  - You are benchmarking efficient generation or RL fine-tuning of generative models on NVIDIA GPUs
avoid_if:
  - You need one stable production image API; Sana is a research model family with multiple generations and subprojects
  - Your hardware cannot run a billion-parameter video or image diffusion model
  - You need a general-purpose language model; Sana targets generative visual and multimodal world models
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: NVlabs/Sana repo (10,089 stars, Apache-2.0, push 2026-12-24) and README. Independent: Science Underway (https://scienceunderway.com/articles/nvidia-sana-video-2-5-makes-video-with-sound-faster-than-ltx-2-5) confirms the 16B SANA-Video 2.5 audio-video release and notes speed claims are author-reported without a human preference study. No model run."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

SANA is NVIDIA Labs' family of efficient generative models and full-stack training and inference engines for image, video, world modeling, and robotics. The repository spans SANA, SANA-1.5, SANA-Sprint, SANA-Video, SANA-Video 2.0 and 2.5, SANA-WM, SANA-Streaming, SANA-Robot, and Sol-RL. Its README highlights SANA-Video 2.5, a 16B text-to-video model with synchronized stereo audio at 768p and up to fifteen seconds, and Sol-RL for reinforcement-learning-based improvement.

## Why it's in the Arsenal

- It is an active NVIDIA research family that covers image, video, audio-video, world-model, and robotics generation with code and weights.
- Efficiency is an explicit goal: SANA-Video 2.5 includes a four-step model and a claim of generating a five-second clip in 2.9 seconds on one GB200.
- Training and inference code are available alongside integrations with diffusers, ComfyUI, and SGLang, making it testable beyond a paper.

## Architecture

The Sana repository groups efficient generative-model variants that use compact diffusion or flow-style backbones and optimized kernels for image and video generation. SANA-Video 2.5 adds a synchronized stereo audio path to a 16B text-to-video model, with multi-step and four-step inference variants. Sol-RL combines NVFP4 rollout with BF16 training for faster RL convergence. The code includes training pipelines, inference scripts, a model zoo, diffusers and ComfyUI integration, and ties to papers and project pages; each subproject has its own configuration and hardware requirements.

## Ecosystem Position

SANA overlaps open image and video generation models such as Stable Diffusion derivatives, Open-Sora, and video generators, but it is a multi-generation research family with an explicit efficiency and training-infrastructure focus. Compared with a single image model, it spans video, audio-video, world modeling, and robotics; compared with a hosted generative API, it provides weights and training code. It is not an interactive creative studio or a production content service, and teams should compare output quality, latency, and licence on their target hardware.

## Getting Started

Install the relevant subproject dependencies, then use the model-zoo and inference scripts or the diffusers, ComfyUI, or SGLang integration for the variant you need. The README shows a SANA-Video 2.5 release demo and links documentation, weights, and papers; start with a single image or a short video on a supported GPU before attempting a 16B video model or training run.

## Key Use Cases

1. **Efficient image generation**: test Sana image models for low-step or higher-throughput generation on NVIDIA GPUs.
2. **Video with audio generation**: experiment with SANA-Video 2.5 text-to-video and synchronized stereo audio at short durations.
3. **Generative model research**: train, fine-tune, or RL-optimize models using the released pipelines and Sol-RL code.

## Strengths

- The repository is organized as a model zoo with per-subproject docs and weights, so a team can inspect one variant without treating the whole family as a monolith.
- Efficiency work is visible in the code and papers, including four-step video variants and NVFP4 rollouts in Sol-RL, giving engineers concrete methods to compare rather than only headline demos.
- NVIDIA Labs backing and diffusers and ComfyUI hooks shorten the path from a checkpoint to an existing generation workflow, though each subproject still needs its own setup.

## Limitations

- The family changes quickly across many subprojects; code, weights, and hardware requirements differ per variant, so pin a version and follow the specific README page.
- Video and audio-video models are large and require powerful NVIDIA GPUs; README speed claims (such as a five-second clip in 2.9 seconds) are self-reported on specific hardware and were not reproduced here.
- Research outputs can have quality, safety, and licensing issues for generated media; review model licences and implement content policies before using generated media in products.

## Relation to the Arsenal

SANA belongs in the foundation-models phase as a generative image, video, and world-model family. Read it alongside other multimodal generation projects and with evaluation tooling for output quality and safety. It is a research and training reference, not a ready-made content platform.

## Resources

- [GitHub repository](https://github.com/NVlabs/Sana)
- [SANA project and docs](https://nvlabs.github.io/Sana/)
- [SANA-Video 2.5 release](https://nvlabs.github.io/Sana/Video25/)
