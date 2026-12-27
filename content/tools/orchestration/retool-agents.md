---
id: retool-agents
name: Retool Agents
type: tool
job:
  - orchestration
  - deployment
description: "Enterprise agent platform for building, running and evaluating agents over Retool apps, data and external tools"
url: "https://retool.com/agents"
cost_model: usage-based
pricing_detail: "Agents are available on all Retool plans; each organisation gets $50 of free usage per month, up to 20 hours depending on model, then hourly billing."
tags:
  - agents
  - orchestration
  - cloud
  - self-hosted
  - evaluation
  - tool-use
maturity: beta
stack:
  - typescript
free_tier: true
free_tier_limits: "Each billing month, organisations receive $50 of free agent usage, which covers up to 20 hours depending on the chosen model; after that, usage is billed hourly."
self_hostable: true
open_source: false
source_url: "https://docs.retool.com/support/billing-usage/agents"
docs_url: "https://docs.retool.com/agents"
github_url: null
alternatives:
  - n8n
  - activepieces
  - make
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Existing Retool shops can automate work over their apps and resources with hourly agent billing; Retool Agents remain in public beta and Retool now promotes the separate RetoolOS assistant."
status: active
phase: orchestration
audience:
  - production
  - prototype
best_when:
  - "A company already uses Retool for internal tools and wants agents that call those apps, queries and resources with role-based access"
  - "You want to build, evaluate and monitor agents in one platform with a free monthly usage allowance before paying for additional hours"
avoid_when:
  - "You need a stable, generally available agent product with a long-term API commitment; Retool Agents are in public beta"
  - "You want an open-source agent runtime or a simple consumer-style automation builder without enterprise seat and resource complexity"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official retool.com/agents, pricing and docs checked: Agents public beta; $50 free usage and up to 20 free hours/mo, then hourly. Independent: Online Tooling case study (https://www.onlinetooling.com/blog/retool-ai-agents-in-production) deployed a Retool AI Agent in a live client app and reports production caveats. No hands-on run."
buzz_sources: []
---

## Overview

Retool Agents is a platform for building, running and evaluating AI agents that automate work over a company's systems. It extends Retool's internal-tool platform: agents have an orchestration layer for memory, state, reasoning and planning, can call tools and subagents, and can involve people in decisions. Agents can be invoked through chat, email, classic Retool apps and workflows, and their runtime and cost are visible in the same environment as other Retool resources.

## Why It's in the Arsenal

Most agent platforms start as standalone builders. Retool Agents is one of the few that grows out of an enterprise internal-tools platform, where connectors, permissions and app-building already exist. That makes it a useful comparison for n8n, Activepieces and Make: the agent is another layer over resources rather than a separate integration project. Buyers should also know that Retool now recommends its separate RetoolOS personal assistant for some use cases, while Agents remains documented as a public beta.

## Key Features

- Agent builder with tools, subagents, code steps and human decision points.
- Invocation through chat, email, Retool apps and workflows.
- Built-in evaluation and monitoring for agent behaviour and runtime.
- Role-based access for resources and agent tools.
- Managed cloud and self-hosted deployment for Agents in public beta.
- Hourly usage with a monthly free allowance included on all plans.

## Architecture / How It Works

An agent combines an orchestration layer that manages memory, state, reasoning and planning with a chosen model and a set of tools. Tools can call external APIs as well as Retool queries and apps, so existing resources become agent capabilities. A run records each step, token use and runtime; billable time starts when the agent is triggered and excludes waiting on subagents, authentication or human approval, while subagents accrue their own runtime. Evaluation and observability views let teams compare agent behaviour across runs, and RBAC on higher plans restricts agent and tool access.

## Getting Started

Start with one bounded task on a small Retool resource, such as looking up an order or drafting a response, and test it through chat. Inspect the runtime and token cost report on the Agents tab before automating the trigger. If the workflow needs approval, add a human step that pauses the agent rather than having it act immediately. Check whether your organisation uses cloud or self-hosted Retool and align the deployment path with the beta requirements.

## Use Cases

1. A support operations team builds an agent that looks up customer data in Retool apps and drafts replies for approval.
2. A finance team automates invoice or vendor queries across internal databases with role-based access.
3. An IT team lets employees request access through an email-triggered agent that checks policy and routes approvals.
4. A developer uses an agent as a tool inside existing Retool apps to summarise records or run multi-step lookups.

## Strengths

- Reuses Retool connectors, queries and permissions instead of rebuilding integrations for agents.
- Observability, evaluation and cost dashboards share the same platform as the agent runtime.
- Human approval and subagents are explicit parts of the agent model.
- Free monthly usage lets teams measure real workloads before scaling spend.

## Limitations / When NOT to Use

- Retool Agents are in public beta on both cloud and self-hosted deployments, with features and availability subject to change.
- Billing is runtime-based and excludes some waiting states, so agents that do long reasoning loops can become expensive.
- Access control controls such as RBAC are limited to higher Retool plans.
- The separate RetoolOS assistant overlaps in positioning, which can complicate product selection.

## Integration Patterns

Wrap existing Retool apps and queries as agent tools and keep permission checks in Retool resource access. Use subagents for domain separation, and pause for human approval before writes or external messages. Send run logs and evaluation results to external monitoring if required, and set usage alerts around the monthly free allocation. Keep long-running tasks in scheduled or email-triggered agents rather than blocking a user's chat session.

## Resources

- [Retool Agents](https://retool.com/agents)
- [Documentation](https://docs.retool.com/agents)
- [Agents billing documentation](https://docs.retool.com/support/billing-usage/agents)
- [Retool pricing](https://retool.com/pricing)

## Buzz & Reception

Independent review: [Online Tooling](https://www.onlinetooling.com/blog/retool-ai-agents-in-production), a client deployment case study. Product status, feature and billing facts come from Retool's documentation and pricing page read on that date; no agent was run on a Retool account here.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
