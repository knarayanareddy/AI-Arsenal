---
id: "windmill"
name: "Windmill"
type: "tool"
job: ["orchestration","deployment"]
description: "Open-source workflow and agent platform that turns scripts into APIs, flows and scheduled jobs"
url: "https://www.windmill.dev"
cost_model: "freemium"
pricing_detail: "Open-source/self-hosted edition free with unlimited executions; cloud from $20/builder/mo, $10/non-builder/mo plus compute units (e.g. $50/worker/mo)."
tags: ["orchestration","agents","self-hosted"]
maturity: "production"
stack: ["python","typescript","go"]
free_tier: true
free_tier_limits: "Community/self-hosted edition is free with unlimited executions; cloud plans add seat and compute-unit charges."
self_hostable: true
open_source: true
source_url: "https://github.com/windmill-labs/windmill"
docs_url: "https://www.windmill.dev/docs"
github_url: "https://github.com/windmill-labs/windmill"
alternatives: ["airflow","dagster","prefect","n8n"]
integrates_with: ["openai-agents-python","litellm","temporal"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Strong open-source workflow platform when scripts already drive the work; its worker and compute-unit model needs tuning before cost is predictable."
status: "active"
phase: "orchestration"
audience: ["production","prototype"]
best_when: ["You want to turn Python, TypeScript or Go scripts into scheduled flows, APIs and internal apps with a web UI and versioned runs.","You need self-hosted workflow orchestration with worker groups and agent workers, and the team can operate Postgres-backed infrastructure."]
avoid_when: ["You only need a simple cron job or one background task, because a full workflow platform and worker fleet add operational weight.","You need a visual no-code builder with no code steps, since Windmill assumes scripts and developer workflows are central."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against windmill.dev/pricing/docs and Launch HN discussion https://news.ycombinator.com/item?id=32400849 (2022-08-09). GitHub live check 2026-12-25: 19,255 stars, last commit 2026-12-25. Open-source self-hosted unlimited executions; cloud $20/builder, $10/non-builder; worker groups; no hands-on deployment."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=32400849
    date: "2022-08-09"
    description: "Launch HN: Windmill scripts to internal apps and workflows (212 points, 79 comments)"
---

## Overview

Windmill is an open-source developer platform for workflows, scripts and internal apps. Developers write code in Python, TypeScript, Go or other supported runtimes, turn scripts into versioned APIs, and compose them into flows and UIs. A distributed worker model runs jobs, including scheduled and agent-worker workloads.

## Why It's in the Arsenal

AI features often end up as a script plus a schedule plus a retry policy plus a small UI. Windmill packages those pieces in a self-hostable platform where code remains the source of truth, which suits teams that want orchestration without moving logic into opaque visual blocks.

## Key Features

- Code-first scripts and flows in Python, TypeScript, Go and other runtimes.
- Auto-generated APIs and internal apps from scripts.
- Schedules, webhooks, flows and shared variables/secrets.
- Worker groups, native subworkers and agent workers for distributed execution.
- Free open-source self-hosted edition with unlimited executions.

## Architecture / How It Works

A Windmill instance stores scripts, flows, apps and run history in a Postgres-backed control plane. Workers execute jobs in isolated runtimes and report results and logs back to the queue. Administrators define worker groups with resource limits and compute units; agent workers let external compute pull work from the platform. Cloud pricing meters builder seats, non-builder seats, guests and worker compute units separately.

## Getting Started

For a quick trial, start the self-hosted Docker Compose stack, create a workspace and add a small Python or TypeScript script. Test it as an API, then compose a two-step flow with a schedule. On cloud or self-hosted production, define worker groups and resource limits before enabling external traffic; the pricing page has a simulation showing how workers drive cost.

## Use Cases

- Running scheduled ingestion and enrichment jobs where each step is a Python or TypeScript script.
- Exposing internal data operations as authenticated APIs and lightweight apps for business teams.
- Orchestrating agent workers that pull long-running jobs from a central queue.

## Strengths

- Code-first design keeps scripts testable and reviewable in normal source control.
- Open-source self-hosted edition has no execution cap, which avoids per-run pricing for internal automation.
- Scripts automatically become APIs and app building blocks, reducing glue code.
- Worker groups and agent workers support heterogeneous compute and external execution.

## Limitations / When NOT to Use

Windmill is a general workflow platform, not an agent framework with built-in model tracing or tool governance. Operating it means running Postgres, workers and upgrades, and worker misconfiguration can leave jobs queued or over-provisioned. Cloud billing spans seats, guests and compute units, so cost forecasting is less simple than a flat per-seat price. Visual flow editing exists, but the platform assumes code fluency; it is not aimed at non-technical no-code users.

## Integration Patterns

- Wrap model or data calls in versioned scripts and compose them into flows with explicit retries.
- Use worker groups with resource limits to isolate GPU or memory-heavy jobs from lightweight API steps.
- Trigger flows from webhooks or schedules and store secrets in Windmill workspace variables rather than script files.
- Export run logs to your observability stack and alert on failed runs or queue depth.

## Resources

- [Windmill documentation](https://www.windmill.dev/docs)
- [Windmill pricing](https://www.windmill.dev/pricing)
- [GitHub repository](https://github.com/windmill-labs/windmill)

## Buzz & Reception


Windmill's Launch HN thread drew 212 points and 79 comments on 2022-08-09 about turning scripts into internal apps and workflows. Windmill's pricing and docs remain the official source for current cloud and self-host details; no hands-on deployment was added.

