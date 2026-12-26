---
id: steel
name: Steel
type: tool
job:
  - web-scraping
description: Open-source browser API for AI agents with cloud sessions, stealth, proxies, and an Apache-2.0 self-hosted core
url: https://steel.dev/
cost_model: usage-based
pricing_detail: "Launch: $0/mo plus usage with $30 one-time credits and $0.10 per browser hour; Scale: $250/mo plus usage, $100 monthly credits, $0.08 per hour."
tags:
  - data
  - agents
  - cloud
  - self-hosted
  - mcp
maturity: beta
stack:
  - typescript
  - python
free_tier: true
free_tier_limits: "$30 one-time Launch credits, no card; the self-hosted Steel Browser core is free under Apache-2.0."
self_hostable: true
open_source: true
source_url: https://github.com/steel-dev/steel-browser
docs_url: https://docs.steel.dev/
github_url: https://github.com/steel-dev/steel-browser
alternatives:
  - browserbase
  - browserless
  - hyperbrowser
integrates_with:
  - playwright
  - puppeteer
  - openai-agents-python
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Rare open-source browser API that also offers managed cloud capacity; young SDK surface and session accounting need testing before production."
status: active
phase: data-ingestion
audience:
  - prototype
  - production
best_when:
  - "You want browser sessions for agents with an Apache-2.0 self-hosted option and a managed cloud path."
  - "Your agent should control a browser over HTTP commands (navigate, snapshot, click) instead of loading screenshots."
avoid_when:
  - "You need a mature, long-stable API contract; the docs still carry a 0.x CLI and migration notes."
  - "You cannot reliably release sessions in error paths; idle cloud sessions continue to bill until stopped."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against steel.dev/pricing and docs.steel.dev; independent Reviews Now test (https://review-now.com/ai-browser-agents/steel) found 136/200 first-run successes and slow workflow setup. Open-source repo and session limits checked; no hands-on session test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Steel is a browser API aimed at AI agents and applications. It offers managed cloud browser sessions with stealth, residential proxies, CAPTCHA solving, persistent profiles, replays, and observability, plus an Apache-2.0 self-hosted browser core on GitHub. Callers either connect Playwright or Puppeteer over CDP, call a REST scrape endpoint, or drive a session with the Commands API that returns element references from page snapshots.

## Why It's in the Arsenal

Teams that want agent browser automation usually choose between closed cloud APIs and operating Playwright themselves. Steel offers both paths: managed cloud sessions for fast setup and the Steel Browser code for self-hosting. Its Commands API is also a useful middle ground for agents that need structured page snapshots rather than vision models or local browser automation scripts.

## Key Features

- Cloud browser sessions with stealth, residential proxies, CAPTCHA solving, and persistent profiles.
- REST `/v1/scrape` endpoint for simple page capture without a session.
- Commands API with navigate, snapshot, and click actions that operate on snapshot element refs.
- Node and Python SDKs, plus hosted MCP at `https://mcp.steel.dev/mcp`.
- Apache-2.0 self-hosted Steel Browser repository and session replay/observability features.

## Architecture / How It Works

A client creates a session through Steel's API and receives a WebSocket endpoint. For code-driven automation, Playwright or Puppeteer connects over CDP to that endpoint and controls the remote browser as usual. For agent-driven automation, the Commands API accepts a list of actions and returns snapshot refs; the agent sends follow-up actions using the returned `after` token. Session lifecycle is explicit: the caller must release a session when done, and the docs warn not to use the SDK's raw WebSocket property directly.

## Getting Started

The simplest REST fetch uses the scrape endpoint and the API-key header:

```bash
curl -X POST https://api.steel.dev/v1/scrape \
  -H "steel-api-key: YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

To control a browser, install `steel-sdk` and connect Playwright or Puppeteer to the session WebSocket. The docs include a Python snippet that creates a session, opens Hacker News, reads a headline, and releases the session in a `finally` block.

## Use Cases

1. **Agent page reading**: take a snapshot, ask the model to choose an element ref, click it, and re-snapshot to verify the next state.
2. **Cloud scraping with an exit path**: start on managed sessions, then move the same browser workflow to the self-hosted cluster when data controls require it.
3. **Authenticated workflows**: create a persistent profile or session and reuse it for multi-step tasks that need login state.

## Strengths

- Apache-2.0 core with a managed cloud option gives teams a credible path from prototype to self-hosted deployment.
- The Commands API returns compact element refs, which avoids the token cost of screenshot-based browser agents.
- Quickstart snippets exist for REST, Python, Node, MCP, and an agent CLI, so integration paths are easy to compare.

## Limitations / When NOT to Use

The project is young: the CLI is documented as stable from v0.5.0+, and the API surface has migration notes, so pin SDK versions and test upgrades. Cloud sessions bill while they run; forgetting `sessions.release` or `stop` leaves a browser active and costs money. CDP connections require careful URL construction and Playwright context reuse. Self-hosting shifts browser, proxy, and scaling operations onto your team. The managed features such as stealth and residential proxies are vendor-supplied and should be evaluated on target sites.

## Integration Patterns

- Wrap session creation in a try/finally helper that always releases the session, then run browser work inside that scope.
- Use REST scrape for static or simple pages and reserve a full session for tasks that need interaction.
- Drive the Commands API from an agent loop with a step budget; take a fresh snapshot after every DOM-changing action because old refs become stale.
- Keep the API key in an environment variable and use the MCP server with OAuth or a bearer key rather than embedding credentials in prompts.

## Resources

- [Steel](https://steel.dev/)
- [Pricing](https://steel.dev/pricing)
- [Documentation](https://docs.steel.dev/)
- [GitHub repository](https://github.com/steel-dev/steel-browser)

## Buzz & Reception

The GitHub repository showed 8,154 stars, Apache-2.0 licensing, and a last push on 2026-12-22 via ungh.cc on 2026-12-26. The official quickstart documents the REST, SDK, Commands API, and MCP paths. No independent benchmark or hands-on session test was verified for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
