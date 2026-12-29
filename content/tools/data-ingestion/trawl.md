---
id: trawl
name: TRAWL
type: tool
job:
  - web-scraping
description: "Self-hosted web scraping engine for apps and agents, with challenge handling, MCP tools, a TypeScript SDK, and Docker deployment"
url: "https://trawltools.com/"
cost_model: open-source
pricing_detail: "AGPL-3.0 self-hosted; optional residential proxies and 2Captcha fallback are billed separately by their providers."
tags:
  - data
  - mcp
  - self-hosted
  - docker
  - experimental
maturity: beta
stack:
  - typescript
free_tier: true
free_tier_limits: "Open-source and self-hosted; no hosted free tier; optional proxies, browser pools, and external CAPTCHA solvers add third-party cost."
self_hostable: true
open_source: true
source_url: "https://github.com/germondai/trawl"
docs_url: "https://docs.trawltools.com/"
github_url: "https://github.com/germondai/trawl"
alternatives:
  - firecrawl-tool
  - crawl4ai-tool
  - browserbase
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Strong self-hosted scraping engine with a documented tiered fetch path and MCP, but challenge-solving coverage is site-specific and AGPL terms need review."
status: active
phase: data-ingestion
audience:
  - production
  - prototype
best_when:
  - "You want a scraping API and MCP server on your own infrastructure, with HTTP-first fetching and a local fallback for supported Cloudflare or proof-of-work walls."
  - "You need reusable clearance or isolated browser sessions for multi-step scraping instead of a hosted per-request API."
avoid_when:
  - "You cannot accept AGPL-3.0 obligations or operate the browser pool, Redis, and optional proxy or solver dependencies."
  - "Your targets need CAPTCHA or challenge flows outside the documented support matrix, or your legal review forbids bypassing them."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: trawltools.com, docs.trawltools.com, GitHub README/LICENSE (AGPL-3.0), ungh metadata (1,418 stars; v2.0.0 on 2026-12-08, v2.0.1 on 2026-12-16), HN item 51013633. No Docker run or challenge test."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=51013633"
    date: "2026-12-22"
    description: "Show HN launch for TRAWL; 27 points and 16 comments on 2026-12-22."
---

## Overview

TRAWL is a self-hosted web scraping engine from developer Germondai for applications and AI agents. It provides a native API, MCP tools, a TypeScript client, a FlareSolverr-compatible endpoint, Docker images, and desktop or Android apps. The 2.0 release line landed on 2026-12-08 and 2026-12-16, and a Show HN thread on 2026-12-22 drew 27 points and 16 comments.

## Why It's in the Arsenal

Teams that scrape challenge-protected pages often choose between a hosted API and a fragile pile of browser scripts. TRAWL packages a tiered fetch path, session reuse, and an MCP interface into a self-hosted service. It is not a search engine or a general browser automation framework; it is a focused HTTP-to-browser fallback stack for retrieving known URLs.

## Key Features

- Tiered fetching: HTTP first, local proof-of-work solving for supported ALTCHA and Friendly Captcha v1 walls, cached browser clearance, a fresh Camoufox solve, and optional residential proxies.
- Challenge coverage that includes Cloudflare, Anubis, NCBI proof of work, Akamai, Imperva, DDoS-Guard, Kasada, and supported AWS WAF and DataDome flows.
- MCP tools `read`, `scrape`, `extract`, `screenshot`, `inspect`, and the `scrape_url` alias, served over Streamable HTTP.
- Isolated browser sessions with cookies and storage, plus a forward proxy and a FlareSolverr-compatible `/v1` endpoint.
- Local metrics dashboard, Redis or in-memory clearance cache, and Docker images for modern and baseline CPUs.

## Architecture / How It Works

TRAWL is organised as a Bun and Elysia API with separate browser, tier, and type packages. An incoming scrape enters tier routing: the engine tries an HTTP transport, may solve a supported proof-of-work challenge locally, and reuses a verified clearance when the site accepts it. If the page needs a real browser, the engine draws from a Camoufox browser pool; named sessions keep cookies and browser storage isolated, while shared clearance reuse needs no named session. Requests can take the native `/scrape` route, the FlareSolverr-compatible `/v1` route, or the `/mcp` route. The optional forward proxy on port 8192 forwards ordinary traffic and escalates challenge responses through the same tiers. The README documents coverage limits for each challenge rather than claiming universal bypass.

## Getting Started

The README publishes a Docker quick start for v2.0.1 with one browser, in-memory clearance caching, MCP, and dashboard history:

```bash
docker run -d --name trawl \
  -p 127.0.0.1:8191:8191 \
  --shm-size=1gb \
  -e SESSION_CACHE_DRIVER=memory \
  -e BROWSER_POOL_SIZE=1 \
  -e MCP_ENABLED=true \
  -e METRICS_DASHBOARD_ENABLED=true \
  -v trawl_metrics:/data/metrics \
  ghcr.io/germondai/trawl:2.0.1
curl http://localhost:8191/health
```

Point an MCP client at `http://localhost:8191/mcp`, or install `@trawltools/client@1.0.0` for TypeScript. Deployment guides cover Redis, Docker Compose, and headless setups.

## Use Cases

1. **Agent page retrieval**: give an agent an MCP tool that reads or extracts a known URL when a plain HTTP client is blocked by a challenge page.
2. **Session-based workflows**: keep a login or browser state across several scrape calls with `sessionId` while other requests use shared clearance.
3. **Replacing a FlareSolverr adapter**: point Prowlarr, Jackett, or a compatible client at TRAWL's `/v1` endpoint on a shared Docker network.

## Strengths

The HTTP-first tier avoids launching a browser for every request, and clearance reuse can make repeat fetches faster when a site accepts the saved session. The MCP server and TypeScript SDK reduce integration work for agent and application teams. The project publishes a detailed challenge matrix, a local dashboard, and both modern and baseline Docker images, which is more operational detail than many scraping libraries provide.

## Limitations / When NOT to Use

TRAWL is AGPL-3.0, so teams should review network-service obligations before embedding it in a product. Challenge support is specific: some flows need a headful browser pool, a configured vision model, or a paid 2Captcha fallback, and passive reCAPTCHA v3 widgets are not treated as blocking. Bypassing access controls can violate site terms or law; that review stays with the operator. The engine needs a browser pool, adequate shared memory, and possibly Redis, so it is heavier than an HTTP-only crawler. It loads known URLs and does not provide web search. No independent benchmark or security audit was found, and the published performance figures are project-run.

## Integration Patterns

- Put TRAWL behind an internal gateway and give agents only the MCP tools they need, rather than exposing the dashboard or forward proxy.
- Use `sessionId` for logged-in or multi-step browsing and the shared clearance cache for public pages; keep credentials out of shared sessions.
- Keep a fallback to your own HTTP client for simple pages, and alert on unexpected tier escalation so browser and proxy usage do not grow silently.
- For legal review, record target domains, challenge types, and the applicable terms next to the deployment configuration.

## Resources

- [TRAWL website](https://trawltools.com/)
- [TRAWL documentation](https://docs.trawltools.com/)
- [TRAWL GitHub repository](https://github.com/germondai/trawl)

## Buzz & Reception

TRAWL's Show HN post on 2026-12-22 recorded 27 points and 16 comments. The repository had 1,418 stars on 2026-12-28, and releases v2.0.0 and v2.0.1 were published on 2026-12-08 and 2026-12-16. The project publishes its own performance measurements; no independent comparison was identified.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
