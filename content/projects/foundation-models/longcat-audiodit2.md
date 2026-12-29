---
id: longcat-audiodit2
name: "LongCat-AudioDiT2"
version_tracked: "2026-12"
artifact_type: model
category: voice-audio
subcategory: open-source-models
description: "Meituan's open AR and NAR diffusion TTS family with unified DMD/NFT distillation and reinforcement-learning post-training"
github_url: "https://github.com/meituan-longcat/LongCat-AudioDiT2"
license: "MIT"
primary_language: "Python"
org_or_maintainer: "Meituan LongCat"
tags: [voice, fine-tuning, distillation, self-hosted, transformers]
maturity: experimental
cost_model: open-source
github_stars: 42
trending_score: 0
last_commit: "2026-12-14"
docs_url: null
demo_url: null
paper_url: "https://arxiv.org/abs/2612.16022"
paper_id: null
hf_url: "https://huggingface.co/meituan-longcat/LongCat-AudioDiT2-NAR-3.5B"
model_sizes: ["AR-2.5B", "NAR-3.5B"]
supports_quantization: false
supported_formats: ["Safetensors"]
phase: foundation-model
domain: [audio, language]
relation_to_stack: [deploy-as-is, study-and-reference, fork-and-adapt]
health_signals: [org-backed, actively-maintained, research-origin]
ecosystem_role:
  - "An open text-to-speech family that covers both block-autoregressive and non-autoregressive diffusion models and ships the post-training code for distillation and speech-reward fine-tuning."
best_for:
  - "You need a self-hosted Chinese or English TTS model and want both autoregressive and non-autoregressive diffusion variants under one MIT-licensed release."
  - "You are studying few-step diffusion TTS distillation or speech-reward post-training and want the DMD, NFT, and DMDR configs and LoRA training entry points."
  - "You want to compare a 3.5B non-autoregressive model against smaller TTS systems on the same Seed benchmark and inference pipeline."
avoid_if:
  - "You need a hosted speech API with a service-level agreement; this repository provides weights, inference code, and training scripts for local GPUs."
  - "You need multilingual coverage beyond Chinese and English or a full audio-understanding model; the release is a text-to-speech family with a 24 kHz mono output path."
  - "You require independently reproduced quality or latency figures; the README results are author-reported on Seed-ZH and were not rerun for this entry."
upstream_dependencies: []
downstream_consumers: []
alternatives: [voxcpm, fish-speech]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README and GitHub metadata (42 stars; created 2026-12-09; pushed 2026-12-14; MIT; Python) and Hugging Face model repos created 2026-12-09. Seed benchmark and RTFx figures are author-reported; no synthesis run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

LongCat-AudioDiT2 is Meituan LongCat's open diffusion text-to-speech family, released on 2026-12-09. It contains a block-autoregressive model, LongCat-AudioDiT2-AR-2.5B, and a non-autoregressive model, LongCat-AudioDiT2-NAR-3.5B, each with pretrained, reinforcement-trained (NFT), and distilled (DMDR) variants. The repository bundles Hugging Face-compatible weights, a unified inference API, an arXiv report, and PEFT LoRA post-training code under the MIT license.

## Why it's in the Arsenal

Most open TTS releases publish inference weights but not the post-training machinery that produced the final voice model. LongCat-AudioDiT2 exposes both sides: autoregressive block diffusion and non-autoregressive diffusion, plus Distribution Matching Distillation (DMD), Negative-aware Fine-Tuning (NFT), and combined DMDR recipes. That makes it useful for engineers who need an open synthesis baseline or who want to adapt a speech model with custom rewards rather than only call an API. It fills an audio-generation gap beside existing speech and voice models in the catalog.

## Architecture

The family builds on LongCat-AudioDiT and adds an autoregressive block variant alongside the non-autoregressive diffusion model. NAR uses conditional flow matching, while AR uses block conditional flow matching; both share the same post-training entry point and support LoRA adapters over a frozen DiT backbone, text encoder, and WavVAE. DMD starts from a teacher checkpoint and trains a two-step student; NFT uses speech rewards to improve robustness and naturalness; DMDR runs DMD first and then adds NFT on the same two-step candidates. Training draws target text and reference audio independently from two pools, so paired speech supervision is not required, and the exported checkpoint is a standalone FP32 Hugging Face model. Inference supports text-to-speech, voice cloning with prompt audio and prompt text, and batch lists, with 24 kHz mono output.

## Ecosystem Position

LongCat-AudioDiT2 overlaps with open TTS systems such as [VoxCPM](../../projects/foundation-models/voxcpm.md) and [Fish Speech](../../projects/foundation-models/fish-speech.md), and its README compares author-reported results against systems including F5-TTS, ZipVoice, Qwen3-TTS, CosyVoice3.5, and Seed-DiT. Its differentiator is the paired AR and NAR release with a unified distillation and reward-training pipeline rather than a single inference-only checkpoint. It is not an automatic speech recognizer or a general audio-language model, so it complements speech understanding and agent voice stacks instead of replacing them. Teams comparing it with VoxCPM or Fish Speech should rerun the Seed benchmark and measure throughput on their own GPU.

## Getting Started

Install from the repository with Python 3.10 or newer and CUDA, then load the NAR or AR checkpoint from Hugging Face. The NAR pretrained, NFT, and DMDR variants live in `nft/` and `dmdr/` subfolders of the released model repositories:

```bash
python -m pip install .
longcat-audiodit infer \
  --model meituan-longcat/LongCat-AudioDiT2-NAR-3.5B \
  --subfolder nft \
  --text "The station is just across the bridge." \
  --output speech.wav
```

For training, install the `[train]` extra and pass a config from `configs/` with text and prompt pools. The three modes use `longcat-audiodit train`; `--resume` restores a checkpoint and optimizer state, and `--export` merges the policy EMA into a standalone model.

## Key Use Cases

1. **Self-hosted Chinese or English speech synthesis**: generate narration or voice responses from text with a 24 kHz mono diffusion model on your own GPU.
2. **Voice cloning research**: condition synthesis on reference audio and transcript, then evaluate speaker similarity and word error rate with the released scripts.
3. **Custom reward fine-tuning**: replace or extend speech reward scorers, run NFT or DMDR, and compare naturalness against error-rate gains.
4. **Few-step TTS distillation**: train a two-step student with DMD or DMDR and compare latency and quality against the pretrained teacher.

## Strengths

- Releases both block-autoregressive and non-autoregressive diffusion TTS models, giving teams two architectures to evaluate on one codebase.
- Ships the actual DMD, NFT, and DMDR post-training configs and PEFT LoRA paths, not only inference weights.
- Includes voice cloning, batch inference, a Python API, and a CLI with documented arguments.
- MIT license covers the repository, weights, and source code; the model card and paper give enough detail to reproduce the main comparison tables.
- Uses a compact 3.5B NAR and 2.5B AR footprint, small enough to run on a single modern GPU.

## Limitations

The quality, speed, and reward-improvement numbers in the README are author-reported on Seed-ZH with one NVIDIA H800; they have not been independently reproduced here. The release covers Chinese and English text-to-speech at 24 kHz mono rather than multilingual speech or audio understanding. Public adoption signals are still small: the GitHub repository had 42 stars on 2026-12-28. Voice cloning requires consent from the speaker and the licence does not grant rights to voices or Meituan trademarks. The project depends on FLASH attention, CUDA, and the produced audio quality is sensitive to the chosen reward model; the README itself notes that WER/CER rewards can reduce naturalness. A production deployment must re-measure RTFx, speaker similarity, and error rate on its own data.

## Relation to the Arsenal

LongCat-AudioDiT2 belongs in the foundation-model phase under voice and audio. Read it beside [VoxCPM](../../projects/foundation-models/voxcpm.md) and [Fish Speech](../../projects/foundation-models/fish-speech.md) when selecting a self-hosted TTS model. Its training recipe is also relevant to teams studying speech-reward fine-tuning or diffusion distillation; the inference CLI and weight layout make it straightforward to run a side-by-side evaluation before integrating it into a voice agent.

## Resources

- [GitHub repository](https://github.com/meituan-longcat/LongCat-AudioDiT2)
- [Paper (arXiv:2612.16022)](https://arxiv.org/abs/2612.16022)
- [NAR 3.5B model card](https://huggingface.co/meituan-longcat/LongCat-AudioDiT2-NAR-3.5B)
- [AR 2.5B model card](https://huggingface.co/meituan-longcat/LongCat-AudioDiT2-AR-2.5B)
- [License](https://github.com/meituan-longcat/LongCat-AudioDiT2/blob/main/LICENSE)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft*
