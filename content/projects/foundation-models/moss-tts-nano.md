---
id: moss-tts-nano
name: "MOSS-TTS-Nano"
version_tracked: "2026-04"
artifact_type: model
category: voice-audio
subcategory: open-source-models
description: "OpenMOSS's 0.1B multilingual TTS model for real-time CPU inference, voice cloning, and 48 kHz stereo output"
github_url: "https://github.com/OpenMOSS/MOSS-TTS-Nano"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "MOSS AI / OpenMOSS"
tags: [voice, streaming, local, efficiency, transformers]
maturity: beta
cost_model: open-source
github_stars: 4830
github_stars_last_30d: 1
trending_score: 30
last_commit: "2026-11-28"
docs_url: null
demo_url: "https://huggingface.co/spaces/OpenMOSS-Team/MOSS-TTS-Nano"
paper_url: "https://arxiv.org/abs/2603.18090"
paper_id: null
hf_url: "https://huggingface.co/OpenMOSS-Team/MOSS-TTS-Nano"
model_sizes: ["0.1B"]
supported_formats: ["Safetensors", "ONNX"]
phase: foundation-model
domain: [audio, language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Tiny autoregressive TTS model that keeps 48 kHz stereo output and voice cloning runnable on a CPU core or inside a browser extension."
best_for:
  - "You need real-time multilingual TTS on CPU-only servers, laptops, or browsers and can accept a 0.1B model rather than a GPU-scale voice model."
  - "You want an Apache-2.0 TTS checkpoint with ONNX, vLLM-Omni, MLX, fine-tuning, and long-text chunked cloning paths."
avoid_if:
  - "You need studio-grade expressiveness or the widest language coverage; the model supports 20 languages and optimizes for footprint and latency, not maximum quality."
  - "You need a hosted service with an SLA; MOSS-TTS-Nano is a model and local runtime that your team deploys and monitors."
alternatives: [moss-tts, kokoro, chatterbox]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: OpenMOSS/MOSS-TTS-Nano README. Independent: OrcaBot TTS benchmark (https://orcabot.com/benchmarks/open-weight-tts) lists 13% WER, 3.89 PESQ and 0.97x RTF for Nano; CPU ONNX performance varies. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

MOSS-TTS-Nano is a compact text-to-speech model from MOSS AI and OpenMOSS. At roughly 0.1B parameters, it targets real-time local speech generation with 48 kHz, two-channel audio, voice cloning, and support for 20 languages. The pipeline uses an audio tokenizer plus a language model and ships alongside an ONNX CPU build, a browser reader, and fine-tuning code.

## Why it's in the Arsenal

- Most open TTS systems need a GPU or a large checkpoint; MOSS-TTS-Nano is explicitly designed to stream on a four-core CPU and in WebAssembly or browser extensions.
- The 0.1B model is small enough to bundle in local apps while still producing 48 kHz stereo output instead of 16 or 24 kHz mono.
- OpenMOSS publishes inference, ONNX, fine-tuning, and server deployment paths, so the model can move from demo to service without switching projects.

## Architecture

MOSS-TTS-Nano follows a pure autoregressive audio-tokenizer-plus-LLM design. The tokenizer, MOSS-Audio-Tokenizer-Nano, has about 20M parameters, compresses 48 kHz stereo audio into a 12.5 Hz token stream, uses 16 residual-vector-quantization codebooks, and targets bitrates from 0.125 to 2 kbps. The language model predicts those audio tokens, and streaming generation emits audio while text is still being processed.

## Ecosystem Position

MOSS-TTS-Nano sits beside the larger MOSS-TTS family, which targets broader speech and dialogue generation, and competes on footprint with Kokoro and Chatterbox. Compared with Kokoro, it supports 48 kHz stereo and a direct ONNX CPU path; compared with Chatterbox, it trades some expressiveness and voice-cloning depth for a much smaller model and lower hardware requirements. It is complementary to vLLM-Omni for OpenAI-compatible speech endpoints.

## Getting Started

```bash
git clone https://github.com/OpenMOSS/MOSS-TTS-Nano.git
cd MOSS-TTS-Nano
pip install -r requirements.txt
pip install -e .
moss-tts-nano --help
```

The default CLI loads `OpenMOSS-Team/MOSS-TTS-Nano` and its audio tokenizer. Add `--backend onnx` for the ONNX CPU path; the repository also documents a web demo and a vLLM-Omni server example for an OpenAI-compatible `/v1/audio/speech` endpoint.

## Key Use Cases

1. **Local app narration**: generate speech inside a desktop or mobile app without sending text to a hosted TTS provider.
2. **Browser reading**: the separate MOSS-TTS-Nano-Reader runs the ONNX model directly in a browser extension, with no local inference server.
3. **Accessible voice cloning**: clone a voice from a short reference clip for long-form reading, with chunking handled by the pipeline.

## Strengths

- The 0.1B footprint and ONNX export allow CPU real-time streaming and on-device browser inference, which is rare in this quality bracket.
- Output is 48 kHz stereo; the tokenizer's 16-codebook, 12.5 Hz format preserves more audio detail than low-rate mono codecs.
- The repository includes fine-tuning code, a Gradio demo, a CLI, MLX support through mlx-audio, and a vLLM-Omni serving recipe.

## Limitations

- At 0.1B parameters, the model will trail larger systems such as MOSS-TTS, Chatterbox, or hosted TTS on expressive prosody and difficult text.
- The README lists 20 languages and warns that language-specific voices work best with matching text; low-resource languages outside the list are unsupported.
- The project reports nearly 2x faster ONNX CPU inference in its own tests, but that figure depends on hardware and thread count and should be measured on your deployment.

## Relation to the Arsenal

MOSS-TTS-Nano is the lightweight member of the voice-audio foundation-model group, below MOSS-TTS, Qwen3-TTS, and FireRedAudio in scale. Use it for CPU, browser, or edge speech generation; choose MOSS-TTS or Chatterbox when voice quality is the priority, and use Kokoro as the closest small-model alternative.

## Resources

- [GitHub repository](https://github.com/OpenMOSS/MOSS-TTS-Nano)
- [Model weights](https://huggingface.co/OpenMOSS-Team/MOSS-TTS-Nano)
- [Hugging Face demo](https://huggingface.co/spaces/OpenMOSS-Team/MOSS-TTS-Nano)
- [Technical report](https://arxiv.org/abs/2603.18090)
- [MOSS-TTS-Nano-Reader](https://github.com/OpenMOSS/MOSS-TTS-Nano-Reader)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
