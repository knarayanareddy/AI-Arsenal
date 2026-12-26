---
id: oxylabs
name: Oxylabs
type: tool
job:
  - web-scraping
description: Proxy network and Web API that adds live search, page scraping, rendering, and unblocking for AI applications
url: https://oxylabs.io/
cost_model: usage-based
pricing_detail: "Monthly plans and usage-based Web API pricing: Web Unblocker and Agent Browser from $15/mo; Web API search $1 per 1k searches and scrape from $0.50 per 1k results."
tags:
  - data
  - retrieval
  - cloud
maturity: production
stack:
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://developers.oxylabs.io/
github_url: null
alternatives:
  - bright-data
  - zyte
  - scrapingbee
  - scrapfly
integrates_with:
  - langchain-tool
  - llama-index
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Mature proxy and web-access platform with a search-plus-scrape Web API; self-serve pricing is less transparent than smaller rivals."
status: active
phase: data-ingestion
audience:
  - production
  - prototype
best_when:
  - "You need both a large proxy network and managed scraping for different parts of one data pipeline."
  - "Your agent should discover pages with the Web API search endpoint and then read the top results as Markdown or HTML."
avoid_when:
  - "You need a free self-serve tier to evaluate the API before paying; the public pricing page lists paid plans only."
  - "A single lightweight scraper library covers your workload without a proxy account or monthly minimum."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against oxylabs.io/pricing and developers.oxylabs.io; independent ScrapingTest benchmark (https://scrapingtest.com/review/oxylabs) recorded 93.4% success across 20 sites for Web Unblocker. Endpoints and proxy limits checked; no hands-on request test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Oxylabs sells proxy infrastructure and managed web-access products, including a Web API with separate search and scrape endpoints. The search endpoint returns ranked titles, descriptions, and URLs; the scrape endpoint returns a page as Markdown, HTML, or JSON while handling JavaScript rendering and access challenges. The company also offers Web Unblocker, an Agent Browser, a classic Web Scraper API, and a residential and datacenter proxy network that it reports at more than 177 million IPs in 195 countries.

## Why It's in the Arsenal

A RAG or agent pipeline needs two capabilities that are usually separate: finding the right page and reading it reliably. Oxylabs puts `POST /v1/search` and `POST /v1/scrape` behind one bearer key, so a service can run a search-to-scrape loop without stitching two vendors together. Teams that already route their own traffic through Oxylabs proxies can add the Web API under the same vendor relationship.

## Key Features

- Web API search endpoint returning ranked result metadata for a query.
- Scrape endpoint with Markdown, HTML, or structured JSON output and JavaScript rendering.
- Web Unblocker and Agent Browser products for difficult targets and agent-driven browsing.
- Residential, ISP, mobile, and datacenter proxy pools.
- Quick-start guides, SDK/integration docs, MCP server, and agent skills for the Web API.

## Architecture / How It Works

Oxylabs routes each request through its proxy and unblocking infrastructure. The Web API exposes two actions over HTTP at `webapi.oxylabs.io`: `/v1/search` queries the live web and returns result records, while `/v1/scrape` fetches one URL and applies rendering or output transforms. For a search-to-scrape workflow, the caller takes result URLs from the first response and posts them to the scrape endpoint. Proxy products bypass that API layer and give the caller a network endpoint to use with existing HTTP clients.

## Getting Started

Export the Web API key and call the scrape endpoint:

```bash
export OXYLABS_WEB_API_KEY=your_api_key_here
curl https://webapi.oxylabs.io/v1/scrape \
  -H "Authorization: Bearer $OXYLABS_WEB_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"url": "https://example.com", "output": ["markdown"]}'
```

The quickstart also documents `/v1/search` with a `query` and `max_results`, a search-to-scrape Python example, and an MCP server configuration.

## Use Cases

1. **Market and compliance research**: search for current regulatory pages, then scrape the top results as Markdown for a summarisation step.
2. **Price and catalogue monitoring**: use proxies or the scrape endpoint to collect listings across regions, with outputs mapped into a warehouse table.
3. **Agent web access**: attach the hosted Web API MCP server to an MCP client when an assistant needs to search and read pages under one credential.

## Strengths

- Search and scrape live behind one key and one vendor relationship, which simplifies retrieval loops.
- The proxy network is large enough to cover geotargeted collection without assembling multiple providers.
- The Web API quickstart includes a working Python pipeline and an agent integration path, not just endpoint names.

## Limitations / When NOT to Use

The public pricing page lists paid plans and usage rates without a self-serve free allowance, so evaluating the service requires a purchase conversation or trial. Plan minimums start at $15 per month for some products, while Web API pricing is consumption-based and varies by target and feature; budget forecasting needs per-target testing. The platform is hosted, so sensitive pages still leave your network. Proxy network size is a vendor-reported figure and does not guarantee success on any particular site.

## Integration Patterns

- Build a `discover(query) -> urls` and `read(url) -> markdown` adapter over `/v1/search` and `/v1/scrape`, then run validation and chunking in your own code.
- Cap `max_results` and read only the top few URLs; scraping every result multiplies both latency and cost.
- Keep credentials in a secret store and use per-environment API keys for the Web API instance.
- Compare per-target success rate with ScrapingBee or Zyte before selecting a default provider for the whole pipeline.

## Resources

- [Oxylabs](https://oxylabs.io/)
- [Web API pricing](https://oxylabs.io/pricing)
- [Web API quickstart](https://developers.oxylabs.io/get-started/quick-start-web-api.md)
- [Documentation](https://developers.oxylabs.io/)

## Buzz & Reception

No independent third-party benchmark was verified in this pass. The official documentation describes the Web API endpoints, proxy products, and the quickstart pipeline; the pricing page lists plan prices and usage rates. No live request was made for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
