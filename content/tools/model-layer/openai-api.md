---
id: openai-api
name: OpenAI API
type: tool
job:
  - production-serving
  - prototyping
  - structured-output
description: First-party API for OpenAI GPT models with Responses API tools, batch tiers, speech, image, and audio models
url: https://openai.com/api/
cost_model: usage-based
pricing_detail: "Per 1M tokens, Standard short context: GPT-6.3 Astra $8 in / $40 out; GPT-6.2 Sol $2 / $10; GPT-6.1 Terra $1 / $5; GPT-6 Luna $0.10 / $0.50; batch tiers lower."
tags:
  - llm
  - inference
  - cloud
  - openai
  - tool-use
  - multimodal
maturity: production
stack:
  - python
  - typescript
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://platform.openai.com/docs
github_url: null
alternatives:
  - anthropic-api
  - gemini-api
  - openrouter
  - azure-ai-studio
integrates_with:
  - openai-agents-python
  - langchain-tool
  - llama-index
added_date: '2026-12-26'
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: recommended
verdict_rationale: "Broad first-party platform with current GPT models and built-in tools; hosted-only, token-metered, and pricing changes require active cost tracking."
status: active
phase: model-layer
audience:
  - prototype
  - production
best_when:
  - "You need the current GPT model family and first-party tools such as web search, file search, containers, or speech in one API."
  - "You want a single SDK and Responses API for text, image, audio, embeddings, and tool use without a gateway."
avoid_when:
  - "You need open-weight or self-hosted models; the API is hosted and closed-source."
  - "Your workload needs predictable low per-token cost; model tiers and tool fees vary widely, and data-residency or priority options add surcharges."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: platform.openai.com docs/pricing and quickstart, openai.com/api. Independent: Artificial Analysis provider measurements (https://artificialanalysis.ai/providers/openai) profile 97 OpenAI models on intelligence, price, latency and error rate. No API call."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

The OpenAI API is the first-party interface to OpenAI's hosted models. The platform's current documentation covers the Responses API, chat and reasoning models, image and audio models, embeddings, agents, tools, batch processing, and prompt caching. Pricing is published per million tokens for each model and tier, with separate rates for built-in tools and regional processing.

## Why It's in the Arsenal

The catalog already lists gateways and alternative providers, but teams still need a clear reference for OpenAI's own platform. Its advantage is breadth: current GPT models, built-in web search and file search, speech and image endpoints, and an official agent SDK under one credential. It is also the baseline many open-source frameworks target first, so its API shapes influence how other tools are designed.

## Key Features

- Responses API for text, reasoning, image, audio, and tool use, with streaming and background support.
- Models spanning GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra, GPT-6 Luna, plus image, audio, realtime, and domain-specific variants.
- Built-in tools including web search, file search, code execution containers, and Agent Kit storage.
- Batch, Flex, Fast, and Ultrafast service tiers, plus prompt caching rates.
- Official SDKs, including Python, TypeScript, and other languages, and an Agents SDK.

## Architecture / How It Works

Applications send HTTP requests to `api.openai.com` with an API key. A Responses request specifies a model and input; the platform may invoke built-in tools such as web search or file search, including those tool charges in the bill. Batch and Flex tiers trade latency for lower token rates. For eligible models, requests under 272,000 input tokens use short-context pricing; longer requests use long-context rates for all tokens. Regional processing adds a 10% uplift for models released on or after 2026-03-05, and built-in tools bill separately from tokens.

## Getting Started

The quickstart uses the Responses endpoint with a model from the pricing table:

```bash
curl "https://api.openai.com/v1/responses" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -d '{
    "model": "gpt-6.2-astra",
    "input": "Write a one-sentence bedtime story about a unicorn."
  }'
```

The SDKs wrap the same endpoint; the docs show a TypeScript example and a CLI path.

## Use Cases

1. **Production assistant**: use the Responses API with tools and streaming for a user-facing assistant, with a fallback model tier for lower-priority requests.
2. **Batch extraction**: submit large sets of documents through the Batch or Flex tier, then validate structured results before indexing.
3. **Multimodal intake**: send audio or images to the corresponding model endpoints when a pipeline needs transcription or visual understanding without another vendor.

## Strengths

- First-party access to current GPT models and built-in tools with public per-token and per-call pricing.
- The Responses API centralises tool use, state, and multimodal inputs in one request shape.
- Batch, Flex, caching, and model tiers provide several levers for cost and latency trade-offs.

## Limitations / When NOT to Use

The platform is hosted and closed; prompts, files, and tool outputs leave your environment, and data-residency or private-processing options add cost. Token prices vary by model and context length, and built-in tools bill per call or per container, so a request's cost is not just input plus output tokens. The pricing page states that fine-tuning is closed to new users from 2026-12-15, and regional processing adds a surcharge for newer models. No general free API tier is listed. Model names and prices change, so pin model aliases in production and track deprecations.

## Integration Patterns

- Put an internal model gateway in front of the API to centralise keys, retries, model fallbacks, and spend limits across applications.
- Choose small models for classification and routing, and reserve frontier models for tasks that need reasoning or long context.
- Account for tool charges and cached-token rates in cost estimates; log usage from each response to attribute spend per feature.
- Validate structured outputs against a schema and keep a deterministic fallback for failures rather than retrying the same prompt indefinitely.

## Resources

- [OpenAI API](https://openai.com/api/)
- [Pricing](https://platform.openai.com/docs/pricing)
- [Quickstart](https://platform.openai.com/docs/quickstart)
- [Documentation](https://platform.openai.com/docs)

## Buzz & Reception

Independent measurements: [Artificial Analysis](https://artificialanalysis.ai/providers/openai) profiles 97 OpenAI models on intelligence, price, latency and error rate. Pricing and API details above come from the official pricing and quickstart pages, including tool fees, caching rates, and the fine-tuning change dated 2026-12-15. No API call was made for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
