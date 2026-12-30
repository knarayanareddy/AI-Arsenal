---
id: officekit
name: Extend OfficeKit
type: tool
job:
  - web-scraping
  - structured-output
description: "Open-source Rust parsers, React viewers, and editors for Word, Excel, and PowerPoint, plus a paid agent editing SDK"
url: "https://www.extend.ai/officekit"
cost_model: freemium
pricing_detail: "Native parsers, React viewers, and Word/Excel editors are free; Pro agent-editing SDK costs $149/month or $1,200/year."
tags:
  - data
  - llm
  - structured-output
  - agents
  - experimental
maturity: beta
stack:
  - typescript
  - rust
  - python
free_tier: true
free_tier_limits: "Free packages cover native parsing, React viewers, and Word/Excel editors; agent editing SDK needs Pro ($149/month or $1,200/year)."
self_hostable: true
open_source: true
source_url: "https://github.com/extend-hq/office-kit"
docs_url: "https://docs.extend.ai/office-kit/overview"
github_url: "https://github.com/extend-hq/office-kit"
alternatives:
  - markitdown
  - docling
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Open-source Office parser and viewer stack backed by Extend, but the repository is days old and the paid agent-editing SDK needs independent testing."
status: active
phase: data-ingestion
audience:
  - prototype
  - production
best_when:
  - "You need local, MIT-licensed parsing or React rendering for DOCX, XLSX, or PPTX files without sending the documents to a document API."
  - "You want browser or Python bindings around one structured Office model, with a paid option for agent-driven editing."
avoid_when:
  - "Your inputs are scanned PDFs or legacy formats outside the documented Office packages; OfficeKit does not replace an OCR or PDF extraction pipeline."
  - "You need a stable long-lived API today: the repository launched on 2026-12-22 with three commits and no release tags."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: extend.ai/officekit (components and pricing), docs.extend.ai/office-kit/overview, github.com/extend-hq/office-kit README/LICENSE (MIT), ungh metadata (65 stars, created 2026-12-22), HN item 51009979. No package install or editing test."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=51009979"
    date: "2026-12-22"
    description: "Show HN launch for Office Kit; 4 points and 0 comments on 2026-12-22."
---

## Overview

Extend OfficeKit is an open-source toolkit for reading, displaying, and editing Microsoft Office files. It combines Rust parsers and renderers with WebAssembly and Python bindings, React viewer and editor components, and a separate paid SDK that lets agents edit Word, Excel, and PowerPoint documents. Extend launched OfficeKit on 2026-12-22 with an MIT-licensed core and a Pro tier.

## Why It's in the Arsenal

Most document parsers in the catalog turn Office files into Markdown or plain text for retrieval. OfficeKit keeps the document model and adds rendering and editing, which is useful when an application needs to show a Word file, change an Excel sheet, or let an agent produce a native Office artifact rather than a text summary. The MIT-licensed parser and viewer packages also give teams a self-hosted option next to MarkItDown and Docling.

## Key Features

- Native parsers for Word (DOCX, DOC, ODT), PowerPoint (PPTX, PPT, ODP), and Excel (XLSX, with limited XLS and XLSM support).
- React packages for viewing Word and Excel documents, plus Word and Excel editors on the free tier.
- Rust crates for document models, Office chart and artwork rendering, OpenDocument packages, and WebAssembly bindings.
- Python packages (`extend-pages`, `extend-slides`, `extend-office-art`) and npm packages under the `@extend-ai` scope.
- A Pro Office Agent Kit with DOCX, XLSX, and PPTX editing packages for agent workflows.

## Architecture / How It Works

OfficeKit separates native parsing from rendering. Rust crates such as `extend-pages` and `extend-slides` read Office packages into structured document models, while `extend-odf` handles OpenDocument containers and `extend-office-charts` and `extend-office-art` render charts, pictures, shapes, and connectors. WebAssembly builds of those crates power the npm packages, and Python bindings wrap the same native crates. React components consume the parsed models for display and editing. Office fonts load from a separate package, and the chart renderer has a default entry for common 2D chart families and a `/full` entry for more families. The repository was created on 2026-12-22 and contains three commits and no GitHub release tags at review time.

## Getting Started

Install the package for the format you need. The README documents both JavaScript and Python entry points:

```bash
npm install @extend-ai/pages
# or: pip install extend-pages
```

```js
import { loadPages } from "@extend-ai/pages";

const pages = await loadPages();
const { model } = pages.build_doc_model_from_bytes(bytes);
```

The [OfficeKit documentation](https://docs.extend.ai/office-kit/overview) lists each package, live playground, and component. The Pro agent-editing SDK costs $149 per month or $1,200 per year and needs an Extend license key.

## Use Cases

1. **In-browser Office viewer**: render DOCX or XLSX files inside a React application without uploading them to a conversion API.
2. **Extraction before retrieval**: parse Word or PowerPoint content into a structured model on the server, then select text and tables for indexing.
3. **Agent editing**: let an agent update a Word or Excel file through the Pro Office Agent Kit and return the native document to the user.

## Strengths

OfficeKit covers parsing, viewing, and editing in one repository, with Rust, WebAssembly, TypeScript, and Python surfaces around the same model. The free packages are MIT-licensed, and Extend maintains them alongside a commercial document API. Bundled font and map data have separate notices, which is useful for teams that audit third-party asset licenses.

## Limitations / When NOT to Use

The project is very new: 65 stars, three commits, and no tagged releases on 2026-12-28. The agent editing SDK is paid and its output quality was not tested for this entry. OfficeKit is not an OCR system and does not cover PDFs; scanned documents need another parser. Rendering fidelity depends on installed or bundled fonts and on browser WebAssembly support, and unsupported chart layouts can render as `null`. The README notes separate licenses for bundled assets and dependencies, so a commercial deployment should review those notices rather than treating the MIT root license as the whole story.

## Integration Patterns

- Use the React viewer as a document preview in an application, and keep parsing on the server if the document should not reach the client.
- Run `extend-pages` or `extend-slides` in a worker to produce structured JSON, then feed selected blocks to your retrieval or extraction pipeline.
- Keep the free core and the Pro agent-editing key in separate configuration paths, so a missing or expired license does not break document viewing.
- Pair OfficeKit with a PDF parser for mixed Office and PDF corpora, since OfficeKit handles Office formats rather than scanned PDF pages.

## Resources

- [OfficeKit product page](https://www.extend.ai/officekit)
- [OfficeKit documentation](https://docs.extend.ai/office-kit/overview)
- [OfficeKit GitHub repository](https://github.com/extend-hq/office-kit)

## Buzz & Reception

OfficeKit appeared on Hacker News as a Show HN post on 2026-12-22, with 4 points and no comments. The GitHub repository had 65 stars on 2026-12-28, three commits, and no tagged releases. No independent benchmark or third-party review was found; the documentation and pricing come from Extend's own pages.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
