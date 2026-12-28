---
id: sam3
name: "SAM 3"
version_tracked: "2026-03"
artifact_type: model
category: computer-vision
subcategory: open-source-models
description: "Meta's unified promptable segmentation model for images and video, adding open-vocabulary text and exemplar prompts and SAM 3.1 tracking"
github_url: "https://github.com/facebookresearch/sam3"
license: "SAM License"
primary_language: "Python"
org_or_maintainer: "Meta Superintelligence Labs"
tags: [vision, multimodal, transformers, research, inference]
maturity: production
cost_model: open-source
github_stars: 12635
github_stars_last_30d: 22
trending_score: 32
last_commit: "2026-12-18"
docs_url: null
demo_url: null
paper_url: "https://arxiv.org/abs/2511.16719"
paper_id: null
hf_url: "https://huggingface.co/facebook/sam3.1"
model_sizes: ["SAM 3 (848M)", "SAM 3.1"]
phase: foundation-model
domain: [vision]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "Promptable image and video segmentation model that accepts text, point, box, and mask prompts, plus SAM 3.1 shared-memory multi-object tracking."
best_for:
  - "You need to segment or track every instance matching a short text phrase or visual exemplar in images or video, beyond fixed object categories."
  - "You want an open checkpoint with point, box, mask, and text prompts and a detector-tracker design that supports interactive video refinement."
avoid_if:
  - "You need a permissive commercial licence without review; SAM 3 uses the SAM License rather than Apache-2.0 or MIT."
  - "Your task is image classification, captioning, or depth estimation rather than localisation; SAM 3 outputs masks and tracks, not scene-level labels or dense depth."
alternatives: [sam2, segment-anything, grounding-dino]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub (12,613 stars, pushed 2026-12-18, SAM License), README and arXiv:2511.16719 (848M params, SA-Co, 75-80% human). Independent: heise (https://www.heise.de/en/background/Metas-SAM-3-The-Eyes-for-Language-Models-11125444.html) covers SAM 3 text/video segmentation. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

SAM 3 is Meta's promptable segmentation foundation model for images and video. It detects, segments, and tracks objects from text phrases, points, boxes, masks, or exemplars. The release adds open-vocabulary concept segmentation to the Segment Anything line and ships a SAM 3.1 update with shared-memory multi-object tracking.

## Why it's in the Arsenal

- It extends promptable segmentation from "segment this object" to "segment every instance of this concept", which covers catalogue tagging, video editing, and dataset annotation workflows that fixed-category detectors miss.
- The detector-tracker design and presence token are concrete architectural answers to two hard problems: telling near-duplicate concepts apart and keeping video tracks consistent.
- Meta publishes checkpoints, training recipes, and the SA-Co benchmark suite, so the model can be evaluated rather than only demonstrated.

## Architecture

SAM 3 shares a vision encoder between a detector and a tracker, with 848M parameters in total. A presence token helps distinguish closely related prompts such as "a player in white" and "a player in red", and the decoupled detector-tracker arrangement reduces task interference while scaling with video data. The data engine behind the model auto-annotated more than 4 million unique concepts for training. SAM 3.1 Object Multiplex adds a shared-memory approach for tracking many objects at once.

## Ecosystem Position

SAM 3 overlaps with SAM 2 and Segment Anything on promptable segmentation, but adds open-vocabulary text and exemplar prompts for exhaustive instance segmentation. Compared with Grounding DINO, which localises boxes from text, SAM 3 returns masks and tracks and handles video. It is complementary to vision encoders such as DINOv3: DINOv3 supplies dense features, while SAM 3 turns prompts into pixel-level masks.

## Getting Started

```bash
git clone https://github.com/facebookresearch/sam3.git
cd sam3
pip install torch==2.10.0 torchvision --index-url https://download.pytorch.org/whl/cu128
pip install -e .
pip install -e ".[notebooks]"
```

The repository includes example notebooks and a quick-start inference guide. Follow the checkpoint links in the README and release notes to download SAM 3 or SAM 3.1 weights before running inference.

## Key Use Cases

1. **Open-vocabulary dataset annotation**: segment all instances of a rare concept from a short phrase instead of training a custom detector for each label.
2. **Video object tracking**: keep tracks for multiple objects across frames using SAM 3.1's shared-memory multiplex path.
3. **Interactive editing and masks**: refine an object with points, boxes, or mask prompts, then propagate the mask through a video.

## Strengths

- Text, point, box, mask, and exemplar prompts share one model, reducing the number of vision tools in an annotation pipeline.
- The 848M-parameter model is small enough to fine-tune and serve on a single modern GPU cluster, with example notebooks and training code included.
- SAM 3.1 improves multi-object tracking speed without dropping accuracy, according to Meta's release note, and the update is available on Hugging Face.

## Limitations

- The SAM License is not a permissive OSI licence; review distribution, commercial, and acceptable-use terms before embedding the model in a product.
- The README reports 75–80% of human performance on SA-Co; that is a benchmark against human annotators, not a guarantee of production accuracy on your domain.
- Concept prompting can still miss tiny, occluded, or rare instances; for pixel-accurate work on specialised imagery, validate and fine-tune rather than relying on zero-shot masks.

## Relation to the Arsenal

SAM 3 sits beside SAM 2, Segment Anything, and Grounding DINO in the computer-vision foundation-model group. Use SAM 3 for text-prompted video segmentation; use SAM 2 for prompt-only tracking with a lighter licence review; use DINOv3 when you need self-supervised features for retrieval or depth instead of masks.

## Resources

- [GitHub repository](https://github.com/facebookresearch/sam3)
- [Paper on arXiv](https://arxiv.org/abs/2511.16719)
- [Meta research page](https://ai.meta.com/research/publications/sam-3-segment-anything-with-concepts/)
- [SAM 3.1 checkpoints](https://huggingface.co/facebook/sam3.1)
- [SAM License](https://github.com/facebookresearch/sam3/blob/main/LICENSE)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
