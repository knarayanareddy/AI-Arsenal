---
id: dash0-ai-observability
name: Dash0 AI Observability
type: tool
job:
  - tracing
  - monitoring
  - evaluation
description: OpenTelemetry-native AI observability in Dash0 that maps agents, models and MCP tools, replays conversations and runs LLM-judge evals
url: https://www.dash0.com/ai-observability
cost_model: usage-based
pricing_detail: "Consumption-based pricing: $0.06 per 1M spans ingested, $0.54 per 1M stored 30 days, $0.60 per AI credit for Evals; 14-day unlimited free trial."
tags:
  - observability
  - tracing
  - monitoring
  - evaluation
  - cloud
maturity: production
stack:
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://www.dash0.com/docs/dash0/ai/observability/agents
github_url: null
alternatives:
  - langsmith
  - agentops
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "General-purpose OTel backend with imported GenAI semantics; best when agents already live beside APM traces, weaker as a standalone eval lab."
status: active
phase: evaluation-and-observability
audience:
  - production
best_when:
  - "Your agents already emit OpenTelemetry GenAI spans into a backend used for services, and you want agent, model and MCP failure maps beside latency and logs."
  - "You need to read production conversations and add LLM-judge evals without sending GenAI telemetry through a separate LLM-only tool."
  - "You accept consumption-based pricing on spans, retained storage and AI credits and want one bill for APM and AI observability."
avoid_when:
  - "You want a dedicated agent-eval platform with offline dataset versioning and experiment workflows; Dash0's Evals judge sampled production spans, not a full eval harness."
  - "You cannot send traces and conversation content to a managed SaaS backend, because the page describes agents working from OpenTelemetry spans sent to Dash0."
  - "You need a permanent free tier; Dash0 offers a 14-day trial and then bills by ingestion, storage and AI credits."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: Dash0 AI Observability page, Agents/Conversations/Evals docs, changelog GA post dated 2026-12-17, and pricing page. Agents, Conversations and Evals became generally available; telemetry and AI-credit prices checked; no hands-on run."
buzz_sources: []
---

## Overview

Dash0 AI Observability is the agent-focused layer of Dash0's OpenTelemetry-native observability platform. It reads GenAI spans that an application already sends over OTLP and turns them into three views: Agents, which maps each agent, model, tool and MCP server with turns, errors, p95 duration and cost; Conversations, which groups a session into a transcript with tool calls and an Agent0 summary; and Evals, which uses an LLM judge to score a sample of spans. Dash0 announced all three as generally available on 2026-12-17 after a beta period. The product is a managed service with consumption pricing, not an open-source tracing library.

## Why It's in the Arsenal

Agent teams often end up with two stacks: an APM or OpenTelemetry backend for service latency and a separate tool for LLM prompts and evals. Dash0's argument is that the same GenAI spans can power both. The Agents map answers which failed tool or model sits behind a slow customer interaction, Conversations shows what the user actually saw, and Evals put a quality score beside cost and latency. That is useful when the agent is part of a larger application. It is less useful when the team wants a dedicated dataset and experiment platform for offline evaluation, because Evals here sample production spans rather than replace an eval harness.

## Key Features

- Agent map built from OpenTelemetry GenAI spans: every agent, model, tool and MCP server with turns, failed calls, p95 duration and estimated cost, compared with the previous period.
- Conversation view with the full user and assistant transcript, tool calls, token usage, estimated cost, an Agent0 summary and a flow diagram.
- Evals that select GenAI spans by filter and sampling rate, send them to a judge model, and return a numeric, boolean or categorical verdict with a one-sentence explanation.
- Eval results on the agent page, including score distributions against passing thresholds and pass/fail shares.
- Consumption controls: budget limits, spam filters and a cost forecast on the same platform as logs, metrics, traces, dashboards, alerting and Kubernetes monitoring.

## Architecture / How It Works

Dash0 ingests OpenTelemetry traces, metrics, logs and web events over OTLP; its distributions wrap the upstream SDKs for languages such as Python, Node.js, Java, .NET and Ruby. For AI observability, Dash0 looks for spans that follow the OpenTelemetry GenAI semantic conventions, including `gen_ai.operation.name` and agent and tool attributes. The Agents view builds a dependency map from the service and operation attributes in those spans and joins them with evaluation results stored for the same spans. An eval is defined per dataset: a trigger and span filters choose the matching GenAI spans, a sampling share controls how many go to the judge, and the judge returns a typed result. Conversations group turns by conversation identifier and render the messages and tool calls as a transcript. The AI credit meter is shared by Agent0, AutoMerge and Evals; one eval credit covers 250 evaluations, according to the pricing page.

## Getting Started

Dash0's documented Python distribution can auto-instrument an application and export over OTLP:

```bash
pip install dash0-opentelemetry
export DASH0_OTEL_COLLECTOR_BASE_URL="<your-dash0-ingress-url>"
export OTEL_EXPORTER_OTLP_HEADERS="Authorization=Bearer $DASH0_AUTH_TOKEN,Dash0-Dataset=default"
opentelemetry-instrument python app.py
```

The organization-specific ingress address and token come from Dash0 onboarding or the organization's manage screen; the placeholder is not a live endpoint. After spans arrive, open **AI Observability → Agents** to confirm that agents and MCP servers are detected, then create an eval on a small sample before enabling it across a dataset.

## Use Cases

1. **Cross-layer incident triage**: a support agent gives a wrong answer and the team needs to see the full chain from the user request through the model call, the failed MCP tool and the backend service it called, in one trace.
2. **Production quality sampling**: an LLM judge scores a sample of agent answers for correctness, relevance or tone, and the agent page shows the pass rate beside latency and cost.
3. **Agent cost and failure review**: the Agents view highlights errored tool calls and p95 response time, while the dependency map shows whether one failing MCP server affects several agents.
4. **Consolidating APM and LLM telemetry**: a team already using Dash0 for services adds GenAI spans instead of onboarding another observability vendor.

## Strengths

- Reuses OpenTelemetry GenAI spans rather than requiring a proprietary LLM tracing SDK, so service, database and agent spans can share one trace context and one retention policy.
- The Agents view goes beyond a trace list: it aggregates error rates, p95 duration and cost per agent and connects them to model, tool and MCP dependencies.
- Evals are embedded next to traces and conversations, which shortens the path from a low quality score to the specific sampled span and transcript behind it.
- Pricing is transparent about the metering units: spans and logs per million, storage per million per 30 days, retention extensions, and AI credits for judge-based features.

## Limitations / When NOT to Use

- Dash0 AI Observability ships only as part of Dash0's hosted platform. There is no installable server or community edition described on the product page, so prompt text, tool arguments and conversation transcripts must be sent to the vendor's cloud. Teams that need telemetry to remain in their own network should exclude this option regardless of how useful the agent map looks.
- The evaluation feature is a sampled production judge, not an experiment tracker. It picks spans with filters, sends a share to a judge model and records typed verdicts; it has no golden dataset versioning, replayable offline runs or CI-gate comparison. If your process requires a pre-merge regression suite, keep promptfoo, DeepEval or inspect-ai in the stack.
- Every signal and every judge run has a meter. Ingestion costs $0.06 per million spans, retained spans cost $0.54 per million for 30 days, and Evals consumes AI credits at one credit per 250 evaluations ($0.60 per credit). A noisy agent fleet can accumulate cost in storage and judge calls quickly, and there is no perpetual zero-cost plan.
- The agent map depends on OpenTelemetry GenAI semantic conventions. If your instrumentation emits only generic spans or custom attributes, the Agents and Conversations views will be sparse or miss the agent entirely; verify with a representative trace before rolling out.
- Agents, Conversations and Evals reached general availability on 2026-12-17 after a beta. This analysis relies on the official page and documentation fetched on 2026-12-28 and did not exercise the product.

## Integration Patterns

- **Instrument once, view twice**: keep the application's OpenTelemetry SDK and route agent spans to Dash0 alongside service traces. Use the same dataset and auth token for AI views and APM, and check that the GenAI semantic conventions are enabled in the instrumentation.
- **Judge a sample, not all traffic**: create an eval with a span filter for one agent and a sample share, then compare score trends with latency and cost on the Agents view. Judge tokens and AI credits are billed, so sample rate is both a cost and a statistical choice.
- **Pair with an eval harness**: use promptfoo, DeepEval or inspect-ai for offline golden-set regression tests, and use Dash0 Evals for production sampling. The two answer different questions: "did this change break the test set?" versus "are live conversations passing quality checks?"
- **Compare before adopting**: LangSmith bundles tracing, datasets and evaluators for LangChain-style workflows; AgentOps targets agent session replays and framework integrations; Dash0 fits when the deciding factor is an existing OpenTelemetry/APM estate and one backend for infrastructure and AI telemetry.

## Resources

- [Dash0 AI Observability](https://www.dash0.com/ai-observability)
- [Agents documentation](https://www.dash0.com/docs/dash0/ai/observability/agents)
- [Conversations documentation](https://www.dash0.com/docs/dash0/ai/observability/conversations)
- [Evals documentation](https://www.dash0.com/docs/dash0/ai/observability/evals)
- [GA changelog entry, 2026-12-17](https://www.dash0.com/changelog/ai-observability-is-generally-available)
- [Pricing](https://www.dash0.com/pricing)

## Buzz & Reception

Dash0's changelog entry "AI Observability is generally available: Agents, Conversations and Evals" is dated 2026-12-17 and states that all three views left beta for every organization. The pricing page lists Evals as a new AI-credit feature at $0.60 per credit and one credit per 250 evaluations. No independent benchmark or third-party review of the AI views was found in the window; the entry is source-verified but not hands-on tested.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
