---
id: wemm-embedding
name: "WeMM-Embedding"
version_tracked: "2026-12"
artifact_type: model
category: rag
subcategory: open-source-models
description: "Tencent WeChat Vision's omnimodal embedding family (0.9B to 35B-A3B) mapping text, images, documents, audio, and video into one vector space"
github_url: "https://github.com/Tencent/WeMM-Embedding"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "Tencent WeChat Vision"
tags: [embeddings, multimodal, vision, voice, retrieval, transformers]
maturity: beta
cost_model: open-source
github_stars: 2002
github_stars_last_30d: 3
trending_score: 30
last_commit: "2026-12-25"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/tencent/WeMM-Embedding-Omni-9B"
model_sizes: ["Omni 0.9B", "Omni 3B", "Omni 5B", "Omni 9B", "Omni 35B-A3B", "VL 2B", "VL 4B", "VL 9B"]
phase: foundation-model
domain: [multimodal, vision, audio, language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Omnimodal retrieval model family that encodes video together with its soundtrack and exposes Matryoshka embedding dimensions for storage and recall tradeoffs."
best_for:
  - "You build multimodal RAG or search over images, visual documents, audio, and video and want one shared embedding space instead of separate encoders."
  - "You need Matryoshka embeddings to trade storage and latency for recall, or mixed audio-visual video retrieval with the 35B-A3B Omni checkpoint."
avoid_if:
  - "You want a small text-only embedding model with minimal serving dependencies; the Omni path requires specific Transformers, vLLM, or SGLang versions and patches."
  - "You cannot pin runtime versions; the processor checks Transformers 5.11.0 and the project publishes separate patches for vLLM 0.31.0 and SGLang 0.5.19."
alternatives: [bge-embeddings, mistral-multimodal-embed]
upstream_dependencies: []
downstream_consumers: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub and README (1,999 stars, pushed 2026-12-25): Omni 0.9B-35B-A3B, MMEB-v3/MVEB scores. Independent: AI Insiders (https://www.aiinsiders.net/article/wechats-vision-team-open-sources-unified-embedding-models) notes scores are self-reported and MMEB-v3 audio retrieval scores 0. No hands-on test."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

WeMM-Embedding is Tencent WeChat Vision's embedding family for multimodal retrieval. The December 2026 Omni release spans 0.9B, 3B, 5B, 9B, and 35B-A3B checkpoints that map text, images, visual documents, audio, and video into one vector space; the earlier vision-language line covers 2B, 4B, and 9B models. The family builds on WeMM-Video and supports Matryoshka embeddings across all five Omni sizes.

## Why it's in the Arsenal

- It handles video with its soundtrack rather than treating audio and frames as separate inputs, which matters for media search and audio-visual question answering.
- One model family covers retrieval, cross-modal search, and reranking with a consistent embedding interface and an embedding dimension ladder.
- The 0.9B and 3B checkpoints provide deployable open weights, while the 35B-A3B model gives a larger quality ceiling for offline indexing.

## Architecture

The Omni encoder accepts interleaved text, image, document, audio, and video inputs, and its video path jointly encodes frames and their audio track. The 35B-A3B checkpoint is a mixture-of-experts model activating about 3B parameters per token. All five Omni models use Matryoshka representations, allowing the stored vector to be truncated to a smaller dimension such as the README's 256-dimensional example.

## Ecosystem Position

WeMM-Embedding competes with BGE embeddings in text retrieval and with multimodal embedding models such as Mistral Multimodal Embed for joint image-text search. Compared with text-only BGE models, it adds audio and video and a larger model family; compared with a vision-language embedding model, it directly encodes the audio track in video. It complements vector databases and retrieval frameworks that can store variable-dimension embeddings.

## Getting Started

```bash
pip install "sentence-transformers==5.7.0" "transformers==5.11.0"
```

```python
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("tencent/WeMM-Embedding-Omni-3B")
vectors = model.encode([
    "A rabbit in the grass.",
    "A photo of a rabbit sitting in grass.",
])
print(vectors.shape)
```

The repository pins Transformers 5.11.0 for all five Omni checkpoints. Its README also provides Transformers, vLLM 0.31.0, and SGLang 0.5.19 serving paths with separate patches; choose one serving path rather than mixing environments.

## Key Use Cases

1. **Multimodal knowledge base search**: index screenshots, scanned documents, and text in one vector space and query across them without modality-specific pipelines.
2. **Audio-visual video retrieval**: retrieve a video by a spoken phrase or sound event because the model encodes the soundtrack with the frames.
3. **Storage-constrained retrieval**: truncate Matryoshka embeddings to a smaller dimension for an initial recall pass, then rescore top candidates with full-dimensional vectors.

## Strengths

- The Omni family covers five sizes from 0.9B to 35B-A3B, giving one API for both edge indexing and large offline retrieval.
- Matryoshka support allows a single index to trade recall for storage without re-embedding the corpus.
- The project publishes model cards with MMEB-v3 and MVEB scores for each Omni checkpoint, making size-versus-quality comparisons concrete.

## Limitations

- The Omni release requires Transformers 5.11.0 and version-specific vLLM or SGLang patches, so it does not drop into arbitrary serving environments without pinning.
- The README reports MMEB-v3 scores from 58.1 to 65.4 for Omni models; those are project-reported numbers and should be validated on your retrieval corpus.
- The family's Apache-2.0 text carries a Tencent preamble that limits the definition of the licensed code to this repository; review the licence file before redistribution.

## Relation to the Arsenal

WeMM-Embedding sits beside BGE embeddings and Mistral Multimodal Embed in the foundation-model phase. Choose BGE for text-only retrieval with minimal dependencies; choose WeMM-Embedding when audio, video, and visual documents are first-class inputs. It pairs with vector databases and RAG pipelines that accept dense embeddings from Hugging Face models.

## Resources

- [GitHub repository](https://github.com/Tencent/WeMM-Embedding)
- [WeMM-Embedding-Omni-9B model card](https://huggingface.co/tencent/WeMM-Embedding-Omni-9B)
- [WeMM-Embedding-Omni-35B-A3B model card](https://huggingface.co/tencent/WeMM-Embedding-Omni-35B-A3B)
- [Licence](https://github.com/Tencent/WeMM-Embedding/blob/main/LICENSE)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
