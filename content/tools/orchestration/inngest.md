---
id: inngest
name: Inngest
type: tool
job:
  - orchestration
  - deployment
description: Event-driven durable workflow platform and SDKs for background jobs, AI agents and scheduled tasks
url: https://www.inngest.com
cost_model: freemium
pricing_detail: Free $0/mo (5 seats, 50k executions, 5 concurrent steps, 10k scores); paid cloud tiers scale usage; server is source-available under SSPL and SDKs are open source.
tags:
  - orchestration
  - agents
  - stateful
maturity: production
stack:
  - typescript
  - python
  - go
free_tier: true
free_tier_limits: 'Free cloud plan: $0/mo, 5 seats, 50k executions, 5 concurrent steps, 10K scores and 100k queue depth.'
self_hostable: true
open_source: false
source_url: https://github.com/inngest/inngest
docs_url: https://www.inngest.com/docs
github_url: https://github.com/inngest/inngest
alternatives:
  - temporal
  - trigger-dev
  - hatchet
  - windmill
integrates_with:
  - openai-agents-python
  - vercel
  - langchain-tool
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Good event-driven durable runtime for agent workflows; note the SSPL server license and hosted control plane before self-hosting.
status: active
phase: orchestration
audience:
  - production
  - prototype
best_when:
  - You want durable step functions that sleep, wait for external events and retry without holding an HTTP request open.
  - You want an SDK-first event system with realtime updates, scheduling and agent patterns across TypeScript, Python and Go.
avoid_when:
  - Your organization requires an OSI-approved license for the server, because the server uses the source-available SSPL while the SDKs are open source.
  - A simple synchronous API call needs no durable workflow, since Inngest adds an event model and deployment steps.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against inngest.com/pricing/docs and HN Show HN discussion https://news.ycombinator.com/item?id=41604042 (2024-09-20). GitHub live check 2026-12-25: 6,150 stars, last commit 2026-12-24. Free plan limits; cloud and sandbox compute pricing; self-hostable; no hands-on run test.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=41604042
    date: '2024-09-20'
    description: 'Show HN: Inngest 1.0 open-source durable workflows (165 points, 51 comments)'
---

## Overview

Inngest is an event-driven workflow platform with SDKs for TypeScript, Python, Go and other languages. Functions are divided into durable steps that can sleep, wait for events and retry, so long-running agents and background jobs do not depend on a request staying alive. It runs as a hosted cloud service, a local development server or a self-hosted deployment.

## Why It's in the Arsenal

Agent workflows often wait on humans, webhooks or long tool calls. Inngest models those waits as events and durable steps, letting logic remain ordinary functions while the platform tracks progress and retries failed steps.

## Key Features

- Durable functions composed of memoized steps with automatic retries.
- Event triggers, cron schedules and wait-for-event patterns.
- Realtime connections for streaming progress to clients.
- AgentKit helpers and SDKs across TypeScript, Python, Go and Kotlin.
- Cloud sandboxes/compute and a local dev server for iteration.

## Architecture / How It Works

Application functions register with the Inngest SDK and declare triggers. When an event arrives, the platform invokes the function and executes each step in sequence. Completed step results are persisted so a retry resumes after the last successful step rather than repeating prior work. `step.sleep`, `step.waitForEvent` and fan-out patterns suspend execution without consuming a worker. The cloud service provides the event bus and runner; self-hosting runs the server and its dependencies yourself.

## Getting Started

Install the SDK in your app, define a function with an event trigger and start the local dev server with `npx inngest-cli dev`. Send a test event from the dashboard or your code, inspect the run timeline and add a second durable step. For production, connect the app to Inngest Cloud or a self-hosted instance and configure signing keys.

## Use Cases

- An onboarding agent that waits for a user to complete a step, then resumes and calls tools.
- Scheduled digest or cleanup functions with retries and per-step logging.
- Event-driven enrichment pipelines that fan out to several background jobs and join results.

## Strengths

- Step memoization makes retries safe and easy to reason about in ordinary code.
- Event and wait primitives fit human-in-the-loop agents better than a simple queue.
- Strong TypeScript and Python SDKs and local development experience.
- Free cloud allowance and sandbox compute let teams test realistic workflows.

## Limitations / When NOT to Use

The server is source-available under SSPL rather than an OSI license, so companies with strict open-source policies should check that before adopting the self-hosted path. The hosted control plane adds vendor dependency for features such as dashboards, event search and billing. Event-driven flow requires thinking in events, idempotency keys and step boundaries, which is more work than writing a linear script. Cloud pricing has multiple dimensions, including executions, steps, scores and sandbox compute, so high-volume AI workloads need cost modeling. It does not provide model tracing, prompt management or agent planning by itself.

## Integration Patterns

- Trigger an agent function from a webhook and let durable steps call models and tools.
- Use `step.waitForEvent` for human approvals instead of polling a database.
- Emit progress to a frontend through Inngest realtime channels while long steps run.
- Pair with an observability platform by attaching trace metadata to each step output.

## Resources

- [Inngest documentation](https://www.inngest.com/docs)
- [Inngest pricing](https://www.inngest.com/pricing)
- [GitHub repository](https://github.com/inngest/inngest)

## Buzz & Reception


Inngest 1.0's Show HN thread drew 165 points and 51 comments on 2024-09-20 about durable workflows across platforms. Inngest's pricing and docs remain the official source for current limits and licensing; no hands-on run test was added.

