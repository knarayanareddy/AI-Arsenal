---
id: mistral-multimodal-embed
name: Mistral Multimodal Embed (Clipstral)
version_tracked: null
artifact_type: model
category: multimodal
subcategory: open-source-models
description: Open-weight 1.24B dual encoder that embeds images, videos, and multilingual text into one shared 1024-dimensional space
github_url: https://github.com/mistral/mistral-multimodal-embed
license: Apache-2.0
primary_language: Python
org_or_maintainer: Mistral AI
tags:
  - embeddings
  - multimodal
  - vision
  - retrieval
maturity: beta
cost_model: open-source
github_stars: 59
github_stars_last_30d: 1
trending_score: 24
last_commit: "2026-12-01"
docs_url: null
demo_url: null
paper_url: https://arxiv.org/abs/2611.40240
paper_id: null
phase: foundation-model
domain:
  - multimodal
  - vision
  - language
relation_to_stack:
  - build-on-top
  - study-and-reference
health_signals:
  - actively-maintained
  - org-backed
ecosystem_role:
  - Open dual encoder for joint image, video, and multilingual text embeddings supporting cross-modal search and deduplication
best_for:
  - You need text-to-image, text-to-video, image-to-image, or video-to-text retrieval in one shared embedding space
  - You want a compact 1.24B open-weight encoder that processes native image resolutions and aspect ratios without heavy preprocessing
  - You need a model for dataset curation such as deduplication, filtering, and zero-shot visual classification
avoid_if:
  - You need a generative multimodal model; this is a dual encoder that produces embeddings, not answers or images
  - You cannot run or fine-tune a 1.24B vision-language model, or your task needs only text embeddings
  - You need a widely adopted community checkpoint with extensive tooling; the repository is new and has a small public star count
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - clip
  - bge-embeddings
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent analysis of Mistral Multimodal Embed (https://saiteja.ai/blog/introducing-mistral-multimodal-embed, 2026-12-01) on 2026-12-25; no hands-on run.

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

Mistral Multimodal Embed, codenamed Clipstral, is a 1.24B-parameter open-weight dual encoder that embeds images, videos, and multilingual text into one shared 1,024-dimensional space. Matching text and visuals lie close together, so the same embeddings support text-to-image and text-to-video search, reverse visual search, zero-shot classification, and dataset curation such as deduplication. The weights, tokenizer, image processor, and inference code are packaged on Hugging Face, and this repository adds demos and examples.

## Why it's in the Arsenal

- It is an open, compact encoder covering images, videos, and multilingual text in one vector space rather than separate text and vision models.
- Native-resolution and aspect-ratio processing simplifies use on datasets with varied image sizes.
- Dataset curation and cross-modal search are practical engineering workloads, not only benchmark tasks.

## Architecture

Clipstral uses a dual-encoder architecture: a vision transformer processes images at native size and aspect ratio, with a video encoder adding only a four-layer temporal module on top of per-frame vision features, while a multilingual text encoder maps text into the same 1,024-dimensional space. Similarity between a text embedding and a visual embedding drives retrieval and classification. The README reports stable accuracy from 224 to 1036 pixels and notes that weights, tokenizer, image processor, and inference code are available as a self-contained Hugging Face package; the repository adds a Gradio demo, notebook, and example media.

## Ecosystem Position

Mistral Multimodal Embed overlaps CLIP-style encoders and text embedding models, but it adds videos and multilingual text in a single 1.24B open-weight model. Compared with a text-only embedding model, it handles visual queries and documents; compared with a large multimodal language model, it is smaller and produces vectors rather than text. It is complementary to vector databases and retrieval pipelines, not a replacement for a generator or OCR engine, and its small repository star count reflects its recent release rather than maturity.

## Getting Started

Load the model package from Hugging Face with the documented dependencies, or run the repository's Gradio demo and notebook. Encode a few text queries and images or video frames, compute cosine similarities, and verify retrieval direction before indexing a larger corpus. The README links the paper, blog post, model card, preprocessing details, and scope notes.

## Key Use Cases

1. **Cross-modal search**: index images or video clips and retrieve them with multilingual text, or search with an image or video query.
2. **Dataset curation**: deduplicate near-identical images or filter mismatched image-text pairs at scale.
3. **Zero-shot visual classification**: assign labels by comparing visual embeddings with text label embeddings.

## Strengths

- One 1.24B open-weight model for image, video, and multilingual text embeddings.
- Native resolution and aspect-ratio handling reduce preprocessing work.
- Organization-backed Apache-2.0 release with weights, paper, and inference code.

## Limitations

- This is an embedding model, not a multimodal assistant; it cannot answer questions or generate content, and retrieval quality depends on the index and task.
- The repository had only 58 stars at review time and a last commit on 2026-12-01; community tooling and long-term maintenance are unproven, and video temporal modeling is intentionally lightweight.
- README accuracy and benchmark claims are vendor-reported and were not reproduced here; embedding models can inherit biases and fail on domain-specific visual content, so evaluate on your own data.

## Relation to the Arsenal

Mistral Multimodal Embed belongs in the foundation-models phase as an open multimodal embedding model. Read it alongside CLIP and text-embedding entries and with vector-search tools when building retrieval. It is a model component for indexing and curation, not an agent or a generator.

## Resources

- [GitHub repository](https://github.com/mistral/mistral-multimodal-embed)
- [Paper](https://arxiv.org/abs/2611.40240)
- [Model weights on Hugging Face](https://huggingface.co/mistralai/mistral-multimodal-embed-1B)
- [Mistral blog post](https://mistral.ai/news/mistral-multimodal-embed)
