---
id: deepseek-api
name: DeepSeek API
type: tool
job:
  - production-serving
  - prototyping
description: Low-cost hosted API for DeepSeek Flash and Pro models with OpenAI/Anthropic-compatible endpoints and off-peak pricing
url: https://www.deepseek.com/en/
cost_model: usage-based
pricing_detail: 'Prepaid per 1M tokens (deepseek-flash): off-peak $0.15 input / $0.60 output, peak double; cache-hit input $0.003/$0.006; deepseek-v4-pro priced higher.'
tags:
  - llm
  - inference
  - cloud
  - reasoning
maturity: production
stack:
  - python
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://api-docs.deepseek.com/
github_url: null
alternatives:
  - openrouter
  - deepinfra
  - together-ai
  - openai-api
integrates_with:
  - langchain-tool
  - llama-index
  - openai-agents-python
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Very low per-token pricing and drop-in OpenAI/Anthropic compatibility; no published free tier, and prepaid balance management is mandatory.
status: active
phase: model-layer
audience:
  - production
  - prototype
best_when:
  - Your application already uses an OpenAI or Anthropic SDK and you want to test a lower-cost model by changing the base URL and key.
  - Your workload can shift batch work into off-peak hours to cut the already low per-token price.
avoid_when:
  - You need a free tier or published sign-up credits; DeepSeek's pricing docs list prepaid and granted balances but no standard free allowance.
  - You need self-hosted inference; this entry covers the hosted API, not running open-weight DeepSeek models locally.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: api-docs.deepseek.com quickstart/pricing and deepseek.com; base URLs, model IDs, OpenAI/Anthropic compatibility and rates. Independent Artificial Analysis DeepSeek provider page lists 5 models with measured intelligence, speed and blended prices ($0.18-$0.69 per 1M tokens): https://artificialanalysis.ai/providers/deepseek No API call.'
corresponding_project_entry: null
buzz_sources: []
---

## Overview

The DeepSeek API is a hosted model service with endpoints compatible with both the OpenAI and Anthropic API formats. The docs list two primary models, `deepseek-flash` and `deepseek-v4-pro`, an OpenAI base URL at `https://api.deepseek.com` and an Anthropic base URL at `https://api.deepseek.com/anthropic`. Pricing is prepaid and per token, with separate peak and off-peak rates and a lower rate for cached input.

## Why It's in the Arsenal

DeepSeek's API is a drop-in option for teams that want to switch models through an existing SDK without rewriting application code. Its off-peak pricing and cache-hit rates make it one of the cheaper hosted choices for bulk reasoning and coding tasks. It is also a useful example of a provider exposing both OpenAI- and Anthropic-compatible surfaces rather than requiring its own SDK.

## Key Features

- OpenAI-compatible `/chat/completions` and Anthropic-compatible `/anthropic` endpoints.
- `deepseek-flash` and `deepseek-v4-pro` models with 1M-token context in the pricing table.
- Off-peak and peak token pricing, with cached input priced far below cache-miss input.
- Server-side tools and APIs for web search, fetch, file parsing, OCR, and speech, priced separately.
- Chat and tool-calling support through existing OpenAI or Anthropic client libraries.

## Architecture / How It Works

A client sets the base URL to `https://api.deepseek.com`, supplies a DeepSeek API key, and calls the chat endpoint with a model name. Because the request and response shapes match OpenAI or Anthropic, existing SDKs can call the service by overriding the base URL. Billing deducts from a topped-up balance, with any granted balance spent first. The pricing table defines rates for cache hits, cache misses, and output tokens, and divides some rates into peak and off-peak windows.

## Getting Started

The documented chat call is:

```bash
export DEEPSEEK_API_KEY="your-api-key"
curl https://api.deepseek.com/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $DEEPSEEK_API_KEY" \
  -d '{
    "model": "deepseek-flash",
    "messages": [{"role": "user", "content": "Hello, DeepSeek!"}]
  }'
```

For Anthropic-format clients, use the base URL `https://api.deepseek.com/anthropic`. The docs also list agent integrations for tools such as Claude Code and Codex.

## Use Cases

1. **Cost-sensitive batch reasoning**: process classification, extraction, or code-review jobs at off-peak rates.
2. **Provider fallback**: add DeepSeek as a fallback behind a gateway or router that already speaks OpenAI or Anthropic formats.
3. **Long-context document work**: use the 1M-token context where the task fits the model's supported limits and pricing.

## Strengths

- Compatibility with OpenAI and Anthropic SDKs keeps integration effort low.
- Published off-peak and cache-hit rates can reduce cost for workloads that can schedule around them.
- The API bundles file parsing, OCR, search, and fetch tools in addition to chat.

## Limitations / When NOT to Use

The pricing page lists prepaid billing and a granted balance, but no published free tier amount; accounts without sufficient balance fail requests, so budget and balance alerts are required. Peak windows cost double the off-peak rate, which complicates cost estimates for interactive workloads. The hosted API is a closed service outside your infrastructure, and its terms and availability are subject to change. Rates for secondary tools such as search and OCR are separate from token charges.

## Integration Patterns

- Route through an internal gateway so the API key and base URL are managed centrally, and so you can shift traffic to or from another provider.
- Keep prompts in a provider-neutral format and treat `deepseek-flash` as a configurable model name rather than hard-coding it in call sites.
- Batch non-urgent work into off-peak windows and monitor cache-hit rates to see whether repeated context is actually being cached.
- Validate structured output against your schema and keep a second provider configured for failover when latency or quality regresses.

## Resources

- [DeepSeek](https://www.deepseek.com/en/)
- [API pricing](https://api-docs.deepseek.com/quick_start/pricing)
- [Your first API call](https://api-docs.deepseek.com/)
- [Documentation](https://api-docs.deepseek.com/)
- [Artificial Analysis DeepSeek provider page](https://artificialanalysis.ai/providers/deepseek)

## Buzz & Reception

Artificial Analysis's DeepSeek provider page reports measured intelligence, speed and blended prices for DeepSeek's models, from $0.18 to $0.69 per 1 million tokens ([Artificial Analysis](https://artificialanalysis.ai/providers/deepseek)). The official docs supplied the base URLs, model names, compatibility claims, and pricing tiers above. No API call was made for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
