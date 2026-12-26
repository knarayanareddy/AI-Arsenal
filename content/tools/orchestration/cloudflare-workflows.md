---
id: cloudflare-workflows
name: Cloudflare Workflows
type: tool
job:
  - orchestration
  - deployment
description: "Durable multi-step execution engine on Cloudflare Workers with retries, sleeps, approvals and persisted state"
url: "https://www.cloudflare.com/developer-platform/products/workflows/"
cost_model: freemium
pricing_detail: "Included in Workers Free and Paid plans: Free has 100,000 requests/day and 3,000 workflow steps/day; Paid includes 10M requests and 500,000 steps/month plus usage rates."
tags:
  - agents
  - orchestration
  - cloud
  - serverless
  - stateful
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: "Workers Free includes 100,000 requests per day shared with Workers requests, 3,000 workflow steps per day and 1 GB-month of storage."
self_hostable: false
open_source: false
source_url: "https://developers.cloudflare.com/workflows/reference/pricing/"
docs_url: "https://developers.cloudflare.com/workflows/"
github_url: null
alternatives:
  - vercel-workflows
  - inngest
  - trigger-dev
  - hatchet
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Durable steps, retries and event waits fit AI workflows already running on Workers; step and request allowances are shared with Workers and the engine is hosted-only."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "An AI workflow already runs on Cloudflare Workers and needs durable steps, retries, sleeps or human approval without running a queue cluster"
  - "You want to start within the Workers Free plan and scale into paid Workers usage without a separate workflow subscription"
avoid_when:
  - "You need self-hosted or multi-cloud workflow execution; Workflows runs only on Cloudflare Workers"
  - "Workflows require heavy compute inside a single step beyond Workers CPU limits, or your stack is not JavaScript or TypeScript"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Cloudflare Workflows docs and pricing (Free 100,000 requests/day shared with Workers, 3,000 steps/day, 1 GB-month storage; step/storage billing from 2026-08-10). Independent: Orange Cloud Report review (https://orangecloud.report/products/workflows) scores 8/10 and notes pricing drift. No hands-on run."
buzz_sources: []
---

## Overview

Cloudflare Workflows is a durable execution engine built on Cloudflare Workers. A workflow is a JavaScript or TypeScript class extending `WorkflowEntrypoint`; its `run` method uses `step.do` for retryable units of work, plus sleeps and waits for external events. Cloudflare persists state between steps, so a workflow can pause for approvals or external callbacks and resume after failures without the developer operating queues or a database.

## Why It's in the Arsenal

Cloudflare Workflows is the Workers-native option for durable orchestration. It matters for AI systems that already use Workers AI, R2, D1 or Vectorize: a workflow can fetch a file, call a model, wait for human approval and publish a result using the same runtime and storage primitives. It is a useful comparison with Vercel Workflows and Inngest, which target the same durable-execution need on different platforms, and with self-hosted engines such as Restate and DBOS.

## Key Features

- Durable multi-step execution with automatic retries and persisted state.
- Sleeps and waits for external events or human approvals.
- Built-in observability and debugging through Cloudflare's dashboard.
- Integration with Workers AI, R2, D1, Queues and other Cloudflare bindings.
- Included in Workers Free and Paid plans rather than sold as a separate subscription.

## Architecture / How It Works

When a workflow instance starts, the runtime calls the class's `run` method with the event payload. Each `step.do` records its result; if the instance is evicted or a step fails, the runtime retries and later steps read the persisted results instead of rerunning completed work. The workflow can call `step.sleep` or wait for an event and resume later, including after long pauses. Waiting on an API response or sleeping does not incur CPU time. Workflows share Workers request limits and bill separately for request invocations, CPU time, steps and storage.

## Getting Started

Create a Worker with a Workflow binding, define a class that extends `WorkflowEntrypoint` and add a trigger route that creates an instance. Start with two steps: one fetches or generates data, the next stores or returns it. Add a retry test by forcing a failure in the first step. Review Workers plan limits before production, because daily free requests, steps and storage are shared with the rest of the Worker.

## Use Cases

1. An image pipeline fetches a file from R2, generates a description with Workers AI, waits for approval and publishes the result.
2. A support agent runs multi-step enrichments, pauses for human review and writes the outcome to a database.
3. A content workflow schedules research, drafting and review steps that can resume days later.
4. A data pipeline chains workers with retries and persists progress across deployments.

## Strengths

- Durable state, retries and waits are native to the Workers runtime.
- Tight integration with Cloudflare storage, AI and queue products.
- Free and Paid Workers plans include the engine, with no separate platform contract.
- Billing distinguishes active compute from waiting time, which suits approval-heavy workflows.

## Limitations / When NOT to Use

- Runs only on Cloudflare Workers; there is no self-hosted or multi-cloud option.
- Request and step allowances are shared with Workers usage, so spikes affect the whole Worker.
- JavaScript and TypeScript are the primary languages, with Workers runtime constraints on libraries and compute.
- Complex agent reasoning still needs orchestration code; this is a durable step engine rather than an agent framework.

## Integration Patterns

Put every external call and model invocation in its own `step.do` so retries do not repeat completed work. Use R2 or D1 for state and artifacts, and Workers AI or an external provider for model calls. Use waits for webhooks and approvals, and emit workflow events for dashboards. Keep step payloads small and store large results by reference to avoid storage growth.

## Resources

- [Cloudflare Workflows](https://www.cloudflare.com/developer-platform/products/workflows/)
- [Documentation](https://developers.cloudflare.com/workflows/)
- [Pricing](https://developers.cloudflare.com/workflows/reference/pricing/)
- [Workers AI](https://developers.cloudflare.com/workers-ai/)

## Buzz & Reception

No independent third-party review was identified as of 2026-12-26. Product, pricing and limit facts come from Cloudflare's documentation and product pages read on that date; no workflow was deployed.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
