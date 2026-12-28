---
id: flito
name: "FLiTo"
version_tracked: "2026-12"
artifact_type: model
category: computer-vision
subcategory: open-source-models
description: "Apple's one-step image-to-3D model that predicts 3D Gaussians and meshes in 0.2 seconds on a B200 GPU or 3.2 seconds on an M5 Max MacBook"
github_url: "https://github.com/apple-aiml-research/ml-flito"
license: "Apple Machine Learning Research Model License"
primary_language: "Python"
org_or_maintainer: "Apple AIML Research"
tags: [vision, local, inference, efficiency, research]
maturity: experimental
cost_model: open-source
github_stars: 636
github_stars_last_30d: 25
trending_score: 31
last_commit: "2026-12-21"
docs_url: "https://apple-aiml-research.github.io/ml-flito/"
demo_url: null
paper_url: "https://arxiv.org/abs/2612.29504"
paper_id: null
hf_url: "https://huggingface.co/apple/FLiTo"
model_sizes: ["FLiTo 1-step", "FLiTo 4-step (DMD)", "FLiTo 4-step (MeanFlow)", "LiTo teacher"]
phase: foundation-model
domain: [vision]
relation_to_stack: [deploy-as-is, study-and-reference]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "One-step image-to-3D model for Mac and NVIDIA GPUs that decodes 3D Gaussians with view-dependent appearance and meshes."
best_for:
  - "You need fast single-image 3D reconstruction for interactive previews on Apple silicon or NVIDIA GPUs and can accept Apple's research model licence."
  - "You want to study or extend a one-step 3D Gaussian and mesh decoder with a local interactive demo and training recipes."
avoid_if:
  - "You need commercial rights out of the box; the pretrained models use Apple's Machine Learning Research Model licence, which is limited to research use."
  - "You cannot run the pixi environment on macOS 14+ Apple silicon or Linux with an A100/H100/B200-class NVIDIA GPU; social/other GPUs are untested."
alternatives: [trellis-2, hunyuan3d-2]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: apple-aiml-research/ml-flito README and arXiv:2612.29504 (one-step image-to-3D, ICLR 2027, 0.2 s B200 / 3.2 s M5 Max). Independent: mere.run M5 Max benchmark (https://docs.mere.run/qualification/flito-native-20261219/README) found 1-step fastest in 24 trials; Apple research licence; no hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

FLiTo is Apple AIML Research's one-step image-to-3D model, accepted at ICLR 2027. It predicts the latent tokens of the LiTo tokenizer, which decode into 3D Gaussians with view-dependent appearance and into meshes. The project reports 0.2 seconds on a B200 GPU and 3.2 seconds on a MacBook with an M5 Max, and releases the interactive demo, training recipes, and the LiTo tokenizer code it builds on.

## Why it's in the Arsenal

- One-step 3D generation at interactive speed is a different operating point from multi-step diffusion pipelines: FLiTo distills a flow-matching teacher (LiTo) while keeping high-fidelity geometry.
- It runs both on NVIDIA GPUs and on Apple silicon through MLX, making on-device 3D previews practical on Macs.
- The repository includes the full algorithmic stack: the LiTo tokenizer, the FLiTo distillation recipes, the MeanFlow teacher, and the demo application.

## Architecture

FLiTo generates the latent tokens used by LiTo's Surface Light Field Tokenization tokenizer. Those tokens decode into 3D Gaussians with view-dependent appearance and can also be converted into meshes. Instead of running the multi-step LiTo flow-matching teacher at inference, FLiTo trains a one-step generator with distillation losses designed to retain LiTo's quality. The README lists a 1-step checkpoint and 4-step variants initialized with DMD and MeanFlow, plus the teacher checkpoint.

## Ecosystem Position

FLiTo competes with TRELLIS 2 and Hunyuan3D 2 on image-to-3D generation, but it distinguishes itself through one-step interactive speed on both CUDA and Apple silicon. Compared with multi-step models, it produces a result in a single forward pass at some cost in flexibility; compared with its LiTo teacher, it is much faster. The demo optionally uses BRIA RMBG-2.0 for background removal and is complementary to downstream mesh and Gaussian editing tools.

## Getting Started

```bash
git clone --recurse-submodules --single-branch https://github.com/apple-aiml-research/ml-flito.git
cd ml-flito
# macOS demo on Apple silicon
bash env/setup_mac.sh
pixi run python demos/flito/fastapi_flito_demo.py --port 8000
# Linux demo-only path: PIXI_ENV=infer bash env/setup.sh, then run with pixi run -e infer
```

Then open `http://localhost:8000`. The project uses pixi 0.82.0 and pins Python 3.11, PyTorch 2.9.1, and CUDA 12.8 in `pixi.lock`.

## Key Use Cases

1. **Interactive 3D previews**: turn a product photo or sketch into a rotatable Gaussian or mesh object in under a second on a B200 and a few seconds on a Mac.
2. **Asset ideation**: generate rough 3D geometry quickly before a slower retopology or texturing step.
3. **Distillation research**: compare one-step, four-step DMD, MeanFlow, and LiTo teacher checkpoints with released training code.

## Strengths

- One-step generation keeps latency low enough for interactive demos on both NVIDIA GPUs and Apple-silicon Macs.
- The release includes training code and multiple checkpoints, not only a demo or final model.
- Built-in export to 3D Gaussians and meshes covers two common downstream asset formats.

## Limitations

- The demo environment is heavy to set up: the README estimates about 25 minutes for the Linux demo-only path and about 2.5 hours for Linux training on a B200 node, while macOS needs Xcode's Metal toolchain for optional faster meshes.
- Both `ml-flito` and `ml-lito` install a Python package named `lito`; installing them together breaks imports, so training and evaluation need separate environments.
- The optional background-removal step downloads BRIA RMBG-2.0 with its own non-commercial terms, and the PBR mesh path is marked work in progress.
- Results are shown on curated examples; no independent benchmark or production reconstruction test was identified as of 2026-12-26.

## Relation to the Arsenal

FLiTo sits beside TRELLIS 2 and Hunyuan3D 2 in the computer-vision foundation-model group. Use FLiTo for fast single-image previews on Mac or NVIDIA hardware; use TRELLIS 2 or Hunyuan3D 2 for broader production meshes; use ActionMesh when the input is video and the output is an animated mesh.

## Resources

- [GitHub repository](https://github.com/apple-aiml-research/ml-flito)
- [Project page](https://apple-aiml-research.github.io/ml-flito/)
- [Paper on arXiv](https://arxiv.org/abs/2612.29504)
- [FLiTo weights](https://huggingface.co/apple/FLiTo)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
