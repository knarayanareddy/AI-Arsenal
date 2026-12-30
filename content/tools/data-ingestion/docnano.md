---
id: docnano
name: DocNano
type: tool
job:
  - web-scraping
  - structured-output
description: "Apache-2.0 local document workbench, CLI, and MCP server that parses PDFs, images, and Office files on CPU with OCRia-nano"
url: "https://github.com/afizs/docnano"
cost_model: open-source
pricing_detail: "Apache-2.0 open source; runs locally on CPU with no API keys or per-page fees."
tags:
  - data
  - local
  - mcp
  - experimental
  - new-arrival
maturity: alpha
stack:
  - python
  - typescript
free_tier: true
free_tier_limits: "Open-source and local; first run downloads the OCRia-nano model; the web UI needs a Node and pnpm build."
self_hostable: true
open_source: true
source_url: "https://github.com/afizs/docnano"
docs_url: "https://github.com/afizs/docnano/blob/main/DOCUMENTATION.md"
github_url: "https://github.com/afizs/docnano"
alternatives:
  - liteparse
  - docling
  - mineru
integrates_with:
  - liteparse
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Fully local CPU document parser with a CLI, web UI, and an MCP read_document tool; a very new v0.3 project built on LiteParse and OCRia-nano."
status: active
phase: data-ingestion
audience:
  - prototype
  - research
best_when:
  - "You need to parse PDFs, images, or Office files locally on CPU with no API keys, GPU, or cloud uploads."
  - "You want to give a coding agent a single read-only MCP tool that reuses a local parse cache and returns Markdown, JSON, or text."
avoid_when:
  - "You need a stable, widely deployed parser with releases and third-party validation; DocNano is v0.3.0 with nine commits."
  - "Your environment cannot install a Python 3.12 app and build a Next.js UI, or you need OCR in languages beyond the model's coverage."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: github.com/afizs/docnano README, DOCUMENTATION.md, LICENSE (Apache-2.0), MCP PR #6 merged 2026-12-25, ungh metadata (70 stars, created 2026-12-12, last push 2026-12-25). No install or parse run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

DocNano is a local document intelligence workbench from developer Afiz that parses PDFs, images, and Office files into Markdown, JSON, or plain text entirely on CPU. It wraps LiteParse for document layout and tables and OCRia-nano-1.5 for OCR, and exposes the engine through a Python API, a command line, a Next.js web UI, and an MCP server with a single `read_document` tool. The repository was created on 2026-12-12 and the MCP server was merged on 2026-12-25.

## Why It's in the Arsenal

Local document parsing usually means stitching together a layout model, an OCR model, a cache, and an agent interface. DocNano packages those parts with a privacy-first default: no GPU, no API key, and no cloud upload. It fits the data-ingestion phase next to LiteParse, Docling, and MinerU, and gives agent users a read-only MCP tool that checks a local parse cache before running the parser again.

## Key Features

- Parses PDFs, images, and Office files into Markdown, JSON, or plain text with the Python API, CLI, or local web UI.
- A single MCP tool, `read_document`, with content, overview, and tables modes; page slicing, query ranking, format selection, and character limits.
- A cache-first path keyed by file content SHA-256 in `~/.docnano/docnano.sqlite`, so repeated agent reads reuse stored parses.
- Micro-batched folder parsing with a worker count that defaults to the CPU count.
- A web studio with side-by-side original preview, table extraction, a drag-and-drop inbox, watch folders, local library search, and duplicate detection.
- Safety limits in the MCP server: a root directory sandbox, extension allowlist, file-size limit, and a bounded parser pool.

## Architecture / How It Works

The core `DocNano` class and `parse_document` helper feed files through LiteParse, with OCRia-nano loaded as the OCR backend. A local Starlette server serves the static Next.js studio and a `/api/parse` endpoint, writing finished parses to SQLite. The MCP server runs over stdio or Streamable HTTP; on a cache miss it calls LiteParse and OCRia-nano, stores a full parse with `source="mcp"`, and returns a bounded view. Partial parses from page filters stay in an in-process LRU rather than entering SQLite. The first run pulls the OCRia-nano model, then later runs use the local copy. The project targets Python 3.12 and uses `uv` for dependency management.

## Getting Started

The repository uses `uv`. Install dependencies, parse a sample from the CLI, and optionally build the local UI:

```bash
uv sync
uv run docnano samples/sample_invoice.pdf
(cd ui && pnpm install && pnpm build)
uv run docnano-ui   # http://127.0.0.1:8501/parser/
```

The stdio MCP server runs with `uv run docnano-mcp --root .`. For Claude Code, Cursor, or another MCP client, point the client at that command; the embedded UI mounts MCP at `http://127.0.0.1:8501/mcp` unless disabled.

## Use Cases

1. **Private local document library**: drop a folder of PDFs or Office files into DocNano, review parsed tables and text, and search the local library without uploading files.
2. **Coding agent document reading**: give an agent the `read_document` MCP tool so it can inspect local PDFs or Office files and reuse cached parses on later questions.
3. **Invoice and table extraction**: use the `tables` mode to return structured rows from invoices or reports, then validate them in the web studio.

## Strengths

DocNano's cache-first MCP design avoids repeating expensive parses when an agent asks several questions about the same file. The studio adds a review step that CLI-only parsers lack: side-by-side source preview, duplicate detection, and a watch folder. Everything runs on CPU with no API keys, and the MCP server includes root sandboxing, an extension allowlist, and file-size limits. The Apache-2.0 license and reuse of LiteParse and OCRia-nano make the stack inspectable.

## Limitations / When NOT to Use

DocNano is a v0.3.0 project with nine commits, 70 stars, and no GitHub releases on 2026-12-28. Its first run needs network access to download the OCRia-nano model, and the UI requires Node and pnpm. It is a local single-user tool, not a multi-tenant service with authentication or quotas. OCR quality depends on OCRia-nano's language coverage, and there is no independent benchmark of DocNano's table recovery or accuracy. The MCP server is read-only for documents, which is safer for agents but does not cover editing.

## Integration Patterns

- Connect the stdio MCP server to a coding agent with `--root` set to the project directory, so file access stays inside that root.
- Run folder parses from a scheduler or watch folder and index the output into a local search tool or vector store.
- Use `tables` mode for structured rows and fall back to `content` or `overview` when the agent needs broader context.
- Keep the DocNano cache on local disk and back it up separately from the source documents; deleting the database forces reprocessing.

## Resources

- [DocNano GitHub repository](https://github.com/afizs/docnano)
- [DocNano project documentation](https://github.com/afizs/docnano/blob/main/DOCUMENTATION.md)
- [DocNano MCP server pull request](https://github.com/afizs/docnano/pull/6)

## Buzz & Reception

DocNano was created on 2026-12-12, had 70 stars on 2026-12-28, and merged its MCP server on 2026-12-25. The repository has nine commits and no GitHub release tags. No Hacker News launch, independent benchmark, or third-party review was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
