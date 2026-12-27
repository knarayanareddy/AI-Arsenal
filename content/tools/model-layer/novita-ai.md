---
id: novita-ai
name: Novita AI
type: tool
job:
  - production-serving
description: Model API and agent sandbox platform with per-token inference across language, image, audio and video
url: https://novita.ai
cost_model: usage-based
pricing_detail: Usage-based per-token LLM pricing (input, output, cache read/write) plus serverless/dedicated endpoints and Agent Sandbox resources; batch inference has an introductory 50% discount on supported models.
tags:
  - inference
  - cloud
  - local
  - llm
maturity: production
stack:
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://novita.ai/docs
github_url: null
alternatives:
  - together-ai
  - fireworks-ai
  - runpod
  - replicate
integrates_with:
  - litellm
  - openai-agents-python
  - vllm-tool
added_date: '2026-12-25'
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Broad model and sandbox catalog with usage-based pricing; evaluate per-token rates and sandbox costs against specialist providers for your workload.
status: active
phase: model-layer
audience:
  - production
  - prototype
best_when:
  - You want one API account for LLM, image, audio, video and AI search calls without operating GPU infrastructure.
  - Your agent workflow also needs hosted sandbox resources, and you can separate model API usage from sandbox billing.
avoid_when:
  - You want self-hosted inference or predictable flat monthly pricing, since Novita bills per token and resource with trial credits only when offered.
  - You need a single specialized model provider with contractual latency or capacity guarantees, which requires checking dedicated deployment terms.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: novita.ai pricing and docs (token billing, serverless and dedicated endpoints, Agent Sandbox, batch discount). Independent: Artificial Analysis Novita provider page (https://artificialanalysis.ai/providers/novita) reports measured model speed and price. No latency or price test run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Novita AI is a hosted model platform offering serverless and dedicated endpoints for LLM, image, audio and video models, along with Agent Sandbox compute and AI search services. LLM billing is usage-based with separate rates for input, output and cached tokens; sandbox and dedicated endpoint resources are priced as separate products.

## Why It's in the Arsenal

Agent applications often need more than one model type plus sandboxed execution. Novita exposes those capabilities through one platform account, which simplifies procurement and SDK setup compared with stitching together several specialized providers.

## Key Features

- Serverless and dedicated model endpoints across LLM, image, audio and video.
- Per-token pricing with cache read and write rates.
- Batch inference with an introductory 50% discount on supported models.
- Agent Sandbox resources for agent workloads.
- AI search and caching services in the same platform.

## Architecture / How It Works

Requests hit Novita's hosted API and are routed to serverless model pools or to dedicated endpoints reserved for a customer. For LLMs, billing combines input, output and cache token counts at model-specific rates. Sandbox workloads run in separate resource pools with their own billing, while batch jobs use offline capacity and a separate discount schedule. The platform manages model hosting and scaling; customers choose endpoints and monitor usage.

## Getting Started

Create a Novita account and API key, then run a representative prompt through one LLM and one media endpoint to compare rate and latency. If the agent needs code execution or long-lived tools, test Agent Sandbox separately and inspect its pricing. Enable batch mode for offline jobs where supported and track token categories in the dashboard.

## Use Cases

- Serving chat and reasoning models alongside image or audio generation in one product.
- Running batch enrichment jobs with the introductory batch discount.
- Giving an agent a hosted sandbox plus model APIs under one billing relationship.

## Strengths

- Broad model coverage across text, image, audio and video.
- Transparent token categories including cache-read and cache-write billing.
- Batch discount and dedicated endpoints give cost and capacity options.
- Agent Sandbox extends the platform beyond plain inference.

## Limitations / When NOT to Use

Novita is a hosted, proprietary platform with no self-hosted deployment for its public endpoints. Prices are model-specific and subject to change, and trial credits depend on eligibility rather than a guaranteed free tier. Sandbox, batch, model API and dedicated resources have separate pricing, so total cost requires per-product monitoring. Capacity and latency vary by model popularity, and dedicated guarantees are a commercial arrangement. Data-residency and retention terms need review for sensitive workloads.

## Integration Patterns

- Use LiteLLM or an OpenAI-compatible client for text models and a separate adapter for media endpoints.
- Send offline enrichment to batch inference and keep interactive agent calls on serverless or dedicated endpoints.
- Track token categories per feature and set account spend alerts.
- Keep sandbox usage isolated from model API budgets so one workload does not hide the cost of the other.

## Resources

- [Novita AI pricing](https://novita.ai/pricing)
- [Novita AI documentation](https://novita.ai/docs)
- [Novita AI home](https://novita.ai)
- [Artificial Analysis Novita provider page](https://artificialanalysis.ai/providers/novita)

## Buzz & Reception

Novita publishes a detailed pricing page covering model tokens, batch, endpoints and sandbox resources. Artificial Analysis's Novita provider page lists 25 models with measured model speed and price ([Artificial Analysis](https://artificialanalysis.ai/providers/novita)). No hands-on latency or price test was run here.
