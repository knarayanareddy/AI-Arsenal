---
id: test-rag-filters-and-unanswerable-queries-as-part-of-eval
title: Test RAG Filters and Unanswerable Queries as Part of Eval
category: rag-tuning
tags:
  - rag
  - retrieval
  - evaluation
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
  - rag-evals
  - enterprise-search
gotchas:
  - Similarity scores are system-specific signals, not calibrated probabilities; set thresholds against labeled queries
  - An empty result can be the correct answer, so do not treat every empty result as a retrieval failure
  - A negative test passes if the system returns nothing, even when retrieval is broken for valid queries; keep positive cases beside it
source_url: https://www.ctxwire.com/articles/evaluate-rag-retrieval/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Retrieval quality includes knowing when the corpus cannot answer. Context Wire's July 2026 RAG retrieval guide recommends negative cases for nonexistent entities, unsupported time ranges, requests outside the corpus, and questions whose evidence was removed or expired. It also treats filters as part of the query contract, not an afterthought.

## Before / After

**Before:** The eval contains only answerable questions and reports Recall@5. A permission bug that lets a user see another tenant's document never appears in the score.

**After:** The eval mixes answerable questions with unanswerable and filter-permission cases. Each negative case expects either zero results, results below a calibrated threshold, or an explicit insufficient_evidence state. Filter cases assert that permitted users retrieve, unpermitted users never receive IDs or snippets, and missing optional filters do not widen scope.

## Implementation

List negative categories that match your domain: missing entity, out-of-date policy, outside-corpus topic, deleted document, wrong tenant. Write expected behavior for each. Add filter cases for tenant, language, region, product, and effective date. Calibrate the similarity threshold on labeled examples from your own index. Track abstention rate and false-empty rate alongside Recall@k and answer correctness.

## Gotchas

- A threshold copied from a demo does not transfer; calibrate on your embeddings and data.
- An empty result is correct for a negative case and wrong for a positive one; test both.
- A test set built from indexed chunks can hide content that was never ingested.

## When NOT to Apply

- A closed public corpus with no permissions and a fixed document set; add out-of-corpus questions but skip ACL cases.
- No labeled examples exist yet to calibrate thresholds; start with binary expected outcomes.

## Verification

Run the negative and filter cases and confirm no unauthorized content appears and each empty result is controlled. Report abstention rate on unanswerable questions and false-empty rate on answerable ones. Review failures to separate retrieval gaps from threshold errors.
Source: https://www.ctxwire.com/articles/evaluate-rag-retrieval/
