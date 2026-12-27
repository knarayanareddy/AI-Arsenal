---
id: activepieces
name: Activepieces
type: tool
job:
  - orchestration
  - prototyping
description: "Open-source workspace for AI agents, flows, tables, chat and MCP tools with 770+ app integrations"
url: "https://www.activepieces.com/"
cost_model: freemium
pricing_detail: "Free: 1,000 credits/month and 5 users; Plus $20/month; Team $200/month; Ultimate custom. MIT-licensed and self-hostable."
tags:
  - agents
  - orchestration
  - mcp
  - self-hosted
  - cloud
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: "1,000 credits/month, unlimited flows, up to 5 users, Flows, Agents, Tables, MCPs and API access."
self_hostable: true
open_source: true
source_url: "https://github.com/activepieces/activepieces"
docs_url: "https://www.activepieces.com/docs"
github_url: "https://github.com/activepieces/activepieces"
alternatives:
  - n8n
  - flowise
  - windmill
integrates_with:
  - mcp-toolbox
  - openai-agents-python
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "MIT-licensed workflow and agent workspace with broad app and MCP coverage; hosted plans meter AI work through credits, while self-hosting shifts cost to operators."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "A small team wants one workspace for chat, agents, workflows and MCP endpoints without running its own integration servers"
  - "You need an open-source automation engine that can start self-hosted and later move to a managed plan with SSO and roles"
avoid_when:
  - "Your workload depends on fine-grained code-level orchestration that needs a typed SDK, durable execution semantics and tests in a repository"
  - "You need every step of an agent loop instrumented through OpenTelemetry or custom tracing hooks rather than a no-code run log"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: activepieces.com pricing/docs and GitHub repo (MIT, 26,310 stars; Free 1,000 credits/month, Plus $20, Team $200). Independent: AI Workflow Atlas review (https://aiworkflowatlas.com/blog/activepieces-review) ran 11 hands-on labs and notes branching limits. No hands-on run."
buzz_sources: []
---

## Overview

Activepieces puts four building blocks in one workspace: chat, AI agents, automation flows and data tables. A flow can call any of 770+ app connections, branch on conditions, call an MCP server or hand work to an agent. The source code is MIT-licensed, so the same product can run on Activepieces Cloud or inside an operator's own infrastructure.

## Why It's in the Arsenal

Most orchestration entries in this catalogue fall into one of two camps: code-first frameworks such as LangGraph, or hosted automation products such as n8n and Dust. Activepieces matters because it spans both: a visual builder and managed cloud on top of an MIT-licensed engine that an engineering team can inspect and host. It also exposes agents to external assistants through MCP, which makes existing chat clients part of the orchestration surface rather than a separate integration project.

## Key Features

- Flows, Agents, Tables, Chat and MCP endpoints share one project and one connection store.
- More than 770 app integrations, including Google Workspace, Slack and common CRM and support tools.
- Human approval steps and audit logs for agents that write to business systems.
- Self-hosting through the open-source repository, with SSO and role controls on Team and Ultimate plans.
- Usage is metered in credits; Free includes 1,000 credits per month, while paid plans raise the allowance.

## Architecture / How It Works

A flow is a trigger followed by a sequence of steps. Each step is either a piece action, a branch, a code step, an agent call or a table operation. Credentials are stored as connections and referenced by step, so a single flow can read from one service, call another and write the result to a third. Agents are configured separately with instructions, tools and model access, then attached to a flow or invoked through chat and MCP. Because the engine, management UI and workers are open source, self-hosted deployments own the queue, database and execution workers.

## Getting Started

Create a workspace, connect one service, then build a short flow that reads a record, calls a model and writes a result back. Test with a small sample before enabling a schedule. Teams that need private networking should start from the GitHub repository and self-host with the documented configuration rather than beginning on the cloud plan and migrating later.

## Use Cases

1. A support team triages incoming tickets and escalates edge cases to a human through an approval step.
2. An operator publishes a small invoice-intake agent that reads PDFs, matches purchase orders and files clean records.
3. A developer adds an MCP endpoint so Claude or Cursor can trigger an existing internal workflow without custom glue.
4. A business team prototypes a lead-routing flow and later moves it to a self-hosted instance.

## Strengths

- MIT licensing and a real self-hosting path avoid the closed-platform lock-in common among agent builders.
- One connection layer serves automated flows, agent tools, chat and MCP clients.
- The catalog of app integrations covers routine office systems, not only developer APIs.
- Separate workspaces, tables and approval steps give non-engineers a usable surface.

## Limitations / When NOT to Use

- Credit pricing makes high-volume model traffic hard to forecast; a chatty agent can consume more than a simple per-seat budget suggests.
- Complex branching logic becomes harder to review in a visual canvas than in code with unit tests and diffs.
- Self-hosting shifts upgrades, backup and worker scaling to your team.
- Deep observability is limited to the product's run views unless you add external tracing.

## Integration Patterns

Use Activepieces as the front door for webhook, schedule and app triggers, then call an external agent service when the reasoning logic already lives in code. Connect a database through a table or native connection, and expose selected flows as MCP tools for assistants that already support the protocol. Keep credentials in project connections and avoid embedding API keys inside code steps.

## Resources

- [Activepieces](https://www.activepieces.com/)
- [Documentation](https://www.activepieces.com/docs)
- [Pricing](https://www.activepieces.com/pricing)
- [GitHub repository](https://github.com/activepieces/activepieces)

## Buzz & Reception

Independent review: [AI Workflow Atlas](https://aiworkflowatlas.com/blog/activepieces-review) reports 11 hands-on labs and notes branching limits. This entry uses the vendor's product, pricing and documentation pages and the public GitHub repository metadata; it does not claim hands-on production experience.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
