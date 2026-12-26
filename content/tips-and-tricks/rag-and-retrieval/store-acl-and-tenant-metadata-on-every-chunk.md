---
id: store-acl-and-tenant-metadata-on-every-chunk
title: Store ACL and Tenant Metadata on Every Chunk
category: security-best-practices
tags:
  - rag
  - retrieval
  - security
  - data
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
  - enterprise-rag
  - multi-tenant-search
gotchas:
  - Permissions can change after ingestion, so filtering only at ingestion time leaves chunks exposed after a revocation
  - An optional tenant filter that can be omitted broadens access without any error; make the tenant predicate mandatory
  - Retrieval logs with chunk IDs and ACL metadata can become a second data leak if access is broad
source_url: https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A document-level permission check is not enough when retrieval searches chunks from many documents. OWASP's RAG Security Cheat Sheet recommends storing access control metadata such as classification, owner, permitted roles, and permitted tenants alongside every vector chunk, not only on the source document. It also requires enforcing the check at retrieval time because permissions may change after ingestion.

## Before / After

**Before:** Chunks carry only document ID and page. The application filters after retrieval or tells the model to use only documents the user can see. A query from tenant A can match a chunk from tenant B and show its text in the prompt.

**After:** Every chunk carries tenant ID, permitted roles, classification, and effective dates. The vector query includes a mandatory tenant and ACL predicate before similarity search, so disallowed chunks never enter the candidate set.

## Implementation

Copy ACL fields onto every chunk during ingestion and refresh them when source permissions change. Enforce tenant isolation in the query layer, not in the prompt. Test that a missing optional filter cannot widen access and that an empty filter returns a controlled empty result. Log retrieval events with user identity, chunk IDs, and ACL metadata in an access-controlled audit store. Re-check permissions on a schedule or on source change events.

## Gotchas

- Revoked access needs a refresh path; stale chunk ACLs stay visible until re-sync.
- Embeddings and summaries can leak sensitive content even when the text is hidden.
- A filter that defaults to open when absent is a permission bug; fail closed.

## When NOT to Apply

- A public, single-tenant corpus where every chunk is allowed to every user; still log provenance and versions.
- The corpus contains no restricted documents and no access boundary exists.

## Verification

Query as a user without permission and confirm the response contains no chunk ID, snippet, or metadata from the restricted document. Revoke a permission after ingestion and repeat the query. Inspect the retrieval query to confirm the tenant predicate is always present.
Source: https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html
