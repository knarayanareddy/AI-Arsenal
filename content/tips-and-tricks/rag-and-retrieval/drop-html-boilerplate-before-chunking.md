---
id: "drop-html-boilerplate-before-chunking"
title: "Drop HTML Boilerplate Before Chunking"
category: "rag-tuning"
tags:
  - rag
  - data
  - chunking
difficulty: "beginner"
impact: "medium"
time_to_implement: "45 minutes"
phase: rag-and-retrieval
effort: hours
estimated_time: "~45 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - web-scraping
  - html-document-rag
gotchas:
  - "Extraction tuned for articles can return little or nothing on product pages, listings, or forum threads where most useful text is not prose"
  - "Aggressive boilerplate removal can delete tables, code blocks, or footnotes that carry the answer; inspect extraction output on representative pages before indexing"
metrics: []
related_tips:
  - "deduplicate-near-duplicate-chunks-before-indexing"
  - "keep-source-page-and-section-metadata"
  - "chunk-by-document-structure-so-clauses-keep-their-exceptions"
source_url: "https://trafilatura.readthedocs.io/en/stable/extraction-overview.html"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: Trafilatura extraction docs and independent OSTI library evaluation (https://www.osti.gov/servlets/purl/2429881): main-content extraction removes nav/footer/scripts; Trafilatura scored F1 0.937 in that Java/Python comparison. No extraction test run."
---

## What & Why

Raw HTML contains navigation menus, cookie banners, footer links, scripts, and repeated calls to action. Chunking that HTML directly fills the index with near-identical navigation chunks and buries the main content. Trafilatura extracts the main text and metadata, removing elements such as `<script>`, `<style>`, `<nav>`, and `<footer>` before chunking. Clean source text produces shorter, more topical chunks and fewer duplicates.

## Before / After

**Before:**

```python
html = requests.get(url).text
text = BeautifulSoup(html, "html.parser").get_text(" ", strip=True)
chunks = chunk_text(text, size=800)
```

**After:**

```python
import trafilatura
html = requests.get(url).text
text = trafilatura.extract(
    html, output_format="markdown", favor_precision=True,
    include_links=False, include_images=False,
)
if not text:
    raise ValueError(f"no main content extracted: {url}")
chunks = chunk_text(text, size=800)
```

## Implementation

Extract readable content once at ingestion, before splitting into chunks. Preserve headings and list structure by using Markdown output, and store the final URL and page title alongside the chunks. Log the extracted character count as a ratio of raw HTML size so empty or truncated extractions are easy to spot. For product, listing, or forum pages where the default extractor returns too little, add an allowlist of CSS selectors and compare the extracted text with a manual sample.

## Gotchas

- Article-tuned extraction can return no content on product pages, listings, or forums; fall back to a site-specific selector only for those page types.
- Boilerplate removal can drop tables, code blocks, or footnotes that carry the answer; check extraction output on representative pages.
- `html2txt` keeps navigation and footers, so it is not a substitute for main-content extraction.
- Extraction quality varies by site; a parser change alters chunks and embeddings, so record the extractor version and re-index when you change it.

## When NOT to Apply

- Skip HTML extraction for plain-text, Markdown, or PDF sources; those need their own parsing path.
- Do not apply one site-specific selector across unrelated sites; use per-domain rules with a default extractor for unknown pages.

## Verification

Community-reported: compare chunk counts, duplicate rate, and retrieval recall with and without extraction on a sample of pages. Inspect the extracted text for several page types and confirm the main content is present before re-indexing.
