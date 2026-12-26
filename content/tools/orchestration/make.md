---
id: make
name: Make
type: tool
job:
  - orchestration
  - prototyping
description: "Visual automation platform where AI agents, scenarios, MCP tools and 3,500+ app integrations share one canvas"
url: "https://www.make.com/"
cost_model: freemium
pricing_detail: "Free: 1,000 credits/month; Core $12/month, Pro $21/month, Teams $38/month with annual billing; Enterprise custom. AI Agents are in beta on all plans."
tags:
  - agents
  - orchestration
  - mcp
  - cloud
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: "1,000 credits/month, 3,500+ apps, two active scenarios, 15-minute minimum interval between runs; AI Agents beta is included."
self_hostable: false
open_source: false
source_url: "https://www.make.com/pricing"
docs_url: "https://help.make.com/"
github_url: null
alternatives:
  - n8n
  - activepieces
  - gumloop
integrates_with:
  - mcp-toolbox
  - openai-agents-python
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Mature visual automation with 3,500+ apps and transparent credit tiers; AI Agents are still beta and the platform is hosted and credit-metered for heavy agent use."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "An operations team needs agents embedded beside deterministic workflow steps across many SaaS apps"
  - "You want a low-cost entry point with a permanent free plan and published plan and credit prices"
avoid_when:
  - "You require self-hosted execution, open-source code or tightly bounded per-run model costs without credit budgeting"
  - "The agent must run long autonomous loops with complex code, custom tools, typed state and versioned tests in a repository"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: make.com pricing, AI Agents and Help Center; Free 1,000 credits/mo, Core $12, Pro $21, Teams $38 annual; AI Agents beta. Independent: The Latent Daily review (https://thelatentdaily.com/reviews/make-review) rated 4/5 and noted beta features and credit uncertainty. No hands-on run."
buzz_sources: []
---

## Overview

Make is a visual automation platform that connects apps through scenarios: a trigger, a sequence of modules and routers that branch on conditions. Its AI Agents feature places an agent step on the same canvas as those fixed modules, so an agent can reason over one part of a process while deterministic steps handle data preparation, enrichment, checks and writes. The catalog covers more than 3,500 apps, and agents can use modules, scenarios, MCP servers and one level of sub-agents as tools.

## Why It's in the Arsenal

Make is a mature automation platform that added agents inside its existing scenario builder rather than launching a separate product. That matters for teams whose processes already run on Make: an LLM can handle exceptions and judgement calls while the modules around it remain predictable and auditable. It is also a useful pricing comparison with n8n and Activepieces, since Make publishes credit-based plans starting with a permanent free tier.

## Key Features

- Scenario Builder with triggers, modules, routers, filters and error handlers.
- Make AI Agents in beta on all plans, with a Reasoning panel that shows decisions and tool calls.
- Agents can call Make modules, scenarios, MCP servers and sub-agents as tools.
- More than 3,500 app integrations and a visual MCP server for triggering automations from assistants.
- Custom JavaScript and Python code steps for logic that the visual modules do not cover.

## Architecture / How It Works

A scenario starts from a trigger module, then passes bundles of data between modules. Routers split flows by conditions, and each module transforms or sends that data to an app. An AI Agent step receives a goal and mapped input, calls its tools in a loop and returns an output to the next fixed module. The Reasoning panel records the agent's choices and tool calls for debugging. Make runs the scenarios in its hosted environment, and credits are consumed according to module operations, AI provider usage and agent activity. Sub-agents are limited to one level of nesting.

## Getting Started

Start with one scenario, one trigger and a small set of modules, then add an agent step only where a fixed rule cannot cover the variation. Test the agent on a handful of records and inspect the Reasoning panel before turning on the schedule. Use Make's own AI provider on the Free plan, or connect your own provider on a paid plan to control model choice and token billing. Filter tool outputs so the agent receives only the fields it needs.

## Use Cases

1. A support team classifies tickets with an agent, then uses modules to update the ticket, notify a channel and create follow-up tasks.
2. A sales operations team enriches new leads with deterministic lookups and lets an agent draft personalised outreach.
3. A finance team extracts invoice fields and routes mismatches to a human while matching clean invoices automatically.
4. An internal tools team exposes a Make scenario through MCP so an assistant can trigger approved actions.

## Strengths

- Existing Make scenarios can gain an agent step without rebuilding their automation pipeline.
- The Reasoning panel and in-canvas testing make agent behaviour visible next to fixed logic.
- Transparent plan and credit prices make cost modelling simpler than sales-led enterprise platforms.
- The integration library covers routine business software far beyond developer-focused tools.

## Limitations / When NOT to Use

- Make AI Agents are labelled beta, so features, behaviour and sub-agent limits may change.
- Agent credit consumption needs budgeting: extra tool definitions and MCP tools increase token use per run.
- The platform is hosted only and not open source, with no self-hosted edition for strict data-residency needs.
- Visual scenarios and one-level sub-agents are less suitable for complex multi-agent codebases.

## Integration Patterns

Keep deterministic preparation and writes in modules, and place the agent between them where judgement is needed. Attach only the tools required for the current task and filter their outputs to reduce credit use. Use MCP when an external assistant should start an existing scenario rather than duplicate its logic. Route failures and low-confidence outputs to a human step or an error handler instead of retrying blindly.

## Resources

- [Make](https://www.make.com/)
- [Make AI Agents](https://www.make.com/ai-agents)
- [Help Center](https://help.make.com/)
- [Pricing](https://www.make.com/pricing)

## Buzz & Reception

Independent review: [The Latent Daily](https://thelatentdaily.com/reviews/make-review). Pricing, beta status and plan limits come from Make's pricing page read on that date; agent behaviour and credit use were not tested on a live account.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
