---
id: sensenova-vision
name: SenseNova-Vision
version_tracked: null
artifact_type: model
category: multimodal
subcategory: open-source-models
description: Open multimodal model that treats vision tasks as unified text and image generation across understanding and geometry
github_url: https://github.com/OpenSenseNova/SenseNova-Vision
license: Apache-2.0
primary_language: Python
org_or_maintainer: SenseTime OpenSenseNova
tags:
  - multimodal
  - vision
  - reasoning
  - structured-output
  - research
maturity: beta
cost_model: open-source
github_stars: 748
github_stars_last_30d: 0
trending_score: 29
last_commit: "2026-12-21"
docs_url: null
demo_url: null
paper_url: https://arxiv.org/abs/2607.06560
paper_id: null
phase: foundation-model
domain:
  - vision
  - multimodal
relation_to_stack:
  - study-and-reference
  - build-on-top
health_signals:
  - actively-maintained
  - org-backed
  - research-origin
ecosystem_role:
  - Unified multimodal model that expresses visual understanding, segmentation, depth, normals, and camera geometry through native text and image outputs
best_for:
  - You are researching a single multimodal model that can emit boxes, OCR strings, masks, depth maps, normals, or multi-view geometry on instruction
  - You need an open 7B-class model with weights, training pipeline, data corpus, and evaluation code for vision tasks beyond classification
  - You want to compare unified-generation vision models against task-specific detectors, OCR systems, or depth estimators
avoid_if:
  - You need a small production vision API with per-task guarantees; this is a research release with a single 7B model and heavy GPU needs
  - Your task requires exact licensed CAD or safety-certified geometry; generated dense outputs still require validation
  - You cannot run a large multimodal model or fine-tune on your own domain data
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and TechNode report on SenseNova-Vision (https://technode.com/2026/07/14/sensetime-open-sources-sensenova-vision-unified-vision-model, 2026-07-14) on 2026-12-25; no hands-on run.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

SenseNova-Vision is an open multimodal model release from the SenseTime OpenSenseNova group that formulates computer vision as unified multimodal generation. Heterogeneous visual tasks are expressed through the native text and image generation spaces of a unified multimodal model: natural-language instructions specify the task, regions, output schema, and decoding convention, and the model responds with text, images, or a mix. The project releases the SenseNova-Vision-7B-MoT weights, inference code, training pipeline, a 50M-sample corpus, and technical report; the README notes acceptance to ICLR 2027.

## Why it's in the Arsenal

- It presents a single-model alternative to chaining separate detectors, OCR engines, depth estimators, and segmentation tools.
- Symbolic visual outputs (categories, boxes, points, OCR strings, keypoints, camera parameters) and dense outputs (masks, depth, normals, point maps) use the same instruction interface.
- The release includes a full training and evaluation pipeline plus a dataset, which is unusually complete for a research vision model.

## Architecture

SenseNova-Vision-7B-MoT is a unified multimodal model whose language and image generation spaces handle both symbolic and dense visual targets. Text output encodes structured records such as boxes, points, OCR strings, and camera parameters; image generation handles spatial targets such as segmentation masks, depth maps, surface normals, and multi-view point maps; mixed responses combine them for compositional tasks. The README describes a training pipeline adapted for open-source datasets, a 50M-sample corpus, and benchmark/evaluation support for multi-view reconstruction and pose estimation. Inputs and outputs are decoded into standard benchmark formats.

## Ecosystem Position

SenseNova-Vision overlaps task-specific vision models and other unified multimodal models, but it is distinguished by expressing vision as generation rather than only answering questions about images. Compared with a pipeline of separate models, it reduces orchestration but concentrates accuracy risk in one model; compared with a VLM that only outputs text, it adds dense image-space outputs. It is not a general-purpose image generator, and teams should compare per-task fidelity and licence suitability against specialized models.

## Getting Started

Clone the repository, install the inference dependencies, and download SenseNova-Vision-7B-MoT weights from Hugging Face. Follow the inference and evaluation docs for the task you need, and use the corpus and training pipeline if you plan to fine-tune. The README links the technical report, data preparation, training, evaluation, and community integrations; start with one structured task to inspect decoding conventions.

## Key Use Cases

1. **Unified visual analysis**: ask one model for boxes, OCR strings, masks, depth, or normals based on a natural-language task description.
2. **Multi-view geometry research**: evaluate camera pose, point maps, and reconstruction on multi-view inputs.
3. **Domain fine-tuning**: adapt the 7B model with the released training pipeline for a specialized vision task.

## Strengths

- Single instruction interface for symbolic and dense visual outputs.
- Complete release: weights, inference, training pipeline, dataset, and evaluation support.
- Organization-backed Apache-2.0 model with an accepted technical report.

## Limitations

- It is a research model with a modest public star count; benchmark results in the README are author-reported and were not independently reproduced here.
- A 7B multimodal model with image generation has high GPU and memory requirements, and generated dense outputs (masks, depth, geometry) need validation before engineering or safety-critical use.
- The output format and decoding conventions are specific to the project; porting to existing pipelines requires adapters, and no inference or fine-tuning run was performed for this entry.

## Relation to the Arsenal

SenseNova-Vision belongs in the foundation-models phase as a unified vision-generation model. Read it alongside task-specific vision projects and with evaluation tooling when comparing quality. It is a research and fine-tuning candidate, not a drop-in replacement for production perception systems.

## Resources

- [GitHub repository](https://github.com/OpenSenseNova/SenseNova-Vision)
- [Technical report](https://arxiv.org/abs/2607.06560)
- [SenseNova-Vision-7B-MoT weights](https://huggingface.co/sensenova/SenseNova-Vision-7B-MoT)
