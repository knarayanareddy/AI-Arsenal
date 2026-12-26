---
id: factory
name: Factory
type: tool
job:
  - prototyping
  - orchestration
description: Agent-native software development platform with Droid CLI, SDK, app and parallel Workstreams
url: https://factory.ai
cost_model: freemium
pricing_detail: Free BYOK via ChatGPT, GitHub Copilot, OpenRouter or Vercel AI Gateway; Pro $20/mo; Plus $100/mo; Max $200/mo; Teams $60/mo plus $40/seat; Business/Enterprise custom.
tags:
  - code-gen
  - local
  - tool-use
  - orchestration
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: Free plan is $0/mo with bring-your-own inference via ChatGPT, GitHub Copilot, OpenRouter, Vercel AI Gateway or API keys; rate limits apply.
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.factory.ai
github_url: null
alternatives:
  - claude-code
  - cursor
  - openai-codex-cli
  - windsurf
integrates_with:
  - github-copilot
  - openrouter
  - vercel
  - openai-agents-python
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Good fit for teams that want coding agents across CLI, SDK and cloud with orchestration; rate limits and proprietary hosting shape cost and control.
status: active
phase: dx-and-tooling
audience:
  - production
  - prototype
best_when:
  - You want to delegate tasks to coding agents across a terminal, desktop app, browser or your own TypeScript product through the Droid SDK.
  - You need an orchestrator that runs a team of agents in parallel on a larger project through Workstreams or cloud computers.
avoid_when:
  - You require a local-only or open-source agent with no vendor service, because Factory is a proprietary platform with hosted and cloud components.
  - Your usage is occasional and BYOK free-tier rate limits would block you, since heavy use requires Pro or higher plans and prepaid extra usage.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against docs.factory.ai/pricing and independent hands-on review by nlsmdn (https://www.nlsmdn.com/posts/2026/i-tried-factory-droid-so-you-dont-have-to, 2026-11-12). Free BYOK; Pro $20, Plus $100, Max $200; Teams $60 + $40/seat; Droid CLI, SDK, Workstreams. No hands-on test here.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Factory is an agent-native software development platform built around Droids. It offers a desktop app, Droid CLI, web and mobile surfaces, a TypeScript SDK and cloud environments called Droid Computers. Workstreams act as an orchestrator that can run a team of agents in parallel on a larger project.

## Why It's in the Arsenal

Coding agents are becoming part of both developer desktops and product features. Factory exposes the same agent through interactive tools and an SDK, and adds an orchestration layer for parallel work, which is useful when a team wants to move beyond one chat session.

## Key Features

- Droid agent in desktop app, CLI, web, mobile and TypeScript SDK.
- Workstreams orchestrator for teams of agents working in parallel.
- Cloud and local background sessions with Droid Computers.
- Bring-your-own inference through ChatGPT, GitHub Copilot, OpenRouter, Vercel AI Gateway or API keys on the free plan.
- Enterprise rollout controls for identity, telemetry and managed fleets.

## Architecture / How It Works

Droids run tasks against a codebase either locally through the CLI or in Factory-managed cloud environments. The SDK exposes the same agent loop to TypeScript code, while Workstreams split larger objectives into parallel agent tasks and track their state. Model calls use included Standard Usage or a user-supplied provider connection; standard usage draws from rolling five-hour, weekly and monthly rate limits, then Droid Core open-weight models or prepaid extra usage.

## Getting Started

Create a Factory account and install the Droid CLI or desktop app, then connect a repository. The free plan requires bring-your-own inference such as a ChatGPT subscription, GitHub Copilot, OpenRouter or a provider key. Start with a small task to inspect diffs, then try a Workstream or SDK call when you need parallel or embedded execution. Check `/limits` or usage settings to understand rate windows.

## Use Cases

- Delegating multi-file refactors from a terminal or desktop app while reviewing changes.
- Embedding Droid into an internal TypeScript tool through the SDK.
- Running several agents in parallel under a Workstream for migration or test generation work.

## Strengths

- Multiple surfaces and an SDK share one agent, avoiding separate tool integrations.
- Free BYOK plan supports existing model subscriptions and keys.
- Workstreams and cloud computers add parallel execution and remote sessions.
- Rolling rate limits are documented, with separate Droid Core limits for open-weight models.

## Limitations / When NOT to Use

Factory is proprietary and hosted; source and control over the agent loop are limited compared with open-source agents. The free plan depends on bring-your-own inference and still carries rate limits, while Pro, Plus, Max, Teams and custom plans add recurring costs. Heavy usage triggers prepaid extra usage with a $10 minimum, and cloud computers or Workstreams consume shared plan capacity. Code and repository context may leave your machine for cloud sessions, so data-handling and secret-access policies need review. Agent output still requires human review and tests.

## Integration Patterns

- Use the CLI for local, reviewable tasks and Workstreams for parallelizable changes such as migrations.
- Connect existing ChatGPT, Copilot or OpenRouter subscriptions on the free plan to control inference spend.
- Call the Droid SDK from internal TypeScript tools where you need agent execution inside a product or pipeline.
- Add usage monitoring and repository branch protections before letting agents commit broadly.

## Resources

- [Factory documentation](https://docs.factory.ai)
- [Factory pricing](https://factory.com/pricing)
- [Factory home](https://factory.ai)

## Buzz & Reception


nlsmdn published a hands-on Factory Droid trial on 2026-11-12, finding it useful for non-frontier models while reporting dropped subagent results and usage limits. Factory's docs and pricing remain the official source; no hands-on test was run for this entry.

