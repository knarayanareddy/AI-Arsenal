---
id: "datadog-llm-observability"
name: "Datadog LLM Observability"
type: "tool"
job: ["tracing","monitoring","evaluation"]
description: "Datadog module for tracing, monitoring and evaluating LLM and agent calls beside infrastructure telemetry"
url: "https://www.datadoghq.com/product/llm-observability/"
cost_model: "usage-based"
pricing_detail: "Paid Datadog add-on billed by usage; no public flat list price is stated in the docs, and a free trial is offered."
tags: ["observability","llm","monitoring"]
maturity: "production"
stack: ["polyglot"]
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: "https://docs.datadoghq.com/llm_observability/"
github_url: null
alternatives: ["langsmith","langwatch","agentops","arize-ax"]
integrates_with: ["openai-agents-python","langchain-tool","litellm"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Compelling when Datadog is already the observability system of record; cost and Datadog coupling make it a poor fit for lightweight stacks."
status: "active"
phase: "evaluation-and-observability"
audience: ["production"]
best_when: ["Your services already send APM traces, logs and infrastructure metrics to Datadog and you want model and agent traces beside them.","You need centralized alerting and retention across application and LLM telemetry under one procurement and governance process."]
avoid_when: ["You want an open-source or self-hosted tracing stack, because LLM Observability is a hosted Datadog module.","Your budget cannot absorb usage-based observability pricing or you only need a lightweight trace viewer for a small prototype."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against Datadog docs and independent Eval Teardown review (https://evalteardown.com/posts/scoring-datadog-llm-observability-against-an-eval-rubric-it-was-never-designed-t, 2026-11-28). Tracing, evaluation, monitoring, annotation queues, APM/log correlation; strong traces/judges but agent correctness still needs auditing. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Datadog LLM Observability is an add-on to Datadog's monitoring platform for tracing and evaluating LLM applications and agents. It captures model calls, tool interactions and agent steps, and connects them with APM traces, logs and infrastructure metrics so teams can debug failures in one place.

## Why It's in the Arsenal

Many production AI features run inside services that already report to Datadog. Putting LLM spans next to request traces and host metrics avoids running a second observability backend and makes LLM incidents part of existing on-call workflows.

## Key Features

- LLM and agent traces with prompt, response and tool span context.
- Evaluation and annotation workflows for quality review.
- Correlation with Datadog APM, logs, dashboards and alerting.
- SDK and framework integrations for common Python and TypeScript stacks.
- Central retention, access control and audit through the Datadog platform.

## Architecture / How It Works

Instrumentation in the application or an LLM framework emits spans to the Datadog agent or SDK, which forwards them to Datadog's backend. Each LLM span can carry model, token, tool and evaluation metadata while linking to the parent service trace. Datadog stores and indexes the data for trace search, dashboards and monitors. Evaluation checks can run on captured spans, and annotation queues let reviewers label examples for follow-up.

## Getting Started

Install the Datadog tracing library for your language, enable LLM Observability and configure the API key in your service. Instrument one model call or supported framework, then open the LLM Observability view to confirm prompts and spans arrive. Add one monitor or evaluation before sending production traffic, and review data-retention and sensitive-prompt handling with your security team.

## Use Cases

- Correlating a slow or failing agent request with the downstream model call, tool call and host metrics.
- Monitoring latency, token use and error rates across services in existing Datadog dashboards.
- Collecting human annotations on production examples for quality review.

## Strengths

- Reuses existing Datadog agents, dashboards, monitors and access controls.
- Application and LLM context share one trace, which speeds root-cause analysis.
- Retention and governance controls come with the wider Datadog platform.
- Avoids introducing another vendor for teams already standardized on Datadog.

## Limitations / When NOT to Use

The module is a paid add-on with usage-based pricing that is not fully published in the documentation, so cost needs a Datadog quote or calculator rather than a simple per-seat estimate. It is hosted and proprietary, with no self-hosted deployment. Prompt and response capture can store sensitive content unless redaction and retention are configured. Agent-specific evaluation and experiment features may be less deep than dedicated LLM eval tools, and the value depends heavily on already using Datadog for application telemetry.

## Integration Patterns

- Enable the Datadog SDK in model-serving services and propagate trace context through queues and workers.
- Tag LLM spans with feature, tenant and prompt version to slice dashboards and alerts.
- Redact or disable prompt/response capture for sensitive routes before enabling production logging.
- Link LLM dashboards to service-level SLO monitors so quality and latency incidents share an escalation path.

## Resources

- [Datadog LLM Observability](https://www.datadoghq.com/product/llm-observability/)
- [Datadog LLM Observability documentation](https://docs.datadoghq.com/llm_observability/)
- [Datadog pricing](https://www.datadoghq.com/pricing/)

## Buzz & Reception


Eval Teardown's 2026 review found Datadog's tracing and judges strong while arguing that agent correctness still needs auditing beyond the product's built-in evaluations. Datadog's docs and pricing page remain the official source; no hands-on test was run for this entry.

