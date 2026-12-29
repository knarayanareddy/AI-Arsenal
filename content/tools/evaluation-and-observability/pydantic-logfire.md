---
id: pydantic-logfire
name: Pydantic Logfire
type: tool
job:
  - tracing
  - monitoring
  - evaluation
description: OpenTelemetry-native observability platform with agent views, LLM traces, SQL queries and a free 10M-record monthly tier
url: https://pydantic.dev/logfire
cost_model: freemium
pricing_detail: "Personal free: 10M telemetry records/month, 3 projects, 30-day retention, hard-capped at $0; Team $49/mo; Growth custom; $2 per million records over included usage."
tags:
  - observability
  - tracing
  - evaluation
  - cloud
  - self-hosted
maturity: production
stack:
  - python
  - typescript
free_tier: true
free_tier_limits: "10M telemetry records/month, 3 projects, 30-day retention, 1 seat plus 2 read-only guests, hard-capped at $0."
self_hostable: true
open_source: false
source_url: null
docs_url: https://docs.pydantic.dev/logfire/ai-observability
github_url: https://github.com/pydantic/logfire
alternatives:
  - langsmith
  - agentops
integrates_with:
  - pydantic-ai-tool
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "OTel-native agent and app tracing with SQL access, a real free tier and a self-hosted enterprise option; the platform is commercial while the SDK is MIT."
status: active
phase: evaluation-and-observability
audience:
  - prototype
  - production
best_when:
  - "Your agent is one part of a larger Python or TypeScript application and you need model, tool, database and HTTP spans in one OpenTelemetry trace."
  - "You want to query production traces with SQL or let a coding agent inspect them through the Logfire MCP server instead of only reading dashboards."
  - "You want to start free with a hard monthly record cap, then move to a paid or self-hosted enterprise plan when retention, seats or compliance needs grow."
avoid_when:
  - "You require the entire observability backend to be open source; the Python SDK repository is MIT, but the hosted platform and enterprise self-hosting are commercial."
  - "You only evaluate offline datasets and need an experiment-first harness; Logfire observes running applications and integrates with pydantic-evals, but it is not a standalone benchmark runner."
  - "Your frontend and backend teams cannot agree on OpenTelemetry instrumentation, because Logfire's value depends on consistent spans and resource attributes across both sides."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: pydantic.dev/logfire, AI observability docs, pricing, GitHub pydantic/logfire (4,630 stars, MIT SDK, pushed 2026-12-28), and 2026-12-16 frontend observability GA post. Platform commercial; no hands-on run."
buzz_sources: []
---

## Overview

Pydantic Logfire is an observability platform from the team behind Pydantic Validation. It is built on OpenTelemetry and records traces, metrics and logs for an application, with specific views for LLM and agent runs: prompts and responses, tool calls, token usage, estimated cost, agent spans and evaluation results. Logfire also exposes a SQL workbench and an MCP server so a developer or coding agent can query production telemetry directly. On 2026-12-16, Pydantic announced that Frontend Observability was generally available on every plan, linking browser page loads, Core Web Vitals and slow interactions to the same trace as the backend agent and database calls. The Python SDK is MIT-licensed; the hosted platform is a commercial service.

## Why It's in the Arsenal

A common failure mode in AI products is a split view: the frontend team sees a slow click, the backend team sees an API call, and the AI team sees an LLM trace, with no shared request identifier. Logfire's pitch is one OpenTelemetry trace across those layers. For agent engineers, the useful parts are the Agents view, conversation and tool-call inspection, token and cost tracking, pydantic-evals integration and SQL access. The entry is marked solid-choice rather than recommended because the product is commercial, its self-hosted path is an enterprise option, and this entry did not test agent traces in a live project. The free tier is concrete enough to pilot: 10 million records per month with a hard $0 cap.

## Key Features

- OpenTelemetry-native ingestion for traces, metrics and logs from Python, TypeScript and other runtimes, with automatic instrumentation for popular frameworks.
- Agents view that discovers agent runs from OpenTelemetry GenAI `invoke_agent` spans and OpenInference spans, and shows prompts, tool calls, token usage and cost.
- Conversation panels, tool-call inspection, LLM cost monitoring and pydantic-evals integration for systematic tests.
- SQL workbench with PostgreSQL-compatible syntax over telemetry, plus a Logfire MCP server that lets a coding agent query the same data.
- Frontend Observability, generally available on every plan since 2026-12-16: page loads, Core Web Vitals (LCP, INP, CLS), slow interactions, slow requests and browser errors in the same trace as the backend. Session Replay, source maps and CSP monitoring were in beta at launch.
- Commercial plans with a Personal tier that is free forever, Team at $49/month, and Growth or Enterprise options that add seats, retention, SSO, compliance and self-hosting.

## Architecture / How It Works

Applications instrument themselves with an OpenTelemetry SDK or a Logfire SDK wrapper and export spans, metrics and logs to a Logfire project. Each project has a write token; `logfire.configure()` sets up the exporter, and framework instrumentors attach attributes to spans for model calls, tool calls, retrieval and HTTP or database work. The Agents view reads OpenTelemetry GenAI attributes: a span with `gen_ai.operation.name = 'invoke_agent'` becomes an agent run, and OpenInference `AGENT` spans are also recognised. Frontend telemetry uses a browser SDK that records page loads, Web Vitals and interaction traces and links the browser trace to the backend request. Logfire stores the records and exposes them through dashboards, a SQL workbench and an MCP server. Pricing is one record-based meter across AI observability, evals, application performance and infrastructure; the Personal plan stops accepting overage at 10 million records rather than billing beyond it.

## Getting Started

The README's documented path installs the Python SDK and CLI, then authenticates and selects a project:

```bash
pip install logfire
uvx logfire-cli auth
uvx logfire-cli init
```

Then configure the SDK at application start and add framework instrumentation as needed:

```python
import logfire

logfire.configure()
logfire.info("Agent request started", user_id="demo")
```

For a TypeScript frontend, follow the browser instrumentation guide and send spans to the same project so the click and the backend agent share a trace. Start with one service and one agent run, inspect the Agents view, then add pydantic-evals or the MCP server.

## Use Cases

1. **End-to-end agent request**: a user clicks a button, the frontend calls an API, the API invokes an agent and the agent runs a database query and a model call. A single trace shows where the latency and cost went.
2. **Production agent debugging**: an agent run returns a wrong answer; the Agents view shows the prompt, tool calls, retrieved context and token cost, and the SQL workbench filters the affected runs.
3. **Coding-agent investigation**: a developer asks a coding agent to query production traces through the Logfire MCP server, then inspects the query and result beside the code change.
4. **Frontend performance regression**: a slow page load is traced from a poor LCP or INP reading to the DOM element, the API request and the database query behind it.
5. **Free pilot**: a small team instruments one agent and stays inside the Personal plan's 10 million records per month and 30-day retention while proving value.

## Strengths

- OpenTelemetry is the base layer, not an add-on: spans from model calls, HTTP clients, databases and browser sessions can share a trace and query model.
- The Agents view recognises both OpenTelemetry GenAI and OpenInference span conventions, so it can show Pydantic AI, LangChain, OpenAI SDK and other instrumented frameworks without a bespoke Logfire integration for every one.
- SQL access and an MCP server turn observability data into something a coding agent can query directly, which is a different workflow from clicking through fixed dashboards.
- The Personal plan is genuinely free with a hard cap rather than a trial, and paid overage on Team and Growth is a simple $2 per million records above the included amount.

## Limitations / When NOT to Use

- The platform is commercial even though the Python SDK repository is MIT-licensed. A team that requires an open-source backend should choose Langfuse or LangWatch instead; Logfire self-hosting is listed as an enterprise option, not a free community deployment.
- Records are metered across all signals, not just LLM calls. A busy application that emits verbose logs and metrics can reach the 10 million record limit before its agent traffic does, and the Personal plan then limits what it will accept instead of billing overage.
- Logfire is an observability platform, not a dataset-first evaluation harness. pydantic-evals integration helps run tests, but offline dataset versioning, experiment comparison and CI gates are not the core product; pair it with an eval tool when that is the main need.
- Frontend Observability became generally available on 2026-12-16, and Session Replay, source maps and CSP monitoring were still in beta on every plan at that date. Plan for beta behaviour in those features and re-check their status before depending on them.
- The quality of the Agents view depends on semantic-convention attributes. Custom instrumentation that emits model spans without `gen_ai` or OpenInference attributes will appear as ordinary traces or miss the agent grouping.

## Integration Patterns

- **Pydantic AI and Python frameworks**: install the Logfire SDK, call `logfire.configure()` once at startup, and instrument Pydantic AI, FastAPI, SQLAlchemy or HTTPX. The Agent view then reads the generated GenAI spans without extra mapping.
- **Browser to backend trace**: use the Logfire browser SDK for Core Web Vitals and interactions, propagate trace context through the API request, and instrument the backend agent and database with OpenTelemetry. This is the pattern the 2026-12-16 frontend observability launch demonstrates.
- **Coding agent over MCP**: connect the Logfire MCP server with a scoped token and let an agent query traces with SQL. Restrict the token scope and review generated SQL before running it against production data.
- **Adjacent tools**: compare with LangSmith for LangChain-centric tracing and datasets, AgentOps for session replay across agent frameworks, and Langfuse or LangWatch when the backend must be open source. Logfire's distinction is the OpenTelemetry-native full-stack trace plus SQL and MCP access.

## Resources

- [Pydantic Logfire](https://pydantic.dev/logfire)
- [AI and LLM observability documentation](https://docs.pydantic.dev/logfire/ai-observability)
- [Agents view documentation](https://pydantic.dev/docs/logfire/observe/agents)
- [Frontend Observability launch, 2026-12-16](https://pydantic.dev/articles/frontend-observability-launch)
- [Frontend observability changelog](https://pydantic.dev/changelog/frontend-observability-ga)
- [Pricing](https://pydantic.dev/pricing)
- [GitHub repository for the SDK](https://github.com/pydantic/logfire)

## Buzz & Reception

Pydantic's changelog lists "Frontend observability is generally available" on 2026-12-16, covering Core Web Vitals, slow pages, interactions and browser errors in the same trace as the backend on every plan. The repository had 4,630 stars, an MIT licence and a push on 2026-12-28 when checked. The product is established, but the 2026-12-16 launch is the window event recorded here; no independent benchmark or hands-on test was performed.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
