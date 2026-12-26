---
id: linkup
name: Linkup
type: tool
job:
  - web-scraping
description: Web search API for AI with a Rewind index for searching and fetching pages as they were in the past
url: https://www.linkup.so
cost_model: usage-based
pricing_detail: 4,000 free queries; pay-as-you-go $1 per 1,000 queries for search, fetch and Rewind; custom or on-premises deployment $0.25 per 1,000 queries.
tags:
  - rag
  - data
  - cloud
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: New users can run 4,000 queries for free; beyond that, pay-as-you-go is billed at $1 per 1,000 queries.
self_hostable: true
open_source: false
source_url: null
docs_url: https://docs.linkup.so
github_url: null
alternatives:
  - exa
  - tavily
  - jina-reader
  - octen
integrates_with:
  - openai-agents-python
  - langchain-tool
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Distinctive historical Rewind index and simple per-query pricing; on-prem is a custom enterprise deployment rather than self-serve.
status: active
phase: data-ingestion
audience:
  - production
  - prototype
best_when:
  - Your agent needs current web search plus the ability to search or fetch pages as they appeared on a past date.
  - You want simple per-1,000-query pricing with a free trial allowance and an on-prem path for high-volume training or evaluation runs.
avoid_when:
  - You need deep crawling and structured extraction across an entire site, because Linkup is a search and fetch API rather than a browser automation or scraping platform.
  - You need a free self-hosted deployment, since on-premises delivery is a custom $0.25 CPM arrangement.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against linkup.so/pricing/docs and independent Openbenchmarks test (Linkup Standard F1 36.7; https://openbenchmarks.com/web-search/best-web-search-api-for-ai-agents-for-deep-research, 2026). 4,000 free queries; $1 CPM pay-as-you-go; Rewind asOf search over ten years. No query test.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Linkup is a web search API built for AI applications. Its main differentiation is Rewind, a historical index that lets a caller search or fetch the web as it was on a chosen day in the past ten years. Pricing is simple per-1,000-query billing with a free allowance and a custom on-premises option.

## Why It's in the Arsenal

Most search APIs only see the live web, which makes temporal questions and reproducibility difficult for agents. Linkup's Rewind endpoints provide an as-of date for search and fetch, useful for claims verification, historical research and evaluation sets that should not drift.

## Key Features

- Web search API for AI agents and applications.
- Rewind search and fetch with an `asOf` date across the past ten years.
- 4,000 free queries for evaluation.
- Uniform $1 per 1,000 queries pay-as-you-go pricing.
- Custom/on-premises deployment at $0.25 per 1,000 queries for high-volume runs.

## Architecture / How It Works

A request sends a query or target URL plus an API key; Rewind requests also include an `asOf` date. Linkup resolves the query against its search or archived web index, extracts relevant results or page content and returns them to the caller. The same API shape covers live search and historical Rewind, which keeps client code simple. On-premises deployments move the service inside the customer's environment for training and evaluation workloads.

## Getting Started

Create a Linkup API key and run a few live queries through the docs or SDK to check result quality. Then test `/rewind/search` or `/rewind/fetch` with an `asOf` date on a known page to confirm historical coverage in your domain. Track query volume against the 4,000 free allowance before moving to paid deployment.

## Use Cases

- Verifying when a company changed a claim or pricing page by fetching the historical version.
- Building reproducible research or evaluation sets tied to a specific past date.
- An agent that answers temporal questions with sources from the appropriate time period.

## Strengths

- The Rewind index addresses temporal retrieval that most search APIs do not offer.
- Pricing is simple and transparent at $1 per 1,000 queries.
- A 4,000-query free allowance supports a real quality evaluation before commitment.
- On-premises option lowers per-query cost for large training or evaluation workloads.

## Limitations / When NOT to Use

Historical results are only as complete as the archived index, so coverage varies by site and date and should be tested before relying on it for critical claims. Linkup is a search and fetch API, not a full browser automation suite or bulk crawling platform, and it is proprietary with hosted or custom deployment only. The on-premises price is a custom arrangement, not a self-serve download. High query volume requires cost planning, and result quality depends on query formulation just like any search API.

## Integration Patterns

- Use live search for current answers and Rewind only for temporal or reproducibility-sensitive queries.
- Store the `asOf` date and returned URLs beside generated claims so citations can be rechecked.
- Build a fixed query benchmark and compare live versus Rewind coverage before routing production traffic.
- Negotiate custom on-premises deployment when evaluation workloads exceed the per-query hosted price.

## Resources

- [Linkup pricing](https://www.linkup.so/pricing)
- [Linkup documentation](https://docs.linkup.so)
- [Linkup home](https://www.linkup.so)

## Buzz & Reception


Openbenchmarks' 2026 comparison scored Linkup Standard at 36.7 F1 on its agent web-search benchmark, placing it above several larger rivals. Linkup's pricing and docs remain the source for free-query, CPM and Rewind details; no hands-on query test was run for this entry.

