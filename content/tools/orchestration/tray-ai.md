---
id: tray-ai
name: Tray.ai
type: tool
job:
  - orchestration
  - deployment
description: "AI orchestration platform for apps, agents and integrations with MCP gateway, governance and usage-credit pricing"
url: "https://tray.ai/"
cost_model: freemium
pricing_detail: "Free: $0 with a one-time $100 starter credit; Pro $500/month; Team from $2,000/month; Enterprise custom. Usage credits with no per-seat pricing."
tags:
  - agents
  - orchestration
  - mcp
  - cloud
  - routing
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: "Free gives a one-time $100 starter credit, one workspace, 24 hours of history and unlimited builders and end users."
self_hostable: false
open_source: false
source_url: "https://tray.ai/pricing"
docs_url: "https://docs.tray.ai/"
github_url: null
alternatives:
  - make
  - n8n
  - activepieces
integrates_with:
  - mcp-toolbox
  - openai-agents-python
  - arcade-ai
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Combines iPaaS, agents, MCP gateway and governance under credit pricing; entry plans are expensive and hosted-only, so it fits enterprises standardising agent infrastructure."
status: active
phase: orchestration
audience:
  - production
best_when:
  - "An enterprise needs one hosted control plane for app integrations, agents, MCP traffic and governance"
  - "Usage-based credit pricing without per-seat charges fits teams where many people build or run automations"
avoid_when:
  - "You need a low-cost self-serve plan or self-hosting; Pro starts at $500 per month and the platform is hosted only"
  - "The workflow is a small developer automation that n8n, Activepieces or a code framework can run for far less"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: tray.ai pricing/docs; Free one-time $100 credit, Pro $500/mo, Team from $2,000/mo. Independent Idevnews interview (2025-12-09) covers Tray's enterprise MCP gateway and governance: https://www.idevnews.com/stories/7580/Tray-Enterprise-Class-AI-Platform-Casts-Light-on-Shadow-MCP-and-Controls-AI-Sprawl- No hands-on run."
buzz_sources: []
---

## Overview

Tray.ai is an AI orchestration and integration platform that brings apps, agents and APIs under one control plane. Its product set spans Tray iPaaS, autonomous agents, app building and an MCP gateway, aimed at enterprises that need to deploy AI agents and govern how they reach business systems. Pricing is based on usage credits instead of seats: the Free tier provides a one-time starter credit, Pro costs $500 a month, Team starts at $2,000 a month and Enterprise is custom.

## Why It's in the Arsenal

Tray.ai is a useful example of an established integration platform repositioning around agent orchestration and governance. Rather than a standalone agent builder, it bundles connector infrastructure, agents and MCP governance, which is the combination many enterprises need before agents can touch production systems. Its no-seat credit model is a clear contrast to per-user platforms such as Relevance AI and Lindy, though the entry price is much higher than open-source or low-cost workflow tools.

## Key Features

- Visual builder for integrations, automations, apps and AI agents.
- MCP gateway and governance controls for agent access to tools and services.
- Connector catalog covering CRM, finance, support, data and communication apps.
- Usage credits rather than per-seat billing, with no seat count on paid tiers.
- Enterprise controls for security, compliance and deployment oversight.

## Architecture / How It Works

Tray connects to external applications through managed authentication and exposes each action as a step in a workflow. Workflows can combine deterministic app steps, decision logic and agent steps that call models or tools. The MCP gateway provides a governed endpoint between agents and approved tools, so access rules and credentials are applied centrally rather than copied into every agent. Usage credits are drawn down as workflows, agents and app actions run; higher plans add capacity, governance and support. The control plane is hosted by Tray, with customer data moving through its integration layer.

## Getting Started

Use the Free starter credit to connect one system and build a single workflow with a deterministic trigger and one agent step. Review where the agent writes data and place approval or validation steps before external actions. For wider adoption, map which agents need MCP access, confirm the data-retention and governance requirements, and model likely monthly credit use before choosing Pro or Team.

## Use Cases

1. A revenue operations team routes leads across CRM, marketing and support systems with an agent handling research and qualification.
2. An IT team deploys an MCP gateway so internal assistants can call approved enterprise APIs with central governance.
3. A finance team automates order-to-cash steps that need both fixed integrations and agent judgement on exceptions.
4. A platform team builds internal apps and agents on the same integration layer used by traditional automations.

## Strengths

- Connectors, agents and MCP governance share one platform instead of requiring separate vendors.
- Usage credits with no seat pricing let many builders and end users participate without licence sprawl.
- MCP gateway and governance address a real gap between agent frameworks and enterprise access control.
- The platform is mature in integration and workflow automation, not a new agent-only product.

## Limitations / When NOT to Use

- Pro at $500 a month and Team from $2,000 a month put it firmly in enterprise budgets.
- The free tier is a one-time credit, not a recurring free allowance, so extended evaluation needs a paid plan.
- It is closed and hosted only; there is no self-hosted option for strict network isolation.
- The breadth of the platform, including iPaaS and app building, may be excessive for teams that only need an agent runtime.

## Integration Patterns

Use Tray's native connectors for SaaS systems and reserve agent steps for classification, drafting and exception handling. Put an MCP gateway in front of tools that multiple agents share, and define approval gates for write actions. Keep business rules in deterministic steps or a rules engine so agent prompts do not become the only place policy is encoded. Track credit consumption by workflow and team to avoid runaway automations.

## Resources

- [Tray.ai](https://tray.ai/)
- [Documentation](https://docs.tray.ai/)
- [Pricing](https://tray.ai/pricing)
- [Tray Helix and product overview](https://tray.ai/)
- [Idevnews interview with Tray CEO](https://www.idevnews.com/stories/7580/Tray-Enterprise-Class-AI-Platform-Casts-Light-on-Shadow-MCP-and-Controls-AI-Sprawl-)

## Buzz & Reception

Idevnews's interview with CEO Rich Waldron (2025-12-09) covers Tray's enterprise MCP gateway, composite and connector-backed MCP tools, and Tray Guardian governance ([Idevnews](https://www.idevnews.com/stories/7580/Tray-Enterprise-Class-AI-Platform-Casts-Light-on-Shadow-MCP-and-Controls-AI-Sprawl-)). Pricing and product capabilities come from Tray.ai's website and documentation; the platform was not tested on a live account.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
