---
id: "hatchet"
name: "Hatchet"
type: "tool"
job: ["orchestration","deployment"]
description: "Open-source task queue and workflow engine for long-running background jobs and AI workflows"
url: "https://hatchet.run"
cost_model: "freemium"
pricing_detail: "Open source (MIT) self-hosted; Hatchet Cloud includes 1M runs and 1M events free per month, then $30/M runs and $5/M events; volume plans from $425/mo."
tags: ["orchestration","self-hosted"]
maturity: "production"
stack: ["go","python","typescript"]
free_tier: true
free_tier_limits: "Hatchet Cloud: 1M task runs and 1M events free every month, then $30 per million runs and $5 per million events; self-hosted is free under MIT."
self_hostable: true
open_source: true
source_url: "https://github.com/hatchet-dev/hatchet"
docs_url: "https://docs.hatchet.run"
github_url: "https://github.com/hatchet-dev/hatchet"
alternatives: ["temporal","prefect","dagster","windmill"]
integrates_with: ["openai-agents-python","langchain-tool"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Good fit for teams that need durable queues and retries around background AI jobs; it is infrastructure, not an agent or eval framework."
status: "active"
phase: "orchestration"
audience: ["production","prototype"]
best_when: ["You need durable task retries, concurrency controls and event-driven workflows for jobs that run longer than a web request.","You want a self-hostable MIT-licensed engine with a managed cloud option and SDKs in Go, Python and TypeScript."]
avoid_when: ["You need agent planning, prompt management or LLM tracing out of the box, because Hatchet is a task and workflow engine below that layer.","Your workload is a single lightweight cron job, where a scheduler and a small worker are easier than operating a workflow engine."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against hatchet.run/pricing and HN Show HN discussion https://news.ycombinator.com/item?id=39643136 (2024-03-08). GitHub live check 2026-12-25: 8,502 stars, last commit 2026-12-24, MIT. 1M runs and 1M events free monthly; overage $30/M runs and $5/M events; self-hosted/BYOC. No hands-on benchmark."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=39643136
    date: "2024-03-08"
    description: "Show HN: Hatchet open-source distributed task queue (578 points, 189 comments)"
---

## Overview

Hatchet is a task queue and workflow engine for background jobs. Workers register tasks through Go, Python or TypeScript SDKs, while the engine manages queues, retries, events, scheduled runs and durable streams. It is MIT licensed, can be self-hosted, and is also offered as Managed Cloud.

## Why It's in the Arsenal

AI pipelines outgrow fire-and-forget tasks quickly: an agent step fails halfway, a webhook arrives twice or a job needs concurrency limits per tenant. Hatchet supplies that durable execution layer without forcing teams onto a proprietary workflow DSL.

## Key Features

- Durable task runs with retries, timeouts and concurrency keys.
- Event-triggered workflows and wait conditions.
- Scheduled one-time and recurring runs.
- Durable streams for long-lived job communication.
- SDKs for Go, Python and TypeScript plus self-hosted and cloud options.

## Architecture / How It Works

Client SDKs enqueue task and workflow triggers to the Hatchet engine. Workers poll or stream work, execute the task code and report step results; the engine persists run state and schedules retries or downstream steps. Events can fan out to multiple workflows, and durable streams keep payload bytes available for multi-step consumers. In self-hosted mode the engine and database run in your infrastructure; cloud adds a managed control plane with tenant, SSO and audit features.

## Getting Started

Install a Hatchet SDK in your service, start the local or self-hosted engine, and register a task with a retry policy. Trigger it from a test script and inspect the run in the dashboard. For cloud, create a tenant and API token, then point the worker at the cloud engine. Set concurrency and rate limits per queue before production traffic arrives.

## Use Cases

- Retrying document ingestion and embedding jobs across a fleet of Python workers.
- Running event-driven follow-up steps after a user action, such as enrichment or notification.
- Scheduling periodic evaluation or cleanup jobs with per-tenant concurrency limits.

## Strengths

- Clean separation between durable queues and worker code keeps application logic in normal SDKs.
- Event triggers, durable streams and scheduled runs cover many background AI patterns.
- Self-hosted MIT option avoids lock-in and works with existing cloud or BYOC infrastructure.
- Cloud free allowance is enough to evaluate real workloads before paying.

## Limitations / When NOT to Use

Hatchet is workflow infrastructure, so you still design task boundaries, idempotency and retry semantics inside your handlers. Cloud billing adds separate run and event charges, and self-hosting means running the engine, database and upgrades. It is not an agent framework with planning, tools or evaluations, nor an observability platform for model calls. Very long blocking tasks still need worker sizing and heartbeat design, and a simple single-step scheduled job may not justify the platform.

## Integration Patterns

- Trigger tasks from webhooks or API routes and return a run ID to the client for progress polling.
- Use concurrency keys per tenant or document ID so retries do not duplicate work.
- Combine with an eval or observability service by emitting trace metadata from task handlers.
- Run workers in the same VPC as models or databases to keep payloads internal while using Hatchet Cloud or a self-hosted engine.

## Resources

- [Hatchet documentation](https://docs.hatchet.run)
- [Hatchet pricing](https://hatchet.run/pricing)
- [GitHub repository](https://github.com/hatchet-dev/hatchet)

## Buzz & Reception


Hatchet's Show HN thread drew 578 points and 189 comments on 2024-03-08 about its open-source distributed task queue. Hatchet's pricing page and repository remain the official source; no hands-on benchmark was added.

