---
id: sophon-realtime
name: "Sophon-Realtime"
version_tracked: "2026-11"
artifact_type: model
category: voice-audio
subcategory: open-source-models
description: "Open full-duplex 29B voice model that reasons in parallel while speaking, with voice cloning and one-GPU deployment"
github_url: "https://github.com/adventists-ai/sophon-realtime"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "Adventists AI"
tags: [voice, streaming, reasoning, tool-use, local, transformers]
maturity: beta
cost_model: open-source
github_stars: 927
github_stars_last_30d: 13
trending_score: 31
last_commit: "2026-12-22"
docs_url: null
demo_url: "https://huggingface.co/spaces/adventists-ai/Sophon-Realtime-v2"
paper_url: "https://arxiv.org/abs/2612.12517"
paper_id: null
hf_url: "https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B"
model_sizes: ["v2-29B", "v2-29B-4bit", "v2-29B-MLX", "E2E 32B"]
supports_quantization: true
supported_formats: ["Safetensors", "GGUF", "MLX"]
phase: foundation-model
domain: [audio, language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Full-duplex speech model that interleaves a reasoning stream with speech on one GPU and exposes an OpenAI Realtime-compatible interface."
best_for:
  - "You build real-time voice agents that must listen and speak at once, handle interruptions, and avoid talking over short backchannels such as 'mm-hm'."
  - "You want an Apache-2.0 full-duplex model that runs on one 80 GB GPU or a 32 GB 4-bit build, with MLX and GGUF paths for local machines."
avoid_if:
  - "You need a pure TTS or transcription model; Sophon-Realtime is a conversational speech-to-speech system with reasoning and tool-calling layers."
  - "You cannot fit a 29B model: full precision needs about 80 GB, the 4-bit build needs about 32 GB, and the Mac build about 23 GB."
alternatives: [moshi, qwen3-omni, moss-tts]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub (914 stars, pushed 2026-12-22, Apache-2.0), README and arXiv:2612.12517: v2 29B full-duplex. Independent: Dasha tested v1 over phone calls (https://dasha.ai/blog/sophon-realtime-v1-test-calls): 31.8% task success, 61% false confirmations. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Sophon-Realtime v2 is an open full-duplex voice model from Adventists AI. It is a 29B-parameter speech-to-speech system that keeps a parallel reasoning stream running while it talks, so it can plan a reply and start speaking about a quarter of a second after the user stops. The project also ships 4-bit, MLX, and GGUF builds, zero-shot voice cloning, and OpenAI Realtime and GPT-Live compatibility.

## Why it's in the Arsenal

- Full-duplex interaction is still rare in open models; Sophon-Realtime exposes interruptions, backchannel handling, and tool calls as first-class behaviours rather than bolting them onto a turn-based TTS pipeline.
- It is Apache-2.0 for both code and weights, and the README lists single-GPU serving through vLLM-Omni, TensorRT, and MLX.
- The project reports concrete interaction measurements, including first-word latency, interruption handling, and full-duplex tool-calling benchmarks, so the claims can be tested directly.

## Architecture

Sophon-Realtime separates a reasoning or "brain" stream from speech generation. The README describes multiple builds: a compact talker of roughly 350M parameters in the end-to-end variant reads tagged text while it is written and emits continuous voice vectors at about 6.5 frames per second, which a two-step decoder and vocoder turn into 24 kHz audio. A parallel thinking stream steers the content, and the runtime supports OpenAI Realtime-style sessions, barge-in, and external tool calls.

## Ecosystem Position

Sophon-Realtime competes with Moshi in open full-duplex speech models and with Qwen3-Omni in omni-modal understanding and generation. Compared with Moss-TTS, which handles one-way synthesis, it adds simultaneous listening, reasoning, and tool use; compared with Moshi, it is a larger 29B model with stronger reported reasoning and tool-calling results. It complements tool backends for search, weather, and other live data lookups.

## Getting Started

```bash
pip install -U "sophon-realtime[trt]"
sophon-realtime download --source modelscope
sophon-realtime serve
```

The TensorRT install targets Python 3.12 on Linux with CUDA 13. The repository also documents a vLLM-Omni stack, a Mac MLX setup, and a Docker path. Voice cloning accepts a 3–10 second clip placed under `model/voices/`.

## Key Use Cases

1. **Real-time voice agents**: run a spoken assistant that listens while speaking, yields on interruptions, and does not respond to short backchannels.
2. **Hands-free tool use**: let a voice agent call external lookups while continuing the conversation and speaking the result naturally.
3. **On-device or private voice demos**: run the 4-bit or MLX build locally and test voice cloning without sending audio to a hosted API.

## Strengths

- Apache-2.0 code and weights with single-GPU, 4-bit, MLX, and GGUF deployment options.
- The README reports 0.25 s to first word, stops for 100% of interruptions in its tests, and keeps backchannel false responses down from 34.5% in v1 to near zero in v2.
- Tool use is integrated into the realtime loop; the README reports 49% Pass@1 on Full-Duplex-Bench v3 and 98.2 on Full-Duplex-Bench v1.0 for v2.

## Limitations

- The headline numbers are self-run on one H100 with GPT-4.1 as the spoken-reply judge, as the README states; they are not independent evaluations.
- Full precision needs an 80 GB GPU, and the smaller builds still need about 32 GB or a high-memory Apple-silicon machine.
- Voice cloning requires explicit permission from the speaker, and the project explicitly forbids impersonation or deception; deployers need their own consent and abuse controls.

## Relation to the Arsenal

Sophon-Realtime sits alongside Moshi and Qwen3-Omni in the voice foundation-model group. Choose it when full-duplex speech with reasoning and tool calls is the requirement; choose Moss-TTS or NeuTTS for one-way synthesis on smaller hardware, and Qwen3-Omni for broad multimodal understanding without a live conversation loop.

## Resources

- [GitHub repository](https://github.com/adventists-ai/sophon-realtime)
- [v2-29B weights](https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B)
- [Demo Space](https://huggingface.co/spaces/adventists-ai/Sophon-Realtime-v2)
- [Paper on arXiv](https://arxiv.org/abs/2612.12517)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
