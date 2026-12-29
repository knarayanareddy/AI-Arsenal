---
id: miser
name: Miser
type: tool
job:
  - production-serving
description: "Rust AI gateway that classifies request complexity with TypeSafe Jev, routes OpenRouter calls by tier and adds DLP and caching"
url: https://github.com/rShetty/miser
cost_model: open-source
pricing_detail: "Gateway is MIT-licensed and free to self-host; you pay OpenRouter for model calls and optionally TypeSafe for Jev classification."
tags: [inference, routing, caching, guardrails, security, openai, self-hosted, new-arrival]
maturity: beta
stack: [rust]
free_tier: true
free_tier_limits: "Full gateway code is free under MIT; model and classifier API usage are billed by OpenRouter and TypeSafe."
self_hostable: true
open_source: true
source_url: https://github.com/rShetty/miser
docs_url: https://github.com/rShetty/miser/blob/main/docs/README.md
github_url: https://github.com/rShetty/miser
alternatives:
  - openrouter
  - litellm
  - requesty
integrates_with:
  - openrouter
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Interesting cost-routing design with detailed docs, but it is early, depends on OpenRouter and TypeSafe Jev, and has no production track record."
status: active
phase: serving-and-deployment
audience:
  - prototype
  - production
best_when:
  - "You route OpenAI-compatible traffic through OpenRouter and want to classify request complexity before choosing a cheap or strong model tier."
  - "You need inline DLP, exact or semantic caching, budgets and per-key policies in a self-hosted Rust gateway with a single OpenAI-compatible endpoint."
avoid_when:
  - "You use a provider other than OpenRouter or need a vendor-neutral gateway; Miser's routing path is built around OpenRouter."
  - "You need a maintained release cadence and vendor support; the repository has no GitHub releases, seven stars on 2026-12-28 and no hosted option."
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=51071605
    date: '2026-12-27'
    description: "Show HN post for Miser drew 4 points on 2026-12-27."
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: README/docs, MIT licence; repo created 2026-08-09, pushed 2026-12-27, 7 stars; Show HN 2026-12-27 (item 51071605, 4 points); no GitHub releases. Benchmarks are author-reported; no hands-on test."
---

## Overview

Miser is a Rust-based AI gateway that routes OpenAI-compatible chat requests through OpenRouter. Its distinguishing feature is a request classifier: Miser sends the prompt to TypeSafe's System One evaluation model, Jev, to estimate task complexity and route to the model configured for that tier. An optional catalogue mode can also choose cheaper eligible models. When no TypeSafe key is configured, a heuristic classifier mode can route without the external classifier.

The repository was created in August 2026 and was pushed on 2026-12-27, the same day a Show HN post drew 4 points. It ships extensive docs for setup, routing, DLP, benchmarks and operations, plus a Dockerfile and hardened systemd unit. It has no GitHub releases and is recorded as a watching entry.

## Why It's in the Arsenal

Most gateways route by static rules, price tables or provider order. Miser adds an explicit complexity-classification step before routing, which is a different way to cut cost on mixed workloads: send short or simple requests to a smaller model and reserve a strong model for hard ones. It also combines that with inline data-loss prevention, exact and semantic caching, quality-gate escalation and per-key policies, making it a compact example of several cost and safety controls in one gateway.

The December Show HN post makes it timely. The project is early and tied to OpenRouter and Jev, so it belongs on the watch list for teams experimenting with tiered routing.

## Key Features

- OpenAI-compatible `POST /v1/chat/completions` and `GET /v1/models`.
- Jev-based complexity classification with configurable model tiers; optional heuristic mode without a classifier key.
- Optional catalogue routing to pick cheaper eligible models.
- Inline data-loss prevention with hot-reloadable policies; DLP and semantic caching are off by default.
- Exact and semantic response caching.
- Quality-gate escalation when a response fails a configured check.
- Budgets, quotas and per-key policies.
- Admin API for keys, DLP policies, catalogue, audit and usage.
- Health endpoints `/health/live`, `/health/ready` and Prometheus `/metrics`.
- Dockerfile and a hardened systemd service unit.

## Architecture / How It Works

Miser runs one Rust gateway process that exposes the OpenAI chat-completions and model-list endpoints on a configurable listener. A request passes key authentication and policy checks, then the classifier stage assigns a complexity tier. In Jev mode the gateway calls TypeSafe's System One model with the request and maps the result to a tier; in heuristic mode it uses local rules. The router then selects an OpenRouter model for that tier or from an optional catalogue, applies caching and DLP where enabled, and forwards the request to OpenRouter.

The README describes a single measured Jev run with 89.7% exact and 100% adjacent-tier accuracy on 116 held-out cases and 6.9% under-routing, plus a historical 10-case quality benchmark scoring 0.97 mean quality versus 0.90 for OpenRouter Auto. Those figures are author-reported. The repository also keeps the original Bun/TypeScript prototype under `prototypes/typescript` for comparison. Deployment uses a non-root image and a systemd unit; secrets and state directories are configured outside the service.

## Getting Started

The README requires an OpenRouter API key and, for Jev classification, a TypeSafe console key. Start from a local listener config:

```bash
export OPENROUTER_API_KEY='replace-with-your-openrouter-key'
export JEV_API_KEY='replace-with-your-typesafe-key'
export MISER_ADMIN_KEY="$(openssl rand -hex 32)"

sed 's/^host = "0.0.0.0"/host = "127.0.0.1"/' config/miser.toml > miser.local.toml
cargo run -p miser-gateway -- --config miser.local.toml
```

In another terminal, check liveness with `curl -fsS http://127.0.0.1:8787/health/live`. For a first run without Jev, set `classifier.mode = "heuristic"` in the config; OpenRouter still requires its provider key. Follow `docs/SETUP.md` for persistent credentials, client keys, admin API access and agent wiring.

## Use Cases

1. **Mixed-difficulty chat workloads**: a support assistant sends simple classification and FAQ requests to a cheaper tier while escalating complex cases to a stronger OpenRouter model.
2. **Cost-capped prototyping**: a developer puts Miser in front of an existing OpenAI client to add caching, budgets and per-key quotas without changing application code.
3. **DLP testbed**: a security team enables inline DLP policies to inspect whether prompts leak account numbers or keys before they leave the service boundary.
4. **Routing evaluation**: an engineer compares Jev tiering with heuristic routing on their own traffic and checks the quality-gate escalation rate.

## Strengths

Miser combines several useful gateway functions in one small Rust service: provider routing, DLP, caching, budgets and quality-gate escalation. The documentation set is broad and practical, covering security, operations, formal specification and benchmarks. The optional heuristic classifier lets teams start without a TypeSafe key, and the systemd and Docker artifacts make self-hosting straightforward. The project is also honest about the prototype heritage and keeps the TypeScript implementation available for comparison.

## Limitations / When NOT to Use

Miser's core routing path depends on OpenRouter and, for complexity classification, TypeSafe's Jev model. That adds two external dependencies and two billing relationships; teams using Anthropic, Bedrock or self-hosted models directly would need a different gateway. The routing accuracy and quality figures come from the project's own small evaluations, including a 116-case classifier test and a historical 10-case quality comparison, and were not independently reproduced. The repository has no GitHub releases and had 7 stars on 2026-12-28, so versioning and breaking changes are not formalised. DLP and semantic caching are off by default and need configuration and testing before they protect anything. The gateway is self-hosted only, and there is no paid support or SLA. This review checked the documentation only.

## Integration Patterns

Point OpenAI-compatible clients at `http://127.0.0.1:8787/v1` and keep OpenRouter credentials in the gateway's environment rather than in each application. Start in heuristic mode to validate routing and caching, then enable Jev classification after measuring tier accuracy on a sample of real prompts. Use per-key budgets and client keys for each application so one workload cannot exhaust the shared OpenRouter balance. Enable DLP policies in audit mode first, inspect flagged matches, then turn on blocking; keep semantic caching disabled until you have checked that cached answers are acceptable for your data freshness needs. Export `/metrics` into your existing Prometheus monitoring and watch escalation and provider-error counters.

## Resources

- [GitHub repository](https://github.com/rShetty/miser)
- [Documentation index](https://github.com/rShetty/miser/blob/main/docs/README.md)
- [Install guide](https://github.com/rShetty/miser/blob/main/docs/SETUP.md)
- [Architecture and runtime behaviour](https://github.com/rShetty/miser/blob/main/docs/ARCHITECTURE.md)
- [Benchmarks](https://github.com/rShetty/miser/blob/main/docs/BENCHMARKS.md)
- [Show HN discussion](https://news.ycombinator.com/item?id=51071605)

## Buzz & Reception

A Show HN post for Miser drew 4 points on 2026-12-27, the same day the repository was pushed. The project had 7 stars on 2026-12-28 and no GitHub releases. No independent review or benchmark was identified; metrics in the README are author-reported.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
