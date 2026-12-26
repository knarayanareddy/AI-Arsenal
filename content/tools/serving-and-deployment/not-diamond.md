---
id: not-diamond
name: Not Diamond
type: tool
job:
  - production-serving
  - orchestration
description: Intelligent model router for coding-agent sessions that picks a model and reasoning effort for each step
url: https://www.notdiamond.ai/
cost_model: usage-based
pricing_detail: Pay-as-you-go at $0.05 per million tokens routed; Enterprise adds volume discounts, SSO and privacy-preserving deployment. Access is through a gated early-access waitlist.
tags:
  - routing
  - agents
  - efficiency
maturity: beta
stack:
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://code.notdiamond.ai/docs/
github_url: null
alternatives:
  - requesty
  - portkey
  - litellm
  - openrouter
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: watching
verdict_rationale: Early-access router for long-horizon coding agents; layers per-step model and reasoning-effort selection on an existing gateway, but gated access and vendor-reported savings call for a pilot.
status: active
phase: serving-and-deployment
audience:
  - production
  - prototype
best_when:
  - You run coding agents across several models and want routing decisions per session step rather than a fixed model per task.
  - You already have a provider account or gateway and want a routing layer that keeps raw prompts and code out of the vendor's service.
  - You want to trade reasoning effort and model choice against total session cost without rewriting the agent harness.
avoid_when:
  - You need a standalone API gateway, key vault or observability platform; Not Diamond routes recommendations but does not terminate the model call.
  - You cannot use an early-access product or require self-hosted routing inside your own network.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: notdiamond.ai and code.notdiamond.ai/docs. Independent: SeedVision router benchmark (https://www.seedvision.fr/en/blog/llm-routers-tested-most-barely-route-at-all) found Not Diamond's quality/cost varied by setting (87.5% at $0.0787 at knob 0), so vendor savings are not universal. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Not Diamond builds model-routing infrastructure, and its current product focused on software engineering is Not Diamond Code. It is not a gateway. A lightweight local proxy runs beside the coding-agent harness, derives session metadata, and asks Not Diamond's optimization service which model and reasoning effort to use for each step. The actual model request still goes through the customer's configured provider or gateway.

## Why It's in the Arsenal

Gateways decide how to forward a request and often add fallbacks, budgets and caching. Not Diamond addresses a different question: at this point in a long coding session, which model and reasoning level will finish the work at the lowest total cost? That routing problem becomes important when agents make dozens of calls per task and a single frontier model is wasteful for routine steps.

## Key Features

- Per-step selection of both model and reasoning effort for coding-agent sessions.
- A local proxy that sends derived metadata, not raw prompts, code, inputs or outputs.
- Routing that considers expected downstream work, cache state, sub-agent structure and session outcomes.
- Multi-provider and multi-harness support, with IDE extensions, Claude Desktop and GitHub Actions integrations listed in the docs.
- Continuous learning from usage telemetry such as token and session metadata.
- Usage and savings dashboards for teams.

## Architecture / How It Works

The local proxy intercepts requests from the coding-agent harness and computes local features: payload semantics, KV-cache state, implicit feedback, session history, compaction events and the sequence of prior recommendations. Only that metadata goes to the Not Diamond service, which returns a routing recommendation for model and reasoning effort. The proxy then lets the request run through the user's provider or gateway. No raw prompt or code is sent to Not Diamond according to its docs, which is the key design choice for teams that cannot share source code with a routing vendor.

## Getting Started

Request access through the Not Diamond Code waitlist; the docs say the product is gated and the team enables a workspace after follow-up. Once enabled, install the IDE extension or local proxy for the supported coding harness, connect it to the provider or gateway you already use, and run a session. The docs cover configuration, CI tokens, internal-gateway integration and troubleshooting. There is no self-serve signup flow today.

## Use Cases

- A platform team wants coding agents to use stronger models for planning or debugging and cheaper models for routine edits.
- An engineering organization wants to cut coding-agent spend without changing harness prompts or switching gateways.
- Security-conscious teams need routing metadata separated from source code.
- Teams operating several coding harnesses want consistent model-selection policy across them.

## Strengths

- Routing is separated from gateway traffic, so it can sit behind an existing provider setup or gateway.
- Privacy-preserving routing uses derived metadata rather than raw prompts and code.
- Reasons about reasoning effort and KV-cache state, not only model name and price.
- Focused on coding agents, with harness and CI integrations rather than a generic chatbot router.

## Limitations / When NOT to Use

- Early access is gated, so availability and onboarding are not self-serve.
- The product is not a gateway: billing, key storage, fallback and observability still belong to the provider or gateway.
- Savings and latency are vendor-reported in the FAQ; this entry has not measured them against a customer workload.
- The local proxy and optimization service add another dependency in the request path, and routing metadata still leaves the developer machine.

## Integration Patterns

- Put Not Diamond between an existing LiteLLM or Portkey gateway and the coding harness instead of replacing the gateway.
- Use a dedicated API key or gateway rule for routed sessions so cost dashboards separate coding-agent traffic.
- Enable CI tokens for automated agents, then compare session cost and completion rate against a fixed-model baseline.
- For regulated codebases, confirm the metadata boundary and data-retention terms before enabling routing.

## Resources

- [Not Diamond](https://www.notdiamond.ai/)
- [Not Diamond Code documentation](https://code.notdiamond.ai/docs/)
- [Not Diamond pricing](https://www.notdiamond.ai/pricing)
- [Not Diamond Code waitlist](https://www.notdiamond.ai/code-waitlist)

## Buzz & Reception

Not Diamond's FAQ reports 20-40% cost savings and 100-150ms added latency; SeedVision's independent router benchmark found quality and cost varied by setting. No hands-on test was run here.
