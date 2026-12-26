---
id: actionmesh
name: "ActionMesh"
version_tracked: "2026-01"
artifact_type: model
category: computer-vision
subcategory: open-source-models
description: "Meta Reality Labs' video-to-animated-3D-mesh model that generates 4D meshes in under a minute and can animate an existing mesh"
github_url: "https://github.com/facebookresearch/actionmesh"
license: "FAIR Noncommercial Research License"
primary_language: "Python"
org_or_maintainer: "Meta Reality Labs / SpAItial / UCL"
tags: [vision, multimodal, research, inference]
maturity: experimental
cost_model: open-source
github_stars: 514
trending_score: 0
last_commit: "2026-12-21"
docs_url: "https://remysabathier.github.io/actionmesh/"
demo_url: "https://huggingface.co/spaces/facebook/ActionMesh"
paper_url: "https://arxiv.org/abs/2601.16148"
paper_id: null
hf_url: null
phase: foundation-model
domain: [vision]
relation_to_stack: [study-and-reference, fork-and-adapt, deploy-as-is]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "Video-to-4D mesh generator that outputs animated meshes and can animate an existing 3D asset while preserving its topology and texture."
best_for:
  - "You need a fast animated 3D mesh from a single video for prototyping, VFX, or asset generation and can use a noncommercial research licence."
  - "You already have a mesh and want to animate it with a video while preserving topology and texture, with an optional low-RAM mode for 12 GB GPUs."
avoid_if:
  - "You need commercial rights; ActionMesh uses the FAIR Noncommercial Research License, so production or revenue-generating use requires separate permission."
  - "You cannot run Blender 3.5.1 or the PyTorch3D toolchain; animated GLB export and video rendering depend on those external components."
alternatives: [trellis-2, hunyuan3d-2]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26 against official repo/site, arXiv 2601.16148 and independent scime atlas summary (https://atlas.scime.ai/paper/98241/actionmesh-animated-3d-mesh-generation-with-temporal-3d-diffusion), confirming CVPR 2026, temporal 3D diffusion and research licence. No hands-on run.'
added_date: "2026-12-26"
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

ActionMesh is a research model for generating animated 3D meshes from video, accepted at CVPR 2026 and built by researchers at Meta Reality Labs, SpAItial, and UCL. It supports two modes: a main video-to-4D mode that creates an animated mesh from a video, and a video-plus-3D mode that animates an existing mesh while preserving its topology and texture. The project also publishes ActionBench, a set of 128 paired videos and animated point clouds.

## Why it's in the Arsenal

- Turning video into an animated mesh is a common asset-generation step, and ActionMesh offers both untextured reconstruction and topology-preserving animation of an existing asset.
- The repository provides a low-RAM mode that runs on a 12 GB T4-class GPU, making experiments possible on Colab as well as a 32 GB workstation.
- ActionBench adds a paired evaluation set for a task that otherwise lacks standard benchmarks.

## Architecture

ActionMesh uses temporal 3D diffusion to generate animated 3D geometry from video frames. In the video-to-4D path it produces a sequence of mesh states; in the video-plus-3D path it takes an existing mesh and a video and predicts deformation while keeping topology and texture intact. Outputs can be exported as a single animated GLB through Blender, and PyTorch3D renders video previews. The project builds on a diffusion model and includes training and inference code in the repository.

## Ecosystem Position

ActionMesh competes with static image-to-3D models such as TRELLIS 2 and Hunyuan3D 2, but its output is animated geometry rather than a still mesh. Compared with those models, it consumes video and models motion over time; compared with a hand-animated pipeline, it trades artistic control for fast generation. A newer ActionMeshV2 repository exists for longer videos and 3D Gaussians, so ActionMesh is best treated as the CVPR 2026 reference rather than the newest line.

## Getting Started

```bash
git clone https://github.com/facebookresearch/actionmesh.git
cd actionmesh
git submodule update --init --recursive
pip install -r requirements.txt
pip install -e .
# Video -> animated mesh
python inference/video_to_animated_mesh.py --input assets/examples/davis_camel
```

Adding `--blender_path path/to/blender` exports a single animated mesh file. The repository requires an NVIDIA GPU with 32 GB VRAM, or 12 GB with `--low_ram`; PyTorch3D and Blender 3.5.1 are optional for rendering and GLB export.

## Key Use Cases

1. **Video-to-4D prototyping**: generate an animated mesh from a short clip for storyboarding, visual effects, or synthetic 3D data.
2. **Asset animation**: animate an existing textured mesh with a reference video while preserving topology and appearance.
3. **Benchmarking 4D generation**: evaluate methods on ActionBench's 128 paired videos and animated point clouds.

## Strengths

- Handles both reconstruction of animated meshes and animation of existing meshes, covering two common production workflows.
- Low-RAM mode lowers the GPU barrier to 12 GB, and a Colab notebook is provided.
- The release includes ActionBench data and evaluation instructions, not only inference code.

## Limitations

- The FAIR Noncommercial Research License prohibits commercial use without separate permission; this limits production deployment.
- Full inference recommends 32 GB VRAM, and GLB export and video rendering depend on Blender and PyTorch3D versions that must be installed separately.
- ActionMesh is a CVPR 2026 model and a newer ActionMeshV2 release already exists; no independent reproduction of ActionMesh's quality claims was identified as of 2026-12-26.

## Relation to the Arsenal

ActionMesh sits beside TRELLIS 2 and Hunyuan3D 2 in the computer-vision foundation-model group, but adds motion and video input. Use ActionMesh when the deliverable is an animated mesh; use TRELLIS 2 or Hunyuan3D 2 for still image-to-3D assets, and SAM 3 when the task is segmentation or tracking rather than geometry.

## Resources

- [GitHub repository](https://github.com/facebookresearch/actionmesh)
- [Paper on arXiv](https://arxiv.org/abs/2601.16148)
- [Project page](https://remysabathier.github.io/actionmesh/)
- [Hugging Face demo](https://huggingface.co/spaces/facebook/ActionMesh)
- [ActionBench dataset](https://huggingface.co/datasets/facebook/actionbench)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
