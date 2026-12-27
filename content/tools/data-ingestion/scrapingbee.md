---
id: scrapingbee
name: ScrapingBee
type: tool
job:
  - web-scraping
description: Hosted scraping API with proxy rotation and headless-browser rendering billed by API credits
url: https://www.scrapingbee.com/
cost_model: usage-based
pricing_detail: "Plans from $19/mo for 100,000 credits; JS rendering costs 5 credits, premium proxies 10–25; 1,000 free credits without a card."
tags:
  - data
  - retrieval
  - cloud
maturity: production
stack:
  - python
  - polyglot
free_tier: true
free_tier_limits: "1,000 free API credits; no credit card required."
self_hostable: false
open_source: false
source_url: null
docs_url: https://www.scrapingbee.com/documentation/
github_url: null
alternatives:
  - scrapfly
  - zyte
  - bright-data
  - firecrawl-tool
integrates_with:
  - langchain-tool
  - llama-index
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Broad scraping API with published credit costs and a usable free allowance; measure per-site success and proxy spend before production."
status: active
phase: data-ingestion
audience:
  - prototype
  - production
best_when:
  - "You need rendered pages or residential proxies without operating a browser fleet yourself."
  - "Your scraping volume is moderate and predictable enough to compare monthly credit plans against per-request cost."
avoid_when:
  - "Your workload needs a self-hosted browser on private infrastructure; this is a hosted-only API."
  - "You expect every request to cost one credit; JavaScript rendering, premium proxies, and AI extraction consume extra credits."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against scrapingbee.com/pricing and docs; independent ScrapingTest benchmark (https://scrapingtest.com/review/scrapingbee) found joint-best results on 8/20 sites at $2.66 per 1,000 with 19.2s average latency. No hands-on scrape test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

ScrapingBee exposes one HTTP API endpoint that fetches a target URL through its own proxies and optional headless browser. Callers send parameters such as `render_js`, `premium_proxy`, `wait_browser`, and `session_id`, then receive rendered HTML, a screenshot, or extracted data. The service targets teams that want scraping infrastructure without running Chromium and proxy pools themselves.

## Why It's in the Arsenal

A scraping stack usually needs three things at once: IP diversity, a browser for client-rendered pages, and retry logic that handles bot challenges. ScrapingBee packages those behind a request API and publishes a credit cost for each feature, which makes the cost of a scrape visible before the request runs. That is useful for RAG ingestion and price-monitoring jobs where the target pages vary in difficulty.

## Key Features

- HTML API with JavaScript rendering, custom headers, cookies, geotargeting, and `wait_browser` controls.
- Proxy tiers from classic datacenter to premium residential, with a published credit multiplier for each.
- Session support for preserving cookies across related requests.
- AI extraction parameters (`ai_query`, `ai_extract_rules`) alongside deterministic CSS `extract_rules`.
- Official Python client, CLI, remote MCP endpoint, and integrations for LangChain, n8n, Make, and Zapier.

## Architecture / How It Works

ScrapingBee sits between the caller and the target site. The API accepts a query-string or JSON request that names the URL and options; the service picks a proxy pool and browser configuration, loads the page, and returns the selected output. Credits depend on the pipeline used: a classic request costs 1 credit, JavaScript rendering costs 5, premium proxies cost 10 or 25, and AI extraction adds 5. Auto mode (`mode=auto`) tries configurations in order and charges only the successful tier, while `max_cost` caps the attempt ceiling.

## Getting Started

The HTML API takes the target URL as a query parameter and the API key as a bearer token:

```bash
curl "https://app.scrapingbee.com/api/v1?url=YOUR-URL" \
  -H "Authorization: Bearer YOUR-API-KEY"
```

The Python client wraps the same parameters:

```python
from scrapingbee import ScrapingBeeClient
client = ScrapingBeeClient(api_key="YOUR-API-KEY")
response = client.get("https://example.com", params={"render_js": True})
print(response.status_code, response.content)
```

## Use Cases

1. **Retrieval ingestion**: fetch article or documentation pages that need JavaScript rendering, then pass the returned HTML to an HTML-to-Markdown converter before chunking.
2. **Competitive price checks**: schedule requests through a sticky session where the target uses cookies, and cap credit use per URL with `max_cost`.
3. **Rendered page evidence**: request a screenshot plus extracted selectors when an agent needs to verify visual state, not just raw text.

## Strengths

- Cost per feature is explicit in the documentation, including the extra credits for JS rendering, premium proxies, and AI extraction.
- The same account covers deterministic CSS extraction and LLM-based extraction, so a pipeline can start with selectors and add AI extraction only where templates break.
- Python, CLI, MCP, and no-code integration surfaces reduce the glue needed for common ingestion tools.

## Limitations / When NOT to Use

The service is hosted only, so it does not fit regulated workloads that require all page fetches inside a private network. Published credit prices are list prices; a JavaScript-rendered request through a premium residential proxy can cost 25 times a classic request, and successful-looking responses can still contain challenge pages that need validation. Target sites change their defenses, so per-site success rate must be measured rather than assumed from API availability.

## Integration Patterns

- Put a thin scraper adapter around the API so the rest of the ingestion pipeline accepts a normalised `{url, html, status}` record and can switch to Zyte or Firecrawl without changing callers.
- Use `session_id` only when cookies must persist; otherwise keep requests stateless so a failed proxy can be retried on a clean path.
- Validate returned HTML for block pages before sending it to chunkers or embedding models, and log credit consumption per source.
- For agent workflows, expose the API through the remote MCP or a LangChain tool rather than giving the model the raw API key.

## Resources

- [ScrapingBee](https://www.scrapingbee.com/)
- [Pricing and credit costs](https://www.scrapingbee.com/pricing/)
- [API documentation](https://www.scrapingbee.com/documentation/)

## Buzz & Reception

ScrapingTest's independent May 2026 benchmark (20 sites, 15 APIs) found joint-best 100% success on 8 sites, 85.1% mean success (9th of 15), $2.66 per 1,000 requests, and 19.2s average latency (13th of 15); G2 returned 0% and some proxy prices are higher. No hands-on scrape test was run for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
