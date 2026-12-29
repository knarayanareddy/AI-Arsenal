---
id: docvortex
name: DocVortex
type: tool
job:
  - web-scraping
  - structured-output
description: "MIT-licensed Python and Rust engine that parses 21 document formats and exports Markdown, HTML, LaTeX, DOCX, EPUB, PDF, or JSON"
url: "https://github.com/myhloli/DocVortex"
cost_model: open-source
pricing_detail: "MIT-licensed Python package and CLI; no paid tier."
tags:
  - data
  - structured-output
  - self-hosted
  - experimental
  - new-arrival
maturity: beta
stack:
  - python
  - rust
free_tier: true
free_tier_limits: "Open-source with no usage limit; OCR is not included, so scanned PDFs need a separate OCR tool such as MinerU."
self_hostable: true
open_source: true
source_url: "https://github.com/myhloli/DocVortex"
docs_url: "https://github.com/myhloli/DocVortex#readme"
github_url: "https://github.com/myhloli/DocVortex"
alternatives:
  - markitdown
  - docling
  - mineru
integrates_with:
  - mineru
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Broad native document parser with one structure and seven export formats; strong for digital-native files, but OCR and scanned PDFs are explicitly out of scope."
status: active
phase: data-ingestion
audience:
  - production
  - prototype
best_when:
  - "You need one structure that can export digital-native PDFs, Office, OpenDocument, iWork, LaTeX, EPUB, and OFD files to Markdown, DOCX, EPUB, PDF, or JSON."
  - "You want a local parser with a reusable Bundle and no model downloads or network service."
avoid_when:
  - "Your corpus is scanned or image-only PDFs; DocVortex does not perform OCR and raises `pdf_ocr_unsupported`."
  - "You need a pure-Python package; DocVortex requires its Rust native core and a supported platform."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README/LICENSE.md (MIT), ungh metadata (96 stars, created 2026-09-05, last push 2026-12-08), GitHub releases v0.10.0-v0.11.0 on 2026-12-26 to 2026-12-28; PyPI 0.8.7 dated 2026-12-11. No install or parse test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

DocVortex is a standalone document parser and converter from myhloli. Its Python package and CLI read native text and structure into one intermediate representation, then export Markdown, HTML, LaTeX, DOCX, EPUB, PDF, or structured JSON. The project reports support for 21 input formats across 28 extensions, including WPS Office and Apple iWork, with a Rust native core behind the Python surface. It published v0.8.7 on PyPI on 2026-12-11 and GitHub releases v0.10.0 through v0.11.0 from 2026-12-26 to 2026-12-28.

## Why It's in the Arsenal

Document pipelines often need both retrieval text and an editable or archival output from the same source file. DocVortex keeps the parsed structure in a reusable Bundle, so a team can generate Markdown for a RAG index, DOCX for an author, and structured JSON for an application without reopening the source. That puts it beside MarkItDown, Docling, and MinerU, with a different emphasis: broad native-format coverage and many export formats, but no OCR.

## Key Features

- Inputs across PDF with native text, Word and RTF, PowerPoint, Excel and delimited text, OpenDocument, WPS Office, Apple iWork, LaTeX source, EPUB, HTML/MHTML, and OFD.
- Seven export formats: Markdown, HTML, LaTeX, DOCX, EPUB, PDF, and structured JSON.
- A Bundle that stores the document structure and image assets for export in another process or on another machine without the source file.
- PDF routing that accepts Tagged PDF structure evidence or falls back to geometric parsing, with a `docvortex classify` preflight for OCR decisions.
- Layout quality confidence, long-screenshot and tall-page pagination, metadata extraction without full parsing, and an agent skill folder for CLI/SDK workflows.

## Architecture / How It Works

DocVortex combines a Python SDK and CLI with a Rust native core that handles format decoding and PDF operations. Parsing produces a "Middle JSON" representation of pages and blocks; rendering layers turn that into the requested output. A Bundle packages the intermediate structure and images so later exports do not require the original file. For PDFs, the default `parse_mode: auto` accepts sufficient Tagged PDF structure or classifies pages as text-native versus OCR-needed. OCR-needed pages raise `DocumentError` with the code `pdf_ocr_unsupported` and point to MinerU, because DocVortex contains no OCR engine. This is a deliberate split: DocVortex handles native structure, while an OCR model handles scans.

## Getting Started

DocVortex supports Linux, Windows, and macOS Apple Silicon with CPython 3.11 through 3.14:

```bash
pip install docvortex
docvortex convert report.pdf --format markdown --output output/report.md
docvortex classify report.pdf
```

Use `--overwrite` to replace an existing output. The README notes a Windows upgrade caveat for `onnxruntime-directml`, and an environment constraint when DocVortex below 0.9 shares an environment with MinerU 4.4.x. The pythonic API exposes parsing and export calls for applications that need more control.

## Use Cases

1. **Multi-output document pipeline**: parse a digital PDF once, then produce Markdown for retrieval, DOCX for editing, and JSON for downstream extraction.
2. **Office and WPS migration**: convert heterogeneous Office, WPS, OpenDocument, and iWork files into a consistent Markdown or HTML corpus.
3. **Preflight before OCR**: run `docvortex classify` on a PDF batch to separate native-text files from those that need MinerU or another OCR service.

## Strengths

DocVortex covers a wider set of office and e-book formats than most converters, including WPS Office and Apple iWork, and keeps one structure for seven outputs. The Bundle concept is useful for review workflows: parse on a GPU or worker node, then export later without holding the source file. It makes the OCR boundary explicit rather than silently producing poor text from scans. The project is active, with three GitHub releases in the last three days of December 2026, and has 96 stars on ungh.

## Limitations / When NOT to Use

DocVortex does not perform OCR; scanned and image-only PDFs require MinerU or another OCR tool. It is still on a v0.x release line with 96 stars, and the README warns about dependency conflicts with MinerU 4.4.x and a Windows upgrade step. Most PDFs require the Rust native core, which limits unsupported platforms. Exported PDF layout is approximate for fonts and line breaks, and conversions from LaTeX never compile TeX or open referenced files. No independent evaluation, Hacker News thread, or production case study was found for this entry; the format counts and capabilities come from the project's own README.

## Integration Patterns

- Route incoming files with `docvortex classify`, send OCR-needed pages to MinerU, and parse native files with DocVortex.
- Store Bundles when multiple teams need different outputs from the same document, so each export avoids re-parsing.
- Use `structured_content` when an application needs typed blocks, and Markdown when the downstream consumer is a retrieval index.
- Pin the DocVortex and MinerU versions together in one environment, or isolate them, because the README documents a compatibility constraint.

## Resources

- [DocVortex GitHub repository](https://github.com/myhloli/DocVortex)
- [DocVortex usage guide](https://github.com/myhloli/DocVortex/blob/main/docs/USAGE.md)
- [DocVortex on PyPI](https://pypi.org/project/docvortex/)

## Buzz & Reception

DocVortex had 96 stars on ungh and 21 tracked formats on 2026-12-28. GitHub releases v0.10.0 and v0.11.0 were published on 2026-12-26 and 2026-12-28, and PyPI listed 0.8.7 on 2026-12-11. No Hacker News launch, independent benchmark, or third-party review was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
