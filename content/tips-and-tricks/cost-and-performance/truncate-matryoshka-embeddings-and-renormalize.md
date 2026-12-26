---
id: truncate-matryoshka-embeddings-and-renormalize
title: "Truncate Matryoshka Embeddings and Renormalize Before Indexing"
category: "cost-reduction"
tags:
  - embeddings
  - retrieval
  - efficiency
difficulty: "intermediate"
impact: "medium"
time_to_implement: "1 hour"
phase: "cost-and-performance"
effort: hours
estimated_time: "~1 hour"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - rag-pipelines
  - vector-search
gotchas:
  - "Not every embedding model supports dimension truncation. For models without Matryoshka training or a dimensions parameter, slicing degrades similarity; check the model card before changing storage."
  - "You must renormalize after slicing and use the same truncated dimension and model for both documents and queries; mixed dimensions or unnormalized dot products return misleading scores."
metrics: []
source_url: "https://platform.openai.com/docs/guides/embeddings"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: OpenAI embeddings docs (dimensions, slice and renormalize). Independent: Matryoshka Representation Learning https://arxiv.org/abs/2205.13147 confirms truncated prefixes stay useful for retrieval. No retrieval benchmark run."
---

## What & Why

Vector storage and similarity search scale with embedding dimension. Matryoshka Representation Learning trains one embedding so its leading dimensions remain useful at several sizes; OpenAI's embeddings docs expose a `dimensions` parameter and show shortening plus renormalization for supported models. A smaller vector lowers index memory and search cost, but only if retrieval quality holds on your corpus.

## Before / After

**Before:** A RAG index stores a 3,072-dimension vector for every chunk and sends the same 3,072 dimensions for every query. Index storage and search compute are sized for the maximum dimension even though evaluation has not compared smaller sizes.

**After:** Documents and queries use `dimensions=512` (or a score-validated size) with L2 normalization. The new index uses shorter vectors, and recall is checked against the full-dimension baseline before cutover.

## Implementation

Create a new index rather than mixing dimensions in one collection. Request the target dimension if the API supports it; otherwise slice and renormalize consistently for both documents and queries.

```python
import math

def make_vector(client, text, dims=512):
    resp = client.embeddings.create(
        model="text-embedding-3-large",
        input=[text],
        dimensions=dims,
    )
    vec = resp.data[0].embedding[:dims]
    norm = math.sqrt(sum(x * x for x in vec))
    if norm == 0:
        raise ValueError("zero-norm embedding")
    return [x / norm for x in vec]

# Documents and queries must use the same make_vector call and dims.
doc_vec = make_vector(client, chunk_text)
query_vec = make_vector(client, user_question)
```

## Gotchas

- Re-embedding the corpus has a one-time cost; compare that cost with expected storage and query savings before migrating.
- Similarity thresholds calibrated on full embeddings do not transfer automatically. Recheck cutoff scores and rerun gold queries on the new index.
- Some vector databases can store both old and new collections for a shadow comparison; use that instead of destructive in-place resizing.

## When NOT to Apply

- A small corpus with low query volume may save little, while the migration and evaluation work adds risk.
- Do not truncate embeddings for models without Matryoshka training or documented dimension support; use a native smaller model instead.

## Verification

Build a shadow index at the candidate dimension and run a labeled query set against both indexes. Compare recall@k, answer groundedness, and index memory, and keep the smaller dimension only when quality meets your bar. Confirm vector norms are approximately 1 and that queries and documents share the same dimension. Community-reported pattern based on published embedding docs; no benchmark was run for this entry.
