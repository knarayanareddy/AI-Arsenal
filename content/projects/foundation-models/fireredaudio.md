---
id: fireredaudio
name: "FireRedAudio"
version_tracked: "2026-08"
artifact_type: model
category: voice-audio
subcategory: open-source-models
description: "FireRedTeam's 9B audio language model with decoupled understanding and generation for ASR, TTS, speech editing, and long-audio grounding"
github_url: "https://github.com/FireRedTeam/FireRedAudio"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "FireRedTeam"
tags: [voice, multimodal, inference, transformers, huggingface]
maturity: beta
cost_model: open-source
github_stars: 1907
github_stars_last_30d: 0
trending_score: 30
last_commit: "2026-09-08"
docs_url: null
demo_url: "https://fireredteam.github.io/demos/fireredaudio/"
paper_url: "https://arxiv.org/abs/2608.24168"
paper_id: null
hf_url: "https://huggingface.co/FireRedTeam/FireRedAudio"
model_sizes: ["9B"]
phase: foundation-model
domain: [audio, language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "Unified 9B audio-language model that keeps understanding and generation representations decoupled while sharing one reasoning backbone."
best_for:
  - "You need one model for ASR, audio QA, zero-shot or instruct TTS, and speech editing instead of chaining separate recognizers and generators."
  - "You work with recordings up to an hour and need timestamped summaries, content retrieval by time, or temporal grounding over long audio."
avoid_if:
  - "You only need low-latency, tiny-footprint speech synthesis; a 9B backbone is heavier than MOSS-TTS-Nano or NeuTTS for a single-purpose TTS job."
  - "Your environment cannot run the RedAE decoder or CUDA PyTorch wheels; understanding works without the decoder, but TTS, editing, and voice design need the extra weights."
alternatives: [moss-tts, qwen3-omni, qwen3-tts]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26 against official repo/model card and arXiv 2608.24168. Independent: TAG-Bench (https://arxiv.org/abs/2609.01542) evaluated FireRedAudio among 21 systems on temporal audio grounding and ranked it highest overall (31.2 mIoU), while noting 91.0% one-to-many under-reporting. Its own benchmark scores remain author-reported; no hands-on run.'
added_date: "2026-12-26"
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

FireRedAudio is a general-purpose audio language model built on a shared 9B-parameter LLM. It keeps two continuous-representation paths separate: an Audio Encoder for understanding and a RedAE pathway for generation. That design lets one checkpoint handle automatic speech recognition, audio understanding, zero-shot TTS, instruct TTS, speech editing, and temporal grounding over recordings up to one hour long.

## Why it's in the Arsenal

- Most open audio models specialize in either recognition or synthesis; FireRedAudio combines both with a shared reasoning backbone and a documented split between understanding and generation representations.
- Its one-hour temporal-grounding scope covers meeting, podcast, and call recordings where chaptering and time-indexed retrieval matter.
- The code and weights are Apache-2.0, and the project publishes a technical report plus a demo page for checking task behaviour before running on private audio.

## Architecture

The system starts from a 9B language backbone. An Audio Encoder turns input audio into continuous representations for understanding, while RedAE-Patch generates continuous speech representations for TTS and editing. Both paths feed the same language and reasoning model, so text prompts and audio context share one decoder. The project describes this as a purpose-built decoupled design rather than a single shared codec for every task.

## Ecosystem Position

FireRedAudio overlaps with Qwen3-Omni and Qwen3-TTS on speech generation and audio understanding, and with MOSS-TTS on TTS. Unlike single-purpose TTS models such as MOSS-TTS-Nano or Kokoro, it also performs ASR, audio QA, and hour-long temporal grounding in the same checkpoint. It is a larger, broader alternative to assembling separate Whisper, TTS, and audio-classifier components.

## Getting Started

```bash
# Set up the environment with optional compiled acceleration
uv sync --extra accel --extra accel-build --group tools
# Download weights and the RedAE decoder into pretrained_models/
uv run hf download FireRedTeam/FireRedAudio --local-dir pretrained_models/
```

Generation tasks require `vae_decoder_path="pretrained_models/RedAE_decoder/model.pt"` in `FireRedAudioInference`; understanding tasks work without the decoder. The repository includes a Gradio demo for ASR, TTS, editing, and audio understanding, plus ModelScope download instructions for networks that cannot use Hugging Face.

## Key Use Cases

1. **Speech editing**: change what was said or how it sounds in a recording through one continuous-latent generation path instead of re-recording a speaker.
2. **Long-recording analysis**: produce timestamped summaries and retrieve content by time or time by content over calls, meetings, and podcasts up to an hour long.
3. **Voice design and cloning**: generate a voice from a text description or reference clip, then use instruct-style prompts to control delivery.
4. **Unified audio QA**: ask questions about music, environmental sound, or speech without routing the file to separate classifiers.

## Strengths

- One Apache-2.0 checkpoint covers both analysis and generation, reducing pipeline glue and model-hosting overhead.
- Hour-long temporal grounding is explicitly supported and demonstrated, not just short-clip ASR.
- The project publishes a technical report, model card, demo page, and Gradio app, making the intended task surface easy to inspect.

## Limitations

- The 9B backbone requires GPU inference for practical latency, and generation adds the RedAE decoder checkpoint on top of the main model.
- README claims competitive or leading results on MMAU, MMSU, Seed-TTS-Eval, InstructTTSEval, and Ming-Freeform-Audio-Edit; those are author-reported, and no independent reproduction was identified as of 2026-12-26.
- Speech editing and cloning carry consent and provenance obligations; the project's usage disclaimer passes responsibility for audio rights to the deployer.

## Relation to the Arsenal

FireRedAudio sits alongside Qwen3-Omni, Qwen3-TTS, and MOSS-TTS in the voice-audio foundation-model group. Use it when a single model must both understand and generate audio, especially for hour-long recordings; prefer MOSS-TTS-Nano or NeuTTS for compact TTS on CPU, and use a dedicated ASR model when recognition is the only task.

## Resources

- [GitHub repository](https://github.com/FireRedTeam/FireRedAudio)
- [Model weights](https://huggingface.co/FireRedTeam/FireRedAudio)
- [Technical report](https://arxiv.org/abs/2608.24168)
- [Demo and samples](https://fireredteam.github.io/demos/fireredaudio/)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
