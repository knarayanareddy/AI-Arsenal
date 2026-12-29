---
id: ocrd
name: OCRd
type: tool
job:
  - web-scraping
description: "Self-hosted MIT document parsing service for French and Arabic PDFs, scans, and Word files, with a REST API, web UI, and MCP"
url: "https://github.com/mortada7-11/OCRd"
cost_model: open-source
pricing_detail: "MIT open source; self-hosted; you pay for your own GPU, storage, and model stack."
tags:
  - data
  - mcp
  - self-hosted
  - experimental
  - new-arrival
maturity: experimental
stack:
  - python
free_tier: true
free_tier_limits: "Open-source and self-hosted; stored documents expire after at most 7 days; primary OCR needs an NVIDIA GPU with a vLLM server."
self_hostable: true
open_source: true
source_url: "https://github.com/mortada7-11/OCRd"
docs_url: "https://github.com/mortada7-11/OCRd#readme"
github_url: "https://github.com/mortada7-11/OCRd"
alternatives:
  - docling
  - mineru
  - olmocr
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Detailed self-hosted French and Arabic parsing stack with an API, web UI, and MCP, but created on 2026-12-26 with one commit and no independent deployment evidence."
status: active
phase: data-ingestion
audience:
  - prototype
  - research
best_when:
  - "You need to parse French or Arabic PDFs, scans, or Word files inside your own network and expose the result through a REST API or MCP."
  - "You want a deployment shape with Docker Compose, API keys, quotas, retention, and OpenTelemetry hooks rather than a bare OCR script."
avoid_when:
  - "Your deployment lacks CUDA hardware for PaddleOCR-VL; the repository's default fixture backend is not a real OCR model."
  - "Your procurement process requires an established release and independent production references."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: github.com/mortada7-11/OCRd README/LICENSE (MIT), ungh metadata (1 star, created 2026-12-26, last push 2026-12-26), deployment guide link. No Docker start, OCR run, or independent review."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

OCRd is a self-hosted document parsing service focused on French and Arabic. It turns PDFs, TIFF and raster scans, JPEG, PNG, DOC, and DOCX files into canonical JSON, UTF-8 text, Markdown, searchable PDF, or reflowed PDF. The repository includes a local parsing CLI and Python library, an HTTP API with workers and API keys, a web UI, an MCP server, and observability assets. It was created on 2026-12-26 and is MIT-licensed.

## Why It's in the Arsenal

French and Arabic document workflows often combine scanned administrative papers, mixed-script text, and strict data-residency requirements. OCRd targets exactly that shape: the README documents Arabic text as logical Unicode without presentation-form conversion, and the service ships API-key scopes, quotas, retention rules, and a sandboxed LibreOffice conversion path. It fills a gap beside general OCR tools such as Docling, MinerU, and olmOCR for teams that want a complete self-hosted service rather than a model checkpoint.

## Key Features

- Local parsing of PDF, TIFF, JPEG, PNG, DOC, and DOCX into canonical JSON, TXT, Markdown, searchable PDF, and reflowed PDF.
- A versioned HTTP API under `/v1` with API keys, scopes, rate limits, upload and page limits, concurrency controls, and storage quotas.
- A web UI for uploading documents, following jobs, previewing text and Markdown, and managing keys.
- An MCP server that reaches only the API, intended for agent access to the parsing service.
- Job reuse for identical inputs and options, webhooks, presigned URLs, S3 or local storage, and a maximum seven-day retention window.
- Prometheus, OpenTelemetry, logs, alerts, and Grafana dashboards in the `observability/` folder.

## Architecture / How It Works

The deployment separates the API from CPU and GPU workers. The API stores job records in a database, uses Redis or Valkey as a queue for workers, and keeps files in local storage or S3. Workers parse uploads, and finished results contain a canonical document model with blocks in reading order. For born-digital PDFs, PDFium extracts native text and skips OCR on pages that have enough usable text; pages without usable text, or pages with large image coverage, go through the configured OCR engine. The primary adapter runs PaddleOCR-VL-1.8 on a warm vLLM server, with PP-DocLayoutV4 for layout and reading order and PP-OCRv6 for overlay lines. The default engine in CI is a deterministic fixture, so a real deployment needs the GPU stack. DOC and DOCX are converted with LibreOffice inside a bubblewrap sandbox or an externally isolated container.

## Getting Started

The repository's deployment guide covers Docker Compose, the API, workers, and the PaddleOCR-VL vLLM server. The local parsing library and CLI have fewer dependencies than the service extras.

```bash
git clone https://github.com/mortada7-11/OCRd.git
cd OCRd
# Follow docs/deployment.md for Compose, API/worker images, and the GPU vLLM server.
ocrd-v2 mcp --host 0.0.0.0   # inside the MCP container or after installing the package
```

The README documents the local parsing, HTTP API, web UI, MCP, and release-check commands in separate sections. The primary OCR adapter targets Linux, Python 3.12, and an NVIDIA GPU; the rest of the service can run on CPU.

## Use Cases

1. **French or Arabic document archive**: OCR scans into searchable PDFs and Markdown while keeping files inside an institutional network.
2. **RAG ingestion with retention rules**: submit PDFs or Word files through the API, collect JSON or Markdown, and let results expire after the seven-day maximum.
3. **Agent document reading**: connect an MCP client to the local API so an agent can parse a private document without direct file-system access.
4. **Searchable PDF production**: generate PDF/A-2b searchable outputs with an invisible text layer for archival systems.

## Strengths

The README is unusually specific for a new repository: it documents Arabic Unicode handling, blank-page warnings, encrypted-file errors, LibreOffice macro isolation, exit codes, quota defaults, and the two-column reading-order limitation in its architecture decision record. The service includes the operational pieces teams usually add later, such as API keys, job reuse, webhooks, retention, and telemetry. Output is deterministic with a fixed document ID and reproducible PDF assets, which helps in regression testing.

## Limitations / When NOT to Use

OCRd was created on 2026-12-26, has one commit, one star, and no releases on 2026-12-28; it has not been validated outside its author's environment. The primary OCR engine needs an NVIDIA GPU and a vLLM 0.19.0 server, while the default fixture engine cannot read real documents. Stored documents expire after at most seven days, which may not fit audit or archive workflows. The README notes a known two-column reading-order limitation for the primary engine. The service does not detect headings, tables, or formulas from native PDF text and does not detect languages automatically on that path. No independent benchmark or deployment report was found.

## Integration Patterns

- Deploy the API and workers on a private network, put the web UI behind your own SSO proxy, and issue scoped API keys per client.
- Use presigned URLs or webhooks to push outputs to your own document store before the retention window closes.
- Call the REST API from ingestion jobs and connect the MCP server only to the API, not to the database, queue, or storage.
- Run `deploy/smoke.sh` and `ocrd-eval release` on a GPU machine before upgrading; the README says the eval checks quality against a golden corpus and a baseline.

## Resources

- [OCRd GitHub repository](https://github.com/mortada7-11/OCRd)
- [OCRd deployment guide](https://github.com/mortada7-11/OCRd/blob/main/docs/deployment.md)
- [OCRd local parsing and service documentation](https://github.com/mortada7-11/OCRd#readme)

## Buzz & Reception

OCRd was created on 2026-12-26 and had 1 star on 2026-12-28. No Hacker News launch, release tag, independent benchmark, or third-party review was found. The entry is based on the repository documentation and metadata fetched on 2026-12-28.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
