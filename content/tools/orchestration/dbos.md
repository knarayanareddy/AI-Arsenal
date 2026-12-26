---
id: dbos
name: DBOS
type: tool
job:
  - orchestration
  - deployment
description: "Postgres-native durable execution library for agents and workflows, with DBOS Conductor for production operations"
url: "https://www.dbos.dev/"
cost_model: open-source
pricing_detail: "Open-source library free to self-host on Postgres; DBOS Pro $99/month with 1M checkpoints after a trial; Teams $499/month; Enterprise custom."
tags:
  - agents
  - orchestration
  - self-hosted
  - stateful
  - cloud
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: "The MIT-licensed DBOS Transact library is free to self-host using your own Postgres; paid DBOS Pro and Teams plans start with a free trial."
self_hostable: true
open_source: true
source_url: "https://github.com/dbos-inc/dbos-transact-py"
docs_url: "https://docs.dbos.dev/"
github_url: "https://github.com/dbos-inc/dbos-transact-py"
alternatives:
  - temporal
  - restate
  - inngest
integrates_with:
  - openai-agents-python
  - langchain-tool
  - mcp-toolbox
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Workflows as code stored in existing Postgres remove a separate orchestrator; the open-source library is free, while recovery, versioning and observability tooling sit behind paid DBOS Pro or Teams."
status: active
phase: orchestration
audience:
  - production
best_when:
  - "Your application already runs Postgres and you want durable workflows, queues and scheduled jobs without a separate orchestration server"
  - "An AI agent runs in Python or TypeScript and must survive crashes, resume after restarts and avoid repeating committed side effects"
avoid_when:
  - "You need a managed workflow service with a rich visual designer and no database operations work"
  - "Your database is not Postgres or cannot carry workflow state and checkpoint tables"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: dbos.dev, pricing and docs.dbos.dev; Postgres-native durable execution, Pro $99/mo, Teams $499/mo, MIT library. Independent: New Runtime crash test (https://newruntime.com/tested/durable-workflow-engines-2026-12) found DBOS recovered jobs on Postgres. No hands-on run."
buzz_sources: []
---

## Overview

DBOS is a durable execution library that stores workflow state in Postgres. Developers write ordinary Python, TypeScript, Go, Java or Rust functions and annotate them as durable workflows, steps, queues or scheduled jobs. When a process fails, DBOS replays the workflow from the last completed step using rows in the application's Postgres database. DBOS Conductor adds a management console and production capabilities such as workflow recovery, versioning and alerting.

## Why It's in the Arsenal

Most durable workflow engines require a separate server or cluster. DBOS takes the opposite approach: use the database you already operate as the orchestration substrate. That is attractive for AI agents that already keep conversation and tool state in Postgres, because workflow checkpoints and business data can share transactions. Its licensing is also clear: the DBOS Transact library is MIT-licensed, while the operational layer around Conductor is sold as Pro or Teams.

## Key Features

- Durable workflows, steps, queues, background jobs and cron schedules as library functions.
- Postgres-backed checkpointing and recovery with no separate orchestrator service.
- DBOS Conductor for workflow recovery, version upgrades, retention and monitoring.
- SDKs across Python, TypeScript, Go, Java and Rust.
- MCP server support and integrations for agent and workflow use cases.

## Architecture / How It Works

Decorated workflow functions run inside the application process. Each step writes its inputs, outputs and status to Postgres in a checkpoint table; if the process crashes, another worker resumes the workflow by reading the latest completed step and skipping work already recorded. Queues and schedules are stored in the same database, so workers can claim and run jobs with transactional guarantees. DBOS Pro and Teams add Conductor, which connects to the workflow tables to provide recovery operations, version upgrade workflows and retention policies without requiring a separate orchestration cluster.

## Getting Started

Start with the open-source library in a small service that uses a dedicated test Postgres database. Mark a function as a workflow, move each external side effect into a step and test crash recovery by terminating a worker mid-run. Once the workflow is stable, evaluate whether you need Conductor features such as version upgrades and recovery automation, which require a Pro or Teams plan.

## Use Cases

1. A document-processing agent extracts fields, calls enrichment APIs and retries safely without duplicating billing events.
2. A support automation runs long tool sequences that must resume after a deployment restarts the worker.
3. A data team replaces a fragile cron script with durable scheduled jobs and queues stored in Postgres.
4. An internal platform runs approval workflows where each step's result must be auditable.

## Strengths

- No extra orchestration server: Postgres is the only new state store.
- Workflow code stays in the application's language and repository.
- Queue, cron, background job and durable workflow primitives share one programming model.
- MIT licensing for the core library avoids the source-available restrictions of some alternatives.

## Limitations / When NOT to Use

- You must operate and scale Postgres reliably, including checkpoint-table growth and retention.
- Conductor features such as recovery UI, version upgrades and advanced alerting are paid add-ons.
- The library is a code-first tool, not a visual builder for business users.
- Non-Postgres databases are not supported as the durable execution store.

## Integration Patterns

Keep each external API call or model call in its own step so replay does not repeat side effects. Store conversation identifiers in workflow inputs and use queues for bursts of agent tasks. Connect Conductor for production dashboards and version upgrades, and send application logs to your existing observability stack. Use a dedicated schema or database for workflow tables to simplify backup and retention policies.

## Resources

- [DBOS](https://www.dbos.dev/)
- [Documentation](https://docs.dbos.dev/)
- [Pricing](https://www.dbos.dev/pricing)
- [GitHub repository](https://github.com/dbos-inc/dbos-transact-py)

## Buzz & Reception

Independent review: [New Runtime](https://newruntime.com/tested/durable-workflow-engines-2026-12). Product and pricing facts come from DBOS's website and documentation read on that date; crash-recovery behaviour was not tested on a live database.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
