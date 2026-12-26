---
id: kiro
name: Kiro
type: tool
job:
  - prototyping
description: Spec-driven agentic IDE with free credit tier, shared team credit pools and add-on credits
url: https://kiro.dev
cost_model: freemium
pricing_detail: Free tier 50 credits/mo; Pro $20/mo; Pro+ $40/mo; Pro Max $100/mo; Power $200/mo; seats add 500 credits/mo to a shared pool; add-on credits $0.04 each.
tags:
  - code-gen
  - planning
  - cloud
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: Perpetual free tier with 50 credits/month and access to open-weight models plus Claude Sonnet 4.5 and Claude Haiku 4.5 with limits.
self_hostable: false
open_source: false
source_url: null
docs_url: https://kiro.dev/docs
github_url: null
alternatives:
  - cursor
  - claude-code
  - windsurf
  - github-copilot
integrates_with:
  - aws-bedrock
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Good fit for teams that want spec-driven agent workflows and pooled team credits; credit consumption and proprietary hosting require budgeting.
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - You want an agentic IDE built around spec-driven development and a free tier for trying it with 50 monthly credits.
  - Your team needs shared credit pools across seats, admin usage limits and add-on credits for occasional heavy use.
avoid_when:
  - You need an open-source or self-hosted coding agent, because Kiro is a proprietary hosted IDE product.
  - Your usage exceeds the free credit allowance and you cannot absorb variable credit costs, since paid plans and add-on credits are required for sustained agent work.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against kiro.dev/pricing/docs and HN launch discussion https://news.ycombinator.com/item?id=44560662 (2025-07-14). Free 50 credits/month; Pro $20, Pro+ $40, Pro Max $100, Power $200; seat pools add 500 credits/month; add-on credits $0.04. No hands-on IDE test.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=44560662
    date: '2025-07-14'
    description: HN discussion of Kiro agentic IDE launch (1,063 points, 462 comments)
---

## Overview

Kiro is a desktop IDE in which an agent turns a written specification into tasks, code changes and test runs while model calls draw down credits. It sells access through monthly credit plans, with a perpetual free tier of 50 credits and paid tiers from Pro to Power. Team administrators can pool credits across seats and buy add-on credits at a fixed unit price.

## Why It's in the Arsenal

Spec-driven workflows aim to keep agent changes tied to requirements and design before code is generated. Kiro packages that IDE workflow with clear credit tiers and team pooling, which is useful for teams comparing agentic IDEs beyond plain chat-driven editors.

## Key Features

- Spec-driven development workflow in an agentic IDE.
- Perpetual free tier with 50 credits per month.
- Paid individual tiers at $20, $40, $100 and $200 per month.
- Shared team pools where each seat adds 500 credits per month.
- Add-on credits at $0.04 each and admin dashboards with usage alerts.

## Architecture / How It Works

Kiro is a desktop IDE client that talks to hosted model and agent services. Requests consume credits from the individual or team pool. Spec-driven workflows turn a feature request into structured requirements, design and task artifacts that guide the agent's edits. On team plans, pool owners assign seats, set per-user or group spending limits and buy add-on credits when the shared balance runs low; the dashboard tracks usage and spend.

## Getting Started

Download Kiro and sign in to use the free tier and its 50 monthly credits. Start with a small feature request and follow the spec workflow through requirements and tasks to edits. If the free credit allowance is too small, evaluate Pro first; new upgrades include trial credits, and admins can later move to pooled seats and add-on credits.

## Use Cases

- Developers who want requirements and design artifacts before agent-generated code changes.
- Teams pooling credits so heavy and light users share monthly capacity.
- Trying agentic development with a no-cost initial allowance.

## Strengths

- Perpetual free tier makes initial evaluation easy.
- Shared credit pools let teams reallocate capacity through admin settings.
- Add-on credits have a published per-credit price, avoiding opaque overage.
- Admin dashboards and usage alerts support budget oversight.

## Limitations / When NOT to Use

Kiro is proprietary and hosted, with no self-hosted deployment for the agent service. The free tier includes only 50 credits and limited model access; sustained agent work quickly moves to paid tiers. Credits are consumed by model calls, so cost depends on workflow intensity and model choice, and add-on credits cost extra beyond plan quotas. Spec-driven workflows add upfront ceremony that may feel heavy for tiny edits. Data handling, source access and enterprise terms should be reviewed before pointing the IDE at sensitive repositories.

## Integration Patterns

- Use spec-driven workflows for multi-file features and reserve faster edits for small fixes.
- Run the repository's test suite and typecheck in the agent workflow before merging a spec's tasks; keep spec files in git so reviewers can diff requirements against the prompt that produced the patch.
- On teams, pool credits across seats and set per-user limits so one heavy session does not exhaust the group balance.
- Watch dashboard alerts and buy add-on credits deliberately rather than allowing surprise usage.
- If the team already routes model calls through a gateway or API, confirm how Kiro's hosted client fits that policy before standardizing on it.

## Resources

- [Kiro pricing](https://kiro.dev/pricing)
- [Kiro documentation](https://kiro.dev/docs)
- [Kiro home](https://kiro.dev)

## Buzz & Reception


Kiro's launch discussion on Hacker News drew 1,063 points and 462 comments on 2025-07-14, making it one of the most-discussed agentic IDE launches. Kiro's pricing and docs remain the official source for credits and plans; no hands-on IDE test was added.

