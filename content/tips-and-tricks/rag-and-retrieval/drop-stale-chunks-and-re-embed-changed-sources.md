---
id: drop-stale-chunks-and-re-embed-changed-sources
title: Drop Stale Chunks and Re-Embed Changed Sources
category: rag-tuning
tags:
  - rag
  - retrieval
  - data
  - chunking
difficulty: intermediate
impact: high
time_to_implement: 1 day
phase: rag-and-retrieval
effort: day
estimated_time: ~1 day
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - rag-pipelines
  - knowledge-bases
gotchas:
  - Appending new chunks without tombstoning old versions leaves both versions retrievable and can cite revoked policy
  - A failed re-embed can leave partial updates; use a staging index or transactional swap per source
  - ACL and lifecycle changes on the source may not trigger a re-embed unless the pipeline watches permissions too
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

Retrieval data is derived from a source of truth. Tencent Cloud's enterprise AI search guide recommends that ingestion preserve a stable source ID, version, content hash, modification time, and tombstone state, and reconcile all derived artifacts when source content changes. Otherwise vector search returns evidence that is relevant but no longer current, authoritative, or permitted.

## Before / After

**Before:** A policy document is updated in the wiki. The ingestion job adds new chunks, but the old chunks stay in the index. A query returns the retired clause and the answer cites it.

**After:** The pipeline stores a stable source ID and content hash. When the hash changes, it deletes or tombstones the old chunks, re-chunks and re-embeds the new content, and updates ACLs and effective dates. A query returns only the current version.

## Implementation

Give every source a stable key and version. On each ingestion, compare the content hash and version with what is indexed. Mark removed sources as tombstones and filter them out at query time. Re-embed changed documents and swap them in as a unit per source. Carry source version, chunk ID, filter values, and route into the retrieval log. Reconcile ACL changes even when text is unchanged.

## Gotchas

- Ordering bugs can delete new chunks before the replacement is ready; stage and swap.
- Tombstoned chunks still consume index space until compaction.
- A cache of retrieval or answers can serve stale content after the index updates.

## When NOT to Apply

- An append-only archive where old versions are intentionally kept and queries filter by version.
- A one-time batch index over immutable documents with no updates or deletion.

## Verification

Update one document and delete another, then query for each. Confirm only current authorized versions are returned and deleted content is absent. Compare index counts before and after reconciliation. Check that a failed re-embed leaves the old version intact until retry succeeds.
Source: https://www.tencentcloud.com/techpedia/148026?lang=en
