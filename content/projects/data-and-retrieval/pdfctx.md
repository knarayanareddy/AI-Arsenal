---
id: pdfctx
name: pdfctx
version_tracked: "v0.4.1"
artifact_type: tool
category: rag
subcategory: document-processing
description: "Local document retrieval for agents with section trees, table rows, page-level citations and an MCP server"
github_url: "https://github.com/StanislavV01/pdfctx"
license: MIT
primary_language: Python
org_or_maintainer: "Stanislav Verbytskyi"
tags: [rag, retrieval, local, mcp, data, llm]
maturity: beta
cost_model: open-source
github_stars: 1219
trending_score: 0
last_commit: "2026-12-27"
docs_url: "https://github.com/StanislavV01/pdfctx#readme"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Structure-aware local document retriever that gives agents page, section and table-row citations without an LLM at indexing time"
best_for:
  - "You need agents to answer questions over contracts, filings or reports with page and bounding-box citations that a person can verify."
  - "Your documents have whitespace-aligned tables or section hierarchies that ordinary chunkers flatten and you want a local BM25 baseline."
avoid_if:
  - "Your pages are mostly scans or charts with no text layer; pdfctx needs tesseract OCR or an optional Docling backend and will mark other pages as having no text."
  - "You need a managed multi-user document platform with authentication and ingestion connectors; pdfctx is a local tool and MCP server for one store."
upstream_dependencies: []
downstream_consumers: []
alternatives: [docling, marker, pageindex, llamaparse]
integrates_with: [docling]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README/LICENSE, releases v0.2.0 (2026-12-12), v0.4.0 (2026-12-13) and v0.4.1 (2026-12-14), DEV post (2026-12-21), ungh metadata (1,219 stars; created 2026-11-27; pushed 2026-12-27). MIT/Python. FinanceBench figures are author-run; no hands-on run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

pdfctx is a local document retrieval tool built for AI agents by Stanislav Verbytskyi. It turns PDFs, Word files, presentations, HTML and Markdown into section trees of paragraphs and table rows. Every block carries its page number and, for PDFs, a bounding box, so an agent can cite the exact passage it used. The default index is one SQLite file with BM25 search; dense vectors and reranking are optional and local-first. It reached v0.4.1 on 2026-12-14 and shipped v0.2.0 and v0.4.0 in the same week.

## Why it's in the Arsenal

Chunk-only RAG loses the hierarchy, table headers and page location that make business documents reviewable. pdfctx parses structure before retrieval, indexes table rows with their headers and caption, and exposes agent tools such as `outline`, `search`, `get_table` and `cite` over MCP. The author reports that an agent using pdfctx matched PageIndex on a held-out FinanceBench split without using a model at indexing time. That makes it a useful local alternative to LLM-heavy document indexes, provided its author-run results are tested on your own files.

## Architecture

pypdfium2 provides character boxes; pdfctx rebuilds words, lines, columns and paragraphs, removes running headers and footers, and turns headings and bookmarks into section nodes. It detects borderless tables from text alignment, keeps header and caption context on each row, and propagates a table's header across page breaks. Ranking keeps one result per page, adds a bounded boost for pages with several matches and prefers the most specific matching unit. Word, PowerPoint, HTML and Markdown have their own parsers, and an optional Docling backend handles unusual layouts and scans. The agent surface is read-only MCP plus CLI, REST and an audit log, with SQLite FTS5 as the default index.

## Ecosystem Position

pdfctx overlaps with [Docling](./docling.md), [Marker](./marker.md), [PageIndex](./pageindex.md) and [LlamaParse](./llamaparse.md), but it optimises for agent navigation rather than document conversion or hosted parsing. Compared with PageIndex, which uses a model to read pages while building a tree, pdfctx parses structure deterministically and reports parity on a 67-question FinanceBench split under its own answering setup. Compared with Docling, pdfctx is lighter for born-digital PDFs and can call Docling as a fallback; compared with LlamaParse, it stays local and has no hosted API dependency. It complements higher-level RAG systems by supplying citable document context.

## Getting Started

The package requires Python 3.11 or newer. Install it, index a folder, and search from the CLI:

```bash
pip install pdfctx
pdfctx index ~/Documents/contracts
pdfctx search "termination notice period" --db ~/Documents/contracts/.pdfctx/index.db
```

To connect Claude Code as an MCP client:

```bash
claude mcp add pdfctx -- uvx pdfctx serve ~/Documents/contracts
```

For HTTP access, run `pdfctx serve-http ~/Documents/contracts --port 8000 --uploads ./uploads`; the MCP endpoint is at `/mcp` and a REST search route is `/v1/search`. Optional local embeddings and reranking use `pip install "pdfctx[embed]"` and `--embed fastembed --rerank fastembed`. The README also provides one-click Claude Desktop bundles and a plugin with an outline-then-search-then-cite skill.

## Key Use Cases

1. **Contract and policy review**: ask for termination, renewal or liability clauses and get the page, bounding box and verbatim block behind each answer.
2. **Financial statement analysis**: extract revenue, capital expenditure or cash-flow rows by year from filing tables with each value tied to its statement and page.
3. **Long-document synthesis**: split a report along its sections with `plan_read`, hand chunks to parallel sub-agents and merge their findings with stable block citations.

## Strengths

- Page-aware parsing and table-row indexing preserve structure that plain text extraction discards.
- The default index uses local BM25 in SQLite with no model key, while optional embeddings and reranking remain configurable.
- Twelve read-only MCP tools cover document discovery, outlines, sections, tables, metrics, citation and context packing, with an audit log.
- Author-run FinanceBench results claim parity with PageIndex on the tested split while avoiding model calls during indexing.

## Limitations

The FinanceBench and LegalBench-RAG figures come from the author's own harness with a specific answering model and grader; they were not independently reproduced here. Scanned pages need the external `tesseract` binary, and pages without OCR are recorded as `no_text`. Word, HTML and Markdown blocks carry page numbers but no bounding boxes, HTTP uploads accept only PDFs up to 20 MB and 300 pages, and token counts are estimates based on `len / 4`. Table detection from alignment can split or merge rows in unusual layouts. The project is a beta package with 1,219 stars at review time, and its cloud demo and paid plans are separate from the local open-source tool.

## Relation to the Arsenal

pdfctx belongs in the data-and-retrieval phase beside [Docling](./docling.md), [Marker](./marker.md), [PageIndex](./pageindex.md) and [LlamaParse](./llamaparse.md). Choose pdfctx when a local agent needs page-level citations and table rows from born-digital documents; choose Docling for broader layout coverage, Marker or LlamaParse for conversion-focused pipelines, and PageIndex when model-guided tree navigation is the experiment. It can feed document context into RAG frameworks such as [RAGFlow](./ragflow.md) or [GraphRAG](./graphrag.md), and its MCP server fits coding-agent workflows.

## Resources

- [GitHub repository](https://github.com/StanislavV01/pdfctx)
- [PyPI package](https://pypi.org/project/pdfctx/)
- [Release v0.4.1](https://github.com/StanislavV01/pdfctx/releases/tag/v0.4.1)
- [Author write-up: matching PageIndex on FinanceBench without an LLM at indexing time](https://dev.to/odd_ai_player/how-i-matched-pageindex-on-financebench-without-an-llm-at-indexing-time-3c58)
- [MIT license](https://github.com/StanislavV01/pdfctx/blob/main/LICENSE)
