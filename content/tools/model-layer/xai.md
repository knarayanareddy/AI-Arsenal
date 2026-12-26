---
id: xai
name: xAI API
type: tool
job:
  - production-serving
  - prototyping
description: Grok model API with text, reasoning, voice, image, video, and server-side web and X search tools
url: https://docs.x.ai/
cost_model: usage-based
pricing_detail: "Prepaid per-token: grok-4.7 $2.00 input / $6.00 output per 1M tokens ($0.50 cached input); long context doubles rates; no free API tier."
tags:
  - llm
  - inference
  - cloud
  - reasoning
  - multimodal
  - tool-use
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
docs_url: https://docs.x.ai/developers/quickstart
github_url: null
alternatives:
  - openai-api
  - anthropic-api
  - gemini-api
  - openrouter
integrates_with:
  - langchain-tool
  - llama-index
  - openai-agents-python
added_date: '2026-12-26'
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Distinctive for Grok reasoning plus server-side web/X search and voice/media APIs; no free API tier and long-context calls cost double."
status: active
phase: model-layer
audience:
  - production
  - prototype
best_when:
  - "You need Grok models with server-side web search or X search grounding in one API."
  - "You want a single account for reasoning, coding, voice, image, and video generation through an OpenAI-style Responses endpoint."
avoid_when:
  - "You need a free API allowance; xAI documents the Playground for testing but API usage is billed per token."
  - "Your requests routinely exceed 200k tokens on Grok 4.7; long-context requests use doubled input and output rates."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: docs.x.ai models, pricing, quickstart and billing (base URL api.x.ai/v1, grok-4.7 rates, no free tier). Independent: Artificial Analysis Grok 4.7 benchmark (https://artificialanalysis.ai/articles/benchmarking-grok-4-7) measured +2 Intelligence Index over Grok 4.6 and 1,657 Elo on AA-Briefcase. No API call."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

The Grok API from xAI exposes text and reasoning models, together with voice, image, and video generation APIs. The official documentation fetched on 2026-12-26 is branded as SpaceXSI Docs and documents a model catalog led by `grok-4.7` with a 500k-token context, configurable reasoning, tool calling, and an OpenAI-compatible Responses endpoint at `https://api.x.ai/v1`. Billing is prepaid per token, with separate rates for long context.

## Why It's in the Arsenal

xAI's differentiator is not only the Grok model family but the built-in server-side tools: Web Search and X Search let a model ground answers in live web or X content without the application operating a separate search stack. The platform also covers voice, image, and video generation, which makes it relevant for teams comparing multi-modal providers beyond text APIs.

## Key Features

- Grok 4.7 with 500k-token context, configurable reasoning, and tool calling; older Grok 4.x variants remain listed with lower prices.
- OpenAI-compatible Responses API, plus dedicated xAI SDKs and TypeScript AI SDK integration.
- Server-side Web Search and X Search tools for real-time grounding.
- Voice APIs for speech-to-text, text-to-speech, and speech-to-speech at per-minute or per-character rates.
- Image and video generation models with per-image and per-second pricing.

## Architecture / How It Works

Clients call `https://api.x.ai/v1/responses` with a bearer key, or use the `xai-sdk` in Python or JavaScript. Requests name a Grok model and may enable server-side search tools; the model returns text or structured tool results. Pricing follows context length: for models with long-context tiers, a prompt at or above the threshold bills all tokens at the higher long-context rate. Grok chat models always return encrypted reasoning content on the Responses API, even when the `include` list does not request it. Model aliases point to the latest stable version, while dated IDs pin a release.

## Getting Started

The quickstart uses the Responses endpoint with `grok-4.7`:

```bash
export XAI_API_KEY="your_api_key"
curl https://api.x.ai/v1/responses \
  -H "Authorization: Bearer $XAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "grok-4.7",
    "input": "Explain how a credit-based API handles billing."
  }'
```

The Python OpenAI SDK can call the same endpoint by setting `base_url="https://api.x.ai/v1"`.

## Use Cases

1. **Social and news grounding**: enable X Search or Web Search for current-events questions where the model's training cutoff is insufficient.
2. **Coding agent backend**: point an OpenAI-compatible coding client at Grok 4.7 for code explanation and generation.
3. **Voice interface**: use the real-time voice API for speech-to-speech applications without a separate speech vendor.

## Strengths

- Native Web Search and X Search tools give Grok live grounding options that most model APIs do not bundle.
- The OpenAI-compatible Responses endpoint lowers switching cost for teams already using that interface.
- Text, vision, voice, image, and video APIs are available under one account.

## Limitations / When NOT to Use

There is no free API tier: a paid subscription gives API access, but calls bill separately at model rates, and the Playground is for testing rather than free production inference. Long-context pricing can double the per-token cost: at 200k tokens and above, Grok 4.7 input rises from $2.00 to $4.00 and output from $6.00 to $12.00 per million tokens. The docs carry a recent brand transition ("SpaceXSI Docs"), and model aliases can change behaviour, so pin dated model IDs where consistency matters. Batch support is not universal across models, and logprobs are not supported on newer models.

## Integration Patterns

- Use dated model IDs in production and switch aliases only after evaluating the new version's quality and pricing.
- Keep long prompts below the 200k-token threshold unless the task clearly justifies the higher rate, or trim retrieved context before sending.
- Enable search tools only for questions that need live data; each search path has separate cost or product rules.
- Put xAI behind the same internal provider adapter as other model APIs and log usage, including context-length tier, per request.

## Resources

- [xAI / Grok API documentation](https://docs.x.ai/)
- [Models and pricing](https://docs.x.ai/developers/models)
- [Quickstart](https://docs.x.ai/developers/quickstart)
- [Pricing table](https://docs.x.ai/developers/pricing)

## Buzz & Reception

No independent third-party benchmark was verified in this pass. The official docs supplied the model prices, base URL, long-context rules, and quickstart example above. No API call was made for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
