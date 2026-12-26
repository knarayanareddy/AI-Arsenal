---
id: version-the-embedding-model-with-every-index
title: Version the Embedding Model With Every Index
category: rag-tuning
tags:
  - rag
  - embeddings
  - retrieval
  - efficiency
difficulty: intermediate
impact: high
time_to_implement: 4 hours
phase: rag-and-retrieval
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - vector-search
  - rag-pipelines
gotchas:
  - Vectors from different embedding models or revisions are not comparable even when dimensions match, so a partial re-embed silently degrades recall
  - A vector cache keyed only by content hash returns vectors from the old model after an upgrade
  - Rebuilding a large index takes time and money; plan a dual-index or shadow read before switching
source_url: https://www.tencentcloud.com/techpedia/148026?lang=en
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A vector index is tied to the embedding model that produced it. Tencent Cloud's enterprise AI search guide lists source identifiers, document versions, parser version, and embedding-model version as metadata that affects whether a chunk should be retrieved and cited. When a source changes, chunks, embeddings, and versions must stay in agreement; a mixed index can return unrelated results without raising an error.

## Before / After

**Before:** The team upgrades the embedding model and re-embeds new documents into the existing index. Old chunks keep their old vectors, and queries start missing older documents that rank poorly in the new space.

**After:** Every chunk records embedding_model, model revision, dimension, and index version. A new model writes to a new index alias. The team compares recall on a labeled set, then atomically switches the alias and keeps the old index for rollback.

## Implementation

Add model name, revision, dimension, and embedding date to each chunk metadata record. Version the index itself and route queries through an alias. Include the embedding model in the vector cache key. For a model migration, build the new index in parallel, evaluate retrieval recall on the same queries, then switch reads and retire the old index. Record the model version in retrieval logs.

## Gotchas

- Partial backfills create mixed vector spaces; avoid them unless you tag and filter index versions.
- Cache entries from the old model remain stale after upgrade if the key lacks the model ID.
- A dimension change may fail loudly, but a same-dimension upgrade can degrade quietly.

## When NOT to Apply

- A small static demo index that is rebuilt from scratch on every run; still record the model version.
- No embedding model changes are planned and the index is disposable; document the version anyway.

## Verification

Assert that every chunk in an index shares one embedding model and revision. After a migration, compare recall@k on the same labeled queries for old and new indexes. Query with a vector from the wrong model and confirm it cannot be mixed into production.
Source: https://www.tencentcloud.com/techpedia/148026?lang=en
