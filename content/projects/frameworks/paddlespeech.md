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
org_or_maintainer: PaddlePaddle
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - espnet
  - speechbrain
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
reviewed_by: ai-assisted
buzz_sources: []
featured: false
github_stars_last_30d: 63
trending_score: 20
added_date: '2026-07-12'
last_reviewed: '2026-07-12'
added_by: maintainer
status: active
id: paddlespeech
name: PaddleSpeech
artifact_type: framework
category: voice-audio
subcategory: frameworks
description: An easy-to-use speech toolkit on PaddlePaddle covering streaming ASR with punctuation, streaming TTS, speaker verification, speech translation
github_url: https://github.com/PaddlePaddle/PaddleSpeech
license: Apache-2.0
primary_language: Python
tags:
  - voice
  - inference
  - fine-tuning
  - self-hosted
  - streaming
maturity: production
cost_model: open-source
github_stars: 12704
last_commit: '2026-08-12'
docs_url: https://paddlespeech.readthedocs.io
phase: framework
domain:
  - audio
relation_to_stack:
  - build-on-top
  - deploy-as-is
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - A PaddlePaddle-based speech framework offering streaming ASR/TTS, speaker verification, translation, and keyword spotting with pretrained models.
best_for:
  - You work in the PaddlePaddle ecosystem and want streaming ASR with punctuation and streaming TTS out of the box
  - You need strong Chinese speech support with a full task suite (verification, translation, keyword spotting)
avoid_if:
  - Your stack is PyTorch-only and adopting PaddlePaddle is undesirable
  - You need a minimal embedded runtime rather than a full framework
enrichment_notes: |-
  Repository, Apache-2.0 license, and 2026-06-21 activity verified via the GitHub API on 2026-07-12. Won a NAACL 2022 best-demo award; strongest for Chinese.

  Promoted draft→reviewed on 2026-12-13 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed, github claims re-verified live). Batch report: docs/reports/draft-promotion-2026-12-13.md
---

## Overview

PaddleSpeech is a speech toolkit built on Baidu's PaddlePaddle deep-learning framework. It provides streaming and non-streaming ASR with punctuation, streaming TTS with a text front end, speaker verification, end-to-end speech translation, and keyword spotting, with an emphasis on ease of use and ready-to-run pretrained models.

## Why it's in the Arsenal

It is the most complete speech framework in the PaddlePaddle ecosystem and offers strong Chinese support and streaming capabilities, making it a distinct, practical option for teams on that stack.

## Architecture

PaddleSpeech implements conformer/transformer ASR encoders with CTC and attention decoding, FastSpeech/VITS-style TTS acoustic models plus neural vocoders, and speaker-embedding models, all in PaddlePaddle. It exposes a command-line and Python API where a single call downloads and runs a pretrained model, and it includes a server module for streaming ASR/TTS deployment.

## Ecosystem Position

It parallels SpeechBrain, ESPnet, and NeMo as a full training-and-inference speech framework, differentiating by targeting PaddlePaddle rather than PyTorch and by strong Chinese-language coverage. Compared with those PyTorch toolkits it is the natural choice inside Baidu's ecosystem for teams training and serving speech models, and unlike lightweight runtimes it is a complete framework rather than an embedded engine.

## Getting Started

Install with `pip install paddlespeech` (and PaddlePaddle), then run tasks through the `paddlespeech` CLI (for example `paddlespeech asr --input audio.wav`) or the Python API; the server module launches streaming ASR/TTS endpoints.

## Key Use Cases

1. **Where it fits**: "You work in the PaddlePaddle ecosystem and want streaming ASR with punctuation and streaming TTS out of the box
2. **Adoption checkpoint**: before building on PaddleSpeech, reproduce the specific claim you are relying on — install it, run it against a representative slice of your data, and record the number that would make you abandon the choice. A project entry can tell you what is claimed; only your own run tells you what is true.

## Strengths

- Beyond the headline description, PaddleSpeech's architecture section is the honest source: paddleSpeech implements conformer/transformer ASR encoders with CTC and attention decoding, FastSpeech/VITS-style TTS acoustic models plus neural vocoders, and speaker-embedding models, all in PaddlePaddle. It exposes a command-line and Python API where a single call downloads and runs a pretrained model, and it includes a server module for streaming ASR/TTS deployment.
- It is a framework entry in this catalog, so the comparison that matters is against the other framework projects rather than against projects in adjacent phases.
- Maturity is recorded as production, so the interface is treated as stable enough to build against — which still says nothing about behaviour at your load, and that is the gap to measure.

## Limitations

- Adoption risk for PaddleSpeech is mostly operational rather than technical — resource cost at your scale, dependency failure behaviour, and the upgrade path when interfaces move.
- Documentation describes intended behaviour, not observed behaviour: latency, memory and failure rates for PaddleSpeech at your scale need measuring before this informs a production decision.
- No alternative is catalogued alongside PaddleSpeech here, so the entry cannot tell you what it is better than; treat that absence as a gap in the comparison rather than as a verdict.

## Relation to the Arsenal

It adds a PaddlePaddle-based option to the voice-audio framework set alongside the PyTorch toolkits.

## Resources

- [GitHub repository](https://github.com/PaddlePaddle/PaddleSpeech)
- [Documentation](https://paddlespeech.readthedocs.io)
