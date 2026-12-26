---
id: warp
name: Warp
type: tool
job:
  - prototyping
  - orchestration
description: Agentic terminal and software-factory platform with cloud sandboxes and usage-based agent hours
url: https://www.warp.dev
cost_model: freemium
pricing_detail: Start $0/mo + usage for up to 10 seats ($3.50/agent hour, inference at API rates, passthrough compute); Scale includes $150/mo usage pool; Enterprise custom.
tags:
  - local
  - agents
  - orchestration
  - cloud
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: 'Start: $0/mo plus usage, up to 10 seats; agent hours billed at $3.50/hour, inference at API rates and compute passed through.'
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.warp.dev
github_url: null
alternatives:
  - cursor
  - claude-code
  - openai-codex-cli
  - windsurf
integrates_with:
  - claude-code
  - openai-codex-cli
  - openai-agents-python
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Useful for teams adopting cloud coding-agent workflows; agent-hour, inference and compute billing layers make cost control a first-class concern.
status: active
phase: dx-and-tooling
audience:
  - production
  - prototype
best_when:
  - You want an agentic terminal plus hosted cloud sandboxes for running long or parallel coding agent workflows without local setup.
  - Your team is willing to pay by usage for agent hours and compute while choosing model inference at API rates or through your own keys.
avoid_when:
  - You need a free local terminal with no per-agent-hour platform fee, because Warp Factories bill agent runtime and infrastructure as usage.
  - You require self-hosted workers and custom model routing from the start, since those controls are reserved for higher or enterprise tiers.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against warp.dev/pricing/docs and HN Show HN discussion https://news.ycombinator.com/item?id=30921231 (2022-04-05). Start $0/mo up to 10 seats, $3.50/agent hour, inference at API rates; Scale/Enterprise features; BYO keys. No hands-on run.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=30921231
    date: '2022-04-05'
    description: 'Show HN: Warp, a Rust-based terminal (946 points, 726 comments)'
---

## Overview

Warp is an agentic terminal and development environment that also offers Warp Factories for running cloud coding-agent workflows. The pricing page describes a usage-based model separating agent hours, model inference and compute, with hosted cloud sandboxes on lower tiers and bring-your-own infrastructure and keys on higher tiers.

## Why It's in the Arsenal

Running coding agents continuously requires sandboxes, workers and cost control beyond a desktop chat window. Warp packages terminal, agent harnesses and cloud execution with explicit agent-hour billing, which fits teams experimenting with software-factory workflows.

## Key Features

- Terminal and agent interface with parallel agent execution.
- Cloud sandboxes for Linux, Mac and Windows workflows.
- Multiple coding-agent harnesses selectable per factory workflow.
- Agent hours billed separately from inference and compute.
- Enterprise controls for custom model routing, self-hosted workers and artifact retention.

## Architecture / How It Works

Warp runs locally as a terminal or dispatches work to hosted sandboxes and workers. Factory workflows choose which agent harness runs and route model calls either through Warp inference at API rates or through customer keys and compatible endpoints. The platform meters billable agent runtime in agent hours, excluding queueing, pre-start sandbox setup and idle time between turns, while inference and compute are passed through as separate cost lines.

## Getting Started

Install Warp and sign in, connect a repository and try a small agent task locally. For cloud workflows, create a hosted factory and review the agent-hour rate before launching parallel work. If you have provider keys or compute, check which tier supports bring-your-own inference, custom endpoints and self-hosted workers before committing to a production rollout.

## Use Cases

- Running an agent in a cloud sandbox for a task that should not touch the local machine.
- Running several coding agents in parallel under a software-factory workflow.
- Standardizing terminal and agent tooling across a small team with shared usage pools.

## Strengths

- One product covers terminal, agent harness and cloud sandbox execution.
- Multiple agent harnesses can be chosen per workflow.
- Billing separates agent runtime, inference and compute, making cost components visible.
- Scale and Enterprise tiers add shared usage pools and infrastructure controls.

## Limitations / When NOT to Use

Warp is proprietary and hosted by default; self-hosted workers and full custom routing sit on Enterprise. The pricing has several layers: agent hours at $3.50 per hour on Start, model inference at API rates or BYOK, and compute pass-through, so long-running agents can cost much more than the $0 starting price. Parallel agents accrue time separately. Hosted sandboxes handle repository code, so access and retention must be reviewed. The Start plan is limited to 10 seats, and higher retained features require Scale or Enterprise commitments.

## Integration Patterns

- Use agent-hour budgets and parallel-run limits to control spend on long tasks.
- Bring your own model keys on tiers that support them so inference is billed and governed by your provider accounts.
- Keep cloud sandbox secrets scoped per workflow and clean environments between runs.
- Reserve self-hosted workers for code or artifacts that must stay on organization infrastructure.

## Resources

- [Warp pricing](https://www.warp.dev/pricing)
- [Warp documentation](https://docs.warp.dev)
- [Warp home](https://www.warp.dev)

## Buzz & Reception


Warp's Show HN launch thread drew 946 points and 726 comments on 2022-04-05, making it one of the most-discussed developer terminal launches. Warp's pricing and docs remain the official source for current plans; no hands-on run was added.

