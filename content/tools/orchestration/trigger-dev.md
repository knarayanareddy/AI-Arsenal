---
id: "trigger-dev"
name: "Trigger.dev"
type: "tool"
job: ["orchestration","deployment"]
description: "Durable background task runtime for long-running AI agents and workflows with queues, retries and tracing"
url: "https://trigger.dev"
cost_model: "freemium"
pricing_detail: "Free $0/mo with $5 monthly credits, 20 concurrent runs and 5 members; Hobby $10/mo; Pro $50/mo; compute and run invocations billed after credits."
tags: ["agents","orchestration","stateful"]
maturity: "production"
stack: ["typescript","python"]
free_tier: true
free_tier_limits: "Free plan: $0/mo, $5/month free credits, 20 concurrent runs, 5 team members, 10 schedules and 1-day log retention."
self_hostable: true
open_source: true
source_url: "https://github.com/triggerdotdev/trigger.dev"
docs_url: "https://trigger.dev/docs"
github_url: "https://github.com/triggerdotdev/trigger.dev"
alternatives: ["temporal","prefect","dagster","hatchet"]
integrates_with: ["claude-code","openai-agents-python","vercel"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Strong option for TypeScript teams running long agent tasks that must survive restarts; self-hosting and pricing need a closer look at scale."
status: "active"
phase: "orchestration"
audience: ["production","prototype"]
best_when: ["An agent task can run for minutes or hours and must survive deploys, crashes and restarts without losing progress.","You want background runs, queues, schedules, webhooks and agent/LLM tracing in one hosted or self-hosted runtime."]
avoid_when: ["You need a synchronous in-process agent loop inside a web request, because Trigger's task queue and deployment model add latency and infrastructure for short calls.","A managed cloud is not allowed and your team cannot operate the self-hosted stack, since the hosted service is the default path."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against trigger.dev/pricing/docs and Launch HN discussion https://news.ycombinator.com/item?id=45250720 (2025-09-15). GitHub live check 2026-12-25: 17,014 stars, last commit 2026-12-16, Apache-2.0. Free $5 credits/20 concurrent runs; Hobby $10; Pro $50; run invocation $0.25/10k plus compute. No hands-on run test."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=45250720
    date: "2025-09-15"
    description: "Launch HN: Trigger.dev open-source AI app workflow platform (162 points, 65 comments)"
---

## Overview

Trigger.dev is a background task and workflow runtime aimed at long-running AI agents and application jobs. Developers define tasks as code in a trigger folder, deploy them to managed or self-hosted workers, and trigger runs from APIs, schedules, webhooks or the frontend. It adds concurrency queues, retries, logs and tracing around agent runs.

## Why It's in the Arsenal

Agent work often exceeds the lifetime of a serverless function or an HTTP request. Trigger.dev models that work as durable tasks with explicit run IDs and queues, which fits coding agents, research jobs and scheduled maintenance better than a plain queue wrapper.

## Key Features

- Tasks with long or unbounded run durations, retries and run metadata.
- Concurrency limits, queues and scheduled cron tasks.
- Realtime hooks so a frontend can subscribe to run progress.
- Run observability including agent and LLM call tracing.
- Hosted cloud or self-hosted deployment with an open repository.

## Architecture / How It Works

Task code lives in `src/trigger` (or a configured folder) and is bundled and deployed to worker infrastructure. Triggering a task creates a run record; workers execute each step, persist checkpoints and enforce retry and concurrency policy. The platform streams logs and run state back to the dashboard and realtime API. Self-hosting replaces the managed workers and control plane with your own deployment while keeping the same task API.

## Getting Started

Install the Trigger.dev SDK in a TypeScript or Python project, define a task in the trigger folder and run the local dev command to test it. Deploy to the hosted cloud or follow the self-hosting guide, then trigger runs from your app or schedule. Set concurrency and machine size explicitly before sending production traffic; compute and run invocations are separate billing dimensions.

## Use Cases

- A coding agent that fixes issues in the background and reports progress to a web UI.
- A nightly research or enrichment job that processes a queue of documents with retries.
- A chat agent whose long tool workflows keep running after the browser closes.

## Strengths

- Run state and retries are built around long tasks, including multi-hour and multi-month runs in documented use.
- Concurrency queues and realtime updates cover common agent UX needs without extra infrastructure.
- Observability for LLM calls and agent runs is integrated rather than added on.
- Code-first tasks fit TypeScript and Python teams and support self-hosting.

## Limitations / When NOT to Use

Trigger.dev is a workflow runtime, not an agent framework; planning, prompts and tool definitions remain your code. Billing combines plan credits, run invocations and worker compute, so cost grows with run duration and concurrency, and long agent loops need budget limits. The Free plan caps concurrent runs and log retention, and the self-hosted path shifts database, worker and upgrade operations to your team. Its strongest SDK support is TypeScript, so other languages may need HTTP integration.

## Integration Patterns

- Trigger an agent task from a Next.js route and subscribe to run progress over the realtime connection.
- Use queues and concurrency keys per tenant so one noisy customer cannot exhaust worker capacity.
- Call Claude Agent SDK or an OpenAI-compatible model from inside a task and keep run traces for debugging.
- Run the self-hosted deployment inside your VPC when prompts and tool output cannot leave the network.

## Resources

- [Trigger.dev documentation](https://trigger.dev/docs)
- [Pricing](https://trigger.dev/pricing)
- [GitHub repository](https://github.com/triggerdotdev/trigger.dev)

## Buzz & Reception


Trigger.dev's Launch HN thread drew 162 points and 65 comments on 2025-09-15 about its open-source workflow platform for AI apps. Trigger.dev's pricing and docs remain the official source; no hands-on run test was added.

