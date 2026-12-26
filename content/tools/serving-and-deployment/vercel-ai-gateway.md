---
id: "vercel-ai-gateway"
name: "Vercel AI Gateway"
type: "tool"
job: ["production-serving","deployment","orchestration"]
description: "Vercel-managed gateway that gives apps and coding agents one API for many models with routing and observability"
url: "https://vercel.com/ai-gateway"
cost_model: "usage-based"
pricing_detail: "Available on all Vercel plans; model usage is billed through Vercel or your provider keys, and Token Pass is a monthly subscription for featured open-weight models."
tags: ["routing","llm","agents"]
maturity: "production"
stack: ["typescript"]
free_tier: true
free_tier_limits: "Available on all Vercel plans, including Hobby; model usage is billed on top of the plan. Token Pass adds a monthly subscription for featured open-weight models."
self_hostable: false
open_source: false
source_url: null
docs_url: "https://vercel.com/docs/ai-gateway"
github_url: null
alternatives: ["openrouter","portkey","litellm","llmgateway"]
integrates_with: ["vercel","openrouter","openai-agents-python"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Convenient when your app or coding agents already use Vercel; model pricing and provider terms still need tracking outside the dashboard."
status: "active"
phase: "serving-and-deployment"
audience: ["production","prototype"]
best_when: ["You build on Vercel or the AI SDK and want one API key, model routing and fallback across text, image, video, speech and embedding models.","You want to point coding agents such as Claude Code or Codex at a gateway to switch models or use Token Pass open-weight models."]
avoid_when: ["You need an on-premises or multi-cloud gateway, because Vercel AI Gateway is a hosted service and cannot be self-hosted.","You need fully predictable per-token bills independent of Vercel plan rules, since provider pricing and plan usage remain separate line items."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against vercel.com/ai-gateway/docs and independent Zack Proser hands-on review (https://zackproser.com/blog/vercel-ai-gateway-review, 2026-08-02). Available on all plans; AI_GATEWAY_API_KEY; model routing/fallback; AI SDK/coding-agent entry points; 480 models; $5 monthly credits. No hands-on call test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Vercel AI Gateway is a hosted model gateway for Vercel applications and coding agents. Applications call one endpoint with a model identifier such as a provider-slug pair, and the gateway routes the request, exposes observability and supports fallbacks. Vercel documents text, image, video, speech, transcription and embedding use through the same key.

## Why It's in the Arsenal

Vercel is a common deployment target for AI prototypes, and its gateway lets a team switch providers or add a fallback without editing every SDK call. It is also one of the more direct ways to route coding agents through a managed model layer with a single API key.

## Key Features

- One API key and endpoint for models from multiple providers, including multimodal models.
- Model fallbacks and routing with the AI SDK or OpenAI/Anthropic-compatible clients.
- Request observability inside the Vercel dashboard.
- Token Pass subscription for featured open-weight models used by coding agents.
- Works with AI SDK, cURL, Python and existing provider SDKs.

## Architecture / How It Works

The gateway accepts provider-qualified model names and translates requests into each provider's API format. It applies routing and fallback configuration, attaches usage accounting, and returns a response in the caller's chosen format. Because it sits between your app and provider accounts, credentials can live with Vercel or be supplied by the project, while model provider terms still apply per request.

## Getting Started

Create a gateway API key in Vercel, set it as `AI_GATEWAY_API_KEY`, and call a model identifier with the AI SDK or an OpenAI-compatible client. For coding agents, use the documented routing setup for Claude Code, Codex or similar tools. Review the usage and billing pages before enabling fallbacks or open-weight Token Pass models in production.

## Use Cases

- A Next.js assistant that falls back from a primary provider to a secondary model during outages.
- A team using several coding agents that wants one gateway key and model catalog.
- Generating images, speech or embeddings through the same project credentials as chat traffic.

## Strengths

- Pairing with AI SDK is direct, with no proxy server to run.
- One key covers a broad model catalog and several modalities.
- Coding-agent routing and Token Pass give a managed path for open-weight models.
- Observability and usage sit beside the deployment platform many frontend teams already use.

## Limitations / When NOT to Use

The service is hosted only and tied to Vercel accounts and terms, so it is not suitable when data or traffic must stay in your own network. Vercel plan availability does not mean model calls are free: provider inference, Token Pass and plan charges are separate, and prices follow each model's listing. Gateway behavior and catalog availability can change with provider agreements. Teams that need self-hosted routing, custom provider adapters or policy hooks may prefer LiteLLM or Bifrost.

## Integration Patterns

- Set the gateway as the base URL for AI SDK calls and keep provider names in model strings.
- Configure a primary and fallback model per workload, then alert on provider error rates in the Vercel dashboard.
- Route Claude Code or Codex through the gateway when you want to swap open-weight models without changing local configs.
- Track spend per project and use gateway keys as environment-scoped secrets.

## Resources

- [Vercel AI Gateway](https://vercel.com/ai-gateway)
- [AI Gateway documentation](https://vercel.com/docs/ai-gateway)
- [Vercel pricing](https://vercel.com/pricing)

## Buzz & Reception


Zack Proser used Vercel AI Gateway for two weeks in mid-2026 with Claude Code and measured cost and latency while switching models through its public table. Vercel's docs and pricing remain the official source; no hands-on call test was run for this entry.

