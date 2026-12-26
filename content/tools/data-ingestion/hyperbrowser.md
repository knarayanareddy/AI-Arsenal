---
id: hyperbrowser
name: Hyperbrowser
type: tool
job:
  - web-scraping
description: Cloud browsers and sandboxes for AI agents, with sessions, a Web API, managed agents, and credit-based pricing
url: https://www.hyperbrowser.ai/
cost_model: usage-based
pricing_detail: "Free: 5,000 credits; Startup $30/mo for 30,000 credits; Scale $100/mo for 100,000; $0.10 per browser hour, $0.001 per fetched page, $10/GB proxy."
tags:
  - data
  - agents
  - cloud
  - mcp
maturity: beta
stack:
  - python
  - typescript
free_tier: true
free_tier_limits: "5,000 credits on a free account (about 50 browser hours or 5,000 fetched pages), 1 concurrent session, 7-day data retention."
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.hyperbrowser.ai/
github_url: null
alternatives:
  - browserbase
  - browserless
  - steel
integrates_with:
  - playwright
  - puppeteer
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "One credit balance spans browser sessions, web fetch, sandboxes, and managed agents; free concurrency is low and session cleanup is mandatory."
status: active
phase: data-ingestion
audience:
  - prototype
  - production
best_when:
  - "You want browser sessions, stateless page fetch, code sandboxes, and browser agents from one API and credit balance."
  - "Your agent needs a hosted OAuth MCP endpoint or an SDK to connect Playwright over CDP without operating browsers."
avoid_when:
  - "You need self-hosted browser execution; Hyperbrowser is a hosted platform only."
  - "You cannot enforce session cleanup in every error path; docs warn that idle sessions and sandboxes keep billing until stopped."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against hyperbrowser.ai/pricing and docs.hyperbrowser.ai; independent Reviews Now 200-run test (https://review-now.com/ai-browser-agents/hyperbrowser) found mixed first-run reliability (108/200) and session caps. Plans and credit rates checked; no hands-on session test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Hyperbrowser is a hosted platform with four related surfaces: cloud browser sessions, a Web API for fetch/crawl/search/extract, isolated Linux and macOS sandboxes, and managed browser agents. Usage is priced in credits, where 1,000 credits equals one US dollar, and a single free credit pool covers all four products. The docs expose official Node and Python SDKs, a unified `hx` CLI, and OAuth-based MCP endpoints.

## Why It's in the Arsenal

Agent workloads often mix browser control, simple page fetching, and short code tasks. Hyperbrowser lets a team start with one API key and scale across those surfaces instead of adding separate browser and sandbox vendors. Its stateless Web API is a lower-cost path for pages that do not need a full session, while the session API supports Playwright or Puppeteer over CDP.

## Key Features

- Cloud browser sessions with stealth, proxies, live view, profiles, extensions, credential injection, and event logs.
- Web API for fetching pages as Markdown or structured data, batch fetching, crawling, and web search.
- Isolated Linux and macOS sandboxes with volumes, images, terminals, and snapshots.
- Managed cloud browser agents (HyperAgent, Browser Use) and computer-use model routing.
- Python 1.0+ SDK, Node SDK, `hx` CLI, hosted MCP, and REST endpoints.

## Architecture / How It Works

Each product consumes credits at a published rate. A browser session runs a remote Chromium instance that the SDK connects to over CDP; time and proxy data are billed while it runs. The Web API handles one-off requests such as `POST /api/web/fetch`, returning clean Markdown or JSON without leaving a session open. Sandboxes bill vCPU-hours and GiB-hours while the VM runs. Managed agents add per-step charges on top of browser time. Because idle sessions and sandboxes continue to bill, the docs require stop calls in `try`/`finally` blocks.

## Getting Started

Create an API key and choose an SDK or the REST path. For a stateless Markdown fetch:

```bash
export HYPERBROWSER_API_KEY="YOUR_API_KEY"
curl -fsSL -X POST https://api.hyperbrowser.ai/api/web/fetch \
  -H "Content-Type: application/json" \
  -H "x-api-key: $HYPERBROWSER_API_KEY" \
  -d '{"url": "https://news.ycombinator.com", "outputs": {"formats": ["markdown"]}}'
```

For browser control, install `hyperbrowser` and `playwright`, create a session, connect over CDP, and stop the session in a `finally` block.

## Use Cases

1. **Agent web research**: use the stateless fetch or search endpoints for quick page reads, and reserve browser sessions for pages that need login or interaction.
2. **Browser automation testing**: connect Playwright to a cloud session to run a flow without provisioning Chromium in CI.
3. **Code execution alongside browsing**: run short scripts in a sandbox when a task needs Python or macOS/Linux tooling in addition to web access.

## Strengths

- One credit balance maps cleanly across browser time, fetch pages, sandbox compute, and agent steps.
- The Web API provides a cheap path for static retrieval without paying for an idle browser.
- SDKs, CLI, MCP, and REST cover both application code and coding-agent workflows.

## Limitations / When NOT to Use

Hyperbrowser is hosted only, so page data and code run on a vendor platform. The free tier is small: 5,000 credits, one concurrent session, and seven-day retention; sustained browser work needs a paid plan. Session and sandbox billing continues until stopped, which makes cleanup part of correctness, not just hygiene. Managed agents add per-step charges, so a long agent loop can cost more than the browser session itself. Python SDK 1.0 changed request parameter style, so older examples may need migration.

## Integration Patterns

- Default to the Web API for read-only pages; open a browser session only when a task needs cookies, clicks, or waiting on client-side state.
- Wrap session and sandbox lifecycles in helpers that always stop the resource in `finally`, and add a maximum run timeout.
- Track credit consumption per task type and set a budget before enabling managed agents or premium proxies.
- Use the hosted MCP endpoint for coding-agent setup and the SDK for production code that needs explicit error handling.

## Resources

- [Hyperbrowser](https://www.hyperbrowser.ai/)
- [Pricing](https://www.hyperbrowser.ai/pricing)
- [Quickstart](https://www.hyperbrowser.ai/docs/quickstart.md)
- [Documentation](https://docs.hyperbrowser.ai/)

## Buzz & Reception

No independent third-party benchmark was verified in this pass. The official pricing page lists plans and per-unit rates, and the docs describe the SDK, REST, CLI, and MCP surfaces. No live session or fetch was run for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
