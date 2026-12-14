---
id: xquik
name: Xquik
type: tool
job:
  - web-scraping
description: Hosted REST API, MCP server and SDKs for searching X posts, replies, profiles and followers, billed per result with webhooks for account monitors
url: https://xquik.com
cost_model: usage-based
pricing_detail: 'Credit-based pricing: $10 top-up (66,666 credits, no expiry) or monthly plans at $20 / $99 / $199 (140k / 770k / 1.67M credits); public reads cost USD 0.00015 per result and empty or failed reads are free'
tags:
  - data
  - mcp
  - monitoring
  - tool-use
maturity: production
stack:
  - typescript
free_tier: false
self_hostable: false
open_source: false
source_url: https://github.com/Xquik-dev/x-twitter-scraper
docs_url: https://docs.xquik.com
github_url: https://github.com/Xquik-dev/x-twitter-scraper
alternatives:
  - exa
  - firecrawl-tool
  - jina-reader
integrates_with:
  - n8n
added_date: '2026-12-13'
last_reviewed: '2026-12-13'
added_by: maintainer
reviewed_by: ai-assisted
phase: data-ingestion
audience:
  - prototype
  - production
best_when:
  - An agent needs X (Twitter) data — posts, replies, profiles, followers, lists, communities or Spaces — through one MCP endpoint instead of a browser automation stack, because public reads need no connected X account and cost per result
  - 'You run monitors and want the vendor to filter first and charge only for matches: empty or failed reads are free, and signed webhooks deliver new posts rather than a polling loop on your side'
  - You need the same data from several runtimes, because REST, an MCP server at a single URL, and TypeScript, Python, Go, C#, Kotlin SDKs plus n8n and Prefect integrations all expose the same API
avoid_when:
  - Your use of automated X access must comply with X Corp's terms of service or enterprise data agreements, because this is an unofficial scraper and X's rules restrict automated collection — violations can cost you the accounts it acts with
  - You are handling credentials for write actions, since posting and private reads require connecting your X account to a hosted third party
  - You need a crawler you control or data residency guarantees, because every request leaves your process for a hosted service with no self-hostable deployment
version_tracked: null
enrichment_status: reviewed
enrichment_notes: 'Vendor submission (issue #113) independently verified 2026-12-13: site, docs, MCP endpoint and pricing pages reachable; Xquik-dev/x-twitter-scraper on GitHub (235 stars, pushed 2026-12-12). Vendor overview was NOT copied into this entry per editorial rules; the vendor superlative marketing claim (fastest and cheapest) was not adopted. ToS exposure and credential custody are our own risk notes.'
verdict: use-with-caution
verdict_rationale: A well-documented X data API with an honest filter-then-bill pricing model, but unofficial access to X and write actions that hand your account to a hosted third party demand caution
status: active
---

## Overview

Xquik is a hosted service that exposes X (Twitter) data — posts, replies, profiles, followers, timelines, lists, communities and Spaces — through a REST API, a streamable-HTTP MCP server at a single URL, and SDKs in TypeScript, Python, Go, C# and Kotlin, with companion integrations for n8n, Prefect, OpenClaw and Hermes. Public reads need no connected X account; writes and private reads (DMs, bookmarks, home timeline) require one. Billing is credit-based: public reads cost USD 0.00015 per result and empty or failed reads are free, so a filtered query only pays for what matched. The MCP endpoint speaks OAuth 2.1 or an API key, defaults to Code Mode, and also serves stateless 2025-era clients. Signed webhooks push new posts to your service instead of a polling loop, and account management lets one key cover unlimited X accounts.

## Why It's in the Arsenal

Fetching X content inside an agent usually means browser automation: fragile selectors, rate limits, and a scraper that breaks when the page changes. Xquik replaces that with a documented API whose MCP server is one URL in a client config — the same shape as Exa's hosted endpoint, but specialised to one platform rather than general web search. Against `exa`, which searches and fetches arbitrary pages, Xquik knows the structure of posts, threads and follower graphs and returns them as objects; against `firecrawl-tool`, which turns whole sites into markdown for crawling, Xquik is not a crawler at all but a social-data API; against `jina-reader`, which converts a URL you already have into readable text, Xquik can find the posts in the first place. The pricing model is the other reason to look: charging only for matched results makes monitoring queries — the "tell me when this account posts" shape — cost predictable instead of paying per attempt.

## Key Features

- One MCP endpoint (`https://xquik.com/mcp`) with OAuth 2.1 or API-key auth serves Claude, ChatGPT, Cursor and any streamable-HTTP client; Code Mode is the default, with a native one-tool-per-operation mode available.
- Public reads — tweets, replies, profiles, followers, timelines, communities, lists, Spaces — require no connected X account; every write and private read requires one.
- Filter-then-bill pricing: USD 0.00015 per public result, empty or failed reads free, credits from a $10 no-expiry top-up or $20 / $99 / $199 monthly plans.
- Signed webhooks and account monitors deliver new posts to your endpoint, with per-second monitoring claimed for high-frequency accounts; account management covers unlimited X accounts per key.
- The same API is reachable from REST, SDKs (TypeScript, Python, Go, C#, Kotlin) and workflow tools (n8n nodes, Prefect tasks), so the integration point can move without changing the data model.

## Architecture / How It Works

A client connects to the streamable-HTTP endpoint and authenticates with OAuth 2.1 discovery or a bearer API key from the dashboard; the server answers `initialize` and `tools/list` without a credential so clients can discover the tool surface before sign-in, and every `tools/call` afterwards is challenged with `WWW-Authenticate` until a credential arrives. Code Mode — the default — lets the model compose against the REST surface through a smaller tool set, while native mode exposes one tool per OpenAPI operation for clients that prefer explicit calls. Queries are executed server-side against X: public reads are resolved without your account, authenticated reads and writes use the connected account you registered, and the vendor's infrastructure is the only party that touches X on your behalf. Monitors run on the vendor's side and push signed webhooks to your URL; a separate docs MCP server at the same host serves documentation search. Because the service is hosted, every request carries your query — and, for writes, your account credentials — through the vendor.

## Getting Started

Add the endpoint to any MCP client, then sign in when the app asks:

```bash
codex mcp add xquik --url https://xquik.com/mcp
```

```json
{
  "mcpServers": {
    "xquik": { "type": "streamable-http", "url": "https://xquik.com/mcp" }
  }
}
```

For clients without OAuth, create an API key in the dashboard and send it as `Authorization: Bearer $XQUIK_API_KEY`. REST users start at the quickstart in the docs; workflow users can install the published n8n node or Prefect tasks. Budget check first: credits are visible in the dashboard and public reads bill per matched result.

## Use Cases

1. **Agent research that includes X**: a research agent pulls posts, threads and reply context on a topic as structured data instead of screenshots or browser automation.
2. **Filtered monitors**: watch an account or keyword and receive only matched posts via signed webhook — empty or failed reads cost nothing, so the monitor is cheap while the signal is quiet.
3. **Social data into workflows**: n8n or Prefect pipelines fetch timelines and follower lists through the same API the MCP server uses, keeping one integration across tools.
4. **Posting automation with review**: connected X accounts accept write actions from your service, for scheduled posts and reply flows where the account is yours to risk.

## Strengths

- The pricing model is unusually legible: one published per-result price, no-expiry top-ups, and free empty reads, which makes monitoring queries cost predictable rather than metered per attempt.
- One endpoint covers MCP clients, REST and five language SDKs, so the same integration serves a chat client and a batch pipeline without parallel code paths.
- Public reads without a connected X account remove the biggest operational snag of X automation — credential churn — for the read-only half of the workload.
- The surface is documented down to protocol behaviour: OAuth discovery documents, request-scoped sessions, cache hints and error semantics are all written out in the docs rather than implied.

## Limitations / When NOT to Use

- **Terms of service.** Xquik is an unofficial scraper. Automated collection and automation of X access can violate X Corp's terms; if your use must be defensible under those terms or an enterprise data agreement, this is the wrong tool regardless of its technical quality.
- **Credential custody.** Posting, DMs, bookmarks and the home timeline require connecting your X account to a hosted third party. A vendor breach or misuse is a risk to your accounts, not just your API key.
- **No self-hosting.** The service is proprietary and hosted; every request leaves your infrastructure, and there is no deployment that keeps queries inside your network.
- **Scale costs scale linearly.** USD 0.00015 per result is cheap per item but unbounded per workload — a full-follower export of a large account multiplies directly, and the vendor's marketing claim of being "fastest and cheapest" is not independently verified here.
- **Platform dependency.** The data model follows X's; when X changes its rules or endpoints, an unofficial API adapts or breaks on the vendor's schedule, not yours.

## Integration Patterns

- **MCP clients**: one streamable-HTTP URL plus OAuth or an API key integrates Claude, ChatGPT, Cursor and other MCP hosts; the `?app=claude` and `?app=chatgpt` variants preconfigure those clients.
- **Workflow automation**: the published n8n node and Prefect tasks wrap the same REST API for scheduled pipelines — monitors, digests, exports — without custom code.
- **Agent Skills and A2A**: the vendor publishes a hosted SKILL.md with a SHA-256 digest for verification and an A2A docs agent, for agents that discover tools through catalogs rather than fixed configs.
- **SDKs where you need code**: TypeScript, Python, Go, C# and Kotlin SDKs cover typed access; the open-source `x-twitter-scraper` repository is the public adapter the service is built around.

## Resources

- [Website](https://xquik.com)
- [Documentation](https://docs.xquik.com)
- [MCP server documentation](https://docs.xquik.com/mcp/overview)
- [API quickstart](https://docs.xquik.com/x-api-quickstart)
- [Open-source scraper repository](https://github.com/Xquik-dev/x-twitter-scraper)

## Buzz & Reception

The service is listed on Apify and RapidAPI, carries an OpenSSF best-practices badge, and its npm package is tracked by Socket's supply-chain scanner — distribution signals a real product rather than a landing page. The docs include a public demonstration of Framer building a live tweet ticker with the MCP server on a June 2026 YouTube stream. The submission in issue #113 asked that the vendor's overview be reproduced verbatim; per editorial rules this entry was written independently from the docs and pricing pages instead, and the vendor's performance superlatives were left out. No independent production reviews were found during this pass, which — together with the terms-of-service and credential-custody caveats — is why the verdict is use-with-caution rather than a recommendation.
