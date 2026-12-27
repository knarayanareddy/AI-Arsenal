---
id: arize-ax
name: Arize AX
type: tool
job:
  - evaluation
  - tracing
  - monitoring
description: Managed agent observability and evaluation platform with issue detection, experiments and managed agents
url: https://arize.com/platform/
cost_model: freemium
pricing_detail: AX Free $0 (25k spans/month, 15-day retention, unlimited users/evals); AX Pro $50/mo (50k spans/month, Signal 25 issues/mo); Enterprise custom.
tags:
  - observability
  - evaluation
  - agents
  - tracing
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: 'AX Free: 25k spans per month, 15-day retention and unlimited users and evals; AX Pro $50/mo raises span volume and adds Signal issue allowance.'
self_hostable: true
open_source: false
source_url: null
docs_url: https://arize.com/docs/ax
github_url: null
alternatives:
  - langsmith
  - langwatch
  - agentops
  - laminar
integrates_with:
  - openai-agents-python
  - langchain-tool
  - litellm
added_date: '2026-12-25'
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Solid managed observability and eval platform for agent teams; heavier than lightweight tracing tools and its advanced features are proprietary.
status: active
phase: evaluation-and-observability
audience:
  - production
best_when:
  - You need a managed platform that combines agent tracing, evaluation, experiments and automated issue detection across many agents.
  - You want agent-as-a-judge evaluation and managed agentic investigation tools without building an eval pipeline in-house.
avoid_when:
  - You need a fully open-source self-hosted tracing stack from day one, because Arize AX is the managed product and Phoenix is the separate open-source option.
  - Your team only emits a few thousand spans a month and needs a simple trace viewer, where free tools and lighter dashboards are enough.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: arize.com/platform, pricing and docs; Free and AX Pro $50/mo; tracing, evals, Prompt Learning, Signal, Swarm observability. Independent TechTarget coverage (2026-08-13) https://www.techtarget.com/news/Dynatrace-acquires-Arize-for-AI-agent-development/846446/ confirms AX's evaluation/experimentation role in Dynatrace's $915M acquisition."
corresponding_project_entry: phoenix
buzz_sources: []
---

## Overview

Arize AX is Arize's managed AI engineering platform for agent observability, evaluation and improvement. It combines trace ingestion with evaluation, experiments, issue detection through Signal, swarm-level monitoring and managed agents that investigate failures. It sits alongside Arize Phoenix, the company's open-source local trace and eval project.

## Why It's in the Arsenal

Predefined dashboards show what you already know to measure. Arize AX is built around finding unknown agent failures in production traces, then turning them into evaluations and experiments, which is the loop most agent teams need after launch.

## Key Features

- Agent and LLM tracing with span-level evaluation and experiment runs.
- Signal automated issue discovery on production traces.
- Agent-as-a-Judge evaluation that learns from agent telemetry.
- Managed Agents for guided trace investigation and fixes.
- Swarm observability across many agents and environments.

## Architecture / How It Works

Applications and agent frameworks send traces through SDKs or OpenTelemetry-compatible ingestion into the Arize AX workspace. Evaluations score spans or sessions with LLM judges, code checks or agent-as-a-judge methods. Signal clusters trace patterns and surfaces issues for review, while experiments compare changes against datasets. Managed Agents can read traces and code context to propose or execute fixes, keeping humans in the review loop.

## Getting Started

Create an Arize AX workspace, copy an API key and instrument one application or agent framework with the SDK or OTel exporter. Verify a trace arrives, then attach an evaluator or create a small dataset experiment. Review the pricing page before sending high-volume production spans, because free and Pro plans have span and issue limits.

## Use Cases

- Tracing a multi-step support agent and scoring tool selection and final answers.
- Monitoring an agent swarm for regressions after a prompt or tool change.
- Turning production failures into evaluation datasets and comparing candidate fixes.

## Strengths

- Covers tracing, evaluation, experiments and issue discovery in one product.
- Agent-as-a-Judge and Managed Agents target failure analysis rather than only dashboards.
- Generous free tier for evaluation and users, which helps small teams evaluate the platform.
- Enterprise deployment options and a separate open-source Phoenix path reduce lock-in concerns.

## Limitations / When NOT to Use

Arize AX is a proprietary platform with plan limits on spans and Signal issues, so high-volume tracing can become a significant line item. Its feature breadth means more setup and conceptual overhead than a simple trace viewer, and managed agents or automated issue detection should be reviewed like any model-driven feature. The open-source Phoenix project is a separate codebase, so choosing AX does not give you the same local-first license story. Self-hosted and VPC options are enterprise paths, not a standard free deployment.

## Integration Patterns

- Instrument agents once with an OpenTelemetry or vendor SDK and send trace IDs from application logs.
- Attach evaluators to both live traffic samples and offline datasets to keep metrics comparable.
- Export confirmed production failures into datasets and gate releases on experiment deltas.
- Correlate Signal issues with service alerts and incident timelines.

## Resources

- [Arize AX platform](https://arize.com/platform/)
- [Arize AX pricing](https://arize.com/pricing/)
- [Arize AX documentation](https://arize.com/docs/ax)

## Buzz & Reception

Arize documents AX as a managed agent engineering platform with Signal and agentic evaluation, and separately maintains the open-source Phoenix project. TechTarget reported Dynatrace's $915M acquisition of Arize in August 2026. No independent benchmark or production trial was performed.
