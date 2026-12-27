---
id: cekura
name: Cekura
type: tool
job:
  - evaluation
  - monitoring
description: Voice AI evaluation and monitoring platform with simulated call testing, benchmarks, and production call scoring
url: https://www.cekura.ai/
cost_model: usage-based
pricing_detail: Pay as you go at $0.25 per voice testing minute and $0.05 per monitored call; Startup $500/mo; Enterprise custom with VPC or on-prem options.
tags:
  - voice
  - evaluation
  - agents
  - monitoring
  - multimodal
free_tier: true
free_tier_limits: Pay-as-you-go includes one free seat and 300 free credits to start (about 60 minutes); usage is billed after that.
maturity: beta
stack:
  - python
self_hostable: true
open_source: false
source_url: null
docs_url: https://docs.cekura.ai/
github_url: null
alternatives:
  - roark
  - ultraeval-audio
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Usage-based voice testing and monitoring fit teams that want per-minute metering; advanced red teaming, load testing, and VPC deployment sit on higher plans.
status: active
phase: evaluation-and-observability
audience:
  - production
best_when:
  - You need per-minute voice testing and production call monitoring without a seat-heavy contract.
  - You want synthetic test suites, red teaming, and load testing for a voice agent from one platform.
  - You may need VPC, on-premises, SSO, SCIM, or custom data residency for production recordings.
avoid_when:
  - You only need text- or code-agent evaluation, because Cekura is built around voice calls and replies.
  - You want a broad free allowance for large test suites, because after the 300 starting credits the pay-as-you-go plan bills every testing minute and monitored call.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: cekura.ai/pricing, homepage and docs.cekura.ai; PAYG $0.25/voice test min, $0.05/monitored call, 1 free seat and 300 starting credits (~60 min), Startup $500/mo, Enterprise VPC/on-prem; Python SDK. Independent Cozzo pricing review: https://cozzo.io/tools/cekura (checked 2026-12-17). No hands-on test.'
corresponding_project_entry: null
---

## Overview

Cekura is an evaluation and monitoring platform for voice AI agents. It combines simulated call testing, production call monitoring, vendor bake-offs, red teaming, workflow regression suites, infrastructure checks, and load testing. Pricing is metered by voice testing minutes and monitored calls rather than by user seat.

## Why It's in the Arsenal

Voice agents need tests that exercise telephony, turn-taking, and spoken content, not just text completion. Cekura exposes a per-minute testing model and a separate per-call monitoring charge, which lets a team start with a narrow simulation suite and add live-call oversight later. Its enterprise tier adds the controls regulated teams usually ask for, including VPC or on-prem deployment, SSO, SCIM, audit logs, and custom data residency.

## Key Features

- Synthetic voice tests billed at $0.25 per minute and production call monitoring at $0.05 per monitored call.
- Workflow regression suites, vendor benchmarking and bake-offs, red teaming, infrastructure testing, and load testing on higher plans.
- A self-improvement loop that can use synthetic tests and production monitoring together.
- One free seat on pay-as-you-go, with additional seats at $30 per month; concurrency of 10 calls on PAYG and 50 on Startup.
- Python SDK, API, and dashboard access; Startup plan includes 10,000 monthly credits.

## Architecture / How It Works

Cekura sits between a voice agent and its telephony or orchestration stack. Test scenarios drive simulated conversations and collect transcripts and audio outcomes; production monitoring ingests live call events and scores them against the same metrics. Credits are consumed by voice testing minutes, replies, and monitored calls. The Startup plan includes 10,000 credits per month, which the pricing page equates to roughly 2,000 testing minutes or up to 10,000 monitored calls depending on the mix. Enterprise deployments can run in a customer VPC or on-premises environment with SSO, SCIM, and custom retention.

## Getting Started

Create a project in the Cekura dashboard and install the Python SDK for scripted tests:

```bash
pip install cekura
```

Connect the test environment to your voice agent, start with a small regression suite covering the highest-risk flows, and compare a pay-as-you-go run before choosing a monthly plan.

## Use Cases

- Running a pre-launch suite of voice scenarios for appointment booking, cancellations, and identity checks.
- Monitoring live production calls for failed task completion or policy violations after a prompt change.
- Comparing two voice-agent vendors on the same scenario set before a contract decision.
- Load-testing concurrent calls to find concurrency or latency limits before a peak season.

## Strengths

- Per-minute pricing makes small or intermittent test suites inexpensive to start.
- Monitoring, simulation, red teaming, and load testing live under one product rather than requiring separate vendors.
- Startup and Enterprise plans raise concurrency, seats, retention, and deployment controls without a separate product.
- Both synthetic tests and production calls feed the same improvement loop, which reduces drift between test and live metrics.

## Limitations / When NOT to Use

The free start is limited: one free seat and 300 credits (about 60 minutes); after that, every testing minute and monitored call is billed, so a large voice suite needs budgeting. Pay-as-you-go keeps only 30 days of logs, one project, and 10 concurrent calls, which is tight for a heavy QA team. Red teaming, vendor bake-offs, workflow regression suites, and load testing are marked as Startup or Enterprise features. The platform is hosted on self-serve plans and requires Enterprise for VPC or on-prem, and the pricing page does not expose the quality thresholds used by its automated scoring.

## Integration Patterns

- Put a smoke regression suite in CI and run the broader load and red-team suites on a schedule.
- Send production call events to Cekura so failures can be replayed as synthetic regression cases.
- Track testing-minute spend separately from monitoring spend; the two meters scale with different traffic patterns.
- Use the Python SDK for generated scenarios and keep scenario definitions in version control.

## Resources

- [Cekura pricing](https://www.cekura.ai/pricing)
- [Cekura documentation](https://docs.cekura.ai/)
- [Cekura homepage](https://www.cekura.ai/)

## Buzz & Reception

Cekura publishes its pricing, concurrency limits, and plan features directly on its site; the Cozzo pricing review checked the plans on 2026-12-17. No hands-on test was run, and the platform is newer than established evaluation suites.
