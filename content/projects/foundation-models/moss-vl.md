---
id: moss-vl
name: MOSS-VL
version_tracked: null
artifact_type: model
category: multimodal
subcategory: open-source-models
description: Open-weight 11B model series for long-form and real-time video understanding built on a unified cross-attention architecture
github_url: https://github.com/OpenMOSS/MOSS-VL
license: Apache-2.0
primary_language: Python
org_or_maintainer: OpenMOSS
tags:
  - llm
  - multimodal
  - vision
  - streaming
  - inference
maturity: beta
cost_model: open-source
github_stars: 877
trending_score: 0
last_commit: '2026-12-03'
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
  - Open 11B video-understanding family with Realtime, Instruct, and Base variants sharing a cross-attention architecture
best_for:
  - You need an open-weight model that watches a continuous video stream and can answer in real time while new frames arrive
  - You want to compare long-video understanding against real-time streaming behavior across Realtime, Instruct, and Base checkpoints
  - You are building a video assistant and need weights, inference code, and fine-tuning guidance under a permissive licence
avoid_if:
  - You need a small model that runs comfortably on a laptop; the 11B series and streaming video workload require a serious GPU
  - You need general audio-visual dialogue or generation; this series targets video understanding and time-grounded answering
  - You require a long-stable production API; this is a research model release whose code and checkpoints track papers
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: 'Stars (877), licence (Apache-2.0) and last commit (2026-12-03) were read from the GitHub repository page and commits Atom feed on 2026-12-25. Model variants, 11B size, 256K context, cross-attention, and streaming claims come from the README; no checkpoint was run. Still draft: weak third-party citation removed in the 2026-12-26 audit.'
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

MOSS-VL is an open-weight model series for long-form and real-time video understanding from MOSS AI, OpenMOSS, and the Shanghai Innovation Institute. All three variants are 11B-parameter models built on a unified cross-attention architecture: MOSS-VL-Realtime answers over continuous video streams and can decide when to respond, MOSS-VL-Instruct targets offline long-video understanding and dialogue, and MOSS-VL-Base is a pretrained foundation for fine-tuning.

## Why it's in the Arsenal

- It offers an open-weight model family specifically for streaming and long-form video, a capability dominated by closed APIs.
- The Realtime variant runs perception and text generation in parallel on arriving frames and streams responses instead of waiting for the whole video.
- Three checkpoints cover interactive, offline, and fine-tuning use cases, and the repository includes inference and fine-tuning code.

## Architecture

The series uses a unified cross-attention design that connects visual tokens from video to a language model while preserving temporal structure. The README lists an 11B parameter size and a 256K context for MOSS-VL-Realtime, which processes a continuous stream, supports multi-turn interaction, and autonomously decides when to speak while producing streaming answers with temporal grounding. Offline inference covers long-video question answering; a FlashAttention-3 backend and deployment notes for inference engines are provided, and the repository includes an SFT path with the vision encoder frozen by default. Weights are distributed through Hugging Face collections and ModelScope.

## Ecosystem Position

MOSS-VL overlaps general video-language models and streaming assistants, but its differentiation is an open 11B family with an explicit Realtime checkpoint rather than only offline captioning or QA. Compared with a closed video assistant, it lets teams run and fine-tune weights locally; compared with a still-image VLM, it adds temporal streaming and cross-attention over video frames. It is not a video generation model, and teams should compare latency and grounding accuracy on their own streams rather than relying on vendor benchmarks.

## Getting Started

Install the Python requirements from the repository, download a checkpoint from the linked Hugging Face collection or ModelScope, and run the real-time or offline inference scripts. For fine-tuning, follow the SFT instructions and keep the vision encoder frozen initially. Start with a short recorded clip to validate the environment before testing a live stream; the README links demo, paper, and deployment notes.

## Key Use Cases

1. **Streaming video assistant**: answer questions about a live camera or screen feed while frames continue to arrive.
2. **Long-video analysis**: ask multi-turn questions over a long recorded video with temporal grounding.
3. **Domain fine-tuning**: adapt the Base or Instruct checkpoint to a specialized video corpus with SFT.

## Strengths

- Open 11B weights with a dedicated real-time streaming variant and an explicit decision-to-speak behavior.
- Covers offline, interactive, and fine-tuning use cases in one model family.
- Organization-backed Apache-2.0 release with cross-attention architecture details and a FlashAttention-3 backend.

## Limitations

- The 11B models require significant GPU memory and low-latency hardware for live streams; throughput and response latency depend heavily on infrastructure.
- The repository is a research release with a modest star count, and performance tables are reported by the authors rather than independently reproduced here; fine-tuning and deployment APIs can change.
- Real-time agents that decide when to speak need evaluation for false triggers and missed events, and video data may contain private content, so storage and access controls are required.

## Relation to the Arsenal

MOSS-VL belongs in the foundation-models phase as an open video-understanding model family. Read it beside other multimodal model entries and with inference and serving tools when planning deployment. It is a candidate for study and local fine-tuning, not an out-of-the-box hosted product.

## Resources

- [GitHub repository](https://github.com/OpenMOSS/MOSS-VL)
- [MOSS-VL demo](https://OpenMOSS.github.io/MOSS-VL-Demo/)
- [Model weights on Hugging Face](https://huggingface.co/collections/OpenMOSS-Team/moss-vl)
