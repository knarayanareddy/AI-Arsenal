---
id: qucelerate-ai-gateway
name: QuCelerate AI Gateway
type: tool
job:
  - production-serving
  - deployment
description: "Self-hosted Rust AI gateway with provider routing, budgets, rate limits, tracing and an MCP gateway on PostgreSQL"
url: https://qucelerate.com/ai-gateway/
cost_model: open-source
pricing_detail: "MIT-licensed and self-hosted, with no paid edition or commercial support listed; you pay for infrastructure and model-provider usage."
tags: [inference, routing, tracing, caching, mcp, openai, anthropic, self-hosted, kubernetes, new-arrival]
maturity: beta
stack: [rust]
free_tier: true
free_tier_limits: "Full gateway is free under MIT for self-hosting; no hosted free tier or paid plan is listed."
self_hostable: true
open_source: true
source_url: https://github.com/qucelerate/ai-gateway
docs_url: https://gateway.qucelerate.com/
github_url: https://github.com/qucelerate/ai-gateway
alternatives:
  - agentgateway
  - litellm
  - portkey
integrates_with: []
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Complete docs and a broad gateway feature set, but the project is new, has about two GitHub stars and no production track record."
status: active
phase: serving-and-deployment
audience:
  - production
  - prototype
best_when:
  - "You want a self-hosted gateway with budgets and rate limits per organisation, team, key or end user, and settled actual costs rather than estimates."
  - "You need one API across OpenAI, Anthropic, Azure, Bedrock, Gemini and self-hosted models, plus an MCP gateway with per-tool limits and prices."
avoid_when:
  - "You need a managed SaaS gateway or a vendor support contract; QuCelerate is an MIT project with no commercial offering and best-effort community support."
  - "You cannot operate PostgreSQL, Docker Compose or a Helm deployment, because those are the documented production paths."
buzz_sources: []
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: product page, docs and GitHub README; MIT licence; repo created 2026-11-23, pushed 2026-12-23, 2 stars; releases v2026.12.24 through v2026.12.28 published 2026-12-14 to 2026-12-16. No hands-on test."
---

## Overview

QuCelerate AI Gateway is a self-hosted gateway written in Rust with a PostgreSQL system of record. It presents one API in front of OpenAI, Azure OpenAI, Anthropic, AWS Bedrock, Google Gemini, Vertex AI and OpenAI-compatible self-hosted servers, and adds an administrative console for budgets, usage, tracing and model catalogues. The repository was created in November 2026 and published a rapid series of `v2026.12.x` releases from 2026-12-14 to 2026-12-16.

The project is aimed at teams that want gateway controls without a SaaS dependency. It includes an MCP gateway for agent tools, a `gwctl` CLI, an admin MCP interface and client libraries for Python, Rust, Go, Java and C/C++. It is MIT-licensed with no paid edition.

## Why It's in the Arsenal

Most open-source gateways focus on routing and provider translation; fewer treat budgets and cost settlement as a first-class accounting problem. QuCelerate reserves the maximum possible cost against every budget before dispatch and settles the actual cost afterwards, with reconciliation items when a provider outcome is unknown. That design is useful for teams that expose model access to internal teams or their own end users and need hard spending controls.

The December release series and complete documentation make it a timely entry. It is early, with only two GitHub stars on 2026-12-28, so it is recorded as a watching option rather than a default recommendation.

## Key Features

- One OpenAI-style HTTP API plus a Gemini API endpoint compatible with Google's Gen AI SDK.
- Seven provider families: OpenAI, Azure OpenAI, Google Gemini and Vertex AI, AWS Bedrock, Anthropic, Azure AI Foundry and OpenAI-compatible self-hosted servers.
- Budgets and rate limits across organisation, team, service account, API key and end user, with concurrent-request limits.
- End-user plans and credits for an application's own customers.
- Versioned, immutable catalog releases containing models, aliases, deployments and prices; activate or roll back in one switch.
- Failover and circuit breaking that only retries when the original provider could not have started work.
- Tracing, usage dashboards, exports and an audit log, with content capture off by default and encrypted when enabled.
- MCP gateway with per-tool access control, limits and prices.
- Images, speech, transcription and realtime voice through the same keys and budgets.
- Provider-key encryption, keyless cloud identities, OIDC or local sign-in, tenant isolation and role-based access.

## Architecture / How It Works

An application calls the gateway's versioned HTTP API; the gateway authenticates the caller, reserves the request's largest possible cost against each applicable budget, selects a deployment on a configured provider account and settles actual usage after the provider responds. Requests are handled by a Rust binary with separate API and worker profiles, and PostgreSQL stores organisations, budgets, catalogues, keys and usage records. Provider adapters translate the request into each vendor's API, including native batch endpoints and streaming.

Catalogues are immutable release objects: a route change is a new catalogue release that can be rolled back without touching application code. The gateway's MCP path issues gateway keys to agents and tracks per-tool limits and prices. The admin console is a React application, and the docs site is VitePress. Some client libraries are labelled experimental and are checked against a conformance suite; API compatibility details are documented per client.

## Getting Started

The quickstart requires Docker Compose 2.24 or later, git, OpenSSL and curl. It starts signed release images with PostgreSQL and prints a one-time setup link:

```bash
git clone https://github.com/qucelerate/ai-gateway.git
cd ai-gateway
scripts/quickstart.sh
# Open the printed http://localhost:8080/admin/setup#token=... link
# to create the first organisation and owner.
```

After creating the organisation, add provider credentials in the console and create model aliases, budgets and client keys. For Kubernetes, the repository includes a Helm chart and a `gateway doctor` command. Keep the generated `.env` because it holds the key that seals provider credentials. Production documentation covers TLS, HTTP/3, OIDC sign-in, splitting API and worker processes and scaling.

## Use Cases

1. **Internal AI platform**: a platform team gives each department a budget and a set of model aliases, then tracks spend and latency by service account.
2. **Customer-facing AI product**: an application gives its own users monthly plans and purchased credits through the gateway's end-user plans rather than managing balances in application code.
3. **Agent tool gateway**: an agent reaches approved MCP tools through a gateway key while per-tool limits and prices stay under platform control.
4. **Multi-provider failover**: an application routes to a primary provider and a backup deployment, with failover only when the first provider could not have started work.

## Strengths

The accounting model is the standout feature: reserving maximum cost before a call and settling afterward is more honest than estimating from token counts after the fact. Providing immutable catalogue releases also makes model and price changes auditable. Deployment options cover Docker Compose and Helm, and the docs are unusually complete for a two-star project: request lifecycle, budgets, catalogues, providers, security, tracing and data retention all have dedicated pages. The MCP gateway extends the same budget and key controls to agent tools.

## Limitations / When NOT to Use

QuCelerate is a new project with about two GitHub stars on 2026-12-28 and no published production users. It requires PostgreSQL and a Docker or Kubernetes deployment, which is more operational weight than a single-binary proxy. Client libraries for some languages are experimental, and the provider matrix shows feature gaps, such as no image generation for several providers and no Anthropic embeddings. There is no paid support or commercial edition; the README says issues and pull requests are handled on a best-effort basis. The release tags use a `vYYYY.M.PATCH` scheme with dates that can run ahead of the actual publish date, so pin container digests and read the changelog for breaking changes. This review relied on documentation and did not run a gateway instance or benchmark its overhead.

## Integration Patterns

Send OpenAI-style requests to `/api/inference/v1/` or Gemini SDK traffic to `/api/inference/gemini`; existing applications keep their client libraries and change the base URL and key. Use service accounts for backend services and separate API keys for each end user when you need per-user budgets. Manage model and price changes through catalogue releases, then roll back by activating the prior release. For agent tools, connect the MCP gateway and assign per-tool limits rather than sharing a broad provider key with the agent. Integrate usage exports with your finance or observability stack, and store provider keys only through the gateway's encrypted secret store.

## Resources

- [QuCelerate AI Gateway product page](https://qucelerate.com/ai-gateway/)
- [Documentation](https://gateway.qucelerate.com/)
- [GitHub repository](https://github.com/qucelerate/ai-gateway)
- [Request lifecycle](https://gateway.qucelerate.com/architecture/request-lifecycle)
- [Budgets and rate limits](https://gateway.qucelerate.com/architecture/budgets-and-rate-limits)
- [MCP gateway quickstart](https://gateway.qucelerate.com/quickstarts/mcp)
- [v2026.12.28 release](https://github.com/qucelerate/ai-gateway/releases/tag/v2026.12.28)

## Buzz & Reception

No Hacker News story was identified in the window. The repository had 2 stars on 2026-12-28 and published releases from 2026-12-14 to 2026-12-16. No independent review or benchmark was identified; the entry is based on the project's documentation.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
