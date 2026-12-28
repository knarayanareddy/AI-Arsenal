---
id: fastframes
name: "FastFrames"
version_tracked: "2026-11"
artifact_type: model
category: multimodal
subcategory: open-source-models
description: "Apple's autoregressive two-step video diffusion models, FastFrames-S (1.3B) and FastFrames-L (14B), for 480p video at interactive latency"
github_url: "https://github.com/apple-aiml-research/ml-fastframes"
license: "Apple Sample Code License"
primary_language: "Python"
org_or_maintainer: "Apple AIML Research"
tags: [vision, inference, efficiency, research, transformers]
maturity: experimental
cost_model: open-source
github_stars: 253
github_stars_last_30d: 0
trending_score: 27
last_commit: "2026-11-18"
docs_url: "https://apple-aiml-research.github.io/ml-fastframes/"
demo_url: null
paper_url: "https://arxiv.org/abs/2611.23226"
paper_id: null
hf_url: "https://huggingface.co/apple/FastFrames-S"
model_sizes: ["FastFrames-S 1.3B", "FastFrames-L 14B"]
phase: foundation-model
domain: [vision]
relation_to_stack: [study-and-reference, deploy-as-is]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "Fast autoregressive video diffusion family that produces 480p frames in two steps and supports a 16x-accelerated LingBot camera-control demo."
best_for:
  - "You need low-latency 480p video generation for interactive demos, camera control, or research on few-step video diffusion."
  - "You want released S (1.3B) and L (14B) checkpoints with training code, VBench evaluation, and a latency benchmark script."
avoid_if:
  - "You need commercial rights without reviewing Apple's terms; FastFrames code uses the Apple Sample Code License and the LingBot demo follows CC BY-NC-SA 4.0."
  - "You need high-resolution or long-duration video; FastFrames targets 480p, 81 frames at 16 fps, and two-step generation rather than cinematic long-form output."
alternatives: [ltx-2, open-sora, hunyuanvideo]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26 against official repo/site, arXiv 2611.23226 and independent 9to5Mac (https://9to5mac.com/2026/12/08/apples-experimental-ai-model-lets-users-interact-with-video-as-it-is-generated); FastFrames-S 1.3B and L 14B at interactive latency confirmed. Code uses Apple Sample Code License (CC BY-NC-SA 4.0 for LingBot). No hands-on run.'
added_date: "2026-12-26"
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

FastFrames is Apple AIML Research's family of fast autoregressive video diffusion models, released as FastFrames-S (1.3B) and FastFrames-L (14B). Both are two-step models that generate 480p video at interactive latency. The repository also releases an optimized version of LingBot 1.3B that runs 16x faster than the official model for camera-conditioned control, plus latency profiling, VBench evaluation, and training code.

## Why it's in the Arsenal

- Most open video models optimize visual quality at the cost of seconds or minutes per clip; FastFrames targets interactive frame rates with a two-step generator.
- The release includes both a small 1.3B model for prototyping and a 14B distilled model, so teams can trade quality for latency without switching codebases.
- Apple publishes the full distillation and training recipes, including the Causal Forcing++ and Wan2.1-14B paths, rather than only inference weights.

## Architecture

FastFrames-S keeps a frozen two-step frame-wise Causal Forcing++ generator and trains the pixel decoder and KV-refinement networks around it. FastFrames-L instead distills Wan2.1-14B into a two-step causal model and then trains the same decoder and refinement components. The README reports component timings for FastFrames-S on one GPU at 480p: about 16.1 ms per DiT evaluation, 2.2 ms for KV refinement, and 0.9 ms for the pixel decoder, for roughly 35.4 ms total.

## Ecosystem Position

FastFrames competes with LTX-2, Open-Sora, and HunyuanVideo on open video generation, but its target is interactive latency at 480p rather than high-resolution cinematic output. Compared with those models, it uses a two-step causal generator and an optional optimized LingBot stack for camera-controlled demos. It is complementary to VBench evaluation and to the LingBot project, whose 1.3B model it accelerates.

## Getting Started

```bash
git clone https://github.com/apple-aiml-research/ml-fastframes.git
cd ml-fastframes
uv sync
# Generate a clip with FastFrames-S after downloading weights per docs/installation.md
uv run python scripts/generate.py --model ff-s --checkpoint-dir checkpoints \
  --prompt "A corgi surfing a wave at sunset" --seed 0 --output outputs/corgi.mp4
```

The environment targets Linux x86-64 with an NVIDIA GPU and a CUDA 12.8-compatible driver. Use `ff-l` for the 14B model; the repository's checkpoint guide lists the required weights and third-party components.

## Key Use Cases

1. **Interactive video demos**: drive a live generation loop where a two-step model can keep up with user input or camera changes.
2. **Camera-controlled scene exploration**: run the optimized LingBot 1.3B demo for fluid camera-conditioned video on one GPU.
3. **Few-step video diffusion research**: use the released Causal Forcing++ and Wan2.1 distillation recipes to study latency-quality tradeoffs.

## Strengths

- Two-step generation reaches interactive latency without a separate super-resolution stage, and the code includes a profiling script for reproducing timings.
- Apple releases both 1.3B and 14B checkpoints plus training recipes and VBench evaluation, which is more complete than an inference-only release.
- The optimized LingBot 1.3B demo shows a concrete 16x speedup path for a third-party interactive video model.

## Limitations

- FastFrames is a 480p, 81-frame, 16 fps model; long-duration or 1080p generation is outside the released scope.
- Licensing is mixed: FastFrames code is under the Apple Sample Code License, while LingBot-World v2 code and weights follow the upstream CC BY-NC-SA 4.0 license. Review terms before commercial use.
- The 35.4 ms latency is an example on one high-end GPU with a full KV cache; it is not a guarantee for every prompt, batch size, or consumer device.

## Relation to the Arsenal

FastFrames sits beside LTX-2, Open-Sora, and HunyuanVideo in the multimodal foundation-model group. Choose it for low-latency 480p video or camera-controlled demos; choose LTX-2 or HunyuanVideo for higher-resolution generation, and MiniMax H3 when video must be generated with native stereo audio.

## Resources

- [GitHub repository](https://github.com/apple-aiml-research/ml-fastframes)
- [Project page](https://apple-aiml-research.github.io/ml-fastframes/)
- [Paper on arXiv](https://arxiv.org/abs/2611.23226)
- [FastFrames-S weights](https://huggingface.co/apple/FastFrames-S)
- [FastFrames-L weights](https://huggingface.co/apple/FastFrames-L)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
