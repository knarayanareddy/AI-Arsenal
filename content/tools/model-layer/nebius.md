---
id: nebius
name: Nebius Token Factory
type: tool
job:
  - production-serving
  - fine-tuning
description: OpenAI-compatible inference API for open models, with fast and base flavors, batch pricing, and fine-tuning
url: https://nebius.com/services/token-factory
cost_model: usage-based
pricing_detail: "Pay-as-you-go per token across 24 public models; DeepSeek V4.1 Flash lists $0.30 input / $1.20 output per 1M tokens; batch billed at 50% of base."
tags:
  - llm
  - inference
  - cloud
  - batching
  - caching
maturity: beta
stack:
  - python
  - polyglot
free_tier: true
free_tier_limits: "$1 trial credit on first sign-up, valid 30 days; a billing account with a bank card is required, and promo codes may add credits."
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.tokenfactory.nebius.com/
github_url: null
alternatives:
  - deepinfra
  - together-ai
  - featherless-ai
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
verdict_rationale: "Useful OpenAI-compatible endpoint for open models such as DeepSeek, GLM, Qwen, and Kimi; trial credit is small and public endpoints are shared."
status: active
phase: model-layer
audience:
  - prototype
  - production
best_when:
  - "You want hosted open-weight models from several vendors behind one OpenAI-compatible API key."
  - "Your workload benefits from batch inference billed at half the base rate or from fast/base endpoint flavors."
avoid_when:
  - "You need a meaningful free tier; the published trial is $1 for 30 days and billing setup requires a bank card."
  - "You need to run the models inside your own network or require dedicated capacity without a contract."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: nebius.com Token Factory product, docs quickstart, model and pricing pages ($1 trial, 30-day validity). Independent: Artificial Analysis Nebius provider page (https://artificialanalysis.ai/providers/nebius) lists measured models, speed and price. No API call."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Nebius Token Factory is a hosted inference service for open-weight models, exposed through an OpenAI-compatible API at `https://api.tokenfactory.nebius.com/v1/`. Its model catalog lists 24 public endpoints spanning text, image-input, and embedding models from vendors including DeepSeek, Z.ai, Qwen, Moonshot AI, Meta, NVIDIA, and OpenAI's open-weight models. The service offers fast and base endpoint flavors, batch inference, and fine-tuning.

## Why It's in the Arsenal

Teams that want open models often do not want to assemble GPU serving infrastructure for every model family. Nebius Token Factory offers a single OpenAI-compatible endpoint with a broad open-model catalog, including reasoning and coding models. It is a useful option for evaluation and overflow workloads, or as a second provider beside a self-hosted vLLM or SGLang deployment.

## Key Features

- OpenAI-compatible inference API for chat, vision, and embeddings, with a documented cURL/Python quickstart.
- 24 public model endpoints, including DeepSeek, GLM, Kimi, Qwen, MiniMax, Nemotron, and gpt-oss models.
- Fast and base endpoint flavors that share the same API.
- Batch inference billed at 50% of the base real-time price.
- Fine-tuning workflows and dedicated endpoints for production capacity.

## Architecture / How It Works

Applications send standard chat-completion requests to the Nebius base URL with an API key. A model identifier such as `deepseek-ai/DeepSeek-R1-0528` selects the endpoint and routing region. The service runs the model on Nebius infrastructure; public endpoints are shared, while dedicated endpoints are reserved under contract. Batch jobs are billed at half the base rate. Billing is prepaid, and a newly created account receives a $1 trial credit valid for 30 days.

## Getting Started

The quickstart uses the OpenAI Python client with the Nebius base URL:

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.tokenfactory.nebius.com/v1/",
    api_key=os.environ.get("NEBIUS_API_KEY"),
)
response = client.chat.completions.create(
    model="deepseek-ai/DeepSeek-R1-0528",
    messages=[{"role": "user", "content": "Hello"}],
)
print(response.to_json())
```

Create an account and API key at Token Factory, and configure billing before relying on the endpoint.

## Use Cases

1. **Open-model evaluation**: compare DeepSeek, GLM, Qwen, and other open models through one SDK before choosing a self-hosted or hosted deployment.
2. **Batch overflow**: send non-urgent summarisation or extraction jobs at the 50% batch rate.
3. **Provider fallback**: add Nebius as a secondary OpenAI-compatible route behind a gateway when a primary provider is rate-limited or unavailable.

## Strengths

- Broad open-model catalog behind an OpenAI-compatible endpoint, so integration usually needs only a base URL and key.
- Batch pricing and two endpoint flavors provide cost and latency options without a new API surface.
- Published model catalog includes context window, parameter count, region, and per-token pricing for each model.

## Limitations / When NOT to Use

The free allowance is only a $1 trial credit for 30 days, and billing setup requires a bank card. Public endpoints are shared capacity; teams needing guarantees must ask about dedicated endpoints and enterprise terms, which are separate. The hosted service is not self-hostable, and model availability, regions, and prices can change. Model catalog entries include licensing notes that vary by model, so confirm the licence for any model used commercially. Token Factory is newer than established inference providers, so test reliability on your workload.

## Integration Patterns

- Point an existing OpenAI SDK client at the Nebius base URL and keep the model name in configuration so you can switch endpoints per task.
- Use batch inference for offline corpora, and route interactive traffic to the fastest endpoint flavor that meets latency targets.
- Track token usage and cost per model, especially when comparing reasoning models that emit long outputs.
- Keep an alternative provider configured behind your gateway; the OpenAI-compatible interface makes failover mostly a credential and base-URL change.

## Resources

- [Nebius Token Factory](https://nebius.com/services/token-factory)
- [Documentation](https://docs.tokenfactory.nebius.com/)
- [Quickstart](https://docs.tokenfactory.nebius.com/quickstart)
- [Model catalog](https://nebius.com/token-factory/models)

## Buzz & Reception

Artificial Analysis's Nebius provider page lists measured models, speed and price; no hands-on API call was made for this entry. The official product page, model catalog, quickstart, and billing docs supplied the model counts, trial credit, batch rule, and code example above.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
