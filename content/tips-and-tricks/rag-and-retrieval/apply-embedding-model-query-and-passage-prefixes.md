---
id: "apply-embedding-model-query-and-passage-prefixes"
title: "Apply Embedding Model Query and Passage Prefixes"
category: "rag-tuning"
tags:
  - rag
  - embeddings
  - retrieval
difficulty: "beginner"
impact: "medium"
time_to_implement: "30 minutes"
phase: rag-and-retrieval
effort: minutes
estimated_time: "~30-60 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - e5-embeddings
  - embedding-pipelines
gotchas:
  - "The prefix is part of the input the model was trained on, so omitting it or swapping query and passage prefixes puts embeddings off distribution and can degrade retrieval"
  - "The prefix belongs only in the text sent to the embedding model; do not store it in the displayed chunk text or add it to a BM25 index, and re-embed the full corpus when you change the prefix convention"
metrics: []
related_tips:
  - "version-the-embedding-model-with-every-index"
  - "cache-embeddings-keyed-by-content-hash"
  - "match-the-distance-metric-to-your-embedding-model"
source_url: "https://huggingface.co/intfloat/multilingual-e5-small"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: draft
enrichment_notes: "Checked intfloat/multilingual-e5-small model card (2026-12-26): each text should start with 'query: ' or 'passage: ', including non-English text; card FAQ says prefixes are required for retrieval and warns of performance degradation without them. No benchmark rerun."
---

## What & Why

Some embedding models are trained with task prefixes. The E5 family expects each retrieval input to start with either `query: ` or `passage: `, with a trailing space. The model card says this is how the model was trained and that omitting the prefix degrades performance. Calling the embedding API on raw chunk and query text discards that training signal, and swapping the prefixes applies the wrong role to each side.

## Before / After

**Before:**

```python
query_vec = embed(query)
doc_vecs = [embed(chunk) for chunk in chunks]
```

**After:**

```python
QUERY_PREFIX = "query: "
PASSAGE_PREFIX = "passage: "

query_vec = embed(QUERY_PREFIX + query)
doc_vecs = [embed(PASSAGE_PREFIX + chunk) for chunk in chunks]
# BM25 / keyword index still receives the unprefixed chunk text.
```

## Implementation

Read the model card for your exact embedding model before adding prefixes; not every model uses them, and instruction-tuned variants may expect a task instruction instead. Wrap both the query encoder and the document ingestion path in helpers that apply the documented prefix once. Keep the displayed chunk text unprefixed and build the BM25 index from that original text. Record the prefix convention in the index version so a query encoded with an old convention is never compared with a new index. Re-embed all documents when the prefix changes.

## Gotchas

- Omitting the prefix or swapping the two roles puts embeddings off distribution and can degrade retrieval.
- Prefixing only at query time while the index was built without prefixes creates a mismatch; rebuild the index.
- Adding prefixes to sparse BM25 text can create false lexical matches on the words "query" and "passage"; keep the sparse index on raw text.
- Model variants differ: E5 uses `query: ` and `passage: `, while instruction-tuned variants use a different prompt format; follow the specific model card.
- A trailing space is part of the documented prefix; dropping it changes the tokenization.

## When NOT to Apply

- Do not add prefixes automatically to every embedding model; most general-purpose sentence encoders are trained on unprefixed text and may lose accuracy when prefixes are added.
- Skip this when using a hosted embedding API that already applies the model's input-type prefix through a parameter; adding your own prefix would double it.

## Verification

Community-reported: compare Recall@k and nDCG@10 on a labeled query set with documented prefixes, no prefixes, and swapped prefixes, using the same chunks and distance metric. Log the exact string sent to the embedding model for one query and one chunk.
