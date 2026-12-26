---
id: extend-ai
name: Extend
type: tool
job:
  - data-labeling
  - structured-output
description: Document AI API for parsing, extracting and classifying PDFs and other business documents
url: https://www.extend.ai
cost_model: usage-based
pricing_detail: 10,000 free credits ($100) on Pay As You Go; Parse from $2 per 1,000 pages (light) to $10 per 1,000 (performance); Extract and other endpoints billed separately per page/credit.
tags:
  - data
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: Pay As You Go includes 10,000 free credits (worth $100), then pay-as-you-go billing; Growth and Enterprise plans are custom.
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.extend.ai
github_url: null
alternatives:
  - reducto
  - mineru
  - markitdown
  - olmocr
integrates_with:
  - openai-agents-python
  - langchain-tool
  - aws-bedrock
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Focused document AI API with clear parse/extract/split/classify endpoints; per-page costs and proprietary delivery matter at high volume.
status: active
phase: data-ingestion
audience:
  - production
  - prototype
best_when:
  - You need to turn business PDFs into structured JSON for extraction, splitting or classification and want managed document models.
  - You want auto-routing between a cheaper light parser and a higher-accuracy performance parser per page.
avoid_when:
  - You need a free open-source parser that runs entirely inside your infrastructure, because Extend is a hosted commercial API.
  - Your documents are simple text PDFs where a lightweight parser or open-source tool is accurate enough at lower cost.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against extend.ai/pricing/docs and Launch HN discussion https://news.ycombinator.com/item?id=45529628 (2025-10-09). 10k free credits/$100; Parse light $2/1k pages, performance $10/1k; Extract light $7/1k, performance $30/1k. No document test here.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=45529628
    date: '2025-10-09'
    description: Launch HN discussion of Extend document AI (61 points, 33 comments)
---

## Overview

Extend is a document AI platform with APIs for parsing, extracting structured data, splitting combined documents, classifying pages and editing outputs. It processes PDFs and other business documents through managed models, with pricing per page and a free credit balance on the pay-as-you-go plan.

## Why It's in the Arsenal

Insurance, finance and operations workflows are full of forms and PDFs whose layout defeats simple text extraction. Extend exposes document parsing and structured extraction as APIs so an agent pipeline can quote from documents or fill schemas without training a custom model.

## Key Features

- Parse PDFs and documents into clean text and structured representations.
- Extract fields directly into caller-defined schemas.
- Split combined documents and classify pages.
- Light and performance modes with automatic page-level routing.
- API, dashboard and SDK access with per-page pricing.

## Architecture / How It Works

A request sends a document URL or file to one of Extend's endpoints with optional schema or instructions. The parser recognizes layout, text and tables; Extract runs a model over the parsed content to populate the target schema; Split and Classify route pages into document boundaries or categories. Auto mode classifies each page and sends it to light or performance processing. Results return as JSON plus parsed content, and credits are deducted per page according to the endpoint and mode.

## Getting Started

Create an Extend account to use the free credit balance, upload a few representative documents and run Parse to inspect markdown and layout quality. Define a small extraction schema and test Extract on the same files. Compare light versus performance output and cost before enabling production traffic, and watch per-page credit consumption.

## Use Cases

- Extracting invoice or contract fields into structured JSON for downstream agents.
- Splitting a combined PDF packet into individual documents by type.
- Classifying incoming forms and routing them to the right workflow.

## Strengths

- Endpoint coverage goes beyond parsing into extraction, splitting and classification.
- Per-page auto routing lets simple pages use cheaper processing.
- Free credits cover a meaningful pilot on real documents.
- Managed models avoid training and hosting OCR/layout infrastructure.

## Limitations / When NOT to Use

Extend is a proprietary hosted service with no self-hosted deployment documented. Per-page costs escalate quickly with heavier modes: performance parse and extract can be several times the light rates, and split or classify endpoints bill separately. Document accuracy depends on scan quality, language and layout diversity, so every schema needs an evaluation set and error review. Credit pricing and custom Growth/Enterprise contracts require volume forecasting, and sensitive documents must fit the vendor's data handling and retention terms.

## Integration Patterns

- Run a labeled document set through light and performance modes and choose routing thresholds per document type.
- Validate extracted JSON against a schema and send low-confidence results to human review.
- Send only the relevant page segment after Split/Classify to reduce extraction cost.
- Store parse output and model mode per document so later audits can reproduce the result.

## Resources

- [Extend pricing](https://www.extend.ai/pricing)
- [Extend documentation](https://docs.extend.ai)
- [Extend home](https://www.extend.ai)

## Buzz & Reception


Extend launched on Hacker News on 2025-10-09; the thread drew 61 points and 33 comments about turning messy documents into structured data. Pricing and API details come from Extend's official pages, and no hands-on document test was run for this entry.

