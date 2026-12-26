---
id: deduplicate-retrieved-chunks-before-building-prompt
title: "Deduplicate Retrieved Chunks Before Building the Final Prompt"
category: "cost-reduction"
tags:
  - rag
  - retrieval
  - chunking
difficulty: "beginner"
impact: "medium"
time_to_implement: "30 minutes"
phase: "cost-and-performance"
effort: minutes
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - rag-pipelines
gotchas:
  - "A high similarity threshold can merge clauses that differ by one negation, such as 'refunds allowed' and 'refunds not allowed'; compare the differing text before dropping a near-duplicate."
  - "Deduplicate after reranking or carry the best score forward; dropping by document order can keep a lower-ranked copy and discard the best matching passage."
metrics: []
source_url: null
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against Schelpe 2026, Byte-Exact Deduplication in RAG https://arxiv.org/abs/2605.09611: duplicate chunks waste context and deduplicating before prompt assembly preserves source metadata. No hands-on benchmark run."
---

## What & Why

Overlapping chunks from the same document, duplicated uploads, and repeated passages across sources can occupy several slots in the retrieved context. Every duplicate costs input tokens on every turn and makes the model treat one passage as several independent sources. Deduplicating before prompt assembly keeps the highest-scoring copy of each passage and spends the context budget on distinct evidence.

## Before / After

**Before:** The top eight chunks contain the same refund paragraph three times from overlapping splits and one duplicate upload. The prompt gets eight chunks, repeated lines crowd out the policy table, and citations look like three agreeing sources.

**After:** Content-hash and near-duplicate checks reduce those eight to five unique passages. The highest-scoring copy keeps its document ID, page, and section metadata, and the prompt carries distinct evidence.

## Implementation

Normalize whitespace, drop exact duplicates by content hash, then compare remaining chunks with a shingle-overlap score. Keep the highest-ranked copy and its metadata.

```python
import hashlib, re

def norm(text):
    return re.sub(r"\s+", " ", text).strip().lower()

def shingles(text, k=5):
    words = norm(text).split()
    return {tuple(words[i:i + k]) for i in range(max(len(words) - k + 1, 0))}

def dedupe(chunks, threshold=0.85):
    kept, seen_shingles = [], []
    for chunk in sorted(chunks, key=lambda c: c.score, reverse=True):
        digest = hashlib.sha256(norm(chunk.text).encode()).hexdigest()
        if any(k["digest"] == digest for k in kept):
            continue
        sh = shingles(chunk.text)
        if sh and any(len(sh & prev) / len(sh | prev) >= threshold for prev in seen_shingles):
            continue
        kept.append({"digest": digest, "text": chunk.text, "source": chunk.metadata})
        seen_shingles.append(sh)
    return kept
```

## Gotchas

- Keep source metadata on the surviving copy; dropping it breaks citations even though the text remains.
- Near-duplicate thresholds are corpus-specific. Review pairs near the cutoff for negations, numbers, and jurisdiction differences before trusting the filter.
- A per-document cap prevents one long document from filling every slot. Apply it after deduplication so unique high-value chunks survive.

## When NOT to Apply

- Documents are short, non-overlapping, and deduplicated at ingest; adding a second near-duplicate pass may add little.
- Legal discovery or audit tasks that require every occurrence to remain visible should flag duplicates rather than remove them.

## Verification

Run a failing query that previously returned repeated passages and compare unique chunk counts and prompt tokens before and after. Review retained pairs near the similarity cutoff manually, and run your grounded-answer evaluation to confirm no required fact disappeared. Community-reported technique; no production measurement was taken.
