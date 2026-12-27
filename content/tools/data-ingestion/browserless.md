---
id: browserless
name: Browserless
type: tool
job:
  - web-scraping
description: Cloud and self-hosted browser infrastructure with REST scraping, BrowserQL, and Puppeteer/Playwright WebSocket endpoints
url: https://www.browserless.io/
cost_model: freemium
pricing_detail: "Free plan: 1,000 units/mo; paid plans $25/mo (20k units), $140/mo (180k), $350/mo (500k); overage from $0.002/unit on paid tiers."
tags:
  - data
  - agents
  - cloud
  - self-hosted
  - docker
maturity: production
stack:
  - typescript
  - python
  - polyglot
free_tier: true
free_tier_limits: "Free plan: 1,000 units per month, 8 browser hours, 2 concurrent browsers, 2-minute maximum session, 1-day persisted sessions."
self_hostable: true
open_source: false
source_url: https://github.com/browserless/browserless
docs_url: https://docs.browserless.io/
github_url: https://github.com/browserless/browserless
alternatives:
  - browserbase
  - steel
  - hyperbrowser
integrates_with:
  - playwright
  - puppeteer
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Mature browser infrastructure with REST, BQL, WebSocket, MCP, and Docker self-hosting; the SSPL source licence is a real adoption constraint."
status: active
phase: data-ingestion
audience:
  - prototype
  - production
best_when:
  - "You need a managed pool of Chrome browsers for Playwright, Puppeteer, or REST scraping without running browser containers."
  - "Your team can operate Docker and wants the same browser service self-hosted rather than sending all page data to a vendor."
avoid_when:
  - "Your legal policy requires an OSI-approved open-source licence; the repository is dual-licensed under SSPL or a commercial licence."
  - "Your workload needs long-lived browser sessions on the free plan, which caps sessions at 2 minutes and 2 concurrent browsers."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official browserless.io/pricing, docs.browserless.io and GitHub checked: BrowserQL, REST APIs, MCP server and self-hosting; session caps are 2 min on Free and 15 min on Prototyping. Independent: Tech Stackups benchmark (https://techstackups.com/comparisons/hosted-browser-benchmarks) measured competitive hosted-session connect latency. No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Browserless provides hosted browser infrastructure and a self-hostable Docker distribution. Callers can use one-shot REST endpoints such as `/scrape`, `/screenshot`, `/pdf`, and `/content`; connect existing Puppeteer or Playwright code over WebSocket; or use BrowserQL and the typed BAP SDK. The platform adds managed stealth, CAPTCHA solving, residential proxies, session persistence, and an MCP server for agents.

## Why It's in the Arsenal

Running headless Chrome reliably means managing memory, concurrency, browser crashes, and detection. Browserless turns that into a service with both a hosted cloud and a self-hosted deployment path. It is a useful choice when an ingestion job or agent already speaks Puppeteer/Playwright and needs to offload browser execution without adopting a full agent framework.

## Key Features

- REST APIs for `/scrape`, `/screenshot`, `/pdf`, and `/content` with no browser library required.
- Browsers-as-a-Service WebSocket endpoints for Puppeteer, Playwright, and CDP clients.
- BrowserQL, a GraphQL-like browser automation language, and BAP SDKs for TypeScript and Python.
- Managed stealth, CAPTCHA solving, residential proxying, session replay, and file transfer.
- MCP server, agent integrations, and Docker self-hosting for enterprise deployments.

## Architecture / How It Works

Browserless runs a pool of browser processes in the cloud or inside your container. A REST call creates a short-lived job and returns extracted elements, a screenshot, or a PDF. A WebSocket or CDP connection gives the caller a remote browser that its own Playwright or Puppeteer code controls. BrowserQL and BAP send declarative commands to the same pool, while the MCP server exposes selected operations as tools. Usage is measured in units, with browser time, agent runs, and concurrency capped by plan.

## Getting Started

The REST quickstart needs only an API token and a POST body:

```bash
curl -X POST "https://production-sfo.browserless.io/scrape?token=YOUR_API_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com","elements":[{"selector":"h1"}]}'
```

For self-hosting, the docs include a Docker deployment guide for the `browserless` image. Existing Playwright code can connect to the relevant WebSocket endpoint instead of launching a local browser.

## Use Cases

1. **Serverless scraping**: use the REST `/scrape` endpoint from a function or worker that cannot bundle Chromium.
2. **Rendered PDF or screenshot jobs**: call `/pdf` or `/screenshot` when reports or visual checks need a real browser render.
3. **Existing automation migration**: repoint a Puppeteer or Playwright script at a Browserless WebSocket URL and keep the page logic unchanged.

## Strengths

- Covers both code-driven browser automation and simple one-shot REST extraction.
- Self-hosted Docker deployment provides an exit path from the hosted service.
- Documentation is explicit about production regions, session limits, plan units, and proxy/CAPTCHA options.

## Limitations / When NOT to Use

The source is dual-licensed under the SSPL or a commercial licence, so it is source-available rather than OSI open source; product and legal teams should review SSPL obligations before self-hosting. The free tier is intentionally small at 1,000 units and 2-minute sessions, and paid concurrency and session length are plan-gated. Hosted browser traffic leaves your network, and residential proxies and CAPTCHA handling add usage costs. The platform does not choose extraction logic for you: selectors and page flows still need maintenance.

## Integration Patterns

- Use BaaS WebSocket endpoints for Playwright/Puppeteer scripts, and REST endpoints for simple stateless fetches; keep both behind one internal browser adapter.
- Reuse browser contexts and block images, fonts, and media unless the page needs them, which reduces browser time and unit consumption.
- Cap session duration and concurrency in the client, and validate page state after navigation rather than assuming a 200 response means content loaded.
- For self-hosting, pin the Docker image digest and mirror Browserless configuration through environment variables.

## Resources

- [Browserless](https://www.browserless.io/)
- [Pricing](https://www.browserless.io/pricing)
- [Documentation](https://docs.browserless.io/)
- [REST API quickstart](https://docs.browserless.io/rest-apis/quick-start.md)
- [GitHub repository](https://github.com/browserless/browserless)

## Buzz & Reception

The GitHub repository showed 14,062 stars and a last push on 2026-12-25 when checked through ungh.cc on 2026-12-26. The pricing and docs pages describe the free tier, paid plans, and deployment options. No independent benchmark or hands-on run was verified for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
