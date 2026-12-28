---
id: ace-step-1-5
name: "ACE-Step 1.5"
version_tracked: "2026-04"
artifact_type: model
category: voice-audio
subcategory: open-source-models
description: "Open-source music foundation model that generates full songs locally with a planner LM, DiT decoder, editing, and LoRA training"
github_url: "https://github.com/ACE-Music/ACE-Step-1.5"
license: "MIT"
primary_language: "Python"
org_or_maintainer: "ACE-Music (StepFun)"
tags: [voice, local, inference, efficiency, transformers]
maturity: production
cost_model: open-source
github_stars: 16859
github_stars_last_30d: 163
trending_score: 43
last_commit: "2026-12-14"
docs_url: null
demo_url: "https://huggingface.co/spaces/ACE-Step/ACE-Step-v1.5"
paper_url: "https://arxiv.org/abs/2602.00744"
paper_id: null
hf_url: "https://huggingface.co/ACE-Step/Ace-Step1.5"
model_sizes: ["ACE-Step 1.5", "XL (4B DiT)"]
phase: foundation-model
domain: [audio]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Local music generator that pairs a planning language model with a diffusion transformer and supports covers, repainting, stem work, and LoRA styles."
best_for:
  - "You want to generate complete songs locally from prompts or lyrics on consumer GPUs, with duration, BPM, key, and metadata control."
  - "You need music editing such as cover generation, repainting, vocal-to-BGM, or LoRA training from a handful of songs."
avoid_if:
  - "You need a cloud music API with rights clearance; ACE-Step is a local model and does not supply commercial music licensing."
  - "You have less than 12 GB VRAM and need the XL quality tier; XL uses a 4B DiT decoder and requires at least 12 GB with offload, with 20 GB recommended."
alternatives: [audiocraft, magenta-realtime]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26 against official repo/model card, arXiv 2602.00744 and OMNI Labs hands-on test (https://omnilabs.studio/journal/ace-step-music-local): a 90-second vocal song in 9.2 s on an RTX 5060 Ti 16 GB under MIT weights; quality varied by seed and raw output peaked at 0 dBFS. No run by Arsenal.'
added_date: "2026-12-26"
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

ACE-Step 1.5 is an open-source music foundation model from ACE-Music and StepFun. It pairs a planning language model with a diffusion transformer (DiT) decoder to generate full songs locally from prompts or lyrics. The system supports songs from 10 seconds to 10 minutes, editing operations such as covers and repainting, and LoRA training from a few songs; the repository is MIT-licensed and has an XL tier built around a 4B DiT decoder.

## Why it's in the Arsenal

- It is one of the few fully open music-generation stacks that runs on consumer hardware and includes a local Gradio UI and REST API.
- The planner LM converts simple requests into song blueprints with metadata, lyrics, and captions, which separates musical structure from the diffusion decoder.
- Editing features go beyond text-to-music: covers, repainting, stem separation, Vocal2BGM, and multi-track generation make it useful for music workflows, not only demos.

## Architecture

ACE-Step 1.5 is a hybrid architecture. The language model acts as an omni planner and expands a query into a song blueprint with structure, lyrics, captions, duration, BPM, key, and time signature. The DiT then synthesizes audio from that blueprint. The README describes intrinsic reinforcement learning using only the model's internal mechanisms rather than external reward models. The base models run with less than 4 GB of VRAM per the paper abstract, while the XL 4B DiT tier needs at least 12 GB with offload and 20 GB recommended.

## Ecosystem Position

ACE-Step 1.5 competes with proprietary music generators and with open alternatives such as Audiocraft and Magenta Realtime. Compared with Audiocraft, which centers on shorter music clips and a Python model API, ACE-Step supports full songs up to 10 minutes and editing workflows; compared with Magenta Realtime, a streaming audio model, it offers a larger production-oriented UI and LoRA training path. The DiT decoder and planner LM run locally in Python, and the model pairs with audio separators and lyric tools that consume its stems or LRC timestamps.

## Getting Started

```bash
git clone https://github.com/ACE-Music/ACE-Step-1.5.git
cd ACE-Step-1.5
uv sync
uv run acestep
# REST API server
uv run acestep-api
```

Models download on first run. The repository also links model weights and a Hugging Face Space demo, and the README documents launch scripts for different GPUs and memory budgets.

## Key Use Cases

1. **Local song generation**: go from a text brief or lyrics to a multi-minute song with selected duration, BPM, key, and style on a desktop GPU.
2. **Music editing**: repaint a section, turn a vocal into a backing track, generate a cover, or separate stems without leaving the toolkit.
3. **Custom style LoRA**: train a style adapter from about eight songs in roughly an hour on a 12 GB RTX 3090, according to the README.

## Strengths

- MIT licence with a local UI, REST API, CLI, and model weights on Hugging Face and ModelScope.
- The planner-plus-DiT separation gives control over lyrics, metadata, duration, and structure while keeping the decoder reusable.
- The README reports under 2 seconds per full song on an A100 and under 10 seconds on an RTX 3090 for the base tier; those are project measurements, not independent benchmarks.

## Limitations

- The speed and quality claims, including comparisons to commercial music services, come from the project or paper and were not independently reproduced here.
- The XL tier raises VRAM requirements to at least 12 GB with offload and 20 GB recommended; consumer GPUs with 8 GB should stay on smaller configurations.
- Generated music may imitate training styles or artists, and the deployer is responsible for copyright and licensing; the repository does not grant rights to generated output.

## Relation to the Arsenal

ACE-Step 1.5 sits beside Audiocraft and Magenta Realtime in the voice-audio foundation-model group, and above single-purpose speech models such as MOSS-TTS-Nano. Use ACE-Step for music generation and editing; use speech TTS models for narration; use FireRedAudio when you also need audio understanding and speech editing in one model.

## Resources

- [GitHub repository](https://github.com/ACE-Music/ACE-Step-1.5)
- [Model weights](https://huggingface.co/ACE-Step/Ace-Step1.5)
- [Hugging Face demo](https://huggingface.co/spaces/ACE-Step/ACE-Step-v1.5)
- [Technical report](https://arxiv.org/abs/2602.00744)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
