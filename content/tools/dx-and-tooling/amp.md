---
id: amp
name: Amp
type: tool
job:
  - prototyping
  - orchestration
description: Agentic coding tool with terminal, editor, mobile apps and remote Orbs for long-running tasks
url: https://ampcode.com
cost_model: freemium
pricing_detail: Hobby free with your own model keys/subscriptions and pay-as-you-go orbs; Megawatt $20/mo with $20 agent usage and 45,000 orb minutes; Teams no extra charge; Enterprise custom.
tags:
  - code-gen
  - local
  - cloud
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: Hobby is free with BYOK or existing model subscriptions and pay-as-you-go Amp-hosted orbs; Megawatt $20/mo includes $20 agent usage and 45,000 a1.small orb minutes.
self_hostable: false
open_source: false
source_url: null
docs_url: https://ampcode.com/manual
github_url: null
alternatives:
  - claude-code
  - cursor
  - openai-codex-cli
  - gemini-cli
integrates_with:
  - claude-code
  - openai-codex-cli
  - mcp-toolbox
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Good for developers who want one agent across CLI, editor and remote cloud environments; proprietary hosting and orb pricing shape its best fit.
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - You want to send a coding task from CLI or editor and have it keep running in a remote Orb after you close the laptop.
  - You already have model subscriptions or API keys and want an agent client that supports BYOK, external subscriptions and team credit sharing.
avoid_when:
  - You need a fully self-hosted or open-source coding agent, because Amp is a proprietary client and hosted Orb platform.
  - You only want short in-editor edits and do not need cloud environments or multi-device threads, where a simpler IDE assistant costs less.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against ampcode.com manual/pricing and HN discussion https://news.ycombinator.com/item?id=46124649 (2025-12-02). Hobby free with BYOK/external subs; Megawatt $20/mo with $20 usage; CLI, apps, Orbs, threads across surfaces, Puck, remote execution. No hands-on run.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=46124649
    date: '2025-12-02'
    description: 'HN discussion: Amp spinning out of Sourcegraph (90 points, 37 comments)'
---

## Overview

Amp is a coding agent available through a CLI, desktop and mobile apps and remote cloud environments called Orbs. The same threads and agent can be followed across surfaces, and the service can keep working after the user disconnects. Amp supports its own model credits, bring-your-own keys and existing model subscriptions; Puck coordinates agents for larger work.

## Why It's in the Arsenal

Coding agents are moving from synchronous chat into long-running background work. Amp exposes that pattern through portable threads and remote Orbs, which fits developers who start a task on a laptop and check on it later from a phone or another machine.

## Key Features

- Coding agent in CLI, desktop, mobile and editor contexts.
- Orbs: remote cloud environments where agents run independently of the laptop.
- Threads shared across devices and surfaces.
- Puck for launching and coordinating agents.
- Flexible inference: Amp credits, external subscriptions or BYOK with no Amp token fees on free and individual tiers.

## Architecture / How It Works

Amp threads hold the conversation and task state, while the execution environment runs tools and code. On a local machine the CLI or editor runs the agent in the user's workspace. For Orbs, Amp provisions a remote environment with the repository ready, runs the agent there and streams state back to clients. Model calls route either through Amp credits or the user's own provider subscription or API key, and Puck coordinates multi-agent work on top of the same thread model.

## Getting Started

Install the CLI or app, sign in and choose whether to use your own model subscription or key or Amp credits. Start with a small task in a local repository, then create an Orb from a GitHub repository to see remote execution. Review plan throughput, concurrent Orb limits and usage costs before assigning long tasks; the pricing page lists tier details.

## Use Cases

- Starting a refactor remotely and monitoring progress from a phone.
- Running several coding tasks in parallel on separate Orbs while keeping threads organized.
- Using existing ChatGPT or Claude subscriptions with an agent client instead of another monthly model bill.

## Strengths

- Threads and apps let one task span terminal, editor and mobile.
- BYOK and external subscription support reduce lock-in on inference.
- Remote Orbs handle long-running work without keeping a laptop awake.
- Team billing can pool purchased credits while members keep individual tiers.

## Limitations / When NOT to Use

Amp is a proprietary hosted product; the client and service are not self-hosted. Orb time beyond included allowances is pay-as-you-go, and inference through Amp credits is billed at list price, so heavy autonomous use adds cost beyond the subscription. Hobby requires your own model access or paid credits, and connected coding agents need repository access and secrets management for remote environments. Output quality depends on the chosen model and task, and long-running remote agents should be constrained by review and permission controls just like local ones.

## Integration Patterns

- Use local CLI for rapid edits and Orbs for tasks that should continue after disconnect.
- Connect your own model provider keys when you want to keep inference billing with your existing account.
- Keep remote repository credentials scoped to the task and review diffs before merging Orb output.
- Standardize task briefs and test commands so local and remote threads produce reviewable changes.

## Resources

- [Amp manual](https://ampcode.com/manual)
- [Amp pricing](https://ampcode.com/pricing)
- [Amp home](https://ampcode.com)

## Buzz & Reception


A Hacker News discussion from 2025-12-02 covered Amp's spin-out from Sourcegraph and drew 90 points and 37 comments. Amp's manual and pricing pages remain the official source for plan and feature details; no hands-on run was added for this entry.

