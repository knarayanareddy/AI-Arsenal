---
id: haru
name: Haru
version_tracked: null
artifact_type: model
category: voice-audio
subcategory: open-source-models
description: Low-latency multilingual full-duplex spoken dialogue model that listens and speaks simultaneously
github_url: https://github.com/higurashi-ai/Haru
license: Apache-2.0
primary_language: Python
org_or_maintainer: higurashi-ai
tags:
  - voice
  - llm
  - streaming
  - inference
  - multimodal
maturity: beta
cost_model: open-source
github_stars: 1508
github_stars_last_30d: 10
trending_score: 31
last_commit: "2026-12-08"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: foundation-model
domain:
  - audio
  - language
relation_to_stack:
  - study-and-reference
  - deploy-as-is
health_signals:
  - actively-maintained
  - community-driven
  - research-origin
ecosystem_role:
  - Full-duplex spoken dialogue model family that processes user audio and generates speech and text frames at 7.5 Hz
best_for:
  - You are building a voice assistant where the model must listen and speak at the same time instead of using a strict turn-taking pipeline
  - You want an open checkpoint family with 4B and 122B-A10B-Preview sizes plus NVFP4 and GGUF variants for different GPUs
  - You need implementation references for a low-latency continuous audio loop, including vLLM-Omni serving and custom kernels
avoid_if:
  - You need a text-only LLM or a batch transcription pipeline; Haru is a real-time speech-to-speech dialogue model
  - You cannot meet the GPU and latency requirements for continuous audio frames, or you need a long-term supported production API
  - You need guaranteed accuracy across all languages without evaluation; multilingual quality and safety must be tested on your domain
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent hands-on Haru-4B test by Forest Watch (https://forest.watch.impress.co.jp/docs/serial/usecopilotpc/2159732.html, 2026-11-26) on 2026-12-25; no hands-on run.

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

Haru is a low-latency, multilingual full-duplex spoken dialogue model that listens and speaks at the same time, like a phone call. The repository contains inference code for Haru-4B and a mixture-of-experts Haru-122B-A10B-Preview with 10B active parameters, also released as NVFP4 and GGUF variants. The 122B preview is continually pretrained from Qwen3.5-122B-A10B and fine-tuned for stability; the project includes four implementations and a web demo.

## Why it's in the Arsenal

- Full-duplex speech-to-speech is a meaningful step beyond cascaded ASR -> LLM -> TTS pipelines, and Haru provides open weights and inference code.
- The family spans a 4B model and a larger MoE preview with NVFP4 and GGUF variants, giving different hardware paths.
- The repository includes multiple implementations, vLLM-Omni serving notes, and custom kernels, which are useful references for real-time audio systems.

## Architecture

Haru runs at a native full-duplex rate of 7.5 Hz: every 133 ms it takes one frame of user audio and produces one frame of its own audio and text. User audio, the model's previous audio, and its previous text token are summed into one position of the language model, so listening and speaking do not wait for each other. Audio is represented as a 64-dimensional latent per frame, and a small MLP head with MeanFlow sampling generates it in one step. The repository provides implementations for Python, vLLM-Omni serving, and llama.cpp/GGUF paths, plus NVFP4 support on Blackwell GPUs.

## Ecosystem Position

Haru overlaps full-duplex speech projects and speech-to-speech models, but it is an open checkpoint family with explicit frame-level audio-text fusion rather than a hosted voice API. Compared with a cascaded voice assistant, it removes separate turn boundaries and ASR/TTS stages; compared with a text model, it adds real-time audio generation and a different latency budget. It is not a transcription model or a general audio generator, and teams should compare interruption handling and multilingual quality on their own conversations.

## Getting Started

Install the local Python package from the repository, choose a checkpoint and implementation (Python, vLLM-Omni, or GGUF/llama.cpp path), and run the quick-start script or web demo. Provide a system prompt and audio input; for the 122B preview, select an NVFP4 or GGUF path that fits your GPU. The README lists releases, invocation commands, custom kernels, and explicit limitations.

## Key Use Cases

1. **Real-time voice assistant**: hold an interruptible spoken conversation where the model can listen and respond without rigid turns.
2. **Speech-to-speech research**: experiment with frame-level audio-text summation and MeanFlow audio generation.
3. **Hardware-specific deployment**: compare the 4B model with NVFP4 or GGUF variants of the 122B preview on available GPUs.

## Strengths

- Open checkpoints and code for true full-duplex audio-text dialogue.
- Multiple sizes and numeric formats, including NVFP4 and GGUF paths.
- Detailed architecture description, four implementations, and serving notes.

## Limitations

- The 122B model is explicitly a preview with 10B active parameters and substantial GPU requirements; even the 4B model needs a real-time audio environment and careful latency testing.
- The repository is a research release with a modest star count, and multilingual quality, noise robustness, and interruption behavior are not guaranteed by the README; evaluate on real conversations.
- The README lists limitations and the code moves quickly; vLLM-Omni and custom kernel dependencies may need version pinning, and no audio inference was run for this entry.

## Relation to the Arsenal

Haru belongs in the foundation-models phase as an open spoken-dialogue model family. Read it alongside speech, audio, and serving entries when evaluating real-time voice agents. It is a study-and-reference and deployment candidate for teams with the GPU budget and latency engineering required.

## Resources

- [GitHub repository](https://github.com/higurashi-ai/Haru)
- [Haru model weights](https://huggingface.co/higurashi-ai/Haru-4B)
- [Haru-122B preview weights](https://huggingface.co/higurashi-ai/Haru-122B-A10B-Preview)
