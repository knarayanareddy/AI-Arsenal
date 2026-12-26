---
id: valyu
name: Valyu
type: tool
job:
  - web-scraping
description: Search and research APIs that return cited passages from the web, papers, filings, and clinical sources
url: https://www.valyu.ai/
cost_model: usage-based
pricing_detail: "Pay as you go at 1,600 credits per $10; plans $29/mo (5,000 credits), $99/mo (18,000), $499/mo (100,000); free monthly credits available."
tags:
  - data
  - retrieval
  - research
  - agents
  - cloud
maturity: beta
stack:
  - python
  - typescript
  - go
  - rust
free_tier: true
free_tier_limits: "2,000 free credits per month with a work email; personal emails get 1,000 to start, then monthly with a card."
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.valyu.ai/
github_url: null
alternatives:
  - exa
  - tavily
  - linkup
  - parallel
integrates_with:
  - langchain-tool
  - llama-index
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Specialist-source search plus a cited DeepResearch API fits knowledge-work agents; credit costs and source coverage need testing on your domain."
status: active
phase: data-ingestion
audience:
  - prototype
  - production
  - research
best_when:
  - "Your agent needs passages from specialist sources such as papers, filings, patents, or clinical trials rather than only open web pages."
  - "You want a single API that offers raw search results, URL content extraction, and a longer cited research task."
avoid_when:
  - "You need a self-hosted search stack with no vendor credits."
  - "You expect every result to come from the open web; specialist sources are gated by credits and availability."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against valyu.ai/pricing and docs.valyu.ai; independent AI Industry Reviews assessment (https://ai-industry-reviews.com/reviews/valyu) confirms the web plus arXiv/PubMed/SEC-filings search positioning. Credit rules and endpoints checked; no live API call."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Valyu is a search and research API for AI applications. It exposes three related capabilities: Search for ranked results with text and source metadata, Contents for extracting clean text or structured fields from URLs, and DeepResearch for longer tasks that return a cited report or files. The docs describe coverage that spans the open web and specialist collections such as papers, filings, clinical trials, patents, and market data.

## Why It's in the Arsenal

General web search APIs are a poor fit for questions that depend on a 10-K section, a clinical trial result, or a patent claim. Valyu routes those queries to specialist collections and returns source-linked passages. The DeepResearch endpoint is also a useful option when handing an agent a multi-step research brief is cheaper and easier than building a custom search-and-read loop.

## Key Features

- Search API with selectable sources, including specialist collections and the open web.
- Contents endpoint for clean page text, summaries, or extracted JSON fields from URLs.
- DeepResearch API with `instant`, `fast`, `standard`, `heavy`, and `max` modes that return cited reports or files.
- Python, TypeScript, Go, and Rust SDKs, a CLI, and a hosted MCP server.
- Integrations for LangChain, LlamaIndex, Vercel AI SDK, and n8n.

## Architecture / How It Works

Search requests go to `api.valyu.ai/v1/search` with a query and optional `included_sources`; the response contains ranked results with metadata and links. DeepResearch is asynchronous for longer modes: the caller submits a brief, keeps a task ID, and collects the finished report and files. Content extraction sits between raw search results and a model prompt, so an application can find URLs first and then pull clean text. Billing uses a credit balance, with each source or task consuming credits at rates listed on the pricing page.

## Getting Started

The docs provide a curl search example and matching Python SDK:

```bash
export VALYU_API_KEY="your-api-key"
curl --fail-with-body https://api.valyu.ai/v1/search \
  -H "x-api-key: $VALYU_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "What are the main capacity constraints for data centers?",
    "search_type": "web",
    "max_num_results": 5
  }'
```

For Python, install `valyu` and construct a `Valyu` client; the quickstart also shows a specialist-source query using `included_sources=["valyu/valyu-pubmed"]`.

## Use Cases

1. **Financial research**: retrieve filing sections and market data, then pass cited passages to a model with source links preserved.
2. **Scientific literature review**: query PubMed or paper sources and extract clean content from the selected URLs.
3. **Agent research handoff**: submit a multi-source brief to DeepResearch when the result needs a cited report or spreadsheet rather than raw search hits.

## Strengths

- Specialist collections cover domains that general search APIs handle poorly.
- The API offers both raw search results for custom reasoning loops and a managed DeepResearch task for finished reports.
- Source links and metadata travel with results, which supports citation checks in downstream answers.

## Limitations / When NOT to Use

Valyu is a hosted, credit-billed service, so queries and URLs leave your infrastructure. The docs' claims about source coverage and research quality are vendor statements; test your domain queries before relying on them. DeepResearch modes can run for minutes to tens of minutes and consume more credits than a single search, so task budgets are necessary. An empty result set is different from a failed request, and applications must handle both. Self-hosting is not offered.

## Integration Patterns

- Use Search for application-controlled loops and DeepResearch when the model should not own the search plan.
- Persist result URLs and metadata alongside generated claims so a reviewer can trace each citation.
- Cap `max_num_results` and credit spend per request, and treat DeepResearch as an async job with polling and failure handling.
- For RAG, run Contents extraction on selected URLs and chunk the returned text rather than embedding raw search snippets.

## Resources

- [Valyu](https://www.valyu.ai/)
- [Pricing](https://www.valyu.ai/pricing)
- [Documentation](https://docs.valyu.ai/)
- [Quickstart](https://docs.valyu.ai/quickstart.md)

## Buzz & Reception

No independent third-party benchmark was verified in this pass. The official pricing page lists credits and plan prices, and the docs describe the Search, Contents, and DeepResearch endpoints. No live API call was made for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
