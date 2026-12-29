---
id: inference-cooperative
name: Inference Cooperative
type: tool
job:
  - production-serving
description: "Member-governed inference co-op with an OpenAI-compatible API, a shared monthly usage credit and privacy-focused routing"
url: https://inference.coop/
cost_model: usage-based
pricing_detail: "Membership dues start at $5/month; every member gets $15/month of usage credit at provider cost, with extra credit packs available."
tags: [inference, routing, openai, anthropic, cloud, security, new-arrival]
maturity: beta
stack: [polyglot]
free_tier: false
free_tier_limits: "No open free tier; membership is required, though members can give a guest $2 of credit and 60 days of access."
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.inference.coop/
github_url: null
alternatives:
  - openrouter
  - requesty
integrates_with: []
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "A clear choice for teams that want OpenRouter-style model access under member governance and a low credit floor; it is not a self-hosted stack."
status: active
phase: serving-and-deployment
audience:
  - prototype
  - production
best_when:
  - "You want one OpenAI-compatible API and chat service with a fixed $15 monthly credit floor and membership dues starting at $5."
  - "Your team values cooperative governance, published data-handling rules and pass-through usage pricing more than a large provider catalogue."
avoid_when:
  - "You need a free API tier with no membership fee, or you need to run the gateway and models inside your own network."
  - "You need enterprise procurement, contractual SLAs and dozens of model families; the co-op is a new member-run service with a compact model list."
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=51050669
    date: '2026-12-25'
    description: "Launch discussion drew 430 points and 146 comments on 2026-12-25."
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: docs.inference.coop overview, pricing and API-access pages; inference.coop product page; HN item 51050669 (430 points, 146 comments, 2026-12-25). Membership $5+/month, $15 monthly credit, OpenAI-compatible gateway. Docs only; no API call."
---

## Overview

Inference Cooperative is a member-governed service that bundles an AI chat interface and an API gateway for its members. It is fiscally sponsored by Metagov and funded through Open Collective. Members pay dues on a sliding scale starting at $5 per month and receive $15 of usage credit each month, which they can spend on chat or API calls through shared provider accounts. The service surfaced publicly on 2026-12-25 with a 430-point Hacker News discussion.

The gateway is aimed at people who want model access without operating their own inference cluster or accepting a closed marketplace's markup. Its docs distinguish two privacy routes: renewable-energy providers with policy-based retention, and confidential-computing providers that serve the same model families inside attested hardware.

## Why It's in the Arsenal

Most gateway entries in the catalogue are software you install or commercial routers that mark up model tokens. Inference Cooperative adds a different ownership and pricing model: a member-owned intermediary with pass-through usage credits, published provider data-handling distinctions and cooperative governance. That makes it a useful comparison point for teams weighing OpenRouter or Requesty against a smaller, mission-driven provider.

It also fills a practical gap for small teams and independent developers: a $5 entry point with a predictable $15 monthly credit gives a low-cost way to test an OpenAI-compatible endpoint without committing to a large prepaid balance. The tradeoff is scale and model breadth, not technical compatibility.

## Key Features

- OpenAI-compatible `POST /v1/chat/completions` endpoint at `https://gateway.inference.coop/v1`.
- Two model routes: `-green` aliases for renewable-energy, policy-based privacy providers, and `-tee` aliases for confidential-computing providers.
- Stable model aliases that the co-op can repoint when an upstream provider retires a model.
- Two System One decision endpoints for Metis and Clef-Flash, billed on input tokens only.
- Member dashboard for API keys and usage; API keys use bearer authentication.
- Monthly $15 usage allowance shared across chat and API, with optional credit packs.
- Guest access: members can give a friend $2 of credit and 60 days of access.

## Architecture / How It Works

Requests hit `gateway.inference.coop`, which authenticates the member's `sk-…` bearer key and forwards OpenAI chat-completions traffic to a selected provider. A model ID either names a provider directly, such as `tinfoil/deepseek-v4-1-flash`, or uses a stable alias such as `deepseek-flash-green` or `deepseek-flash-tee`. The co-op documents that API usage records contain only model, token counts, cost and key identity; prompts and responses are not stored by the co-op gateway. The upstream provider's retention policy still applies, which is why the docs separate policy-based zero retention from enclave-based protection.

Decision models use a different path and request shape: `POST /v1/systemone` for Metis on GreenPT and `POST /v1/systemone/regolo` for Clef-Flash on Regolo. Those calls return probabilities rather than prose and do not fit an OpenAI SDK's `chat.completions` interface. Metering uses the provider's token count, converts EUR prices at the ECB daily rate and deducts from the same monthly allowance.

## Getting Started

Create a membership through Open Collective, then create an API key in the Member Dashboard. Send a first request with `curl`:

```bash
export COOP_API_KEY="sk-your-key"

curl https://gateway.inference.coop/v1/chat/completions \
  -H "Authorization: Bearer $COOP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"deepseek-flash-green","messages":[{"role":"user","content":"Hello"}]}'
```

For an OpenAI Python client, set `base_url="https://gateway.inference.coop/v1"` and pass the member key as `api_key`. Use the docs' model list to choose a provider-prefixed ID when you need to pin a particular model version.

## Use Cases

1. **Low-cost evaluation of open models**: a solo developer can compare DeepSeek and GLM routes across the green and TEE options without opening accounts with multiple inference providers.
2. **Privacy-sensitive prototypes**: a small team can point an OpenAI-compatible client at the TEE aliases when it wants confidential-computing hosts without negotiating a separate contract with each provider.
3. **Cooperative or public-interest deployments**: an organisation that values member governance can buy capacity through the co-op and keep the billing relationship in one place.
4. **Decision-model experiments**: applications that need probability outputs for routing or classification can call the System One endpoints alongside chat models using the same key.

## Strengths

The membership model is transparent: dues, the monthly allowance, provider-cost billing and credit-pack handling are all documented, including what happens during a seven-day grace period when dues stop. The gateway stays compatible with standard OpenAI clients while exposing a second set of aliases for confidential computing, which lets an application switch privacy routes by changing a model name rather than rewriting its client. The docs are also unusually specific about data boundaries: they separate what the co-op gateway stores from what each upstream provider retains.

## Limitations / When NOT to Use

Operationally, this is a new member organisation, not a long-established infrastructure vendor. It publishes no uptime history, capacity guarantee or named support tier that a procurement review can point to. Its API surface is narrow: chat completions plus two System One decision routes. The privacy split means the co-op's own logging policy is only half the story; source provider terms can change, and confidential-computing hosts must be chosen by alias. Membership and credit-pack billing run through Open Collective, so accounting teams should expect a community payment flow rather than a cloud invoice. International card and organisation billing rules are not documented. The gateway returns OpenAI-style errors for chat, but System One needs custom client code. Upstream provider retirements are absorbed by repointing aliases, which can change behaviour between releases; pin provider-prefixed IDs where reproducibility matters. No load test or capacity check was run here.

## Integration Patterns

For existing OpenAI SDK code, change `base_url` to `https://gateway.inference.coop/v1` and use a member key; no translation proxy is needed for chat completions. For coding agents or OpenAI-compatible tools that ask for a provider type, choose "OpenAI compatible" and a stable alias such as `deepseek-flash-green`. Keep the System One decision calls on a separate HTTP client because they take `state` and typed `questions`, not chat messages. Applications migrating between providers can store the alias rather than the provider-prefixed model ID, then read the current alias table before a deployment; this matches the co-op's documented repointing policy. Combine the API with application-side usage checks because the monthly allowance is shared with chat.

## Resources

- [Inference Cooperative](https://inference.coop/)
- [Documentation](https://docs.inference.coop/)
- [Pricing and economics](https://docs.inference.coop/guides/pricing/)
- [API access guide](https://docs.inference.coop/guides/api-access/)
- [Model list](https://docs.inference.coop/models/)
- [Hacker News launch discussion](https://news.ycombinator.com/item?id=51050669)

## Buzz & Reception

A Hacker News story linking the documentation drew 430 points and 146 comments on 2026-12-25. The entry is based on the co-op's documentation and public pricing; no API call or membership signup was completed for this review.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
