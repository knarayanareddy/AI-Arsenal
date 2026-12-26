---
id: lindy
name: Lindy
type: tool
job:
  - orchestration
  - prototyping
description: "Hosted AI employee platform that turns triggers, tools and approvals into agents for recurring work"
url: "https://www.lindy.ai/"
cost_model: freemium
pricing_detail: "Free: $0 with $50 in credits valid for 7 days; Team starts at $49.99/month for 5,000 credits; Enterprise is custom priced."
tags:
  - agents
  - orchestration
  - cloud
  - tool-use
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: "$50 in credits that last 7 days; ongoing use requires a paid Team plan starting at $49.99/month for 5,000 credits."
self_hostable: false
open_source: false
source_url: "https://www.lindy.ai/pricing"
docs_url: "https://docs.lindy.ai/"
github_url: null
alternatives:
  - relevance-ai
  - dust
  - n8n
integrates_with:
  - zapier-mcp
  - mcp-toolbox
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Short setup and human-in-the-loop approvals fit business workflows; credit expiry, closed hosting and an operations-first scope make it unsuitable for code-owned agent systems."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "A small business wants an agent that handles a recurring inbox, scheduling or CRM task with a person approving sensitive actions"
  - "You need to test an AI employee quickly using a temporary credit allowance before committing to a monthly plan"
avoid_when:
  - "The workflow must run inside your VPC, use self-hosted models exclusively or be versioned as code in a repository"
  - "You need deterministic low-latency execution with custom tracing and strict per-request cost ceilings"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: lindy.ai, pricing and docs; $50 trial credits for 7 days, Team from $49.99/mo for 5,000 credits. Independent: Pondero 11-job test (https://pondero.ai/agents/reviews/lindy-review) found good Slack/research use and one missed reminder. No hands-on run."
buzz_sources: []
---

## Overview

Lindy packages AI agents as virtual employees. A user describes a recurring job, selects triggers and tools, and connects email, calendar, CRM or messaging accounts. Agents can run on schedules, react to incoming events and pause for approval before sending an email or changing a record. The product is hosted, aimed at operators rather than developers, and starts with a short-lived credit grant before moving to monthly credit bundles.

## Why It's in the Arsenal

The Arsenal's other hosted agent builders often target either enterprise IT or customer-facing operations. Lindy is a useful reference for the smaller-business end of that market: setup takes minutes, jobs are phrased in ordinary business language and human approval is part of the default workflow. It also illustrates a pricing pattern worth watching: a free credit pool that expires in seven days, followed by monthly credit packs that must be sized against actual agent activity.

## Key Features

- Agent templates organised by job, including inbox and calendar management, lead follow-up, reporting and customer support.
- Event triggers, schedules and polling connectors for everyday SaaS tools.
- Human approval and escalation steps before external messages or record changes.
- A Chrome extension and chat-style interface for running tasks on demand.
- Team and Enterprise controls for shared agents and organisation-wide deployment.

## Architecture / How It Works

An agent is a trigger plus a plan of steps that call connected apps and an LLM. Lindy stores the instructions, tools and credentials for each agent; when a trigger fires, the runtime plans the steps, invokes tools through OAuth connections and records the run. Approvals interrupt the loop until a person responds, after which the agent resumes. Usage draws from a shared credit balance, and the pricing page shows credit bundles that scale with the selected monthly plan. Because both the planner and connectors are hosted, the operator's control surface is permissions and prompts rather than infrastructure.

## Getting Started

Pick one low-risk job, such as drafting replies to a shared inbox, and connect only the mailbox and calendar needed for it. Run the agent manually first, inspect every action and keep approval enabled for outbound messages. Once the output is predictable, add a schedule and watch credit consumption for a week before moving to a larger bundle.

## Use Cases

1. A solo consultant drafts replies to inbound leads and books meetings after approval.
2. A small agency compiles weekly client updates from project tools and sends them for review.
3. An operations lead chases overdue invoices with email follow-ups and flags exceptions.
4. A recruiter screens applications, schedules calls and keeps the applicant tracker current.

## Strengths

- Business users can describe a job in plain language and get a working agent with minimal setup.
- Human approval is treated as a first-class step, which reduces the blast radius of mistakes.
- The template library shows concrete agent patterns instead of leaving users with a blank canvas.
- Chat and Chrome entry points make on-demand tasks accessible outside scheduled runs.

## Limitations / When NOT to Use

- The free credit allowance expires after seven days, so evaluation time is bounded and ongoing use is paid from the start.
- It is hosted only; there is no self-hosted deployment for teams with data-location or network-isolation requirements.
- Credit pricing and model choice can change the cost per task, which makes heavy always-on agents expensive to predict.
- It is not a developer SDK: versioned prompts, typed tools, unit tests and CI deployment are not the primary workflow.

## Integration Patterns

Keep each agent limited to one business function and a small set of connections. Use approval steps for anything that sends external communication, moves money or edits a CRM record. For internal systems without a native connector, call an HTTP endpoint that you control rather than storing broad admin credentials in the agent. Export or mirror important records back to your own database so the business is not dependent on the agent's run history.

## Resources

- [Lindy](https://www.lindy.ai/)
- [Documentation](https://docs.lindy.ai/)
- [Pricing](https://www.lindy.ai/pricing)

## Buzz & Reception

Independent review: [Pondero](https://pondero.ai/agents/reviews/lindy-review). The pricing and product description above come from Lindy's pages read on that date; credit consumption was not measured on a live account.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
