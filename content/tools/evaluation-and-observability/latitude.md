---
id: latitude
name: Latitude
type: tool
job:
  - evaluation
  - tracing
  - monitoring
description: Agent observability workspace that finds behavior signals in sessions and turns them into evals
url: https://latitude.so
cost_model: freemium
pricing_detail: Starter free with 20K credits/month and 30-day retention; Pro $99/mo with 100K credits/month, 90-day retention and unlimited seats; Enterprise custom.
tags:
  - observability
  - evaluation
  - agents
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: Free Starter plan includes 20K credits per month, 30-day data retention and unlimited seats; extra credits are $20 per 10K.
self_hostable: true
open_source: true
source_url: https://github.com/latitude-dev/latitude-llm
docs_url: https://docs.latitude.so
github_url: https://github.com/latitude-dev/latitude-llm
alternatives:
  - langsmith
  - langwatch
  - langfuse-prompts
  - langsmith-hub
integrates_with:
  - openai-agents-python
  - langchain-tool
  - claude-code
  - cursor
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Good fit for teams turning production failures into evals; credit pricing and a newer platform mean you should pilot on one agent first.
status: active
phase: evaluation-and-observability
audience:
  - production
  - prototype
best_when:
  - You want to analyze completed agent sessions for failure patterns and convert them into versioned evals and regression tests.
  - You like letting a coding agent inspect trace context and work on fixes from the same workspace through MCP.
avoid_when:
  - You only need infrastructure-grade tracing with long retention and enterprise controls, because Latitude is focused on conversation-quality signals and credits.
  - You want a closed-source managed-only service with no self-hosting path, because Latitude publishes an MIT-licensed repository and self-hosting is available.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: latitude.so pricing/docs and github.com/latitude-dev/latitude-llm; MIT; Starter free 20K credits, Pro $99/mo 100K credits, Enterprise. Independent The Agent Times report (https://theagenttimes.com/articles/latitude-v2-ships-open-source-agent-behavior-monitor-under-m-16884578) covers the V2 launch. No hands-on test.'
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Latitude is an observability and evaluation workspace for AI agents. It analyzes completed conversations to discover behavior patterns, lets teams define custom signals and turns issues into versioned evals and regression tests. Coding agents can be dispatched with trace context or connected to the workspace through an MCP server.

## Why It's in the Arsenal

Dashboards show metrics you defined in advance, while many agent failures appear only when someone reads sessions. Latitude focuses on extracting behavioral signals from real sessions and turning them into reusable tests, which closes the loop from production observation to evaluation.

## Key Features

- Session analysis that extracts topics, events and behavior patterns.
- Custom signals for failure modes, policies and quality checks.
- Versioned evals and regression tests built from issues.
- Agent dispatch to Claude Code or Cursor with trace context and deep links.
- Search with semantic, exact-text and metadata filters plus MCP access.

## Architecture / How It Works

Instrumented agents send traces through OpenTelemetry-compatible telemetry or SDK integrations. Latitude stores sessions and indexes them for search and semantic analysis. Signal definitions run over matching sessions and cluster failures into issues; each issue can be promoted into an eval dataset. Agent dispatch packages the issue, sample traces and a link for a coding agent to work on, while the MCP server exposes workspace operations to supported editors.

## Getting Started

Create a Latitude workspace and project, then instrument one agent using the documented telemetry setup or the OpenTelemetry endpoint. Send a few test sessions, define a simple signal and confirm that matching sessions surface. Once one signal is useful, connect a coding agent through MCP or dispatch a test issue and inspect the eval it produces.

## Use Cases

- Reviewing support-agent sessions for repeated policy breaks and converting them into eval cases.
- Searching production traces for a customer phrase and inspecting the tool calls around it.
- Having a coding agent investigate a flagged session with the relevant traces attached.

## Strengths

- Signal discovery and eval creation are tightly connected instead of living in separate tools.
- Agent dispatch and MCP support fit teams already using coding agents for maintenance.
- Free Starter tier with 20K credits and unlimited seats lets a small team test the workflow.
- Open-source repository gives teams a path to inspect the implementation.

## Limitations / When NOT to Use

Pricing is credit-based, and a heavy trace or analysis workload can consume the monthly allowance quickly; extra credits are sold separately. The platform is younger than established APM and tracing vendors, so evaluate its retention, export and support commitments carefully. The open-source repository is MIT-licensed, so embedding and modifying the code carries few license restrictions. Latitude is centered on conversation and agent-quality signals rather than general infrastructure monitoring, and it does not replace model-provider logging or safety filters.

## Integration Patterns

- Send production traces with feature and prompt-version metadata so signals can be sliced by release.
- Define one high-value signal first, such as an off-policy action or incomplete resolution, and review output before adding more.
- Promote confirmed failures into datasets used by CI evaluation runs.
- Connect Latitude MCP to a coding agent so fixes start from the exact trace instead of a vague bug report.

## Resources

- [Latitude pricing](https://latitude.so/pricing)
- [Latitude documentation](https://docs.latitude.so)
- [GitHub repository](https://github.com/latitude-dev/latitude-llm)

## Buzz & Reception

Independent report: [The Agent Times](https://theagenttimes.com/articles/latitude-v2-ships-open-source-agent-behavior-monitor-under-m-16884578) covered the June 2026 V2 launch and its MIT-licensed trace analysis and failure clustering. Pricing and repository facts come from Latitude's official pages and license; no independent benchmark or production deployment was verified.
