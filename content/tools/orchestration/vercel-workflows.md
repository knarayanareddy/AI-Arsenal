---
id: vercel-workflows
name: Vercel Workflows
type: tool
job:
  - orchestration
  - deployment
description: "Durable execution service for TypeScript, JavaScript and Python functions on Vercel, with events, steps and resumable agent loops"
url: "https://vercel.com/workflows"
cost_model: usage-based
pricing_detail: "Hobby includes 50,000 workflow events/month and 1 GB data written; Pro on-demand: $0.02 per 1K events, $0.50/GB written, $0.50/GB-month retained."
tags:
  - agents
  - orchestration
  - cloud
  - serverless
  - stateful
maturity: production
stack:
  - typescript
  - python
free_tier: true
free_tier_limits: "Hobby includes 50,000 Workflow Events per month and 1 GB of Workflow Data Written; Workflow Data Retained is not available on Hobby."
self_hostable: false
open_source: false
source_url: "https://vercel.com/docs/workflows/pricing"
docs_url: "https://vercel.com/docs/workflows"
github_url: null
alternatives:
  - cloudflare-workflows
  - inngest
  - trigger-dev
  - hatchet
integrates_with:
  - vercel-ai-sdk
  - openai-agents-python
  - mcp-toolbox
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Code-first durable steps and a DurableAgent helper fit Vercel-hosted TypeScript or Python agents; event and storage meters plus Hobby retention limits require cost and data planning."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "An agent or multi-step job runs on Vercel Functions and must survive crashes, retries and long waits without a separate orchestrator"
  - "You want to write durable workflows in TypeScript or Python with normal control flow, sleeps and hooks instead of YAML state machines"
avoid_when:
  - "You need self-hosting or deployment outside Vercel, or your stack is not JavaScript or Python"
  - "Your workflow writes large volumes of data that must be retained for long periods; Hobby has no retained-data allowance and Pro charges per GB-month"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Vercel Workflows docs/pricing; Hobby 50k events/mo, usage $0.02/1K events plus storage. Independent: Blazity production analysis (https://www.blazity.com/blog/vercel-workflows) compared Workflows, Sandbox and AI SDK; Vercel platform coupling noted. No workflow was deployed."
buzz_sources: []
---

## Overview

Vercel Workflows is a durable execution service for applications running on Vercel. Developers mark a function with the `use workflow` directive and its side-effecting units with `use step`; Vercel then records each step's inputs, outputs and events in an event log, runs steps on Functions with Vercel Queues and resumes a workflow after a crash or deployment. For AI agents, the `DurableAgent` helper from `@workflow/ai` turns each model call and tool invocation into its own step.

## Why It's in the Arsenal

Vercel Workflows brings durable execution into the same platform where many teams already deploy AI SDK applications. Instead of adding a workflow cluster, the workflow lives in application code and uses queues and an event log behind the scenes. That makes it a helpful comparison for Inngest and Trigger.dev, which also target TypeScript developers, and for Cloudflare Workflows at the edge. The agent-specific `DurableAgent` pattern is particularly relevant: a long agent loop no longer loses all progress when one function times out.

## Key Features

- `use workflow` and `use step` directives for durable functions and retryable steps.
- Durable sleeps, hooks and waits that can pause for minutes or months.
- `DurableAgent` from `@workflow/ai` for step-level durable model calls and tool use.
- Event log, managed persistence and Vercel Queues beneath the programming model.
- Run inspection, logs, metrics and tracing in the Vercel dashboard.

## Architecture / How It Works

Workflow functions coordinate the run; step functions do the actual work and can access Node.js APIs. Each step result is persisted, and the workflow resumes by replaying recorded results rather than repeating completed work. Vercel Queues enqueue the next step, and Fluid compute executes functions. For agents, DurableAgent splits a model-and-tool loop into separate steps so each call gets its own timeout and retry policy. Suspended workflows do not consume compute while waiting, but billing separately tracks function compute, Queues usage, Workflow Events, data written and data retained.

## Getting Started

In a Vercel project, mark a small async function as a workflow and move its external call into a step. Trigger it from an API route or a schedule and inspect the run in the Vercel dashboard. Add a sleep or hook to test resumption, then wrap an AI SDK call with DurableAgent once the basic workflow behaves correctly. Review the pricing page before running large loops because events and stored data are metered separately from function compute.

## Use Cases

1. A Slack agent gathers messages and pull requests, drafts a weekly summary and waits for a reviewer's reply in a thread.
2. A document-processing pipeline extracts, validates and publishes content with retries around each external API.
3. A customer-onboarding workflow waits days for a user action and resumes when a webhook fires.
4. A research agent runs many tool steps over hours without losing progress if one function crashes.

## Strengths

- Durable execution stays in application code with ordinary control flow and two directives.
- DurableAgent gives agent loops per-step timeouts and retries without a separate agent runtime.
- Suspended workflows do not burn compute while waiting.
- Uses Vercel's existing deployment, queues and observability surfaces.

## Limitations / When NOT to Use

- The managed service runs only on Vercel; there is no self-hosted edition of the hosted platform.
- Workflow functions are sandboxed: direct global fetch is unavailable there, so network calls belong inside steps or the workflow fetch helper.
- Hobby has no retained-data allowance after a run and limited event and storage volumes.
- Event, data-written, retained-data and compute charges are separate, so high-volume loops need cost modelling.

## Integration Patterns

Use steps for every model call, API request and database write, and keep the workflow function to orchestration logic. Connect Vercel AI SDK and DurableAgent for agent loops, and trigger workflows from routes, webhooks or schedules. Use hooks for human approval and external callbacks, and send workflow events to your monitoring stack. Keep large artifacts in object storage and store only references in workflow state.

## Resources

- [Vercel Workflows](https://vercel.com/workflows)
- [Documentation](https://vercel.com/docs/workflows)
- [Pricing and limits](https://vercel.com/docs/workflows/pricing)
- [Data retention](https://vercel.com/docs/workflows/retention)

## Buzz & Reception

Independent review: [Blazity](https://www.blazity.com/blog/vercel-workflows). Pricing, limits, retention and programming-model facts come from Vercel's documentation read on that date; no workflow was deployed or measured.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
