---
id: opendataloader-accessure
name: OpenDataLoader PDF Accessure
type: tool
job:
  - structured-output
description: "Open-source Java CLI that auto-tags untagged PDFs into Tagged PDF or formatted HTML; enterprise adds PDF/UA validation"
url: "https://opendataloader.org/accessure"
cost_model: open-source
pricing_detail: "Apache-2.0 core is free for commercial use; Enterprise edition with veraPDF validation, remediation, and PDF/UA export is custom-priced."
tags:
  - data
  - structured-output
  - self-hosted
  - experimental
  - new-arrival
maturity: beta
stack:
  - java
free_tier: true
free_tier_limits: "Open-source CLI and Java library are free; Enterprise validation, review, and PDF/UA export require a quote from Hancom."
self_hostable: true
open_source: true
source_url: "https://github.com/opendataloader-project/opendataloader-pdf-accessure"
docs_url: "https://github.com/opendataloader-project/opendataloader-pdf-accessure#readme"
github_url: "https://github.com/opendataloader-project/opendataloader-pdf-accessure"
alternatives: []
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Credible Apache-2.0 core for PDF auto-tagging from Hancom and veraPDF's team, but v1.0.x is new and full PDF/UA compliance is enterprise-only."
status: active
phase: data-ingestion
audience:
  - production
  - prototype
best_when:
  - "You have a backlog of untagged PDFs and need open-source auto-tagging into Tagged PDF or formatted HTML with a local Java CLI."
  - "You need to run PDF structuring on your own servers and can handle final compliance review separately."
avoid_when:
  - "Your deliverable must include veraPDF validation, manual tag correction, or PDF/UA-1/2 export; those capabilities are sold separately by Hancom."
  - "You need to tag password-protected files or inputs that are not PDFs; the CLI does not support them."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: opendataloader.org/accessure, GitHub README/LICENSE (Apache-2.0), ungh metadata (21 stars; pushed 2026-12-28), releases v1.0.1/v1.0.2/v1.0.3 (2026-12-16, 2026-12-17, 2026-12-23). No tagging run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

OpenDataLoader PDF Accessure is a PDF accessibility tool from Hancom and Dual Lab, the team behind the veraPDF validator. It reads an untagged PDF, infers headings, paragraphs, lists, tables, and reading order, and writes those structures into a Tagged PDF. The open-source edition also exports formatted HTML, while the Enterprise edition adds validation, tag review, remediation, and PDF/UA export. The project is a Java workflow for local PDF processing and shipped v1.0.3 on 2026-12-23.

## Why It's in the Arsenal

Accessibility rules increasingly require tagged PDFs, and most archived PDFs have no structure tree. Manual remediation is slow, while general-purpose PDF parsers usually optimise for text extraction rather than accessibility tags. Accessure gives teams a free Java CLI and library for the first pass, without locking them into a commercial SDK, and names the boundary where Hancom's paid review and validation tools begin.

## Key Features

- Auto-tagging of untagged PDFs into Tagged PDF, based on the OpenDataLoader PDF core for layout, tables, and reading order.
- PDF to formatted HTML output that keeps element position, font size, weight, style, and colour.
- A shaded CLI jar for single files or folders, plus a Java library on Maven Central.
- Options inherited from OpenDataLoader PDF, including Markdown and JSON output in the same run.
- Enterprise-only veraPDF validation, tag remediation, PDF/UA-1 and PDF/UA-2 export, and self-hosted deployment for the full workflow.

## Architecture / How It Works

Accessure has two layers. OpenDataLoader PDF reads the input page into structural elements: headings, paragraphs, lists, tables, and reading order. Accessure's tagging engine then writes the structure tree into a Tagged PDF and can render formatted HTML from the same elements. The CLI jar bundles the core, so a deployment does not need to install OpenDataLoader PDF separately. The Java API exposes `DocumentProcessor.extractContents` and `AccessureOutputWriter.writeOutputs`; the README warns that `writeOutputs` mutates the shared config, so callers should not reuse one config object across threads. An encrypted PDF cannot be tagged, even with the correct password, and the CLI exits with code 1 for that failure while still writing other requested outputs. Worked-example output and exit codes are documented in the repository.

## Getting Started

Accessure needs Java 11 or later. Download the shaded jar from the latest GitHub release and run it on a PDF or a folder:

```bash
gh release download -R opendataloader-project/opendataloader-pdf-accessure -p '*-shaded.jar'
java -jar opendataloader-pdf-accessure-*-shaded.jar \
  --format tagged-pdf --formatted-html -o out document.pdf
```

The run writes `out/document_tagged.pdf` and `out/document.html`. On PowerShell, write the full jar filename instead of the wildcard. Java callers can add the `org.opendataloader:opendataloader-pdf-accessure` artifact from Maven Central.

## Use Cases

1. **Public document backlog**: batch-tag archived PDFs before publishing them, then send outputs to a human accessibility review.
2. **Reading-order repair**: generate formatted HTML alongside a Tagged PDF to inspect how the engine ordered tables, headings, and paragraphs.
3. **Pre-compliance pipeline**: produce a first-pass Tagged PDF in-house and reserve Enterprise remediation or PDF/UA export for documents that need it.

## Strengths

The core is Apache-2.0 and free for commercial use, with a local CLI and Java library rather than a hosted-only service. Building on OpenDataLoader PDF gives the tagger a mature layout and reading-order parser, and the formatted HTML output makes the inferred structure easier to inspect. Hancom and Dual Lab document the open-source and Enterprise split plainly. The tool also states that automated tagging is not a guarantee of compliance; a user still needs review and validation.

## Limitations / When NOT to Use

The repository had 21 stars on 2026-12-28 and its v1.0.x releases are all from December 2026, so independent deployments and accessibility audits are not yet available. Automated tagging can still misclassify complex tables or reading order, and the README says the output is not by itself proof of conformance with PDF/UA, WCAG, or accessibility law. The open-source build covers a narrow part of the workflow and leaves formal review and compliance work to a separate commercial arrangement. It needs Java 11 or later, accepts PDF input only, and cannot tag encrypted files; teams with mixed formats or no Java runtime need another pipeline.

## Integration Patterns

- Run Accessure in a batch job when documents enter an archive, then queue low-confidence or high-value files for manual review.
- Keep OpenDataLoader PDF's Markdown or JSON output for RAG ingestion and Accessure's Tagged PDF output for accessibility publishing; both can be requested from the same CLI run.
- In Java services, create one `AccessureConfig` per document or per thread instead of sharing a mutable config object.
- Track the version of Accessure and the underlying OpenDataLoader core in the output manifest, because tag behaviour can change between releases.

## Resources

- [OpenDataLoader PDF Accessure](https://opendataloader.org/accessure)
- [GitHub repository and quick start](https://github.com/opendataloader-project/opendataloader-pdf-accessure)
- [v1.0.3 release](https://github.com/opendataloader-project/opendataloader-pdf-accessure/releases/tag/v1.0.3)

## Buzz & Reception

Hancom announced the open-source release of Accessure in December 2026, and the GitHub repository published v1.0.1, v1.0.2, and v1.0.3 between 2026-12-16 and 2026-12-23. The repository had 21 stars on 2026-12-28. No Hacker News thread, independent accessibility audit, or third-party benchmark was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
