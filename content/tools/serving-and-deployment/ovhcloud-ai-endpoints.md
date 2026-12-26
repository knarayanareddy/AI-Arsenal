---
id: ovhcloud-ai-endpoints
name: OVHcloud AI Endpoints
type: tool
job:
  - production-serving
  - deployment
description: EU-hosted OpenAI-compatible API for 20+ open-weight text, audio, embedding and vision models with token-based billing
url: https://www.ovhcloud.com/en/public-cloud/ai-endpoints/
cost_model: usage-based
pricing_detail: Token-based billing per model. Base mode includes a 99.5% SLA and 400 requests/min per project; Batch (beta) bills at 50% of Base. New Public Cloud projects get a US$200 free trial credit.
tags:
  - inference
  - cloud
  - multimodal
  - voice
  - embeddings
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: The catalogue playground lets you test models in a free sandbox, and new Public Cloud projects receive a US$200 free trial credit; API usage is token-billed after that.
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-getting-started
github_url: null
alternatives:
  - openrouter
  - together-ai
  - groq
  - cloudflare-workers-ai
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: EU-hosted OpenAI-compatible API with 20+ open-weight models, token billing and a 99.5% SLA; a strong sovereignty option, but its catalog and rate limits are narrower than global providers.
status: active
phase: serving-and-deployment
audience:
  - production
  - prototype
best_when:
  - You need an OpenAI-compatible inference API hosted and run in the European Union with zero data retention.
  - Your application uses open-weight text, embedding, speech-to-text, text-to-speech, translation, image-generation or vision models.
  - You need predictable per-token billing, a 99.5% SLA on Base mode, and a batch mode for bulk workloads.
avoid_when:
  - You need proprietary frontier models or the widest possible model catalog; OVHcloud offers a curated set of 20+ open-weight models.
  - Your project needs more than 400 requests per minute per project or custom fine-tuning inside the same service.
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-26: OVHcloud AI Endpoints product page, catalog and getting-started/capabilities docs. OpenAI-compatible API hosted in EU with zero data retention; 20+ open-weight models across LLM, audio, embeddings, translation, image generation, vision; Base 400 req/min per project and 99.5% SLA; Batch beta at 50% price; free playground and US$200 Public Cloud trial credit. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

OVHcloud AI Endpoints is a managed model API inside OVHcloud Public Cloud. It exposes more than 20 open-weight models through an OpenAI-compatible interface, covering text generation, speech-to-text, text-to-speech, embeddings, translation, image generation and computer vision. Requests are processed in OVHcloud's European Union infrastructure, and billing is based on input and output tokens rather than a subscription.

## Why It's in the Arsenal

European teams and public-sector projects often need an inference provider that keeps processing and data in the EU without requiring them to run GPUs. AI Endpoints combines a standard OpenAI-compatible API with zero data retention and a 99.5% availability SLA on the Base tier. It is a useful comparison point against US-hosted routers and clouds when data residency drives the architecture.

## Key Features

- OpenAI-compatible API with models for chat, reasoning, coding, audio, embeddings, translation, image generation and vision.
- Base mode for continuous workloads with 400 requests per minute per project and a 99.5% SLA.
- Batch mode (beta) for bulk or deferred jobs, billed at 50% of the Base rate with a 24-hour response SLO.
- EU hosting with zero data retention beyond what is needed for billing.
- API keys managed per Public Cloud project, with a catalogue and playground for testing models.
- Integrations listed for OpenCode, Continue, Hugging Face, Pydantic AI, LlamaIndex, LiveKit, Apache Airflow and coding agents.

## Architecture / How It Works

OVHcloud hosts the models in its Public Cloud and exposes a standard API in front of them. A project-level API key authenticates a caller, the endpoint routes to the selected model, and token usage is metered for billing. Base mode handles synchronous requests with per-minute rate limits; Batch mode queues larger jobs for asynchronous processing. Because the API follows OpenAI conventions, applications can switch from another compatible provider by changing the base URL, key and model name.

## Getting Started

Create an OVHcloud Public Cloud project, open AI Endpoints in the console, and generate an API access key. Pick a model from the catalogue and copy its API URL. Point an OpenAI-compatible client at the endpoint:

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["OVH_AI_ENDPOINTS_ACCESS_TOKEN"],
    base_url="https://oai.endpoints.kepler.ai.cloud.ovh.net/v1",
)
```

Confirm the model name and API URL in the catalogue before sending production traffic. The playground lets you test a model without writing code, and the getting-started guide covers project selection and key creation.

## Use Cases

- A European SaaS application adds chat, embeddings or transcription without sending data outside the EU.
- A public-sector team needs a token-billed API with EU hosting, zero retention and a published availability SLA.
- A batch classification or labelling job uses Batch mode for lower cost and asynchronous completion.
- A developer tool connects to OVHcloud models through an OpenAI-compatible client or coding-agent integration.

## Strengths

- EU hosting and zero data retention are clear, first-class commitments.
- Standard OpenAI-compatible API reduces migration work from other providers.
- Base mode has a 99.5% SLA and explicit per-project rate limits.
- Batch mode cuts cost in half for workloads that tolerate asynchronous responses.

## Limitations / When NOT to Use

- The catalogue is curated to 20+ open-weight models, so proprietary frontier models are not available.
- Base mode allows 400 requests per minute per project; higher volume requires a quote or a different provider.
- Batch mode is still beta, has no SLA, and is suited only to deferred workloads.
- API-key management has documented IAM limitations for shared projects; administrators should check key visibility before team rollout.

## Integration Patterns

- Use the OpenAI SDK with an environment-specific base URL and key so the same code can target another compatible provider.
- Put a gateway in front of AI Endpoints when you need fallback, multi-provider routing or team-level budgets.
- Route bulk labelling and classification through Batch mode and keep interactive traffic on Base mode.
- Use catalogue API URLs per model in configuration rather than hardcoding endpoint names.
- Keep API keys in a secret manager and rotate project keys; check the IAM warning for shared projects.

## Resources

- [OVHcloud AI Endpoints product page](https://www.ovhcloud.com/en/public-cloud/ai-endpoints/)
- [AI Endpoints getting started](https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-getting-started)
- [AI Endpoints capabilities](https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-capabilities)
- [Model catalogue and prices](https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/)

## Buzz & Reception

OVHcloud's product page cites EU hosting and a 99.5% SLA; no independent benchmark or third-party review was verified for this draft on 2026-12-26.
