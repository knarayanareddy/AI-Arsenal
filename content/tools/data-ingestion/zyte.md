---
id: zyte
name: Zyte
type: tool
job:
  - web-scraping
description: Scraping API with anti-ban HTTP, headless browsers, automatic extraction, and Scrapy tooling
url: https://www.zyte.com/zyte-api/
cost_model: usage-based
pricing_detail: "Usage-based from $0.06 per 1,000 successful HTTP responses at high-volume commitment; pay-as-you-go $0.13–$1.27 per 1k; $5 free credit for 30 days."
tags:
  - data
  - retrieval
  - cloud
maturity: production
stack:
  - python
  - polyglot
free_tier: true
free_tier_limits: "$5 free credit with a 30-day trial, no credit card required; some API features have separate rates."
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.zyte.com/zyte-api/usage/index.html
github_url: null
alternatives:
  - scrapingbee
  - scrapfly
  - bright-data
  - oxylabs
integrates_with:
  - langchain-tool
  - llama-index
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: recommended
verdict_rationale: "Strong fit for Scrapy and Python teams: one API covers unblocking, browser rendering, and extraction, with a clear trial and published rates."
status: active
phase: data-ingestion
audience:
  - production
  - prototype
best_when:
  - "Your team already uses Scrapy or Python and wants anti-ban fetching without maintaining a proxy pool."
  - "You need browser-rendered HTML, CDP sessions, or automatic extraction from the same API key."
avoid_when:
  - "You need a self-hosted extraction stack with no per-request vendor cost."
  - "Your workload is dominated by large browser sessions; per-session and browser-rendering rates can exceed simple HTTP extraction costs."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against zyte.com/pricing and docs.zyte.com; independent ScrapingTest benchmark (https://scrapingtest.com/review/zyte) recorded 83.0% success across 20 sites and noted LinkedIn/G2 limits. No hands-on request test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Zyte API is a hosted web-scraping API that packages anti-ban fetching, browser rendering, CDP browser automation, automatic extraction, and a search API behind one endpoint. The same company maintains Scrapy and publishes client integrations for Scrapy and Python, so the API slots into an existing crawling codebase rather than replacing it. A single POST to `/v1/extract` selects the response type through request fields such as `httpResponseBody` or browser actions.

## Why It's in the Arsenal

Scrapy teams often have extraction logic but still need proxies, browser rendering, and ban handling. Zyte API offers those as request features instead of a separate infrastructure project, and its pricing is tied to successful responses. The Python and Scrapy integrations mean existing spiders can adopt the API without a rewrite, which is unusually low-friction for a commercial scraping vendor.

## Key Features

- Unblocked HTTP responses and browser-rendered pages through one `/v1/extract` endpoint.
- CDP headless-browser access for Playwright and Puppeteer, plus a proxy mode on port 8011.
- Automatic extraction of structured data, including custom prompts for LLM-assisted fields.
- Search API that returns structured organic search results without building result-page URLs.
- `scrapy-zyte-api` and `python-zyte-api` clients, plus geolocation, sessions, cookies, and screenshots.

## Architecture / How It Works

The caller posts a JSON body describing what it wants from a URL. Zyte selects an IP and unblocking strategy, optionally launches a browser, and returns fields such as the response body, HTML, screenshot, or extracted items. Browser features can run page actions, capture background requests, or expose a CDP endpoint to external automation code. The API returns only the requested artifacts, so billing maps to the features used rather than a fixed crawl plan.

## Getting Started

The documented HTTP call uses basic authentication with the API key as the username:

```bash
curl \
  --user YOUR_ZYTE_API_KEY: \
  --header 'Content-Type: application/json' \
  --data '{"url": "https://toscrape.com", "httpResponseBody": true}' \
  --compressed \
  https://api.zyte.com/v1/extract
```

For Scrapy projects, install `scrapy-zyte-api`; for Python, use `python-zyte-api`. Both wrap the same endpoint.

## Use Cases

1. **Existing Scrapy spider**: route requests through `scrapy-zyte-api` when a site starts blocking the spider, without rewriting parse callbacks.
2. **Document and listing extraction**: request automatic extraction or custom LLM-assisted fields for pages with a consistent structure.
3. **Screenshot and browser evidence**: use browser actions or CDP when a retrieval task needs rendered state, cookies, or a screenshot instead of raw HTML.

## Strengths

- Direct fit with Scrapy and Python means less glue code than generic scraping APIs.
- One credential spans HTTP fetching, browser rendering, CDP, extraction, and search.
- Pricing page exposes pay-as-you-go ranges and volume commitments, making cost comparisons possible before adoption.

## Limitations / When NOT to Use

Zyte API is a hosted paid service; requests leave your infrastructure and per-response pricing varies with the target's blocking and rendering needs. Browser sessions, CDP, and long actions cost more than simple HTTP responses, so workloads with heavy interaction can be expensive. Automatic extraction is a convenience, not a guarantee: schemas still need validation and fallback parsing. Teams that need full control over proxy selection or offline scraping should keep a self-hosted fetcher.

## Integration Patterns

- Configure `scrapy-zyte-api` in Scrapy settings so spiders keep their existing parsers and only the downloader handler moves to the API.
- Choose `httpResponseBody` for static pages first, then enable browser rendering only for URLs where response content is incomplete.
- Store raw responses before extraction so a parser bug can be replayed without paying for the fetch again.
- Feed extracted items through schema validation and deduplication before indexing into a search store.

## Resources

- [Zyte API](https://www.zyte.com/zyte-api/)
- [Pricing](https://www.zyte.com/pricing/)
- [Zyte API usage documentation](https://docs.zyte.com/zyte-api/usage/index.html)
- [Get started](https://docs.zyte.com/zyte-api/get-started.html)

## Buzz & Reception

No independent third-party benchmark was verified in this pass. The official pricing page states the free trial and rate ranges, and the documentation describes the request fields and client libraries. No live request was made for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
