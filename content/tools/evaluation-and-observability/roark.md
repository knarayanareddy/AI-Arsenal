---
id: roark
name: Roark
type: tool
job:
  - evaluation
  - monitoring
description: Voice and chat AI quality platform for simulated calls, production call monitoring, and audio-native scoring
url: https://roark.ai/
cost_model: usage-based
pricing_detail: 'Pay as you go after $50 work-email credit: $0.15/min simulation plus provider costs and $0.04/metric/min; Team $500/mo; Enterprise from $4,000/mo.'
tags:
  - voice
  - evaluation
  - agents
  - monitoring
  - multimodal
free_tier: true
free_tier_limits: $50 of free credit with a work email and no card; pay-as-you-go after the credit is used, with provider costs passed through.
maturity: beta
stack:
  - typescript
  - python
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.roark.ai/
github_url: null
alternatives:
  - cekura
  - ultraeval-audio
  - braintrust
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Strong fit for voice agents that need realistic simulated calls and production call scoring; usage charges include telephony and speech provider costs, so unit economics need modelling.
status: active
phase: evaluation-and-observability
audience:
  - production
best_when:
  - You run a voice or chat agent over telephony or WebRTC and need synthetic callers to test flows before launch.
  - You want production call monitoring and the same audio-native metrics across simulated and live conversations.
  - You prefer defining agents, flows, and checks as YAML or TypeScript in git and running them from CI.
avoid_when:
  - You only evaluate text prompts or RAG answers, because Roark is specialised for voice and conversational call quality.
  - You need an on-premises deployment with unlimited seats on a low budget, since self-serve plans cap projects and seats and enterprise starts at $4,000 per month.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: roark.ai/pricing and docs.roark.ai; $50 work-email credit; $0.15/min simulation plus $0.04/metric/min; Team $500/mo; Enterprise from $4,000/mo; SOC 2 II and HIPAA BAA. Independent RuntimeWire report (2026-09-30) covers its simulation-to-regression QA: https://runtimewire.com/article/startup-spotlight-roark-voice-agent-testing No hands-on test.'
corresponding_project_entry: null
---

## Overview

Roark is a quality platform for voice and chat agents. It runs simulated conversations against an agent over real telephony or WebRTC, monitors production calls, and scores both with built-in or custom metrics. Agents, personas, flows, and simulation plans can be defined as code and stored in version control.

## Why It's in the Arsenal

Voice agents fail in ways a transcript-only evaluator cannot see: interruptions, accent handling, latency, dead air, and escalation under frustration. Roark simulates callers across personas and scenarios, then applies audio-native and transcript metrics to the recording. The same system can score live calls, which gives voice teams one quality measure from staging through production. Pricing is metered in call minutes and metric-minutes, so it suits teams that can estimate call volume.

## Key Features

- Simulation over real PSTN and WebRTC in 45 languages with persona and scenario libraries.
- Production call monitoring, recording replay, and OTEL traces.
- More than 500 built-in metrics plus custom metrics.
- Config-as-code in YAML or TypeScript, applied by CLI and reusable in CI.
- Node and Python SDKs, REST API, MCP server, and integrations for Vapi, Retell, LiveKit, Pipecat, and similar platforms.

## Architecture / How It Works

A Roark simulation places a real outbound or inbound call to the agent endpoint, driven by a synthetic caller persona and a scripted or improvisational flow. The platform records the call, transcribes it when needed, and runs metric evaluators against the transcript and audio signals. Config-as-code resources (agent, flow, simulation plan, metrics) are applied through the CLI and launched as a simulation run; the dashboard shows each check as passed or failed. Live production calls are ingested from integrations or recordings and billed only for metric evaluation, without a simulation fee. Provider costs for calls Roark places are passed through at cost.

## Getting Started

Install the Python SDK, set a bearer token, and apply a config-as-code simulation plan:

```bash
pip install roark_analytics
export ROARK_API_BEARER_TOKEN="<key>"
roark config apply roark.config.ts
```

The docs also show a no-code path: create an agent, attach a built-in customer flow, add pass/fail checks, and launch a first simulation from the dashboard.

## Use Cases

- Testing a scheduling agent with frustrated callers, background noise, and interrupted sentences before launch.
- Scoring live support calls after each prompt change and watching task completion or escalation metrics.
- Gating a voice-agent release in CI with a smoke-test simulation plan.
- Comparing two speech providers or prompt versions on the same persona and scenario set.

## Strengths

- Real phone and WebRTC simulations expose latency and conversational failures that mocked transcripts miss.
- Config-as-code definitions make test plans reviewable and repeatable in CI.
- The same metric library covers simulations and production calls, reducing drift between staging and live measurement.
- Provider telephony and speech costs are passed through at cost rather than marked up.

## Limitations / When NOT to Use

Cost has several moving parts: simulation minutes, metric-minutes, provider pass-through, and optional transcription, so a test plan can be expensive if metric coverage is broad. Self-serve plans limit projects, seats, and concurrent lines, and trace retention is 45 or 90 days depending on plan. The platform is hosted; no self-managed deployment is listed. It is also voice-first, so teams that only evaluate text or code with LLM judges gain little. The vendor's metric catalogue and platform claims have not been independently benchmarked here.

## Integration Patterns

- Store Roark config files beside the agent code and apply them in CI on pull requests.
- Use one small smoke-test plan for every commit and a broader persona suite before release.
- Send production call events through the native platform integrations so simulated and live metrics share definitions.
- Forward Roark OTEL traces to an existing observability backend alongside application spans.

## Resources

- [Roark pricing](https://roark.ai/pricing)
- [Roark documentation](https://docs.roark.ai/documentation/getting-started/introduction)
- [Roark homepage](https://roark.ai/)
- [RuntimeWire Startup Spotlight](https://runtimewire.com/article/startup-spotlight-roark-voice-agent-testing)

## Buzz & Reception

Roark's public materials stress audio-native scoring, real telephony simulations, and SOC 2 Type II and HIPAA BAA availability on every plan. RuntimeWire's Startup Spotlight (2026-09-30) profiles the company and its simulation-to-regression testing workflow for voice agents ([RuntimeWire](https://runtimewire.com/article/startup-spotlight-roark-voice-agent-testing)); no independent benchmark was run here.
