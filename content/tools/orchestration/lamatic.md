---
id: lamatic
name: Lamatic
type: tool
job:
  - orchestration
  - prototyping
description: "Low-code studio and middleware for building, testing and deploying AI agent flows, with a hosted MCP server for coding assistants"
url: "https://lamatic.ai/"
cost_model: freemium
pricing_detail: "Free: 3,000 requests/month, 5 flows, 3 members, 1,000 records; Pro $99/month; Team $149/month; Enterprise custom with an on-prem option."
tags:
  - agents
  - orchestration
  - mcp
  - cloud
  - self-hosted
maturity: production
stack:
  - typescript
  - python
  - go
free_tier: true
free_tier_limits: "Free: 3,000 requests/month, 3 team members, 5 flows, 5 integrations, 1,000 records, 3 days of log history and 100 daily API requests, with access to 300+ text, image and embedding models."
self_hostable: true
open_source: false
source_url: "https://lamatic.ai/pricing"
docs_url: "https://lamatic.ai/docs"
github_url: null
alternatives:
  - n8n
  - activepieces
  - flowise
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Visual flow builder, API/MCP test path and clear entry pricing; platform details are mostly vendor-documented, and the pricing page lists conflicting Team request limits."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "A team wants to build and deploy LLM flows with a visual builder, connected models and data sources, and an API for product code."
  - "Developers want an assistant to edit and test a saved flow through MCP without deploying it to live traffic first."
avoid_when:
  - "You require the core orchestration engine to be open source and self-hosted without an enterprise contract."
  - "Your main need is a single-agent SDK with no visual flow builder, or you need published, internally consistent Team-tier limits before committing."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: lamatic.ai, /pricing, /docs, Lamatic Labs MCP post (2026-12-22), GitHub org (SDK repos only). Free tier 3,000 requests/mo; Pro $99; Team $149; hosted MCP at https://mcp.lamatic.ai. No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Lamatic is a hosted platform for building, testing, deploying and monitoring AI agent flows. Its Studio provides a visual flow builder and code nodes, while the deployed middleware exposes a GraphQL API, webhooks and widgets to product code. Lamatic also provides a hosted MCP server at `https://mcp.lamatic.ai`, which lets a coding assistant inspect, edit, test and deploy projects through OAuth.

The 2026-12-22 Lamatic MCP release is the window event for this entry. It added draft testing of saved flows and single-node execution through MCP and the Developer API, plus a `executeFlow()` helper inside Code nodes.

## Why It's in the Arsenal

Lamatic occupies the low-code side of agent orchestration. Instead of installing a framework and writing a service, a team assembles flows from model, data and integration nodes, then calls the deployed result over an API. That is useful when product teams and AI engineers share ownership of a workflow, or when a prototype must become an edge-deployed endpoint without a separate serving project.

The MCP path matters because it closes a gap in visual builders: an assistant can change a flow and run a draft against real inputs before a deployment affects users.

## Key Features

- Visual Studio flow builder with code nodes, prompt, code and GraphQL editors, and flow testing and debugging.
- More than 300 text, image and embedding models, plus integrations, context memories and records.
- Hosted MCP at `https://mcp.lamatic.ai` for building, testing, deploying, debugging and reading logs from an AI assistant.
- Draft execution through `graph_test_flow` and single-node execution through `graph_run_node`, also available from the Developer API.
- Code nodes can call `executeFlow()` to run another Lamatic flow directly, such as a shared compliance or enrichment step.
- SDKs for TypeScript, Python and Go, an Airbyte sync webhook, and an on-prem option at the Enterprise tier.

## Architecture / How It Works

A Lamatic flow is a graph of nodes inside a Studio project. Nodes can call models, databases, vector collections, APIs, integrations or code, and the deployed flow is reached through a GraphQL endpoint, webhook or widget. Draft runs execute the saved flow or a single node in the same sandbox as Studio's Test button, while the live deployment stays unchanged. Runs appear in Logs and draft runs count as normal runs for billing.

The hosted MCP server uses OAuth rather than a copied API key. At sign-in the user selects projects and a full-access, builder or read-only role; model keys and secrets are entered on a Lamatic page rather than in chat. The MCP server and Developer API expose the same draft-testing operations, so a script or CI job can test a change before deployment. Existing npm Graph and Dev MCP packages are deprecated in favour of the hosted server.

## Getting Started

Create a Studio account on the Free plan, choose a starter kit or blank flow, and connect a model provider. Deploy the project once to enable draft testing. For assistant-driven work, add `https://mcp.lamatic.ai` as a custom connector in Claude, Cursor or another MCP client, sign in with OAuth, select the project and permissions, and ask the assistant to test the saved flow before deployment.

For code-driven changes, use the Developer API endpoints for draft flow execution or single-node execution. Start with small test inputs and review the Logs and billing impact, because each draft run is a normal billable run.

## Use Cases

1. **Product feature prototype**: a product team assembles a retrieval and generation flow in Studio and calls it from an application through GraphQL or a webhook.
2. **Assistant-assisted flow maintenance**: a developer edits a prompt or node through MCP, runs the saved draft on sample records, then deploys after reviewing the run.
3. **Reusable internal flow**: a compliance or customer-enrichment flow is called from multiple flows through `executeFlow()` instead of duplicated code.
4. **Data-sync trigger**: an Airbyte sync from Drive, Sheets, Postgres or another source fires a webhook when it finishes and starts a downstream flow.

## Strengths

- A visual builder and an API surface serve both non-developers and application engineers in one product.
- Hosted MCP with OAuth lets an assistant test a saved flow without giving it a raw API key.
- Draft and single-node execution make prompt and node changes verifiable before live deployment.
- The Free tier includes 3,000 requests per month, five flows and 300+ models, which is enough for a real prototype.

## Limitations / When NOT to Use

- The platform is hosted and proprietary; on-prem deployment is an Enterprise option, so teams that require an open-source orchestration engine should look elsewhere.
- The pricing page is internally inconsistent: the Team card lists 3,000 requests per month while the comparison table lists 100,000 for Team. Confirm the actual quota in writing before choosing that tier.
- Draft runs count as normal runs for billing, so an assistant that tests many times can consume the monthly allowance.
- The MCP and developer surfaces are recent and the npm Graph/Dev MCP packages are deprecated; teams using those packages must switch to the hosted endpoint.
- Vendor pages display customer counts and badges that were not independently verified here.

## Integration Patterns

Use Studio for the first version of a flow, then call the deployed GraphQL API or webhook from product code. When an assistant edits a flow through MCP, grant the narrowest role that lets it do the task, test with representative inputs through the draft endpoint, and keep production deployment behind a human decision. Use `executeFlow()` in Code nodes for shared subflows, and connect Airbyte webhooks for synchronisation-driven jobs.

For self-hosted or regulated deployments, evaluate Enterprise on-prem rather than assuming the hosted plan can be moved. Keep model credentials in Lamatic's credential page and out of prompts or code nodes.

## Resources

- [Lamatic](https://lamatic.ai/)
- [Pricing](https://lamatic.ai/pricing)
- [Documentation](https://lamatic.ai/docs)
- [MCP documentation](https://lamatic.ai/docs/mcp)
- [Introducing Lamatic MCP, 2026-12-22](https://labs.lamatic.ai/p/lamatic-mcp)

## Buzz & Reception

Lamatic Labs announced the hosted MCP release on 2026-12-22. The pricing page showed a "Product of the Day, 2nd place" badge and a claim of 6,000+ builders, but those are vendor-displayed signals and were not independently checked. The entry relies on the vendor's site, pricing, docs and release post; no independent production test was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
