---
id: "flag-low-confidence-ocr-pages-before-indexing"
title: "Flag Low-Confidence OCR Pages Before Indexing"
category: "rag-tuning"
tags:
  - rag
  - data
  - vision
difficulty: "intermediate"
impact: "medium"
time_to_implement: "2 hours"
phase: rag-and-retrieval
effort: hours
estimated_time: "~2-3 hours"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - scanned-pdf-rag
  - document-extraction
gotchas:
  - "Low-confidence OCR text can still look fluent and embed near the right topic, so a bad page can rank high for a query while the digits and names are wrong"
  - "A missing confidence field is not high confidence; normalize code paths so absent scores route to the same review or re-OCR queue as low scores"
metrics: []
related_tips:
  - "store-parser-version-with-every-chunk"
  - "keep-table-headers-and-row-context-in-chunks"
  - "drop-html-boilerplate-before-chunking"
source_url: "https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept/accuracy-confidence"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: Azure Document Intelligence confidence docs and AWS Textract best practices (https://docs.aws.amazon.com/textract/latest/dg/textract-best-practices.html): confidence 0-1; calibrate threshold and route low confidence to human review. No OCR run in this batch."
---

## What & Why

Scanned PDFs and images pass through OCR before chunking. A blurred or skewed page can produce text with names, amounts, or dates that are wrong but readable enough to embed and retrieve. Document extraction services return confidence scores per word, line, or field. Indexing every page regardless of confidence drops noisy or false text into the corpus beside clean text. Flag low-confidence pages for re-OCR or human review.

## Before / After

**Before:**

```python
for page in pages:
    chunks = chunk_text(page.text)
    index.add(chunks)
```

**After:**

```python
OCR_MIN = 0.85  # tune per document type
for page in pages:
    score = page.ocr_confidence  # 0..1, or None if not returned
    if score is None or score < OCR_MIN:
        review_queue.add(page.pdf_id, page.number, score)
        continue
    index.add(chunk_text(page.text), metadata={
        "pdf_id": page.pdf_id, "page": page.number,
        "ocr_confidence": score,
    })
```

## Implementation

Read the word- or line-level confidence from your OCR or document-intelligence output and compute a page score; use the extraction field's own confidence for structured fields when available. Pick a starting threshold from a sample of good and bad scans for each document type, and route pages below it to re-OCR at higher DPI or to human review. Store the page score in chunk metadata so low-confidence chunks can be filtered from answers. Track review-queue volume and the rate of corrections after review.

## Gotchas

- OCR text can be fluent and topically close while the digits or proper names are wrong; confidence gates catch pages that look readable.
- A missing confidence field is unknown, not high; route absent scores to review or re-OCR, not straight to the index.
- Read/word confidence and extracted-field confidence are separate values; a high word score does not guarantee a correct table cell.
- Thresholds vary by document type; a 0.85 cut-off for clean scans can reject too many handwritten forms.

## When NOT to Apply

- Skip confidence gating for digital-native PDFs with a reliable text layer and no OCR; the score is not meaningful there.
- Do not block indexing on a threshold when a human review queue cannot keep up; index flagged chunks with a filter that excludes them from automatic answers and surface them for later review.

## Verification

Community-reported: sample 50 OCR pages across confidence bands, compare extracted names and numbers against the page image, and compute the error rate above and below the threshold. Confirm the selected threshold catches the observed errors without sending most pages to review.
