---
id: conan
name: Conan
type: tool
job:
  - monitoring
  - tracing
description: "Native macOS live HUD that wraps Claude Code sessions, surfacing prompts, tool calls, skills and token usage"
url: https://conan.sh
cost_model: paid
pricing_detail: Free tier; Premium $29 one-time (lifetime licence for 1.x)
tags:
  - monitoring
  - tracing
maturity: beta
stack:
  - typescript
free_tier: true
free_tier_limits: Free download includes the terminal, Context and Usage panels and a basic Timeline; Premium ($29 one-time) unlocks deeper views
self_hostable: false
open_source: false
source_url: https://github.com/thewhatmatters/conan
docs_url: https://conan.sh/
github_url: https://github.com/thewhatmatters/conan
alternatives: []
integrates_with: []
added_date: '2026-06-14'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: evaluation-and-observability
audience:
  - prototype
best_when:
  - You're developing AI agents on macOS and want a live, local HUD to watch and interact with agent sessions in real time
  - You want lightweight, local-first agent observability for personal/small-team development
avoid_when:
  - Your team is not on macOS, or you need cross-platform, team-shared observability
  - You need production-grade tracing and alerting rather than a local interactive HUD
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: Conan verified at conan.sh (native macOS 13+ Apple silicon HUD for Claude Code; free tier plus $29 one-time Premium); repo thewhatmatters/conan, v1.4.0 released 2026-07-11. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: macOS-only; verify coverage for your agent framework
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a monitoring tool
---

## Overview

A native macOS app that wraps Claude Code in a live HUD: a real terminal runs Claude Code while a dock surfaces prompts, hooks, tool calls, skills, MCP servers, context-window usage and token spend as they happen. It is aimed at local, single-developer agent debugging rather than team-shared production observability.

## Why It's in the Arsenal

The entry exists because Conan is a live HUD for monitoring and interacting with AI agent sessions on macOS. No direct sibling is catalogued in this phase, which makes this the reference point for the job rather than evidence of uniqueness. It is marked beta, so pin the interface rather than tracking it.

## Key Features

- Live timeline of prompts, tool calls, skills and subagent spawns
- Context-window breakdown and token/cost usage from /context and /usage
- Free tier; Premium is $29 one-time (lifetime 1.x licence)
- Signals and MCP inventory with last-fired timestamps

## Architecture / How It Works

Runs as a local macOS application (Apple silicon, macOS 13+) that reads the session data Claude Code writes to disk and renders it in a HUD beside its terminal; it observes rather than replaces Claude Code.

The flow is request to span to aggregate: spans are written asynchronously, so a dashboard can lag the request that produced it, and any sampling or batching setting changes what the aggregate score represents. Internally the work is request to normalisation to result: the input is transformed into the shape the backend expects and returned in a form your code can parse on the monitoring, tracing path; under a paid cost model; with `conan`, `name`, `type`. That intermediate representation is the thing to log when the output is wrong, because a silent transformation is the usual reason a result cannot be reproduced.

## Getting Started

```bash
# Open the project page and follow the documented onboarding.
# https://conan.sh/
```

## Use Cases

1. **Where it sits**: on the monitoring, tracing leg, which means the decisions that matter are timeout, retry and degraded-mode behaviour, plus an interface boundary so Conan can be swapped without touching callers.
2. **Knowing when it has failed you**: the failure mode to test for is degraded rather than absent, since Conan is most likely to be slow or rate-limited in production rather than simply gone.
3. **Deciding at all**: nothing is catalogued against Conan here, so the honest first step is confirming the monitoring, tracing job needs a dedicated tool rather than the simpler approach you already have.

## Strengths

- The implementation detail worth reading before adopting Conan is specific — runs as a local macOS application that attaches to an agent's running session, rendering its state and activity live as the agent executes — and that is where a capability claim either survives contact with your data or does not.
- No direct sibling is catalogued for Conan in this phase, so it is the reference point for the job here; treat the absence as a gap in the catalog rather than as evidence that nothing else fits.
- A single $29 one-time purchase (or the free tier) with no subscription makes cost easy to reason about.
- Marked beta, so Conan's interface may still move; pin the version you build against rather than tracking latest.

## Limitations / When NOT to Use

- macOS 13+ on Apple silicon only; Windows and Linux have a waitlist, not a release.
- It wraps Claude Code specifically, so sessions in other coding agents are not covered.
- The Premium licence is $29 one-time for 1.x; check upgrade terms before relying on it across major versions.

## Integration Patterns

- *Wiring*: install the macOS app alongside Claude Code; it observes the Claude Code session data and needs no changes to your code.
- *Alternatives*: no direct sibling is catalogued in this phase yet, which makes this entry the reference point for the job. Treat that as a gap to check rather than as evidence of uniqueness: the honest comparison is against whatever your team already runs for this job.
- *Deployment and cost*: The free tier covers basic monitoring; Premium is a one-time $29 purchase.
- *Before production*: measure latency and error rate at your real traffic shape, set an explicit timeout and retry policy on every call, and decide what happens when the dependency is unavailable — a cached response, a degraded answer, or a hard failure. Add the calls to your tracing so the cost of this integration is visible next to the rest of the request.

## Resources

- [Conan](https://conan.sh/)
- [GitHub — thewhatmatters/conan](https://github.com/thewhatmatters/conan)

## Buzz & Reception

- Featured in [Techpresso](https://toolradar.com/featured/techpresso).

---

_Last reviewed: 2026-12-27 by @maintainer_
