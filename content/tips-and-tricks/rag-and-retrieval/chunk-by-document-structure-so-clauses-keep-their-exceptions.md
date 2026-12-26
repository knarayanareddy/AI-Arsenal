---
id: chunk-by-document-structure-so-clauses-keep-their-exceptions
title: Chunk by Document Structure So Clauses Keep Their Exceptions
category: rag-tuning
tags:
  - rag
  - retrieval
  - chunking
  - data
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
  - policy-search
  - document-rag
gotchas:
  - Some clauses are longer than the context window and need sub-chunks that repeat the clause reference
  - A heading hierarchy change can break parent lookup; store the full heading path on each chunk
  - Legal or policy text must keep exact wording; do not let a summarizer rewrite the clause inside the chunk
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

Chunking by a universal token count cuts logical units apart. Tencent Cloud's enterprise search guide recommends following content structure: a policy clause should remain attached to its exceptions, and a support incident should keep the symptom near its resolution. Each chunk should inherit tenant, ACL, classification, effective dates, version, and provenance so the evidence remains usable and citable.

## Before / After

**Before:** A 600-token window splits a refund clause from its exception for final-sale items. A question about final-sale refunds retrieves the clause without the exception and produces a wrong answer.

**After:** A structure-aware chunker keeps the section heading, clause, and exception together. If a section is too long, sub-chunks repeat the heading path and clause number so the relationship survives retrieval.

## Implementation

Parse headings, numbered clauses, lists, and exception blocks before chunking. Build chunks around complete logical units and store the heading path, clause number, and source location. Attach metadata such as effective date, version, and access labels to each chunk. When a unit exceeds the limit, split at sentence or sub-clause boundaries and prepend the heading path and unit number to each sub-chunk.

## Gotchas

- Long clauses need sub-chunks that still carry the parent reference.
- Heading names change between document versions; store the version and heading path together.
- Overlapping chunks can duplicate the same clause in retrieval; deduplicate by source unit ID.

## When NOT to Apply

- The corpus is uniform prose where headings rarely change the meaning of a paragraph; still keep titles and sections where they exist.
- The source has no structure and retrofitting it needs human editorial work beyond the pipeline.

## Verification

Ask questions about exceptions and qualifications. Confirm retrieved chunks contain both the rule and its exception with the correct heading path. Compare answer accuracy and retrieval recall with a fixed-size chunk baseline.
Source: https://www.tencentcloud.com/techpedia/148026?lang=en
