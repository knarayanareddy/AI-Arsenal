---
id: openembed
name: "OpenEmbed"
version_tracked: "2026-12"
artifact_type: model
category: rag
subcategory: open-source-models
description: "UCSC's fully open multimodal embedding family (0.8B to 9B) with 51M curated training pairs and open post-training recipes"
github_url: "https://github.com/UCSC-VLAA/OpenEmbed"
license: "CC BY-NC 4.0"
primary_language: "Python"
org_or_maintainer: "UCSC-VLAA"
tags: [embeddings, multimodal, vision, retrieval, research, transformers]
maturity: experimental
cost_model: open-source
github_stars: 71
github_stars_last_30d: 1
trending_score: 24
last_commit: "2026-12-09"
docs_url: null
demo_url: null
paper_url: "https://arxiv.org/abs/2612.02432"
paper_id: null
hf_url: "https://huggingface.co/UCSC-VLAA/OpenEmbed-2B"
model_sizes: ["0.8B", "2B", "4B", "9B"]
phase: foundation-model
domain: [multimodal, vision, language]
relation_to_stack: [study-and-reference, fork-and-adapt, deploy-as-is]
health_signals: [actively-maintained, research-origin]
ecosystem_role:
  - "Fully open multimodal embedding family that releases provenance-tagged data, teacher embeddings, and recipes so post-training can be reproduced end to end."
best_for:
  - "You research multimodal retrieval and need the full post-training stack: 51M provenance-tagged pairs, teacher embeddings, training code, and 0.8B–9B checkpoints."
  - "You want a Qwen3.5-based embedding model for text, image, document-page, and image-text retrieval with Sentence Transformers and vLLM examples."
avoid_if:
  - "You need commercial-use weights without further negotiation; the code is Apache-2.0, but the model weights are CC BY-NC 4.0."
  - "You need a long-established embedding model with broad vendor support; OpenEmbed was released in December 2026 and is research-first."
alternatives: [bge-embeddings, mistral-multimodal-embed, wemm-embedding]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: UCSC-VLAA/OpenEmbed README and arXiv:2612.02432. Independent: AICassindra analysis (https://aicassindra.com/research/2026/12/03/openembed-open-multimodal-embeddings-51m-pairs-apache-code-noncommercial-weights.html) confirms 51M pairs, Apache-2.0 code and noncommercial CC BY-NC 4.0 weights. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

OpenEmbed is a family of multimodal embedding models at 0.8B, 2B, 4B, and 9B parameters from UCSC's Vision and Learning Lab. The models embed text, images, document pages, and image-text combinations into one space. Unlike many open-weight embeddings that publish only the final checkpoint, OpenEmbed releases the 51M curated query-target pairs, per-record provenance, cached teacher embeddings, training code, and the recipe for each size.

## Why it's in the Arsenal

- It makes multimodal embedding post-training auditable: every training pair has provenance, and the teacher embeddings used for distillation are part of the release.
- The 0.8B and 2B models are small enough for local retrieval experiments, while the 4B and 9B models give a larger ceiling for document and image search.
- The project provides evaluation code and a Colab retrieval demo, so reported retrieval scores can be checked on a specific corpus rather than taken on trust.

## Architecture

Each OpenEmbed model is fine-tuned from the corresponding Qwen3.5 base at 0.8B, 2B, 4B, or 9B. Training has two stages: contrastive learning on 51M curated query-target pairs drawn from 109 public datasets, followed by decoupled distillation from two open-weight teachers. The embedding models accept mixed-modal inputs, including visual documents, and the repository includes both training and evaluation pipelines. The 9B stage-1 recipe references a web pool as text and image URLs only, so full reproduction requires fetching that data separately.

## Ecosystem Position

OpenEmbed competes with BGE embeddings in text retrieval and with Mistral Multimodal Embed and WeMM-Embedding in multimodal retrieval. Compared with BGE, it handles images, documents, and mixed inputs; compared with WeMM-Embedding, it releases the complete post-training dataset and recipes but its weights are non-commercial. It is complementary to vector databases and retrieval frameworks that consume Sentence Transformers checkpoints.

## Getting Started

```bash
pip install torch torchvision "transformers>=5.15.0" "sentence-transformers>=5.7.0"
```

```python
import torch
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("UCSC-VLAA/OpenEmbed-2B", model_kwargs={"dtype": torch.bfloat16})
vectors = model.encode([
    "Find an image that matches: a brown dog running on a beach.",
    "What was the revenue in 2023?",
])
print(vectors.shape)
```

The repository includes a plain Transformers path, a vLLM pooling example, a Colab retrieval demo, and training recipes. Use Transformers 5.15 or later with Sentence Transformers to avoid the image-batch position-offset bug the README describes.

## Key Use Cases

1. **Image and document retrieval**: embed product photos, scanned pages, charts, and text queries in a shared space for visual RAG.
2. **Embedding research**: ablate contrastive pre-training versus teacher distillation with the released pairs, cached embeddings, and training code.
3. **Cross-modal search**: retrieve document images from text questions or find captions and text chunks for an image query.

## Strengths

- The release is unusually complete: data, provenance, teacher embeddings, training code, evaluation code, and four model sizes are all public.
- The 0.8B model keeps local experiments affordable, while the 9B model targets higher multimodal retrieval quality.
- Apache-2.0 code and a documented evaluation harness make results reproducible for academic and industrial research teams.

## Limitations

- Model weights are CC BY-NC 4.0, so commercial deployment needs separate permission even though the training code is Apache-2.0.
- The project is new (paper posted 2026-12-01) and has a small GitHub following; independent reproductions were not identified as of 2026-12-26.
- Reproducing the larger recipes is infrastructure-heavy: the README references TPU v5p slices for released runs, and the 9B stage-1 data needs an external web pool.

## Relation to the Arsenal

OpenEmbed sits beside BGE embeddings, Mistral Multimodal Embed, and WeMM-Embedding in the foundation-model phase. Use BGE for text-only retrieval and WeMM-Embedding for audio-visual retrieval; choose OpenEmbed when reproducible post-training and open data matter more than a commercial licence.

## Resources

- [GitHub repository](https://github.com/UCSC-VLAA/OpenEmbed)
- [Paper on arXiv](https://arxiv.org/abs/2612.02432)
- [OpenEmbed-2B weights](https://huggingface.co/UCSC-VLAA/OpenEmbed-2B)
- [Training data repository](https://huggingface.co/datasets/UCSC-VLAA/OpenEmbed-Data)
- [Retrieval Colab demo](https://colab.research.google.com/github/UCSC-VLAA/OpenEmbed/blob/main/examples/retrieval_demo.ipynb)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
