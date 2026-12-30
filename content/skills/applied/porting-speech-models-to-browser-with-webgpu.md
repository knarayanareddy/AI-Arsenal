---
id: porting-speech-models-to-browser-with-webgpu
title: "Porting Speech-to-Text Models to the Browser with WebGPU"
entry_type: guide
section: skills
description: "Run a small speech-to-text model fully in the browser by exporting to ONNX, quantizing to 4-bit, externalizing weights, and replacing the decoder with WebGPU kernels"
tags:
  - voice
  - quantization
  - onnx
  - edge
  - local
  - inference
related_entries:
  - quantization
  - inference-optimization
  - choose-quantization-strategy
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Primary sources: Robert Wittams, Earshot (2026-12-08), rjwittams/earshot README (repo created 2026-12-08), and the Cohere Transcribe 2 Nano model/Space pages. Read the post and repo; no browser build or audio benchmark was run. WER and speed numbers are the author's, not independently reproduced."
---

## Overview

Earshot is a browser speech-to-text application built by Robert Wittams and published on 2026-12-08. It runs Cohere Transcribe 2 Nano (450M parameters, Apache 2.0) locally with ONNX Runtime Web, using WebGPU when available and WebAssembly as a fallback. Audio from the microphone, a file, or another tab does not leave the device. The project is a concrete example of shrinking a speech model from 1.75 GB in fp32 to about 290 MB through 4-bit quantization, then replacing the slow decoder with custom WebGPU kernels. The post reports WebGPU around 14× faster than WASM on an M4 Mac, and the README's default configuration reaches roughly 0.29 seconds for a 25-second clip (about 87× real time).

## Why It's in the Arsenal

Most speech guides stop at an API call. This guide shows the path to a private, local transcription surface: export to ONNX, measure quality after quantization, externalize weights to avoid browser memory limits, and profile where the runtime spends time. It connects to [Quantization](../core-concepts/quantization.md) and [Inference Optimization](../core-concepts/inference-optimization.md) with a real browser deployment, and to [Choosing a Quantization Strategy](../../architectures/serving-patterns/choose-quantization-strategy.md) for the precision tradeoff.

## Key Features

- Cohere Transcribe 2 Nano, 450M parameters and Apache 2.0, runs through ONNX Runtime Web with WebGPU or WASM execution.
- The 4-bit asymmetric quantization uses block 32 for the encoder and block 64 for the rest; the default q4 variant is 286 MB, down from 1,750 MB fp32.
- On the model card's clips, the README reports word error rate of 17.76% for fp32 and 17.60% for q4; the post attributes the small difference to noise, with about 1.5% of words differing from fp32 output.
- The default q4 variant is faster than the block-64 encoder because ONNX Runtime Web's `MatMulNBits` has a faster path for block 32 on WebGPU.
- Speaker labels come from WeSpeaker voice prints; the app also provides word timestamps and live transcription.
- The README lists a mixed-block table: fp32 1,750 MB and 17.76% WER; q4 286 MB and 17.60%; q4-b32 321 MB and 17.84%; q4-b64 283 MB and 18.09%; symmetric 4-bit around 300 MB and 18.73%.

## Architecture / How It Works

The encoder takes log-mel features shaped `[1, T, 128]`, runs a FastConformer, and returns cross-attention key/value tensors for all four decoder layers plus alignment outputs from blocks 8 and 18. The encoder weights are quantized to 4-bit; an fp16 activation variant is used where WebGPU supports `shader-f16` and falls back to fp32 otherwise. Weight files are externalized into `.onnx.data` files because ONNX Runtime data loading through the WASM heap is not freed and caused a tab crash on an iPhone 15 Pro in the author's test. For decoding, the project first fused ONNX ops, then replaced the ONNX Runtime decoder with custom WGSL WebGPU kernels to cut per-token CPU dispatch overhead. Speaker segmentation is sent to WeSpeaker rather than a classifier on early layers, which the author says had low accuracy. A manifest records sizes and SHA-256 hashes so the browser can re-download changed files.

## Getting Started

The repository provides a reproducible script chain. Start with the model download and ONNX export, then quantize and build the browser artifacts. The README's main path for the Nano model is:

```bash
uv sync
uv run hf download CohereLabs/cohere-transcribe-2.0-nano --local-dir models/nano
PYTHONPATH=scripts uv run python scripts/export_onnx.py
PYTHONPATH=scripts uv run python scripts/build_decoder.py onnx/fp32/decoder_fused.onnx
uv run python scripts/quantize.py onnx/q4 4 4 32/64 asym
uv run python scripts/fix_gather.py onnx/q4/decoder.onnx
uv run python scripts/fuse_rmsnorm.py onnx/q4/encoder.onnx onnx/q4/encoder-fp16.onnx fp16
uv run python scripts/export_webgpu.py onnx/q4
uv run python scripts/externalize.py onnx/q4
uv run python scripts/manifest.py onnx/q4
```

Follow the repository README for launching the local server and opening `http://127.0.0.1:8790/`. For testing from an iPad or another device on the LAN, the README documents `python3 scripts/serve.py 8443 app --lan`, which uses HTTPS with a self-signed certificate because microphone, WebGPU, and storage need a secure context.

## Use Cases

1. **Private transcription:** transcribe meetings, interviews, or voice notes without uploading audio to a server.
2. **Offline or field use:** run in a browser after assets are cached, with WASM as a fallback when WebGPU is unavailable.
3. **Browser PWA feature:** add speech input or speaker-labelled notes to a local-first web app.
4. **Quantization case study:** use the size, WER, and speed tables as a template for evaluating a 4-bit export on your own clips.

## Strengths

The project shows the whole path from a model download to a browser artifact, including the less obvious parts: external weight files, a manifest, secure-context serving, and a custom decoder kernel. The README publishes a size/accuracy table and per-stage timings, so the tradeoffs are inspectable rather than hidden behind a demo. The model and repository are Apache-2.0, and the live Hugging Face Space provides a quick try.

## Limitations / When NOT to Use

The WER figures are on the model card's clips, not a broad multi-accent benchmark; roughly 17.6% WER is not suitable for every transcription product. The author's speed numbers come from an M4 Mac with Chrome and WebGPU; WASM is much slower, and mobile Safari can hit memory limits. WebGPU support varies by browser and device, and speaker diarization depends on WeSpeaker. The project was created on 2026-12-08 and had 103 commits when checked; it is a young open-source project without an independent benchmark or production case study. If you need guaranteed accuracy across languages, accents, or long recordings, or must support browsers without WebGPU/WASM memory headroom, use a hosted or server-side transcription service.

## Integration Patterns

Use [Quantization](../core-concepts/quantization.md) and [Inference Optimization](../core-concepts/inference-optimization.md) for background, and [Choosing a Quantization Strategy](../../architectures/serving-patterns/choose-quantization-strategy.md) for model-level precision decisions. Pair browser transcription with the [Local-First Stack](../../architectures/reference-stacks/local-first.md) when the rest of the application also stays on-device. If transcribed audio feeds an agent, pass the resulting text through [Structured Output & Tool Use](./structured-output-and-tool-use.md) so timestamps and speaker labels are checked before downstream actions.

## Resources

- [Earshot: speech to text that stays on your device](https://robert.wittams.com/posts/earshot/) — Robert Wittams, 2026-12-08.
- [rjwittams/earshot repository](https://github.com/rjwittams/earshot)
- [Cohere Transcribe 2 Nano model](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano)
- [Earshot Hugging Face Space demo](https://huggingface.co/spaces/rjwittams/earshot)
- [Quantization](../core-concepts/quantization.md)
- [Inference Optimization](../core-concepts/inference-optimization.md)
- [Local-First Stack](../../architectures/reference-stacks/local-first.md)

## Buzz & Reception

Robert Wittams published Earshot on 2026-12-08; Simon Willison linked it the same day in his weblog's December 8 archive. The repository was created on 2026-12-08 and had 103 commits on 2026-12-28. The posted results are the author's own measurements; no independent benchmark or production deployment report was identified.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
