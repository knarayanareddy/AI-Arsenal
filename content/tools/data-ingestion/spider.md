---
id: spider
name: Spider
type: tool
job:
  - web-scraping
description: Low-cost crawling and search API for LLMs with scrape, crawl, links, transform, and deep-research endpoints
url: https://spider.cloud/
cost_model: usage-based
pricing_detail: "Pay-as-you-go: $1/GB plus $0.0001 per request-minute, top-ups from $5; Unlimited from $50/mo for 2 concurrent HTTP requests, from $450/mo for 25."
tags:
  - data
  - retrieval
  - cloud
maturity: beta
stack:
  - polyglot
free_tier: true
free_tier_limits: "Keyless /scrape endpoint is rate-limited for free with `Authorization: Bearer free`; paid use starts with a $5 top-up."
self_hostable: false
open_source: false
source_url: null
docs_url: https://spider.cloud/docs
github_url: null
alternatives:
  - firecrawl-tool
  - crawl4ai-tool
  - jina-reader
  - exa
integrates_with:
  - langchain-tool
  - llama-index
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Unusually cheap crawl and search endpoints with markdown output; young product, and complex targets may need the paid browser tier."
status: active
phase: data-ingestion
audience:
  - prototype
  - production
best_when:
  - "You need page scraping, crawling, link discovery, and search results in one affordable API for an LLM corpus."
  - "You want to test the API without an account through the keyless, rate-limited /scrape endpoint."
avoid_when:
  - "You need to automate social networks or logged-in multi-account workflows; the pricing page lists those as unsupported."
  - "You need a vendor with a long enterprise track record or self-hosted core; Spider is a hosted service with pay-as-you-go and unlimited plans."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against spider.cloud/pricing and docs; independent scrapingbench 40-task test (https://www.scrapingbench.com/blog/best-web-scraping-apis) measured 37/40 successful scrape tasks at 0.88 cents each. Endpoints and pricing checked; no live crawl test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Spider is a hosted web-data API aimed at LLM applications. Its endpoints cover single-page `/scrape`, site `/crawl`, link discovery `/links`, search `/search`, HTML `/transform`, plus deep research and a browser endpoint. Output can be HTML, Markdown, text, or structured JSON, and billing combines bandwidth with request execution time rather than charging a flat rate per page.

## Why It's in the Arsenal

Crawling and search for RAG can become expensive once a pipeline scales beyond prototypes. Spider separates bandwidth from compute time and publishes small per-page examples, which makes it a low-cost option for broad crawl and search workloads. It also offers a keyless `/scrape` path for quick evaluation, uncommon among commercial scraping APIs.

## Key Features

- `/scrape` for one page as HTML, Markdown, text, or JSON, with HTTP, Smart, and Chrome modes.
- `/crawl`, `/links`, `/search`, and `/transform` endpoints for discovery and corpus building.
- Smart mode that starts with HTTP and falls back to a browser when the page needs JavaScript.
- Built-in proxy rotation, native browser, and retries on every request.
- Pay-as-you-go top-ups and an Unlimited plan priced by concurrent requests.

## Architecture / How It Works

Requests go to `api.spider.cloud` with a bearer key. Each request chooses a mode: HTTP for static content, Smart for automatic browser fallback, or Chrome for full rendering. Pricing has two components: bandwidth on pre-transformation content from $1 per GB, and execution time at $0.0001 per minute, capped per request. The Unlimited plan changes the cost model to a flat monthly price for a chosen number of concurrent requests; a request counts as one in HTTP mode and two in browser mode.

## Getting Started

The documented curl call posts a URL to the scrape endpoint:

```bash
curl https://api.spider.cloud/scrape \
  -H "Authorization: Bearer $SPIDER_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url": "https://example.com"}'
```

Without a key, the docs describe keyless `/scrape` access using `Authorization: Bearer free` with rate limiting. For heavier workloads, top up an account or choose an Unlimited concurrency tier.

## Use Cases

1. **Search-grounded RAG**: call `/search` for ranked results, then fetch chosen pages through `/scrape` as Markdown for chunking.
2. **Documentation mirroring**: use `/crawl` with Markdown output to collect a site's reference pages into a local corpus.
3. **Quick page checks**: use the keyless `/scrape` endpoint in prototypes before committing to a paid plan.

## Strengths

- Separating bandwidth from request time can make large crawls cheaper than flat per-page pricing.
- Smart mode avoids paying for a browser when static HTTP is enough, while still offering a Chrome mode for harder pages.
- Multiple output formats and endpoints cover discovery, extraction, and research without separate vendors.

## Limitations / When NOT to Use

Spider is a hosted service with limited public details about enterprise guarantees; teams that need an SLA, private deployment, or a long support history should validate those terms directly. Complex targets may require browser mode, which doubles the request count in Unlimited plans and increases time-based charges. The pricing page explicitly excludes social-media automation (LinkedIn, Facebook) and multi-account use from the Unlimited plan. The API is younger than established scraping vendors, so per-site reliability needs testing.

## Integration Patterns

- Start with Smart mode and inspect whether the returned content is complete before switching a URL pattern to Chrome mode.
- Split jobs into search discovery and page scraping, caching downloaded pages so failed extraction does not re-trigger billed fetches.
- Use a queue with concurrency limits set below your plan's request limit to avoid rate-limit responses from the API, and validate the returned dataset before indexing.
- Convert returned Markdown through a boilerplate filter and chunker, and validate that the page body rather than navigation is present.

## Resources

- [Spider](https://spider.cloud/)
- [Pricing](https://spider.cloud/pricing)
- [Documentation](https://spider.cloud/docs)

## Buzz & Reception

Independent benchmark: [scrapingbench](https://www.scrapingbench.com/blog/best-web-scraping-apis) measured Spider at 37 of 40 scrape tasks at 0.88 cents per finished task. The official pricing page lists the pay-as-you-go and Unlimited rates, and the docs show the scrape endpoint and output formats. No live API request was made for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
