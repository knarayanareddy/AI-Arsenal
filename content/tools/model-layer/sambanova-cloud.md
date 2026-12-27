---
id: sambanova-cloud
name: SambaNova Cloud
type: tool
job:
  - production-serving
description: Hosted fast-inference API serving open models through a Chat Completions-style endpoint
url: https://cloud.sambanova.ai
cost_model: usage-based
pricing_detail: Per-token pricing on SambaCloud (e.g. gpt-oss-120b $0.22 input/$0.59 output per 1M tokens; GLM-5.3 $2.80/$8.80); free tier without payment method; Developer tier 20M tokens/day.
tags:
  - inference
  - cloud
  - experimental
maturity: beta
stack:
  - polyglot
free_tier: true
free_tier_limits: 'Free tier without a payment method: 20 RPM, 20 RPD and 200k tokens/day per listed model; Developer tier with a card: 20M tokens/day, 60 RPM and 12k RPD per model.'
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.sambanova.ai
github_url: null
alternatives:
  - groq
  - cerebras-inference
  - together-ai
  - deepinfra
integrates_with:
  - litellm
  - vllm-tool
  - openai-agents-python
added_date: '2026-12-25'
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: use-with-caution
verdict_rationale: Only preview models are documented, intended for evaluation and removable at short notice; do not build production dependencies without a contract.
status: active
phase: model-layer
audience:
  - prototype
  - research
best_when:
  - You want to benchmark fast hosted inference on current open models with a free tier and per-token pricing before committing to production.
  - You are doing evaluation or experimentation where preview model availability can change and requests fit within rate limits.
avoid_when:
  - You need production stability or contractual model lifetimes, because SambaNova documents all SambaCloud models as preview and subject to removal at short notice.
  - Your workload exceeds free or Developer rate limits, since higher capacity requires a sales contact rather than self-serve scaling.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: docs.sambanova.ai rate-limit/model pages and cloud.sambanova.ai pricing (all models Preview; free tier 20 RPM/20 RPD/200k TPD per model; paid Developer tier 20M TPD). Independent: AI Multiple gateway benchmark (https://aimultiple.com/ai-gateway) measured SambaNova latency across 300 tests."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

SambaNova Cloud is a hosted inference service that exposes models through a Chat Completions-style endpoint at api.sambanova.ai. Current documented models include GLM-5.3, MiniMax-M3.1-Flash, gemma-4-31B-it and gpt-oss-120b, with per-token pricing and free or paid developer rate-limit tiers.

## Why It's in the Arsenal

Teams comparing fast inference providers need a low-friction way to test open models on real prompts. SambaNova Cloud offers a free tier without a payment method and published per-token rates, which makes it easy to include in a provider bake-off.

## Key Features

- Chat Completions-style API at `/v1/chat/completions`.
- Per-million-token input and output pricing with some cached-input rates.
- Free tier without a payment method and a Developer tier with higher limits.
- Support for tools, response formats and streaming parameters in the API.
- Rate-limit response headers for client backoff logic.

## Architecture / How It Works

Clients send messages and generation parameters to SambaNova's hosted endpoint. The service schedules the request on its inference platform and returns generated text, tool calls or structured JSON for supported models. Billing applies each model's per-million input and output token rates. Free accounts receive low per-model request and token limits, while adding a payment method raises limits to the Developer tier; capacity beyond that is arranged with sales.

## Getting Started

Create a SambaCloud account, generate an API key and send a test request to the Chat Completions endpoint. Inspect rate-limit headers and current model list in the docs, because all models are marked Preview. For comparisons, run the same prompts and output limits across your candidate providers and record latency and token pricing.

## Use Cases

- Benchmarking open models on a fixed evaluation prompt set before choosing a production provider.
- Prototyping a tool-calling assistant with low volume on the free tier.
- Testing structured JSON and streaming behavior on large-context models.

## Strengths

- Free tier without a card makes initial experimentation accessible.
- Published per-token rates allow straightforward comparison across models.
- API supports tool calls, response formats and streaming parameters.
- Rate-limit headers make client-side backoff implementation simpler.

## Limitations / When NOT to Use

The documentation states that all SambaCloud models are Preview, intended for evaluation and developer experimentation, with limited capacity and possible removal at short notice; this rules it out as a dependable production default without a separate agreement. Free and Developer tiers have low per-model request and daily token limits, and Developer capacity is a 20M-token-per-day ceiling across models. The model catalog is small and changes, and higher access requires contacting sales. The service is hosted and proprietary, so data-residency and retention terms must be checked separately.

## Integration Patterns

- Put SambaNova behind LiteLLM or an OpenAI-compatible adapter so model names can switch during a bake-off.
- Handle HTTP 429 responses with header-driven backoff and fallback to a second provider.
- Pin and log the model ID in evaluation traces because preview models can be removed or changed.
- Keep production workloads on a contracted provider while using SambaCloud for challenger testing.

## Resources

- [SambaNova Cloud pricing](https://cloud.sambanova.ai/plans/pricing)
- [SambaNova model documentation](https://docs.sambanova.ai/docs/en/models/sambacloud-models)
- [SambaNova rate limits](https://docs.sambanova.ai/docs/en/models/rate-limits)

## Buzz & Reception

[AI Multiple's 300-test gateway benchmark](https://aimultiple.com/ai-gateway) measured SambaNova first-token and total latency alongside OpenRouter, TogetherAI, Groq and AI/ML API. SambaNova's docs mark all SambaCloud models as Preview, so treat preview status as a production blocker unless the vendor provides a separate commitment. No hands-on run was performed here.
