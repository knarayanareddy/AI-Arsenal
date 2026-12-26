---
id: "cloudflare-ai-gateway"
name: "Cloudflare AI Gateway"
type: "tool"
job: ["production-serving","deployment","monitoring"]
description: "Cloudflare edge gateway with caching, rate limits, logging and guardrails for model API traffic"
url: "https://developers.cloudflare.com/ai-gateway/"
cost_model: "freemium"
pricing_detail: "Core gateway features (analytics, caching, rate limits) are free on all plans; log retention and Workers AI guardrails have plan/token limits."
tags: ["routing","edge","caching","guardrails"]
maturity: "production"
stack: ["typescript"]
free_tier: true
free_tier_limits: "Core features free on all plans; Workers Free keeps 100,000 stored logs total across gateways; DLP scanning is free; guardrails bill Workers AI tokens."
self_hostable: false
open_source: false
source_url: null
docs_url: "https://developers.cloudflare.com/ai-gateway/"
github_url: null
alternatives: ["litellm","portkey","openrouter","ai-gateway"]
integrates_with: ["cloudflare-workers-ai","litellm"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "recommended"
verdict_rationale: "Recommended for Cloudflare-hosted apps that need caching, rate limits and request logs with minimal setup; it is not a self-hosted option."
status: "active"
phase: "serving-and-deployment"
audience: ["production","prototype"]
best_when: ["Your application already runs on Cloudflare Workers and needs one-line model routing with caching, analytics and rate limiting.","You want prompt and response guardrails plus DLP scanning close to the edge without operating a gateway server."]
avoid_when: ["You need to self-host the gateway or run outside Cloudflare, because AI Gateway is a managed Cloudflare service.","You require long log retention on a free plan, since Workers Free stores only 100,000 logs in total across all gateways."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against developers.cloudflare.com/ai-gateway pricing and independent SI Build Lab hands-on test (https://sibuildlab.com/articles/2026-11-03-cloudflare-ai-gateway-tested, 2026-11-03). Free core features; log limits; DLP and Workers AI guardrails; test found quota visibility gap. No hands-on request test here."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Cloudflare AI Gateway is a managed proxy for model provider calls. It accepts requests through a Cloudflare endpoint, then adds analytics, caching, rate limits, request logs, data-loss-prevention scanning and optional guardrails. It is available on all Cloudflare plans and is configured in front of providers with a code change or SDK base URL.

## Why It's in the Arsenal

Teams on Cloudflare often add telemetry and retry logic after an incident. AI Gateway turns several of those controls on at the network edge, which is useful when the application is already deployed to Workers but does not justify running a separate gateway fleet.

## Key Features

- Request analytics and volume monitoring per gateway.
- Response caching and rate limiting for provider calls.
- Persistent request logs in Workers Logs or legacy logs.
- Data Loss Prevention scanning at no extra charge.
- Guardrails that evaluate prompts and responses with a Workers AI Llama Guard model; unified billing for supported providers.

## Architecture / How It Works

A gateway is an account-level proxy endpoint in Cloudflare's network. Requests from Workers, SDKs or HTTP clients pass through that endpoint before reaching the model provider. Cloudflare applies caching and rate limits, stores request metadata and content in logs, and can run DLP or guardrail checks on the payload. Guardrail evaluation is a second model inference call on Workers AI, which is why its cost scales with prompt and response length.

## Getting Started

Create an AI Gateway in the Cloudflare dashboard, connect the provider credentials and route your client through the gateway base URL or the Workers binding. Start with caching and rate limits, then enable logs or guardrails only for routes where you need them. Check the current logs pricing and retention before sending sensitive data.

## Use Cases

- Caching repeated model answers for a public chatbot at the edge while limiting origin provider spend.
- Adding a rate limit and request log to a Workers AI or third-party model call before launch.
- Scanning prompts for sensitive data or unsafe content before they reach an external provider.

## Strengths

- Setup is small for teams already deployed on Cloudflare; there is no gateway server to patch.
- Caching, rate limits, analytics and logging share one dashboard and billing surface.
- DLP scanning is included on all plans, which lowers the barrier to basic data protection.
- Guardrails can reuse Workers AI without adding another vendor relationship.

## Limitations / When NOT to Use

AI Gateway is a Cloudflare-managed service, so applications outside Cloudflare or teams with a self-hosting requirement cannot run it locally. Log storage differs between Workers Free and Paid and accounts moved to Workers Logs follow that product's retention and pricing. Guardrails depend on a specific Workers AI model and are billed as inference tokens, so cost grows with traffic. Caching can hide provider changes and needs key design for personalized or sensitive requests, and DLP or guardrail checks are only as complete as their configured profiles.

## Integration Patterns

- Route provider calls through the gateway base URL from Workers, then use Workers bindings for logging and caching knobs.
- Enable DLP and guardrails only on user-facing routes, leaving trusted batch jobs on a direct path.
- Export logs into Cloudflare analytics or Logpush for alerting on error rates and spend anomalies.
- Use caching for deterministic FAQ answers and bypass it for requests with user-specific context.

## Resources

- [AI Gateway documentation](https://developers.cloudflare.com/ai-gateway/)
- [Pricing and limits](https://developers.cloudflare.com/ai-gateway/reference/pricing)
- [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/)

## Buzz & Reception


SI Build Lab tested Cloudflare AI Gateway on 2026-11-03 and found it useful for request visibility and caching, with a gap around remaining quota visibility. Cloudflare's docs and pricing remain the official source; no hands-on request test was run for this entry.

