---
id: future-agi
name: Future AGI
version_tracked: null
artifact_type: platform
category: evaluation
subcategory: evaluation
description: Open-source platform for tracing, evaluating, simulating, and improving AI agents with datasets, gateway, and guardrails
github_url: https://github.com/future-agi/future-agi
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: Future AGI
tags:
  - evaluation
  - observability
  - tracing
  - agents
  - guardrails
maturity: beta
cost_model: open-source
github_stars: 7369
github_stars_last_30d: 1606
trending_score: 70
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: benchmark-and-eval
domain:
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Self-hostable evaluation and observability platform that connects tracing, datasets, simulated users, gateway guardrails, and prompt improvement
best_for:
  - You want OpenTelemetry-based tracing plus LLM evals and datasets in one self-hostable platform for agent applications
  - You need to simulate realistic users and scenarios against an agent before shipping a change
  - You want gateway guardrails, experiments, annotations, and CI evals sharing the same trace store
avoid_if:
  - You need only basic request logging; a lightweight tracing library or gateway is much smaller than a full platform
  - You cannot self-host a multi-service platform or must avoid a vendor cloud option
  - You need a narrow, stable open-source library; this is a broad product with a hosted tier and moving feature set
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent Future AGI review (https://andrew.ooo/posts/future-agi-review-open-source-llm-eval-observability, 2026-09-07) on 2026-12-25; no hands-on run.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Future AGI is an open-source platform for evaluating, observing, and improving LLM and AI agent applications. The README describes it as self-hostable infrastructure that turns traces, evaluations, and simulations into changes to an agent, with tracing, evals, simulations, datasets, prompt optimization, a gateway, and guardrails. It provides SDKs in Python, TypeScript, Java, Go, and C#, and the repository includes both open-source and enterprise components.

## Why it's in the Arsenal

- It connects the full evaluation loop: tracing a run, scoring it, simulating users, building datasets, and testing a fix before deployment.
- OpenTelemetry-based instrumentation (`traceAI`) and plain OpenAI-compatible app code reduce integration friction.
- A self-hostable path with a free cloud start gives teams a way to evaluate data residency against setup effort.

## Architecture

The platform collects traces, evals, datasets, and simulation results in one backend. Applications send traces through OpenTelemetry instrumentation or SDKs; evaluators score runs; simulations drive personas and scenarios against the agent; annotations and experiments turn observations into datasets; and a gateway with guardrails can protect live traffic. The README shows a plain OpenAI application being traced without rewriting it, lists SDKs for multiple languages, and separates self-hosted and cloud deployment paths. Some components carry enterprise licensing, so the exact open-source feature boundary should be checked.

## Ecosystem Position

Future AGI overlaps tracing platforms such as Langfuse and Phoenix, eval frameworks such as DeepEval, and agent simulation tools, but it combines them into one platform with a gateway and prompt-optimization loop. Compared with a tracing-only tool, it adds evals, datasets, simulations, and guardrails; compared with a narrow eval library, it adds a shared trace store and operational surface. It is not a model or an agent framework, and teams should compare deployment overhead and open-source feature coverage with single-purpose tools.

## Getting Started

Try the cloud start or follow the self-host instructions to run the open-source platform with your own database and storage. Instrument an application, send a trace, create an evaluation or dataset item, and run a small simulation or experiment. The README links docs, gateway setup, and SDK examples; start with one traced request and verify what data is stored before connecting production traffic.

## Key Use Cases

1. **Agent evaluation loop**: trace runs, label failures, build a dataset, and test a prompt or tool fix against it.
2. **User simulation**: run personas and scenarios against an agent to find failures before real users do.
3. **Gateway guardrails**: route live calls through the gateway and apply guardrails while recording traces and usage.

## Strengths

- Broad combination of tracing, evals, simulations, datasets, gateway, and guardrails in one self-hostable platform.
- Multiple SDKs and OpenTelemetry instrumentation for existing OpenAI-style applications.
- Organization-backed Apache-2.0 core with active development and a free cloud option.

## Limitations

- The platform is large and fast-moving, and some capabilities are enterprise-licensed; verify which features are in the open-source build before committing to self-hosting.
- Self-hosting requires persistent storage, database operations, and observability of the observability platform itself; cloud use sends traces and data to Future AGI.
- Evaluating AI with AI judges and simulations has reliability limits; evals need calibration and human review, and no deployment or evaluation run was performed for this entry.

## Relation to the Arsenal

Future AGI belongs in the benchmark-and-eval phase as an evaluation and observability platform. Read it alongside tracing and eval entries such as Langfuse and DeepEval to choose the right scope; it is a platform option when one shared trace and eval backend is needed, not a replacement for a focused gateway or dataset library.

## Resources

- [GitHub repository](https://github.com/future-agi/future-agi)
- [Future AGI website](https://futureagi.com)
- [Self-host and docs entry points](https://github.com/future-agi/future-agi#get-started)
