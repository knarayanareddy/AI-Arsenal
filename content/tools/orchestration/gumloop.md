---
id: gumloop
name: Gumloop
type: tool
job:
  - orchestration
  - prototyping
description: "No-code agent and workflow builder with hosted MCP servers, 35+ models and credit-based pricing"
url: "https://www.gumloop.com/"
cost_model: freemium
pricing_detail: "Free: 5,000 credits/month, one seat, one active trigger; Pro $37/month with 20,000 credits and unlimited seats; Enterprise custom pricing."
tags:
  - agents
  - orchestration
  - mcp
  - cloud
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: "5,000 credits/month, one seat, one active trigger, two concurrent runs and five concurrent agent interactions."
self_hostable: false
open_source: false
source_url: "https://www.gumloop.com/pricing"
docs_url: "https://docs.gumloop.com/"
github_url: null
alternatives:
  - n8n
  - make
  - relevance-ai
integrates_with:
  - mcp-toolbox
  - zapier-mcp
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Flat Pro pricing with unlimited seats suits teams that want shared no-code agents and hosted MCP; credit consumption and closed hosting limit cost and deployment control."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "Operations or product teams need to build shared agents and flows over company apps without writing a backend"
  - "You want to host or proxy MCP servers for agents while keeping connector policies scoped per agent"
avoid_when:
  - "Your organization requires self-hosting, VPC-only data processing or open-source code you can audit and patch"
  - "Agent workloads are high-volume and token-heavy, where variable credit spend is harder to cap than a fixed cluster budget"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: gumloop.com pricing/docs; Pro $37/mo with 20,000 credits, Enterprise custom. Independent Marketer Milk review after two years (https://www.marketermilk.com/blog/gumloop-review) confirms the Pro price, credit model, unlimited seats and 14-day trial. No hands-on run."
buzz_sources: []
---

## Overview

Gumloop is a hosted builder for AI agents and automation flows. Users connect company apps, define instructions and triggers, and run agents from a visual canvas or chat. The platform supplies model access across 35+ models, hosts or proxies MCP servers, and bills work in credits rather than per seat. The Pro plan includes unlimited seats, which changes the buying decision from how many people need access to how much agent work runs each month.

## Why It's in the Arsenal

The catalogue already covers developer-first agent frameworks and self-hosted workflow engines. Gumloop represents the hosted, team-oriented option: a shared workspace where operators can assemble agents over CRM, support and communication tools without owning infrastructure. Its MCP hosting and proxying features matter for teams that want external assistants to call governed company tools, and its credit model is a concrete example of usage-based agent pricing that buyers should model before adopting.

## Key Features

- Visual flows and agents with triggers, schedules and chat entry points.
- Connections to common business apps, with agent-scoped connector policies and guardrails.
- Hosted MCP server and proxy support, including one hosted server on Pro.
- Access to 35+ models, bring-your-own API keys and company data features on higher tiers.
- Shared teams, audits and admin controls such as SSO/SCIM and RBAC on Enterprise.

## Architecture / How It Works

Each agent run combines a model loop with connector tool calls. Gumloop's credits documentation describes four cost components: model tokens and reasoning, one credit per successful connector call plus the tool's own charge, active session compute at five credits per session-minute, and orchestration charges. An agent can be triggered manually, on a schedule or by an event; results and run history live in the workspace. Connector credentials are held centrally, so the agent never needs direct access to each user's app account unless a connection explicitly grants it.

## Getting Started

Start on the Free plan with a single trigger and a narrow task such as summarizing new support threads. Connect one app, choose a model, write the instructions and test against real records. Check the usage page after the first runs because credit consumption varies by model, tool calls and runtime. Move to Pro only when the team needs more concurrent runs, agent interactions or shared seats.

## Use Cases

1. A sales operations team drafts account research and routes qualified leads into a CRM.
2. Support leads assemble a triage agent that reads tickets, searches help-centre articles and escalates urgent cases.
3. Marketing operators generate campaign briefs from research files and review them in a shared workspace.
4. A platform team hosts a small MCP server so internal assistants can trigger approved automations.

## Strengths

- Unlimited seats on Pro make it inexpensive for a whole team to inspect and iterate on agents.
- Hosted MCP capability removes the need to run a separate server for simple tool exposure.
- A credit ledger and per-run view make consumption visible, even though it is variable.
- Non-engineers can build working automations without a repository, deployment pipeline or queue.

## Limitations / When NOT to Use

- The platform is closed and hosted only; there is no self-hosted edition or source code to audit.
- Credit costs are variable by model, tool and runtime, so budgeting requires monitoring rather than a fixed monthly estimate.
- The no-code canvas is a poor fit for complex typed code, custom state machines or unit-tested orchestration logic.
- Deep debugging may still require exporting traces to external observability tools.

## Integration Patterns

Connect SaaS systems through native connectors, then call custom HTTP services for internal logic that does not justify a connector. Use hosted MCP when another assistant needs a narrow, approved set of actions, and keep separate agents for separate permissions instead of one broad agent with every tool. For production, route high-volume model calls through your own API keys when plan rules allow, and set alerts on credit use.

## Resources

- [Gumloop](https://www.gumloop.com/)
- [Documentation](https://docs.gumloop.com/)
- [Pricing](https://www.gumloop.com/pricing)
- [Credits documentation](https://docs.gumloop.com/core-concepts/credits)

## Buzz & Reception

Independent review: [Marketer Milk](https://www.marketermilk.com/blog/gumloop-review), written after two years of use. Pricing and product facts come from Gumloop's pages read on that date; the credit model is documented by the vendor and was not tested against a live workload here.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
