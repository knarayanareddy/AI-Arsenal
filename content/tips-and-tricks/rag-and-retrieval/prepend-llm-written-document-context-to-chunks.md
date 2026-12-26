---
id: "prepend-llm-written-document-context-to-chunks"
title: "Prepend LLM-Written Document Context to Chunks"
category: "rag-tuning"
tags:
  - rag
  - chunking
  - retrieval
  - llm
difficulty: "intermediate"
impact: "high"
time_to_implement: "2 hours"
phase: rag-and-retrieval
effort: hours
estimated_time: "~2-3 hours"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - document-rag
  - financial-filings
  - long-documents
gotchas:
  - "A chunk that says 'the company' or 'this section' loses its subject when embedded alone; deterministic metadata such as title or heading helps, but ambiguous references still need document context"
  - "Generating context for every chunk adds substantial indexing cost and time; batch the document once in a cached prompt and store the generated context so re-indexing does not regenerate it"
metrics: []
related_tips:
  - "prepend-document-title-and-section-to-each-chunk"
  - "add-hybrid-search-for-exact-terms"
  - "prefer-reranking-before-rechunking"
source_url: "https://www.anthropic.com/engineering/contextual-retrieval"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: Anthropic Contextual Retrieval post (vendor-reported 49% top-20 failure reduction with BM25) and Datapizza independent tests (https://datapizza.tech/en/blog/lessons-from-testing-contextual-retrieval-on-multiple-datasets): consistent gains, larger on hard/low-k queries. Not locally reproduced."
---

## What & Why

Chunks split from a long document often lose the names and dates that make them searchable. A passage that says "revenue grew 3% over the previous quarter" cannot be retrieved by a query naming the company, segment, or filing period. Anthropic's Contextual Retrieval prepends a short generated explanation of the chunk, using the whole document for reference, before embedding and indexing it. Anthropic reports a lower retrieval failure rate in its own tests; treat that number as vendor-reported until you measure on your corpus.

## Before / After

**Before:**

```text
Chunk: "Revenue grew 3% over the previous quarter. Operating margin
was flat, with higher cloud costs partly offset by lower headcount."
```

**After:**

```text
Contextual chunk:
"From Acme Corp's Q3 2026 10-Q, MD&A section, on segment results:
Revenue grew 3% over the previous quarter. Operating margin was flat,
with higher cloud costs partly offset by lower headcount."
```

## Implementation

For each chunk, send the full document (or the relevant section) plus the chunk to an LLM and ask for one to two sentences that place the chunk in context. Prepend the generated context to the chunk text, then index that combined text for both dense embeddings and BM25. Store the original chunk text separately so the answer can quote it without the generated prefix. Cache the full document prefix during indexing to reduce cost. Use deterministic title and heading metadata first; add LLM-written context when chunks still contain unresolved references.

## Gotchas

- Generated context can contain mistakes; keep the original chunk intact and add a deterministic title/section prefix first.
- Indexing cost rises because each chunk needs a generation call; batch document context in a cached prompt and store the result.
- Prepending context shifts the chunk's token count; re-check limits after adding prefixes.
- Contextual retrieval changes the indexed text, so re-run retrieval evals on the new index rather than comparing against old scores.

## When NOT to Apply

- Skip LLM context for short documents where every chunk already names its subject, or when deterministic title and heading metadata resolves the references.
- Do not pay for generated context on a corpus with strict freshness requirements that changes every hour and has no batch indexing window.

## Verification

Community-reported: compute top-k retrieval failure on a labeled query set for plain chunks, title-prefixed chunks, and contextual chunks. Compare at the same k and confirm the labeled queries include company names and periods that appear only in the surrounding document.
