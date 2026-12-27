---
id: open-sora
name: Open-Sora
version_tracked: null
artifact_type: model
category: multimodal
subcategory: models
description: Open-source text/image-to-video generation model and training pipeline from HPC-AI Tech, aiming for an accessible reproduction of Sora-style video synthesis
github_url: "https://github.com/hpcaitech/Open-Sora"
license: Apache-2.0
primary_language: Python
org_or_maintainer: "HPC-AI Tech"
tags: [multimodal, vision, inference, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 29984
github_stars_last_30d: 812
trending_score: 55
last_commit: "2026-04-09"
docs_url: "https://github.com/hpcaitech/Open-Sora"
demo_url: null
paper_url: "https://arxiv.org/abs/2412.20404"
paper_id: null
hf_url: "https://huggingface.co/hpcai-tech"
model_sizes: []
benchmark_scores: []
supports_quantization: false
supported_formats: []
api_compatible: null
phase: foundation-model
domain: [vision]
relation_to_stack: [deploy-as-is, study-and-reference, fork-and-adapt]
health_signals: [org-backed, research-origin, community-driven]
ecosystem_role:
  - Leading open reproduction of text/image-to-video generation; the reference option for teams that want to self-host or study video diffusion rather than call a closed model like Sora, Runway, or Kling
best_for:
  - You need self-hostable text-to-video / image-to-video generation with open weights and an open training pipeline, so you can run on your own infra or fine-tune on custom data
  - You are studying or reproducing video-diffusion architecture and want a documented, end-to-end open codebase rather than a black-box API
avoid_if:
  - You want the highest-fidelity, longest, most controllable video today — closed frontier models (Sora, Kling, Runway) currently lead on raw output quality
  - You lack substantial GPU resources — video generation and especially any fine-tuning are heavy, and this is not a lightweight model
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: hpcaitech/Open-Sora README and arXiv:2412.20404. Independent: TechTalks analysis (https://bdtechtalks.com/2025/03/24/open-sora-2) covers Open-Sora 2.0's $200k training run and reported parity with HunyuanVideo and Runway Gen-3. Last commit 2026-04-09 is stale; no hands-on run."
added_date: "2026-07-08"
last_reviewed: "2026-12-26"
added_by: maintainer
reviewed_by: ai-assisted
buzz_sources: [{"source": "github-trending", "url": "https://github.com/hpcaitech/Open-Sora", "date": "2026-07-08", "description": "29,172 stars on GitHub as of 2026-07-08 (GitHub API)"}]
featured: false
status: active
---

## Overview

Open-Sora is an open-source project from HPC-AI Tech that provides models and a full training/inference pipeline for text-to-video and image-to-video generation. Its explicit goal is to make Sora-style video synthesis accessible and reproducible with open weights and documented data/training recipes.

## Why it's in the Arsenal

It is the most prominent open reproduction of modern video generation, giving practitioners a self-hostable and studyable alternative to closed video APIs. It is a reference/comparison point in the multimodal space — closed frontier models still lead on quality, which is stated honestly below.

## Architecture

Open-Sora follows the diffusion-transformer approach to video: a spatiotemporal latent diffusion model denoises video latents conditioned on text (and optionally an initial image), with a VAE encoding/decoding frames. The repo documents the data pipeline, training stages, and inference so the whole system can be reproduced or fine-tuned, not just run.

## Ecosystem Position

It competes with closed video models (OpenAI Sora, Kuaishou Kling, Runway) on capability and with other open video efforts on openness/quality. Its niche is an open, end-to-end, reproducible video-generation stack.

## Getting Started

```bash
git clone https://github.com/hpcaitech/Open-Sora
# install deps, download weights from Hugging Face (hpcai-tech), then run text/image-to-video inference
```

## Key Use Cases

1. **Taking the dependency**: the weights for Open-Sora are the small part — the commitment is context behaviour, licensing and hosting, and those three decide whether the checkpoint is usable in your product at all.
2. **What the Open-Sora scenarios have in common**: each turns on licence, context behaviour or hosting — the constraints a set of weights does not negotiate away.
3. **Before committing**: pick the criterion that would make you abandon this choice, write it down, and check it against a representative slice of your own data — a catalog entry can tell you what is claimed, only a run tells you what is true.

## Strengths

- What Open-Sora gives you that reading the feature list does not: open-Sora follows the diffusion-transformer approach to video: a spatiotemporal latent diffusion model denoises video latents conditioned on text (and optionally an initial image), with a VAE encoding/decoding frames. The repo documents the data pipeline, training stages, and inference so the whole system can be reproduced or fine-tuned, not just run, which is the part you have to evaluate against your own workload.
- It is a foundation-model entry in this catalog, so the comparison that matters is against the other foundation-model projects rather than against projects in adjacent phases.
- Recorded as beta, so the capability is real while the interface is still moving; pin the version you depend on rather than tracking head.

## Limitations

- Adoption risk for Open-Sora is mostly operational rather than technical — resource cost at your scale, dependency failure behaviour, and the upgrade path when interfaces move.
- The claims here come from the project's own documentation and public record, not from independent measurement on your workload; benchmark numbers in particular are point-in-time and harness-dependent.
- Open-Sora is beta, so the interface and even the scope can change between minor versions; any code written against it should be isolated behind your own boundary rather than imported directly across your codebase.

## Relation to the Arsenal

- Compare against closed video APIs and other open video projects before adopting.
- Reference this project by its canonical ID `open-sora`.
- Budget GPU capacity and a content-provenance policy before production use.

## Resources

- [GitHub Repository](https://github.com/hpcaitech/Open-Sora)
- [Report (arXiv)](https://arxiv.org/abs/2412.20404)
