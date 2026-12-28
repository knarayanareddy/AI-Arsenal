---
id: dinov3
name: "DINOv3"
version_tracked: "2026-06"
artifact_type: model
category: computer-vision
subcategory: open-source-models
description: "Meta's self-supervised vision foundation model family producing high-quality dense features for segmentation, depth, retrieval, and geospatial tasks"
github_url: "https://github.com/facebookresearch/dinov3"
license: "DINOv3 License"
primary_language: "Python"
org_or_maintainer: "Meta AI Research (FAIR)"
tags: [vision, embeddings, research, transformers, inference]
maturity: production
cost_model: open-source
github_stars: 12002
github_stars_last_30d: 16
trending_score: 31
last_commit: "2026-11-02"
docs_url: "https://ai.meta.com/dinov3/"
demo_url: null
paper_url: "https://arxiv.org/abs/2508.10104"
paper_id: null
hf_url: "https://huggingface.co/collections/facebook/dinov3-68924841bd6b561778e31009"
model_sizes: ["ViT backbones", "ConvNeXt backbones", "CHMv2 canopy-height model"]
phase: foundation-model
domain: [vision]
relation_to_stack: [study-and-reference, fork-and-adapt, deploy-as-is]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "Self-supervised vision backbone family for dense features, with released backbones, adapters, and task heads for segmentation, depth, retrieval, and geospatial mapping."
best_for:
  - "You need high-quality dense visual features for segmentation, depth, retrieval, or geospatial tasks without training a backbone from scratch."
  - "You want a vision foundation model supported by Transformers, timm, and torch.hub, with released adapters and task-specific heads."
avoid_if:
  - "You need a permissive commercial licence without conditions; DINOv3 uses the DINOv3 License, and some weights require accepting terms before download."
  - "You need text-conditioned detection or segmentation; DINOv3 produces visual features and dense maps, while SAM 3 or Grounding DINO handle prompted localisation."
alternatives: [facebookresearch-dinov2, clip, sam3]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26. Official: repo/site and arXiv 2508.10104 (21M-7B backbones, frozen-feature results, licence terms). Independent: Rubix Labs hands-on classification comparison (https://www.hirubix.com/blogs/best-image-classification-model-2026) confirms frozen DINOv3 features and the DINOv3 License limits. No hands-on run.'
added_date: "2026-12-26"
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

DINOv3 is Meta AI Research's self-supervised vision foundation model family. It produces high-quality dense features that transfer to segmentation, depth estimation, retrieval, and geospatial tasks without task-specific fine-tuning. The repository ships reference PyTorch code, ViT and ConvNeXt backbones, adapters, task heads, and training recipes, and the weights are also available through Hugging Face Transformers and timm.

## Why it's in the Arsenal

- Dense features from a strong frozen backbone remove a large amount of task-specific training for segmentation, depth, and image retrieval.
- The release is integrated into common tooling: Transformers supports DINOv3 from version 4.56.0, timm from 1.0.20, and torch.hub can load backbones or adapters from local weights.
- Meta keeps publishing application-specific work on top of DINOv3, including canopy-height mapping and metadata-guided training for satellite and microscopy images.

## Architecture

DINOv3 is a self-supervised vision transformer family trained without labels; the repository also provides distilled ConvNeXt backbones and adapter modules for dense prediction. The model outputs patch-level features with strong spatial correspondence, which the README illustrates with cosine-similarity maps. Linear segmentation, depth estimation, and retrieval probes are included as reference tasks, and the FINO branch adds metadata-guided training recipes for FMoW satellite imagery and HPA-WholeHR fluorescence imagery.

## Ecosystem Position

DINOv3 is the successor to DINOv2 and overlaps with CLIP on image embeddings, but it is optimized for dense visual features rather than image-text alignment. Compared with CLIP, it does not require paired captions and performs better as a frozen backbone for segmentation and depth. Compared with SAM 3, it produces features rather than prompted masks; the two are complements in a vision pipeline. The family also supports geospatial work through the CHMv2 canopy-height head.

## Getting Started

```python
from transformers import pipeline
from transformers.image_utils import load_image

image = load_image("https://huggingface.co/datasets/huggingface/documentation-images/resolve/main/pipeline-cat-chonk.jpeg")
extractor = pipeline(
    model="facebook/dinov3-convnext-tiny-pretrain-lvd1689m",
    task="image-feature-extraction",
)
features = extractor(image)
```

Install Transformers 4.56 or later (or timm 1.0.20 or later) to load the backbones directly. Some checkpoints require accepting Meta's terms and requesting download links on the DINOv3 website; the README warns to use `wget` rather than a browser for those weights.

## Key Use Cases

1. **Dense prediction backbones**: freeze DINOv3 features and train lightweight segmentation or depth heads on small labelled datasets.
2. **Image retrieval and clustering**: use the embeddings for nearest-neighbour search, duplicate detection, or dataset exploration without text labels.
3. **Geospatial and scientific imaging**: apply CHMv2 for canopy-height maps or the FINO recipes for satellite and fluorescence imagery.

## Strengths

- Strong dense features transfer across tasks with linear probes, reducing labelled-data requirements.
- Broad integration with Transformers, timm, and torch.hub, plus released backbones and adapters, lowers the setup cost.
- Meta publishes task-specific heads and training code for segmentation, depth, canopy height, and metadata-guided adaptation.

## Limitations

- DINOv3 uses the DINOv3 License rather than Apache-2.0 or MIT; review the licence before commercial deployment, and some weights are gated behind terms acceptance.
- DINOv3 is not a prompted detector or segmenter; tasks that need text-conditioned masks should pair it with SAM 3 or Grounding DINO.
- The high-performing backbone sizes can be memory-intensive for high-resolution images, and the README notes that results vary with GPU type and training setup.

## Relation to the Arsenal

DINOv3 sits beside DINOv2 and CLIP in the computer-vision foundation-model group. Use it instead of DINOv2 when you need the newer dense-feature quality and Transformers/timm integration; use CLIP when image-text alignment is the requirement; pair it with SAM 3 for text-prompted segmentation.

## Resources

- [GitHub repository](https://github.com/facebookresearch/dinov3)
- [Paper on arXiv](https://arxiv.org/abs/2508.10104)
- [DINOv3 website](https://ai.meta.com/dinov3/)
- [Hugging Face model collection](https://huggingface.co/collections/facebook/dinov3-68924841bd6b561778e31009)
- [DINOv3 License](https://github.com/facebookresearch/dinov3/blob/main/LICENSE.md)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
