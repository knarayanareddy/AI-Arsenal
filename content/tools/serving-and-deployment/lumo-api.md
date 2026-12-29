---
id: lumo-api
name: Lumo API
type: tool
job:
  - production-serving
  - prototyping
description: "Proton's OpenAI-compatible Lumo API for private inference with Lumo Lite and Max, tool calling, vision and streaming"
url: https://proton.me/lumo/api
cost_model: usage-based
pricing_detail: "Lumo Lite $0.25/$1.00 and Lumo Max $1.50/$5.00 per 1M input/output tokens; credits are prepaid, and Lumo Ultra ($39.99/month) includes $50 in monthly API credits."
tags: [inference, cloud, openai, tool-use, structured-output, multimodal, streaming, security, new-arrival]
maturity: production
stack: [polyglot]
free_tier: false
free_tier_limits: "No free API credit tier; API access comes with paid Lumo Ultra or eligible business plans, or with prepaid credit packs starting at $20."
self_hostable: false
open_source: false
source_url: null
docs_url: https://developer.proton.me/lumo-api
github_url: null
alternatives:
  - openai-api
  - anthropic-api
  - requesty
integrates_with: []
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Strong fit when Swiss/EU privacy terms and OpenAI-compatible clients matter more than model breadth or lowest price; the API offers only two Lumo model tiers."
status: active
phase: serving-and-deployment
audience:
  - prototype
  - production
best_when:
  - "Your application already uses OpenAI-compatible chat clients and you want to switch base URL and model ID to a privacy-focused EU/Swiss provider."
  - "You need tool calling, structured output and vision through one hosted endpoint, with prepaid credits and per-key usage controls."
avoid_when:
  - "You need a free API tier or self-hosting; Lumo API is a hosted service with prepaid credits tied to paid plans."
  - "You need open-weight models, fine-tuning or a broad catalogue of model families for benchmarking and routing."
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=50854812
    date: '2026-12-11'
    description: "Hacker News discussion of the Lumo Code and API launch drew 8 points and 6 comments."
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: Proton launch post (2026-12-10), Lumo API product and developer docs, token pricing and plan credits, and HN item 50854812 (8 points, 6 comments, 2026-12-11). Docs only; no API call or account signup."
---

## Overview

Lumo API is Proton's hosted inference endpoint for the Lumo model family, launched on 2026-12-10 alongside the open-source Lumo Code coding agent. It exposes an OpenAI-compatible chat-completions API at `https://lumo-api.proton.me/v1` with two model tiers, Lumo Lite and Lumo Max. Proton positions the service around Swiss and EU infrastructure, a no-training policy for API requests and optional zero-access encryption for chat sessions in its consumer apps.

The API is a separate product from Lumo Code, although both share the Lumo account and credit balance. Applications add credits, create a bearer key and then use the same payload shape as an OpenAI chat client. The launch also introduced new consumer and business plans, with API access attached to Lumo Ultra, Proton Visionary, Lumo Professional and Proton Workspace Premium.

## Why It's in the Arsenal

The catalogue contains many OpenAI-compatible gateways, but few first-party inference APIs with explicit European data-handling terms and a published per-token price. Lumo API is relevant to teams that want a hosted model endpoint without routing through a US-hyperscaler account or building a privacy layer themselves. It pairs naturally with the open-source Lumo Code client, which can use a Lumo key or bring its own model provider.

It is not a replacement for a multi-provider router. Its value is a small, clearly priced catalogue with streaming, tool calling, vision and structured output, plus account controls for key expiry and revocation. Teams that need open weights or a wide model menu should keep looking.

## Key Features

- OpenAI-compatible `POST /v1/chat/completions` endpoint with streaming and multi-turn conversations.
- Two model tiers: `lumo-lite` at $0.25 input, $0.03 cached input and $1 output per 1M tokens; `lumo-max` at $1.50, $0.30 and $5.
- Tool calling with up to 256 tools, custom functions and server-side tools such as web search.
- Vision input through `image_url` parts containing base64 data URLs.
- Structured output, including valid JSON and JSON that matches a schema.
- Reasoning-effort controls (`none`, `medium`, `high`, `max`) where the model supports them.
- API key creation, expiration and revocation in the Lumo API dashboard.
- Requests are not used for model training, and included credits expire monthly while purchased credits last 12 months.

## Architecture / How It Works

A client sends an OpenAI-shaped request to `https://lumo-api.proton.me/v1/chat/completions` with a bearer key. The gateway validates the key and credit balance, maps `lumo-lite` or `lumo-max` to the model backend and streams tokens as server-sent events when `stream` is enabled. Tool definitions can mix server-side tools run by Lumo with custom function schemas executed by the caller. Vision requests pass images as base64 data URLs inside the message content.

Proton's launch post says requests made with Lumo models are encrypted on the client for access to its European inference servers and that the inference servers keep no logs. The API dashboard records calls and token usage so users can monitor spend and revoke keys. Metering is by input, cached-input and output tokens; Lumo Ultra includes $50 of monthly credit and extra credits are available from $20.

## Getting Started

Add a Lumo API key from the Lumo API page and store it outside the repository. A minimal chat request follows the documented base URL and model IDs:

```bash
export LUMO_API_KEY="your-lumo-api-key"

curl https://lumo-api.proton.me/v1/chat/completions \
  -H "Authorization: Bearer $LUMO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "lumo-lite",
    "messages": [{"role": "user", "content": "Summarise this error log in three bullets."}],
    "stream": false
  }'
```

For existing OpenAI SDK code, change the base URL to `https://lumo-api.proton.me/v1`, replace the API key and select `lumo-lite` or `lumo-max`. The model list endpoint at `GET /v1/models` returns current task affinities and context windows.

## Use Cases

1. **Privacy-sensitive internal tools**: an application handling customer documents can send summarisation or extraction requests to a Swiss-hosted endpoint with a published no-training policy and key-level revocation.
2. **Coding-agent backends**: Lumo Code or an OpenAI-compatible coding client can use a Lumo API key, drawing from the same credit balance as other API calls.
3. **Structured extraction and function calling**: an application defines JSON schemas or custom functions and uses tool calling and structured output without adding a separate model gateway.
4. **Low-volume prototyping**: a developer can test an OpenAI-compatible integration with prepaid credits and two model tiers before deciding whether a larger provider contract is needed.

## Strengths

The pricing is easy to model: two model IDs with published input, cached-input and output rates, plus explicit credit expiry rules. Compatibility is strong for a small provider because the API follows the OpenAI chat-completions schema, including streaming and tool definitions. Proton publishes data-handling commitments and gives developers dashboard controls for keys and usage. The link to Lumo Code also creates a practical developer workflow: the same key can serve a coding agent and a small application.

## Limitations / When NOT to Use

Proton publishes no independent benchmark for Lumo Lite or Max in the launch material, so model quality must be checked on your own tasks before migration. The documentation is also thin on operational limits: rate limits, concurrency ceilings, uptime commitments and data-retention periods are not specified on the pages reviewed. Two model tiers leave little room for cost/quality routing within the provider, and the absence of batch endpoints makes bulk jobs pay synchronous rates. Vision and tool-calling behaviour was verified only from API docs, not tested. Key management is simple, but an organisation that needs SSO, audit trails or per-key hard budgets will not find those controls described. Because API credits are tied to consumer and business subscriptions, a team without an eligible agreement must obtain credits through a Proton plan or sales contact. The privacy architecture relies on Proton's own assurances and client-side encryption claims, which an external reviewer cannot confirm from the API docs alone.

## Integration Patterns

Use the Lumo API as the backend of an OpenAI SDK by setting `base_url` and `api_key`; message, streaming and tool-call shapes stay the same. For clients that support server-side tools, enable Lumo's web-search tool by name; for application-specific actions, define custom function schemas and return tool results from your own code. Store the key in a secrets manager and rotate or revoke it through the dashboard, because Lumo shows a new key only once. Because included credits expire each month, monitor usage and set a budget alert outside Lumo if your plan mixes included and purchased credits. For coding workflows, point Lumo Code or an OpenAI-compatible coding agent at the API and keep the same key scope tight.

## Resources

- [Lumo API product page](https://proton.me/lumo/api)
- [Lumo API developer documentation](https://developer.proton.me/lumo-api)
- [Lumo API quickstart](https://developer.proton.me/lumo-api/guides/get-started)
- [Chat completions reference](https://developer.proton.me/lumo-api/reference/chat-completions)
- [Lumo Code and API launch post](https://proton.me/blog/lumo-code-api)
- [Lumo pricing](https://proton.me/lumo/pricing)

## Buzz & Reception

A Hacker News discussion of the Lumo Code and API launch drew 8 points and 6 comments on 2026-12-11. The entry relies on Proton's launch post, product page and developer documentation; no response-quality test or API call was run.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
