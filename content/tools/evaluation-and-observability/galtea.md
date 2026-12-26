---
id: galtea
name: Galtea
type: tool
job:
  - evaluation
  - monitoring
  - security-and-guardrails
description: Evaluation platform for AI products with specifications, synthetic datasets, metrics, and red-team tests
url: https://galtea.ai/
cost_model: freemium
pricing_detail: 'Free: 1,500 monthly credits, 1 user, 2 products, 90-day retention; Enterprise custom with self-hosted or private-tenant deployment.'
tags:
  - llm
  - evaluation
  - agents
  - guardrails
  - monitoring
free_tier: true
free_tier_limits: Free plan includes 1,500 monthly credits, one user, two products, 90-day data retention, and access to the Discord community.
maturity: beta
stack:
  - python
self_hostable: true
open_source: false
source_url: null
docs_url: https://docs.galtea.ai/
github_url: null
alternatives:
  - galileo
  - langsmith
  - braintrust
  - confident-ai
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: watching
verdict_rationale: Specification-driven evaluation and red teaming are well matched to regulated products, but the platform is young and its credit model needs a real workload before the cost is clear.
status: active
phase: evaluation-and-observability
audience:
  - production
best_when:
  - You want to turn product specifications into generated metrics, synthetic datasets, and repeatable evaluation sessions.
  - You need red-team scenarios and conversation simulations in the same platform as quality evaluation.
  - You are evaluating a RAG or conversational agent under regulated-industry constraints and may need private deployment.
avoid_when:
  - You only need low-level tracing with no evaluation harness, because a dedicated tracing tool is simpler.
  - Your budget cannot tolerate credit-based pauses, because self-serve evaluations stop when the monthly credit balance is exhausted.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: official galtea.ai/pricing and docs.galtea.ai checked (free 1,500 credits/mo, 1 user, 2 products, 90-day retention; enterprise self-host/private tenant; Python SDK, CLI, REST). Independent The Next Web report (2026-03-25; https://thenextweb.com/news/galtea-3-2m-ai-evaluation-platform) confirms BSC spin-out and synthetic test scenarios. No hands-on test.'
corresponding_project_entry: null
---

## Overview

Galtea is an evaluation platform that organises testing around a product specification. Teams register an AI product, describe expected capabilities and policies, then generate or import metrics and datasets and run versioned evaluations. The product includes red teaming and conversation simulation alongside quality scoring. It targets RAG pipelines, conversational agents, and model releases that need repeatable scoring.

## Why It's in the Arsenal

Many evaluation tools start with traces and expect the team to invent rubrics later. Galtea starts from specifications and versions of a product, which fits teams that need to show a release was measured against stated behaviour. That is useful for RAG assistants, conversational agents, and regulated products where test coverage must be explainable. The platform also exposes Python, CLI, REST, GitHub Actions, and an agent skill, so evaluation can live in a pipeline rather than only in a dashboard.

## Key Features

- Products, specifications, versions, datasets, metrics, sessions, traces, and evaluations as first-class concepts.
- AI-generated metrics and datasets from specifications, plus manual test cases.
- Red teaming and synthetic conversation simulation with credit costs per operation.
- Python SDK, command-line interface, REST API, GitHub Actions, and an agent skill.
- Analytics dashboard for comparing versions and tracking evaluation results over time.

## Architecture / How It Works

A product version is the anchor for an evaluation session. Specifications define expected behaviour; Galtea converts them into metrics and test cases, or the team uploads its own dataset. When an evaluation runs, the SDK resolves the relevant specification, dataset, and metrics, executes the session against the system under test, and stores per-turn traces with metric results. Each session is versioned so an analytics view can compare release candidates. Self-serve usage is metered in credits: red-team cases and scenario tests cost one credit, LLM-judge evaluations two, simulation turns three, and expert-reviewed gold cases five.

## Getting Started

Install the Python SDK and authenticate with a Galtea API key:

```bash
pip install galtea
```

Follow the quickstart to register a product, define its first specification, and run an evaluation. Start with a small specification and one metric so the generated dataset can be reviewed before red-team or simulation credits are spent.

## Use Cases

- Converting a product requirements document into testable behavioural specifications for a RAG assistant.
- Running synthetic conversations against a booking agent before a release and reviewing the failing turns.
- Adding red-team cases for prompt injection or policy violations to the same evaluation history as quality scores.
- Running evaluations from GitHub Actions and publishing the session results for release review.

## Strengths

- Specification-first modelling gives non-evaluator stakeholders a clear link between product requirements and test results.
- Credit costs are published per operation, so teams can estimate the cost of red teaming versus LLM-judge scoring.
- Multiple access paths, including a CLI and an agent skill, reduce the need to build a custom wrapper for coding agents.
- Enterprise plans support self-hosted and private-tenant deployment for regulated data.

## Limitations / When NOT to Use

The self-serve model is credit-metered, and unused credits do not roll over; when credits run out, evaluations pause until the next cycle. That suits planned test windows but not continuous online evaluation at high volume. The free tier is limited to one user and two products, which is enough for a pilot but not a team. The platform is younger than established evaluation suites, and the quality of automatically generated metrics still needs human review. It also does not position itself as a general application performance monitor for production infrastructure.

## Integration Patterns

- Trigger evaluation sessions from CI on pull requests and compare their results with the previous product version.
- Pair the Python SDK with an internal golden dataset while using Galtea's generated cases for broader coverage.
- Export analytics for release records, keeping the full session and trace identifiers for audit.
- Use the CLI or agent skill so coding assistants can run targeted evaluations after changing prompts or retrieval settings.

## Resources

- [Galtea pricing](https://galtea.ai/pricing)
- [Galtea documentation](https://docs.galtea.ai/introduction)
- [Galtea homepage](https://galtea.ai/)

## Buzz & Reception

The Next Web's independent funding report (2026-03-25) confirms Galtea's Barcelona Supercomputing Center spin-out and synthetic test-scenario platform: https://thenextweb.com/news/galtea-3-2m-ai-evaluation-platform. Pricing and deployment details come from the official pricing and docs pages; no hands-on test.
