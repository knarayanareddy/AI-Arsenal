---
id: mirage
name: MIRAGE
version_tracked: null
artifact_type: model
category: multimodal
subcategory: open-source-models
description: Family of streaming video models that decide on every frame whether to reply or stay silent
github_url: https://github.com/kyutai-labs/mirage
license: MIT
primary_language: Python
org_or_maintainer: Kyutai
tags:
  - multimodal
  - vision
  - streaming
  - research
  - voice
maturity: experimental
cost_model: open-source
github_stars: 27
github_stars_last_30d: 2
trending_score: 22
last_commit: "2026-12-08"
docs_url: https://kyutai.org/mirage
demo_url: https://mirage.kyutai.org
paper_url: https://arxiv.org/abs/2612.11602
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
  - Open streaming video assistant family whose models choose per frame whether to speak and can recall earlier visual events
best_for:
  - You are researching proactive streaming video assistants that watch a live feed and decide when to speak instead of waiting for a question
  - You need open models from 0.8B to 9B with training code, synthetic data pipelines, and an evaluation protocol
  - You want to reproduce or extend a frame-by-frame multimodal interaction design with a live stream
avoid_if:
  - You need a mature production video API with a support contract; this is a very new research release
  - Your hardware cannot run a 0.8B-9B video model with low-latency frame processing
  - You need high-resolution frame-by-frame analysis; MIRAGE processes roughly one frame per second
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - moss-vl
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and GPUJournal report on Kyutai MIRAGE (https://gpujournal.ai/story/kyutai-mirage-dec-8, 2026-12-08) on 2026-12-25; no hands-on run.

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

MIRAGE (Multimodal Interactive Real-time Assistants from Generated Episodes) is a family of seven streaming video models from Kyutai, ranging from 0.8B to 9B parameters. They watch live video at about one frame per second and talk with a user who can write at any time; on each frame the model decides whether to speak and what to say. The README gives examples such as staying silent until a specific bus appears or recalling a sign from hundreds of frames earlier, and the repository includes inference, training, synthetic data pipelines, and evaluation protocol.

## Why it's in the Arsenal

- Proactive, frame-by-frame speaking decisions are a distinct interaction pattern from request-response video QA.
- Kyutai releases weights, training code, synthetic data pipelines, and an evaluation protocol, making the research reproducible.
- It is backed by an organization known for open real-time audio and multimodal research, with a live demo and paper.

## Architecture

MIRAGE processes a live video stream one frame per second and generates text responses while deciding at each frame whether to stay silent or speak. It uses cross-attention vision fusion and is trained in three phases with synthetic episodes from two data pipelines, MIRAPIX and MIRAVID, which provide exact frames where a reply should occur. The repository contains seven model sizes, inference and training code, an evaluation protocol, and links to Hugging Face weights and the MIRAVID dataset. The live demo is WebRTC-based and a project page summarizes results.

## Ecosystem Position

MIRAGE overlaps MOSS-VL and other video-language models, but it emphasizes proactive speech timing and silence decisions on a live stream rather than offline long-video QA. Compared with a turn-based video assistant, it changes the interaction contract to frame-level decisions; compared with a text chat model, it adds vision and timing. It is not a video generation system or a general VLM, and its small public adoption reflects how new the repository is.

## Getting Started

Follow the install and quick-start instructions, then run the live demo path or load a model from the linked Hugging Face collection. For training or reproduction, use the repository's synthetic data pipelines and three-phase recipe as documented. Start with the smallest 0.8B model and a recorded stream before attempting a live feed; the README links the paper, blog, models, and evaluation protocol.

## Key Use Cases

1. **Proactive video monitoring**: watch a stream and speak only when a specified event occurs, staying silent otherwise.
2. **Visual memory research**: test recall questions about events observed hundreds of frames earlier.
3. **Streaming data curriculum work**: reuse MIRAPIX and MIRAVID pipelines to study when-to-speak supervision.

## Strengths

- Open weights, training code, data pipelines, and evaluation protocol for proactive streaming video.
- A range of model sizes from 0.8B to 9B and a public live demo.
- Organization-backed MIT release with a paper and blog post.

## Limitations

- The repository had only tens of stars at review time and was published in December 2026; APIs, weights, and behavior should be treated as experimental.
- One frame per second limits fast-event detection, and running video models with low latency requires a capable GPU; README performance and main-finding claims are author-reported and were not reproduced here.
- Proactive assistants that speak without a prompt can interrupt or miss events; timing quality needs evaluation on your own streams, and no model run was performed for this entry.

## Relation to the Arsenal

MIRAGE belongs in the foundation-models phase as an open streaming-video assistant family. Read it alongside MOSS-VL for streaming video understanding and with evaluation entries for timing-sensitive metrics. It is a research reference for proactive multimodal interaction, not a production recommendation.

## Resources

- [GitHub repository](https://github.com/kyutai-labs/mirage)
- [MIRAGE project page](https://kyutai.org/mirage)
- [MIRAGE live demo](https://mirage.kyutai.org)
- [Paper](https://arxiv.org/abs/2612.11602)
