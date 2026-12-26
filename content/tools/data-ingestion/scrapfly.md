---
id: scrapfly
name: Scrapfly
type: tool
job:
  - web-scraping
description: Scraping API suite with anti-bot bypass, cloud browsers, screenshots, extraction, and a free monthly credit tier
url: https://scrapfly.io/
cost_model: usage-based
pricing_detail: "Free plan: 1,000 credits every month, no card; Discovery $30/mo (200k credits), Pro $100/mo (1M), Startup $250/mo (2.5M), Enterprise $500/mo (5.5M)."
tags:
  - data
  - retrieval
  - agents
  - cloud
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: "1,000 free credits every month, no credit card required; all five APIs are usable on the free plan."
self_hostable: false
open_source: false
source_url: null
docs_url: https://scrapfly.io/docs/
github_url: null
alternatives:
  - scrapingbee
  - zyte
  - bright-data
  - oxylabs
integrates_with:
  - langchain-tool
  - llama-index
  - n8n
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Five related APIs behind one key with a recurring free allowance; evaluate credit-heavy browser and residential-proxy calls against cheaper HTTP scrapes."
status: active
phase: data-ingestion
audience:
  - prototype
  - production
best_when:
  - "You want to test multiple scraping surfaces (scrape, crawl, screenshot, extraction, cloud browser) under one API key."
  - "Your team needs a recurring free credit allowance for prototypes before moving to a paid concurrency tier."
avoid_when:
  - "The workload must run inside your own network with no hosted provider."
  - "You expect a fixed cost per URL; proxy, browser, and CAPTCHA use change the credits consumed per request."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against scrapfly.io/pricing and docs; independent ScrapingTest benchmark (https://scrapingtest.com/review/scrapfly) recorded 93.5% success across 20 domains. Pay-per-request and unblocker features checked; no hands-on scrape test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Scrapfly groups five web-data APIs under one key: a Web Scraping API, Cloud Browser API, Screenshot API, Extraction API, and Crawler API. Requests go to `api.scrapfly.io/scrape` with a target URL and options such as JavaScript rendering and proxy country, and return a JSON envelope containing the scraped content plus configuration metadata. A free plan provides 1,000 credits each month, and paid plans raise concurrency and included credits.

## Why It's in the Arsenal

Many scraping tasks start as a simple page fetch, then grow into a crawl, a screenshot check, or schema extraction. Scrapfly's shared credit system and single key avoid a new vendor integration for each step. The free tier is recurring rather than one-time, which makes it practical to keep a prototype or smoke test running without a purchase.

## Key Features

- Scrape API with JavaScript rendering, anti-bot bypass, residential proxies across 75+ countries, and sessions.
- Cloud Browser API with full CDP access and an MCP server for agent integration.
- Screenshot, Crawler, and AI-powered Extraction APIs on the same credit balance.
- `cost_budget` controls to cap how much an unblocker escalation can spend on one request.
- Official SDKs for Python, TypeScript, Go, Rust, PHP, and Scrapy.

## Architecture / How It Works

A request supplies `url` and `key`; optional flags enable rendering, a proxy pool, JS execution, or extraction. The default response is JSON with the page in `result.content`, the applied configuration in `config`, and feature context in `context`; `proxified_response` returns raw HTML instead. Credits scale with the route used: HTTP datacenter requests are cheapest, while residential proxies, browser rendering, and CAPTCHA solving consume more. Failed scrapes are not charged under the documented protection, but failed extraction is billed because the scrape itself succeeded.

## Getting Started

The minimal call is a GET or POST with URL and key parameters:

```bash
curl -X GET 'https://api.scrapfly.io/scrape?url=https%3A%2F%2Fexample.com&render_js=true&key=YOUR_KEY'
```

The Python SDK and the other language clients wrap the same endpoint. The docs also list a visual API player and an OpenAPI specification.

## Use Cases

1. **Monitored product pages**: scrape a page with rendering and geotargeting, then read `result.content` in an extraction pipeline.
2. **Bulk site capture**: use the Crawler API for link discovery and the Scrape API for pages that need special rendering parameters.
3. **Visual regression checks**: call the Screenshot API for full-page captures when an agent or QA job needs rendered evidence.

## Strengths

- One key and credit pool cover five related data-collection APIs.
- The free tier renews every month and does not require a card, which suits prototypes and low-volume checks.
- Published credit rules and `cost_budget` let callers limit expensive unblocker escalations rather than discovering the cost after a batch.

## Limitations / When NOT to Use

The APIs are hosted, so sensitive URLs and responses pass through a vendor. Credit consumption varies widely by route: a residential-proxy browser request with CAPTCHA solving can cost tens of credits, so per-page cost is workload-specific. The Extraction API is marked beta in the docs, and failed extraction is still billed. Teams needing complete control of the browser process should self-host Playwright or a comparable stack.

## Integration Patterns

- Use the cheapest working configuration per domain: start with HTTP, add JavaScript rendering only for pages whose initial HTML lacks the target content, and reserve residential proxies for sites that reject datacenter traffic.
- Wrap the call in a domain-specific adapter that normalises the JSON envelope and records credits consumed from response context.
- Route agent lookups through the MCP server or a LangChain tool, with a fixed budget per task.
- Validate extracted JSON against a schema before storing it; keep raw HTML for replay when extraction fails.

## Resources

- [Scrapfly](https://scrapfly.io/)
- [Pricing](https://scrapfly.io/pricing)
- [Documentation](https://scrapfly.io/docs/)
- [Scrape API getting started](https://scrapfly.io/docs/scrape-api/getting-started)

## Buzz & Reception

No independent third-party benchmark was verified in this pass. The official pricing page lists the free allowance and plan tiers, and the docs describe the endpoint and five APIs. No live scrape request was made for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
