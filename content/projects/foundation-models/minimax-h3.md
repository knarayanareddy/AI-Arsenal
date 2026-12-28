---
id: minimax-h3
name: "MiniMax H3"
version_tracked: "2026-08"
artifact_type: model
category: multimodal
subcategory: open-source-models
description: "MiniMax's 33B omni-modal generative system for text, image, video, and audio understanding and stereo-audio video generation"
github_url: "https://github.com/MiniMax-AI/MiniMax-H3"
license: "MiniMax H3 Community License"
primary_language: "Python"
org_or_maintainer: "MiniMax"
tags: [multimodal, vision, voice, inference, transformers, huggingface]
maturity: beta
cost_model: open-source
github_stars: 13045
github_stars_last_30d: 45
trending_score: 34
last_commit: "2026-10-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/MiniMaxAI/MiniMax-H3"
model_sizes: ["H3-Base 33B", "FL2VA", "Ref2VA"]
supported_formats: ["Safetensors", "diffusers"]
phase: foundation-model
domain: [multimodal, vision, audio, language]
relation_to_stack: [deploy-as-is, build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Open omni-modal video-and-audio generation and understanding system, with local 768p checkpoints and a partially closed 2K regeneration module."
best_for:
  - "You want an open-weight model that generates video with native stereo audio from text, images, or reference clips, or understands video and audio alongside text."
  - "You can serve a 33B dense omni transformer with SGLang, vLLM, diffusers, or ComfyUI and want reproducible 768p local generation workflows."
avoid_if:
  - "You need the full 2K generation workflow locally; H3-Regenerate-2K is not open-sourced, and the full 2K path combines local H3-Base with the MiniMax API."
  - "You need a permissive OSI licence; MiniMax H3 uses the MiniMax H3 Community License with use restrictions."
alternatives: [qwen3-omni, hunyuanvideo, ltx-2]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: MiniMax-AI/MiniMax-H3 README and licence. Independent: DeepLearning.AI The Batch (https://www.deeplearning.ai/the-batch/minimaxs-state-of-the-art-video-model-is-only-minimally-open) reports the licence excludes the US, UK, EU and South Korea and that key components stay proprietary. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

MiniMax H3 is an open-weight omni-modal generative system. It understands text, images, video, and audio, and generates video with native stereo audio. The released base is a 33B-parameter dense single-stream Omni Transformer, shipped as task-specific FL2VA (first-last-frame to video-audio) and Ref2VA (reference to audio-video) checkpoints under the MiniMax H3 Community License.

## Why it's in the Arsenal

- Most open video generators produce silent video or add audio in a separate stage; H3 generates video and stereo audio together in one omni transformer.
- The repository publishes local 768p checkpoints and SGLang, vLLM, diffusers, and ComfyUI deployment paths, with reproducible request scripts.
- It also serves as a detailed architecture reference: the README documents how modality-specific parameters are isolated to input/output layers and AdaLN branches.

## Architecture

H3-Omni-Transformer is a 33B dense model with a simple single-stream Transformer block. About 13B parameters live in AdaLN-related branches, whose modulation outputs can be cached so they do not need to be loaded for inference-only deployment. Attention and feed-forward layers contain no modality-specific structures; modality-specific parameters sit in input/output layers and AdaLN branches. The full system has three modules: H3-Context-IR, H3-Base, and H3-Regenerate-2K.

## Ecosystem Position

MiniMax H3 competes with Qwen3-Omni on omni-modal understanding and with HunyuanVideo and LTX-2 on open video generation. Compared with Qwen3-Omni, which returns mainly text and speech, it outputs video with stereo audio from a 33B dense Transformer; compared with HunyuanVideo or LTX-2, it adds native audio and reference-conditioned generation. It integrates with SGLang, vLLM, diffusers, and ComfyUI, whose GPU serving and diffusion pipelines are documented in the repository.

## Getting Started

```bash
# Download the original FL2VA and Ref2VA checkpoints
hf download MiniMaxAI/MiniMax-H3 --include "model_index.json" "FL2VA/*" "Ref2VA/*" --local-dir MiniMax-H3
# Serve one task family with SGLang (see the linked cookbook for full arguments)
sglang serve --model-path MiniMaxAI/MiniMax-H3 --num-gpus 4 --ulysses-degree 4 --performance-mode speed --host 0.0.0.0 --port 30010 --model-variant fl2va
```

The README also shows diffusers loading through `ModularPipeline.from_pretrained("MiniMaxAI/MiniMax-H3")` and a 2K workflow that combines H3-Base with the hosted API because H3-Regenerate-2K is not open-sourced.

## Key Use Cases

1. **Text-to-video with audio**: generate a scene and its stereo soundtrack from a single prompt without running a separate music or sound-effect model.
2. **Reference-conditioned video**: use ref2va to generate a video that follows reference images, video, or audio.
3. **Omni-modal understanding**: answer questions over text, image, video, and audio inputs with one model.
4. **Local 768p reproduction**: run the released scripts on a multi-GPU server to validate 768p output without the closed 2K module.

## Strengths

- Native stereo audio and video generation in one 33B open-weight system.
- The architecture doc is unusually concrete about where modality-specific parameters live and how AdaLN caching reduces inference memory.
- The repository supplies prompt-writing skills, reproducible 768p request scripts, and integration guides for four serving ecosystems.

## Limitations

- The 2K regeneration module is not open-sourced; full 2K output depends on MiniMax's hosted API, so local deployment stops at 768p.
- The MiniMax H3 Community License imposes use restrictions and obligations; review it before commercial deployment.
- The model is a 33B dense transformer requiring multi-GPU serving for practical generation, and the README notes that user prompts pass through automated moderation with possible false positives or negatives.

## Relation to the Arsenal

MiniMax H3 sits beside Qwen3-Omni, HunyuanVideo, and LTX-2 in the multimodal foundation-model group. Choose it when open weights must generate video and stereo audio together; choose Qwen3-Omni for omni-modal understanding and speech output, HunyuanVideo or LTX-2 for silent video pipelines, and FireRedAudio for audio-only understanding and editing.

## Resources

- [GitHub repository](https://github.com/MiniMax-AI/MiniMax-H3)
- [MiniMax-H3 model weights](https://huggingface.co/MiniMaxAI/MiniMax-H3)
- [SGLang cookbook](https://docs.sglang.io/cookbook/diffusion/MiniMax/MiniMax-H3)
- [vLLM recipe](https://recipes.vllm.ai/MiniMaxAI/MiniMax-H3)
- [MiniMax H3 Community License](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
