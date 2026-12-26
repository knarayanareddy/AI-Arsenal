---
id: relevance-ai
name: Relevance AI
type: tool
job:
  - orchestration
  - prototyping
description: "Hosted AI workforce platform for GTM teams with agents, tools, actions, approvals and tracing"
url: "https://relevanceai.com/"
cost_model: paid
pricing_detail: "Pro $29/month ($19 annual) for 2,500 Actions and $20 vendor credits; Team $349/month ($234 annual) for 7,000 Actions; Enterprise custom; no free plan."
tags:
  - agents
  - orchestration
  - cloud
  - tool-use
maturity: production
stack:
  - typescript
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: "https://relevanceai.com/docs/get-started/pricing"
docs_url: "https://relevanceai.com/docs"
github_url: null
alternatives:
  - lindy
  - beam-ai
  - dust
integrates_with:
  - composio
  - arcade-ai
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Deep GTM agent tooling with actions, approvals and tracing; the retired free plan, action metering and sales-first scope narrow it to teams already building revenue workflows."
status: active
phase: orchestration
audience:
  - production
best_when:
  - "A revenue team is building multi-agent workflows across sales, marketing or customer success and needs shared projects and approvals"
  - "You need scheduled tasks, chat entry points and human escalation in one hosted agent workspace"
avoid_when:
  - "You need a free tier or predictable per-seat cost without metered actions and vendor credits"
  - "The work is general backend orchestration or latency-sensitive transaction processing where a code framework and self-hosting fit better"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: relevanceai.com pricing/docs; Pro $19/mo annual or $29/mo monthly, Team $234/$349, Free retired. Independent: Pondero review (https://pondero.ai/agents/reviews/relevance-ai-review) scored 4.3/5 and found Level 4 autonomy claims ahead of shipped fixes. No hands-on run."
buzz_sources: []
---

## Overview

Relevance AI is a hosted workspace for building and running teams of AI agents, with a strong focus on go-to-market work. Agents can use tools, knowledge, triggers and approvals, and are grouped into workforces that carry out processes end to end. The company now frames the product as building AI factories for revenue teams, with an Invent assistant that helps design a process and then creates the agents for it.

## Why It's in the Arsenal

Most agent platforms in this catalogue are either developer frameworks or general business automation tools. Relevance AI sits in the sales and marketing operations segment, where the hard problems are lead routing, account research, outreach review and handoffs to people. Cataloguing it gives readers a concrete comparison point for Beam AI and Lindy, and records the pricing change that removed the free plan: the current documentation lists only Pro, Team and Enterprise tiers.

## Key Features

- Agents and workforces with shared projects, knowledge, tools and version control.
- More than 2,000 integrations, plus MCP and plugin support for custom actions.
- Scheduled tasks, chat mode, smart escalations by email and Slack, and premium app triggers on higher tiers.
- Approvals, audit trails and activity views for agents that touch customer records.
- Usage split between Actions and Vendor Credits, charged monthly on paid plans.

## Architecture / How It Works

A workforce is a set of specialised agents with a trigger and a sequence of tasks. Each task can call an LLM, a tool or another agent, and can pause for an approval or pass work to a person when confidence is low. Connector credentials and vendor credits are managed at the organisation level; actions meter the orchestration and tool activity. Tracing, version history and project separation let different teams own separate processes while sharing the same account. Pro includes two build users and one project, so multi-team deployments typically require the Team tier.

## Getting Started

Start by modelling one process, such as inbound lead research, as a sequence of tasks and identify where a person must approve. Connect the CRM and mailbox, build one specialist agent and run it on a small sample. Compare the Actions and vendor-credit totals after a few runs before inviting more users or adding scheduled triggers. The current docs state that new accounts cannot use a free plan, so budget for Pro from the first trial.

## Use Cases

1. A sales team researches inbound leads, enriches accounts and drafts personalised first touches for review.
2. Customer success builds a renewal-risk agent that reads usage and support data and escalates accounts to a manager.
3. Marketing runs a scheduled agent that turns campaign results into a weekly report.
4. A revenue operations team deploys several specialist agents in one workforce with approval gates between stages.

## Strengths

- The workforce model keeps multiple specialist agents coordinated rather than dumping every tool into one prompt.
- Actions, vendor credits and top-up prices are published, so buyers can model the variable part of the bill.
- Integrations, MCP and premium triggers cover the revenue stack beyond simple email automation.
- Approvals, project separation and version control make it easier for teams to audit changes.

## Limitations / When NOT to Use

- The Free plan is retired for new signups; evaluation requires a paid plan.
- Action and vendor-credit metering adds a second cost axis beyond the subscription, with top-ups priced separately.
- The product narrative is tightly focused on GTM work, so it is not a natural home for generic back-office or engineering workflows.
- It is a closed hosted platform with no self-hosted option.

## Integration Patterns

Use native CRM, email and calendar connectors for core steps, then call custom tools or MCP servers when an internal system is not covered. Keep approval gates on outbound messages and record changes, and route escalations into Slack or the activity centre for rapid human review. Model separate projects per team so action budgets and credentials do not leak across processes.

## Resources

- [Relevance AI](https://relevanceai.com/)
- [Documentation](https://relevanceai.com/docs)
- [Pricing documentation](https://relevanceai.com/docs/get-started/pricing)
- [Pricing page](https://relevanceai.com/pricing)

## Buzz & Reception

Independent review: [Pondero](https://pondero.ai/agents/reviews/relevance-ai-review). Pricing and feature facts come from Relevance AI's pages read on that date; the vendor's own pricing page and documentation disagree about whether a free plan exists, and this entry follows the current documentation's statement that it is retired.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
