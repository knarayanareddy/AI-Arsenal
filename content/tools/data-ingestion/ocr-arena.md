---
id: ocr-arena
name: OCR Arena
type: tool
job:
  - evaluation
  - web-scraping
description: "Free browser and MCP harness for comparing OCR and document-parsing models on your own documents with an LLM judge"
url: "https://www.ocrarena.ai/"
cost_model: freemium
pricing_detail: "Free tool; you pay each model provider directly with your own API keys; Extend models include a few free runs."
tags:
  - data
  - evaluation
  - mcp
  - benchmark
  - new-arrival
maturity: beta
stack:
  - typescript
free_tier: true
free_tier_limits: "Samples need no key; own documents require provider keys (GLM-OCR and Chandra OCR 2 need a key); Extend models get a few free runs."
self_hostable: false
open_source: false
source_url: null
docs_url: "https://www.ocrarena.ai/docs/mcp"
github_url: null
alternatives: []
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Free OCR comparison harness with 16 models, a local MCP runner, and bring-your-own-key privacy, though it is not a production parsing API."
status: active
phase: data-ingestion
audience:
  - prototype
  - production
best_when:
  - "You need to choose an OCR or document-parsing model for your own forms, invoices, or scans before committing to a vendor."
  - "You want to run evaluations from a coding agent over local files, with provider keys kept on the client and no upload limit."
avoid_when:
  - "You need a hosted parsing API with uptime, retention, and support commitments; OCR Arena is an evaluation front end, not an OCR service."
  - "You cannot supply provider API keys; sample documents work without keys, but your own files need a key for each model you test."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: ocrarena.ai home and FAQ, /docs/mcp page, HN item 50955089 (8 points, 2 comments, 2026-12-18). Model list and free-run terms are as shown on the site; no hands-on eval or independent review."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=50955089"
    date: "2026-12-18"
    description: "Show HN launch for OCR Arena; 8 points and 2 comments on 2026-12-18."
---

## Overview

OCR Arena is a free comparison tool from Extend for testing OCR and document-parsing models on the user's own documents. It offers a browser side-by-side view, a playground that runs up to six models on up to twenty documents with a judge, and a local MCP server that lets a coding agent run the same evaluations over a folder. It launched on Hacker News on 2026-12-18 and lists 16 proprietary and open-weight models.

## Why It's in the Arsenal

Parser quality depends heavily on document layout, language, and scan quality, so a vendor's aggregate benchmark rarely predicts performance on a specific invoice or form. OCR Arena makes the selection step concrete: the same page goes to each model with either the maker's documented settings or a shared prompt, and the outputs can be graded against an answer key or judged blind. It belongs before a parser purchase or adoption decision, not in the production parsing path.

## Key Features

- Side-by-side comparison of two models on one document, with no account required.
- Custom evaluations of up to six models on up to twenty documents, graded by an LLM judge.
- A local MCP server installed with `npx -y ocr-arena-mcp` for agent-driven tests over local folders.
- Models including Extend, Gemini, OpenAI, Anthropic, Mistral OCR, Reducto, LlamaParse, LandingAI, PaddleOCR-VL, MinerU, GLM-OCR, Chandra OCR, and NVIDIA Nemotron Parse.
- An answer-key mode that deducts points for transcription errors, plus a blind comparison that hides model names.
- Exportable zip containing the report, outputs with bounding boxes, answers, grades, and LLM traces.

## Architecture / How It Works

OCR Arena is a client-side evaluation harness rather than a hosted parser. In the browser, API keys live only in the open tab and are sent directly to each provider or through a pass-through relay for providers that block browser requests. The MCP server runs locally on the user's machine with the user's keys, submits documents to the selected providers, and writes results to a local dashboard and report archive. The grading layer either compares answers with a known answer key or presents outputs to a judge with model names removed. Each model receives the same input and settings for a given comparison, which makes the result a test of that document set rather than a general ranking.

## Getting Started

Open [OCR Arena](https://www.ocrarena.ai/) to try the saved sample documents, or add the MCP server to a coding agent:

```bash
claude mcp add ocr-arena -- npx -y ocr-arena-mcp
```

The [MCP guide](https://www.ocrarena.ai/docs/mcp) covers setup for other clients. To run your own files, add a provider API key in the browser or local MCP environment; the provider bills you directly. Sample and industry-preset documents have saved outputs and need no key, although GLM-OCR and Chandra OCR 2 need a key even for those.

## Use Cases

1. **Parser shortlist**: run a sample of invoices, bank statements, or forms through several OCR models before choosing a vendor.
2. **Regression check**: re-run a fixed document set when a parser changes model version or when a new document type appears.
3. **Agent-driven benchmarking**: point a coding agent at a local folder and ask it to compare models, with the report and traces saved for review.

## Strengths

The tool charges no fee and keeps provider keys on the client, which lowers the barrier to testing several vendors. Comparing all models on the same document removes the most common source of misleading demos. The MCP server can handle local folders without upload limits and resumes after interruptions, and the export includes per-page outputs, bounding boxes, and traces rather than only an aggregate score. The answer-key versus blind-judge split also makes the grading method visible.

## Limitations / When NOT to Use

OCR Arena is not a production OCR API: there is no uptime commitment or document-retention contract for a parsing service, and the user chooses and pays each provider. The browser playground caps a custom evaluation at six models and twenty documents, and MCP runs use local resources and provider rate limits. LLM judges can be biased by output length or style, so an answer key gives stronger evidence than a blind pairwise pick. The model list is a snapshot from 2026-12-28 and will change. The site is operated by Extend, which also sells document AI services, and no independent study of OCR Arena's own judging accuracy was found.

## Integration Patterns

- Use the side-by-side view to screen candidates, then run an answer-key evaluation on a representative document set before signing a vendor contract.
- Call the MCP server from an evaluation workflow and store the exported zip with the dataset version, model settings, and judge prompt.
- Keep the winning provider's production integration separate from OCR Arena; measure production error rates on your own review queue rather than assuming evaluation scores hold.
- Include scans, photos, tables, and at least one document where the correct answer is empty or unreadable, so models are tested on abstention and layout failure.

## Resources

- [OCR Arena](https://www.ocrarena.ai/)
- [OCR Arena MCP documentation](https://www.ocrarena.ai/docs/mcp)
- [Show HN thread](https://news.ycombinator.com/item?id=50955089)

## Buzz & Reception

OCR Arena launched as a Show HN post on 2026-12-18 with 8 points and 2 comments. The site listed 16 models and a free comparison model on 2026-12-28. No independent review of its judge accuracy or vendor-neutral benchmark was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
