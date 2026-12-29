---
id: traceroot
name: traceroot
type: tool
job:
  - tracing
  - monitoring
  - evaluation
description: Open-source AI agent improvement platform that traces runs, groups LLM-judge findings into signals and verifies fixes with evals
url: https://traceroot.ai/
cost_model: freemium
pricing_detail: "Free plan: 50k events total; Starter $30/mo (150k events, $4 per extra 50k); Pro $200/mo; Enterprise custom; BYOK or hosted models."
tags:
  - observability
  - tracing
  - agents
  - evaluation
  - self-hosted
maturity: production
stack:
  - python
  - typescript
free_tier: true
free_tier_limits: "2 seats, 50k events in total, 15-day retention, 100 detector runs, 30 chat runs and 30 root-cause runs per workspace lifetime."
self_hostable: true
open_source: true
source_url: https://github.com/traceroot-ai/traceroot
docs_url: https://traceroot.ai/docs/getting-started/introduction
github_url: https://github.com/traceroot-ai/traceroot
alternatives:
  - langsmith
  - langwatch
  - agentops
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Open-source core and a trace-detect-signal-verify loop separate it from plain LLM tracing; workable for teams that need self-hosting or BYOK."
status: active
phase: evaluation-and-observability
audience:
  - prototype
  - production
best_when:
  - "Your agent returns 200 OK with wrong answers in production, and you need LLM-judge detectors plus grouped failure signals rather than raw span search alone."
  - "You want to self-host tracing in Docker Compose or Helm, or keep model keys with your own provider, because traceroot offers both an open-source core and BYOK."
  - "You already emit Python or TypeScript OpenTelemetry spans and want to attach detectors, evaluations and a coding-agent-assisted root-cause loop."
avoid_when:
  - "You only need a lightweight request log or dashboard, because the detectors, signals and root-cause workflow add concepts and cost you may not use."
  - "You require every feature to be open source, because the enterprise directories for signals, billing and the built-in agent carry a separate licence."
  - "Your traces contain secrets you cannot redact before ingest; credential redaction exists, but production trace data still demands a data-handling review."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: traceroot.ai, pricing, docs and changelog (2026-12-15 to 2026-12-25 updates), and traceroot-ai/traceroot (1,743 stars, Apache-2.0 core, pushed 2026-12-28). Pricing and self-host claims from official docs; no hands-on run."
buzz_sources: []
---

## Overview

traceroot is an open-source platform for finding and fixing production agent failures. Its Python and TypeScript SDKs record model calls, tool calls, token cost and latency as OpenTelemetry spans. LLM-judge detectors then flag traces that failed, Loops review recent traces on a schedule for recurring problems without a predefined rule, and findings for the same problem are grouped into Signals. A built-in agent can read the trace and repository to propose a root cause, while offline evaluation runs compare a fix against a baseline before release. The cloud service and the Docker Compose or Helm self-host path share the same trace, detect, signal and verify workflow.

## Why It's in the Arsenal

Most LLM tracing tools stop at storing spans. traceroot connects detection to repair: a detector finding becomes a signal with affected traces, the agent can inspect repository code, and an evaluation run checks whether the change helped. That is a different job from a general-purpose observability backend. The open-source core and bring-your-own-key model also matter for teams that cannot send every trace through a vendor-hosted judge. The tradeoff is a larger surface than tracing alone: detectors, Loops, root-cause runs and evaluations all consume model calls and need calibration before their output is trusted.

## Key Features

- OpenTelemetry-based tracing for LLM calls, tool calls and agent steps through Python and TypeScript SDKs, with OTLP ingestion and automatic provider and framework instrumentation.
- Detectors that judge a sample of production traces with an LLM and flag failed runs, including a 200 OK response that is substantively wrong.
- Loops that review recent traces on a schedule and surface recurring problems no detector covers.
- Signals that group related findings, with counts over time and example traces, plus root-cause analysis that can read the connected repository.
- Versioned datasets and evaluation runs for comparing an agent change with a baseline.
- CLI and hosted MCP server access so coding agents can read traces, findings, datasets and read-only SQL while working on a fix.

## Architecture / How It Works

The SDKs create OpenTelemetry spans and send them to traceroot over OTLP. A trace contains each model call, tool call and agent step as child spans, with token counts and latency attached. Detectors select matching traces, sample them and send each sampled trace to a judge model; the returned finding records which rule failed. A Loop runs on a schedule with a lookback window and writes signals for patterns it finds in the sampled traces. Signals aggregate findings and expose a root-cause action that can combine trace evidence with repository context. Evaluations move in the other direction: a dataset holds versioned test cases, an evaluation run executes the agent or judge against that dataset, and the platform stores scores for run-to-run comparison. Cloud and self-hosted deployments use the same core, with project and workspace access controlled through API keys and roles.

## Getting Started

The documented setup path lets a coding agent install the SDK and wait for a first trace:

```bash
npx -y traceroot-cli@latest setup
# Then inspect a signal from the CLI once a detector has run:
traceroot signals get <signal-id>
```

Sign in at `app.traceroot.ai` for the cloud plan, or follow the self-hosting guide for Docker Compose or Helm. Add a detector after traces arrive, let it run on a sample, then open the Signals page and start a root-cause analysis on a finding. Evaluation runs belong on a small versioned dataset first; do not treat a judge score as a release gate until the detector and dataset have been reviewed against known cases.

## Use Cases

1. **Production regression triage**: an agent starts producing plausible but wrong answers. A detector flags the failing traces, a Signal groups them by failure pattern, and root-cause analysis points to the tool call or prompt path that changed.
2. **Fix verification**: after a coding agent edits the prompt, tool adapter or retrieval step, an evaluation run compares the new version with a baseline on the same dataset before deployment.
3. **OpenTelemetry consolidation**: a team already exporting model and tool spans wants judge-based detection, trace grouping and evaluation on top of OTLP data instead of a separate instrumentation format.
4. **Bring-your-own-key governance**: a team keeps model keys with its own provider or points detectors and root-cause analysis at an approved model while using traceroot for trace storage and workflow.

## Strengths

- The trace-to-signal-to-fix path is specific: detectors and Loops create findings, Signals group them, and the built-in agent can investigate with repository context rather than leaving an engineer to search spans by hand.
- The core platform is Apache-2.0 and can run in Docker Compose or Helm, while the cloud plans support bring-your-own-key judges on every tier.
- OpenTelemetry and OTLP are first-class inputs, so existing Python or TypeScript instrumentation can be reused instead of adopting another proprietary span format.
- The CLI and hosted MCP server give coding agents structured access to traces, datasets and read-only SQL; that makes the observability data usable inside the same repair loop.

## Limitations / When NOT to Use

- The open-source boundary is split: the core platform is Apache-2.0, but enterprise directories for Signals, billing and the built-in agent use a separate enterprise licence. Teams that need those pieces under a single permissive licence must check the self-host terms first.
- Detectors, Loops, root-cause runs and chat runs call LLM judges. Those model calls add cost and can be wrong; a false finding or a missed failure is a calibration problem, not a storage problem. Start with sampled traces and compare judge output with human review.
- Self-hosting is real operational work: Docker Compose or Helm, database and object storage, and upgrades are yours to run. The cloud free plan is finite (50k events over the workspace lifetime), and paid tiers meter events, chat runs and root-cause runs.
- Trace payloads include prompts, tool outputs and retrieved content. Credential redaction at ingest helps, but it is not a substitute for deciding what may leave your network. The 15-day free retention and event-count overages also require planning for production volume.
- The product is young and competes with more established observability platforms. This entry is based on official docs, pricing and changelog material fetched on 2026-12-28; no independent benchmark or hands-on run was available.

## Integration Patterns

- **Instrumentation**: keep existing OpenTelemetry instrumentation and export spans over OTLP, or let the Python/TypeScript SDK auto-instrument supported providers and agent frameworks. An agent whose trace has 21 spans counts as 21 events, so sampling and retention policy should be set before a busy test.
- **Coding-agent loop**: expose traceroot over its hosted MCP endpoint or CLI, let a coding agent read a Signal and its traces, and require an evaluation run against a versioned dataset before accepting the patch.
- **Self-host or cloud**: use the cloud plan for a small pilot, then move to Docker Compose or Helm if trace data must stay in-network or enterprise features are needed. Confirm the enterprise licence boundary before designing around Signals or the built-in agent.
- **Adjacent tools**: compare with LangSmith for LangChain-centred tracing and evals, LangWatch for an open-source evaluation and guardrail stack, and AgentOps for session replay and framework integrations. traceroot's differentiator is the combined detector, signal and repository-aware repair workflow rather than broader APM coverage.

## Resources

- [Official site](https://traceroot.ai/)
- [Documentation and introduction](https://traceroot.ai/docs/getting-started/introduction)
- [Pricing and limits](https://traceroot.ai/docs/getting-started/pricing-and-limits)
- [Changelog](https://traceroot.ai/changelog)
- [GitHub repository](https://github.com/traceroot-ai/traceroot)
- [Self-hosting guide](https://traceroot.ai/docs/developer/self-hosting.md)

## Buzz & Reception

traceroot's public changelog lists multiple releases inside the 2026-12-08 to 2026-12-28 window, including read-only API keys, trace-label export, credential redaction and root-cause analysis for Loop Signals on 2026-12-18, and comparison of evaluation runs on 2026-12-25. The GitHub repository had 1,743 stars and a last push on 2026-12-28 (ungh.cc metadata). These are source and release-activity signals; no independent benchmark or user report was found, and the entry was not hands-on tested.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
