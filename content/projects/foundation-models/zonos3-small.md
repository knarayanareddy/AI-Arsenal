---
id: zonos3-small
name: "ZONOS3-Small"
version_tracked: "2026-12"
artifact_type: model
category: voice-audio
subcategory: open-source-models
description: "Zyphra's 61B-A3.9B audio MoE for speech generation, ASR, audio QA, and sound generation with 2x-8x audio context compression"
github_url: "https://github.com/Zyphra/ZONOS3-Small"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "Zyphra"
tags: [voice, streaming, reasoning, inference, efficiency]
maturity: experimental
cost_model: open-source
github_stars: 84
github_stars_last_30d: 7
trending_score: 25
last_commit: "2026-12-23"
docs_url: "https://www.zyphra.com/our-work/zonos3-small"
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/Zyphra/ZONOS3-Small"
model_sizes: ["61B total / 3.9B active"]
phase: foundation-model
domain: [audio, language]
relation_to_stack: [deploy-as-is, study-and-reference, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Audio-native MoE that combines speech synthesis, recognition, audio QA, and sound generation with a compressed audio-context encoder."
best_for:
  - "You want one audio model for voice cloning, TTS, ASR, audio QA, and sound generation, and can serve a 61B-A3.9B MoE on an H100-class GPU."
  - "You need long reference audio (up to 240 seconds) and faster ASR prefill through ZONOS3's 2x/8x audio-context compression."
avoid_if:
  - "You only have consumer GPUs or CPU; the README lists one H100 80 GB for 8-bit or NVFP4 builds and two H100s for BF16."
  - "You need a turnkey production speech API; ZONOS3-Small is a new model with a local server and research-grade docs, not a managed service."
alternatives: [qwen3-omni, qwen3-tts, moss-tts]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub, README and Hugging Face model card (77 stars, pushed 2026-12-23, Apache-2.0): 61B total/3.9B active, H100 requirement. Independent: Hugging Face Open ASR Leaderboard (https://huggingface.co/spaces/hf-audio/open_asr_leaderboard) lists ZONOS3-Small 3rd overall and 1st open-weight on multilingual ASR (10.8 mean rank). No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

ZONOS3-Small is Zyphra's audio-native sparse mixture-of-experts model, with 61B total parameters and 3.9B activated per token. It is trained across speech, text, and general audio and covers voice cloning, TTS, ASR, audio question answering, audio captioning, sound generation, and audio tool use. It is Apache-2.0 and includes a local HTTP/WebSocket server plus day-0 Hugging Face Transformers and SGLang paths.

## Why it's in the Arsenal

- A single audio-native MoE spans generation and understanding tasks, avoiding a stack of separate TTS, ASR, and audio-captioning models.
- ZONOS3-Small introduces audio-context compression: a 16-layer transformer encoder compresses reference audio 2x for voice references and 8x for ASR/omni, with no separate speaker-embedding path.
- The model has a concrete local serving path (`zonos3-serve`) with OpenAI-style `/v1/audio/speech` and streaming WebSocket endpoints, plus published data provenance.

## Architecture

ZONOS3-Small builds on the ZONOS3-Mini recipe, scaling active parameters by about 40x and adding a latent MoE with 256 experts, eight active per token, routed in a 640-dimensional latent space. Its audio-context encoder compresses read audio 2x for voice references up to 240 seconds across clips or speakers, and 8x for ASR and omni tasks. The README reports a 1.29x training speedup and roughly 5x faster ASR/omni prefill from that compression.

## Ecosystem Position

ZONOS3-Small overlaps with Qwen3-Omni on omni-modal audio understanding and with Qwen3-TTS and MOSS-TTS on speech generation. Compared with Qwen3-Omni, it is audio-specialised and uses a sparse 3.9B-active MoE; compared with TTS-only models, it adds ASR, audio QA, and sound generation. It is complementary to Zyphra's ZAC audio codec and to SGLang or Transformers serving stacks.

## Getting Started

```bash
uv venv --python 3.12
source .venv/bin/activate
uv pip install -e ".[server]"
zonos3-serve --devices 0 --port 8000
# Lower-VRAM single-GPU build: zonos3-serve --devices 0 --precision nvfp4 --port 8000
```

On first startup the engine compiles its CuTe DSL kernels and caches them in `~/.cache/zonos3/cute`. The server supports compressed audio formats including mp3, opus, aac, and flac, and exposes WebSocket streaming in addition to HTTP.

## Key Use Cases

1. **One-model voice assistant**: transcribe input, answer audio questions, and synthesize a spoken reply with voice cloning from one checkpoint.
2. **Audio captioning and QA**: describe sound events, music, and speech content in a recording for accessibility or media indexing.
3. **Long-reference voice work**: clone a voice from reference clips up to 240 seconds and stream generated speech through the WebSocket API.

## Strengths

- One audio-native model spans TTS, ASR, audio QA, captioning, and sound generation, reducing pipeline complexity.
- Apache-2.0 code and weights, a documented local server, and day-0 Transformers and SGLang support.
- Audio-context compression lowers ASR/omni prefill cost by roughly 5x in the project's measurements, which matters for long recordings.

## Limitations

- The README lists one H100 80 GB for 8-bit (~73 GiB) or NVFP4 (~40 GiB) builds and two H100s for BF16, so this is not a consumer-GPU model.
- The repository is new and has a small GitHub following; benchmark tables are project-reported, and no independent reproduction was identified as of 2026-12-26.
- The training data release covers only the openly licensed portion of speech and ASR data; the remaining data provenance is not fully public.

## Relation to the Arsenal

ZONOS3-Small sits beside Qwen3-Omni, Qwen3-TTS, and MOSS-TTS in the voice-audio foundation-model group. Choose it when one audio MoE must generate and understand speech and sound on H100-class hardware; choose MOSS-TTS-Nano or NeuTTS for small on-device TTS, and Qwen3-Omni for broad multimodal understanding with speech output.

## Resources

- [GitHub repository](https://github.com/Zyphra/ZONOS3-Small)
- [Model weights](https://huggingface.co/Zyphra/ZONOS3-Small)
- [Zyphra model page](https://www.zyphra.com/our-work/zonos3-small)
- [Training data index](https://huggingface.co/datasets/Zyphra/ZONOS3-dataset)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
