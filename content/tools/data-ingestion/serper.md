---
id: serper
name: Serper
type: tool
job:
  - web-scraping
description: Fast Google SERP API returning search, news, maps, images and shopping results for agents
url: https://serper.dev
cost_model: usage-based
pricing_detail: 2,500 free queries with no credit card; paid search, image, news, maps, places, video and shopping credits are sold on serper.dev.
tags:
  - rag
  - cloud
  - data
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: New accounts receive 2,500 free queries without a credit card; paid usage is prepaid credit based.
self_hostable: false
open_source: false
source_url: null
docs_url: null
github_url: null
alternatives:
  - exa
  - tavily
  - brave-search-api
  - firecrawl-tool
integrates_with:
  - langchain-tool
  - openai-agents-python
  - litellm
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Useful when an agent needs Google-style SERP data at low cost; dependence on Google results and snippet-only output limit what it can support alone.
status: active
phase: data-ingestion
audience:
  - production
  - prototype
best_when:
  - Your agent needs Google-style search results, news, maps or shopping data without operating proxies or scraping infrastructure.
  - You want a small free query allowance and credit-based pricing for a straightforward search endpoint.
avoid_when:
  - You need an independent search index or guaranteed long-term access to Google results, because Serper is a third-party SERP API whose upstream is Google.
  - You need full page interaction or clean extracted content, since Serper returns search-engine result data rather than browser automation or deep crawling.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against serper.dev and independent XPDay benchmark (20/20 first-try, 1.79s median, $1/1k; https://xpday.org/research/best-serp-api-google-serp-apis-tested, 2026-12-12). 2,500 free queries; Google search, images, news, maps, places, videos, shopping endpoints. No hands-on test.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Serper is a hosted API that returns Google search result data for developers and AI agents. It exposes search, images, news, maps, places, videos and shopping endpoints through a single key. The site advertises fast responses and 2,500 free queries without a credit card.

## Why It's in the Arsenal

Some agent tasks still depend on Google-style results for discovery, local data or shopping. Serper wraps that interface as an API so teams can query it from an agent without building a scraping and proxy stack.

## Key Features

- Search result API with separate verticals for images, news, maps, places, videos and shopping.
- 2,500 free queries for evaluation without a credit card.
- Prepaid credit pricing without infrastructure management.
- JSON responses suitable for tool calls and downstream parsing.
- No browser or proxy setup required in the client.

## Architecture / How It Works

A client sends a query and parameters to Serper's HTTPS API. Serper resolves the query against Google search results through its own infrastructure and returns structured JSON for the requested vertical, including titles, links, snippets and sometimes local or shopping fields. The client handles result selection, page fetching and citation. Credits are deducted per request from a prepaid account.

## Getting Started

Create a Serper account, copy the API key and call the search endpoint with a few representative queries. Test the vertical endpoints your agent needs, then add result parsing and source URLs to the tool schema. Monitor credit usage and add caching if the same queries repeat.

## Use Cases

- Finding current news or web pages for a research agent.
- Local business or maps lookups in an assistant.
- Product and shopping discovery where Google result structure is useful.

## Strengths

- Broad vertical coverage beyond plain web search.
- Fast setup with a free query allowance for testing.
- Structured JSON avoids client-side SERP parsing and proxy maintenance.
- Low per-query cost compared with maintaining a scraping fleet.

## Limitations / When NOT to Use

Serper is a third-party layer over Google results, so it depends on Google's availability, markup and terms; it is not an independent index. The API returns search results and snippets, not full page content or authenticated application state, so a separate extraction step is still needed. Endpoint quality and result fields vary by vertical and region, and paid credit pricing should be checked on the site before volume use. Teams that need strong privacy guarantees, self-hosting or reproducible ranking across time may prefer an independent index or historical search API.

## Integration Patterns

- Wrap Serper as a search tool with result count and vertical parameters fixed in the schema.
- Follow result links with a content-extraction API when the agent needs page text.
- Cache repetitive queries and include query time in cached results to avoid stale answers.
- Fall back to a second search provider when rate limits or empty result sets occur.

## Resources

- [Serper](https://serper.dev)
- [Serper API playground](https://serper.dev/playground)
- [Serper home](https://serper.dev)

## Buzz & Reception


XPDay's December 2026 test of 12 Google SERP APIs found Serper completed 20 of 20 first-try requests with a 1.79s median at $1 per 1,000 searches. Serper's site documents the free tier and endpoints; no hands-on test was run for this entry.

