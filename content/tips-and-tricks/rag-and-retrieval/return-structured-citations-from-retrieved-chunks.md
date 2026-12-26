---
id: "return-structured-citations-from-retrieved-chunks"
title: "Return Structured Citations From Retrieved Chunks"
category: "rag-tuning"
tags:
  - rag
  - structured-output
  - retrieval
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
  - answer-citations
  - rag-ux
  - document-qa
gotchas:
  - "A model-written citation URL or page number can point to the wrong section; render links from your chunk metadata and validate the source ID before display"
  - "A structured citation shows where the model says its claim came from; it does not prove the cited passage supports the claim, so keep a citation-support eval"
metrics: []
related_tips:
  - "include-citation-precision-and-coverage-in-rag-evals"
  - "keep-source-page-and-section-metadata"
  - "instruct-the-model-to-answer-only-from-retrieved-context"
source_url: "https://platform.claude.com/docs/en/build-with-claude/citations"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: Anthropic Citations docs (citations.enabled returns cited_text, document_index, locations) and Simon Willison review (https://simonwillison.net/2025/Jan/24/anthropics-new-citations-api/); API guarantees valid pointers, not claim support. No API test."
---

## What & Why

Asking a model to "include source links" produces prose that can contain invented URLs, wrong page numbers, or links that do not match the passage. Provider citation features instead attach source locations returned by the API: document index, quoted text, and character, page, or block ranges. Your application can map those locations back to the chunks it supplied, render a reliable link, and show the exact supporting passage.

## Before / After

**Before:**

```python
prompt = "Answer and include the URL for each source in brackets."
# model output: "See [policy](https://example.com/wrong-page)"
```

**After:**

```python
# Each retrieved chunk is a document block with a title and citations enabled.
resp = client.messages.create(
    model=model, max_tokens=1024,
    messages=[{"role": "user", "content": [
        *[{"type": "document",
           "source": {"type": "text", "media_type": "text/plain",
                      "data": c["text"]},
           "title": c["title"],
           "citations": {"enabled": True}} for c in chunks],
        {"type": "text", "text": question},
    ]}],
)
for block in resp.content:
    for cite in getattr(block, "citations", None) or []:
        chunk = chunks[cite.document_index]
        link = build_link(chunk["doc_id"], chunk.get("section"))
```

## Implementation

Send retrieved chunks as separate document blocks with a stable title and any available metadata. Enable citations on the provider's structured document blocks, or ask the model for a JSON answer whose citations reference your chunk IDs. In post-processing, map each citation index to the exact chunk you sent, render the link from stored metadata, and keep the returned `cited_text` beside the claim. Reject or flag citations whose index is out of range or whose quoted text does not appear in the referenced chunk.

## Gotchas

- Model-written URLs and page numbers can be wrong; render links from your own chunk metadata instead.
- Citation presence does not prove support for the claim; validate quoted text against the chunk and run a support eval.
- For plain text documents, provider-side chunking can split your chunk into sentences; use custom content blocks when you need chunk-level boundaries.
- Citation enablement must match across documents in a request for some providers; check the API rule before mixing blocks.

## When NOT to Apply

- Skip a citation API when your model or provider has no structured citation support and your corpus is a single short document; a simple source line may be enough.
- Do not rely on citation APIs to hide low-quality retrieval; if the top chunks are irrelevant, citations will point cleanly at irrelevant material.

## Verification

Community-reported: for a sample of answers, check that every citation's document index maps to a supplied chunk, that each quoted span appears in that chunk, and that the rendered link opens the intended source section. Track precision and coverage alongside the citation display.
