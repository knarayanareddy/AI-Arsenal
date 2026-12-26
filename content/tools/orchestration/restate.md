---
id: restate
name: Restate
type: tool
job:
  - orchestration
  - deployment
description: "Durable execution runtime for agents, workflows and services, with a hosted cloud, BYOC option and self-hosted server"
url: "https://restate.dev/"
cost_model: freemium
pricing_detail: "Cloud Free: 100k durable actions/month; paid plans bill per million actions with volume discounts; BYOC and Enterprise custom; self-hosted server free under BSL 1.1."
tags:
  - agents
  - orchestration
  - stateful
  - cloud
  - self-hosted
maturity: production
stack:
  - rust
  - typescript
  - java
free_tier: true
free_tier_limits: "Restate Cloud Free includes 100k durable actions per month with community support and no credit card; the server is free to self-host under BSL 1.1."
self_hostable: true
open_source: false
source_url: "https://github.com/restatedev/restate"
docs_url: "https://docs.restate.dev/"
github_url: "https://github.com/restatedev/restate"
alternatives:
  - temporal
  - dbos
  - inngest
integrates_with:
  - openai-agents-python
  - langchain-tool
  - mcp-toolbox
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Low-latency durable functions, workflows and virtual objects map well to stateful agents; the server uses BSL 1.1 rather than an OSI licence and hosted pricing is action-metered."
status: active
phase: orchestration
audience:
  - production
best_when:
  - "An agent or workflow must survive crashes, restarts and long waits while keeping request state and timers durable"
  - "You want durable functions, workflows and per-entity virtual objects without operating a separate workflow cluster"
avoid_when:
  - "Your procurement requires an OSI-approved open-source licence for production self-hosting"
  - "The workflow is a simple scheduled job or queue consumer that an existing job system already handles"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: restate.dev pricing/docs and restatedev/restate repo; Cloud Free 100k actions/mo, BSL 1.1. Independent: New Runtime crash test (https://newruntime.com/tested/durable-workflow-engines-2026-12) found jobs finished after restart. No hands-on run."
buzz_sources: []
---

## Overview

Restate is a durable execution runtime for agents, workflows and backend services. Developers write ordinary functions and use Restate's building blocks to make steps durable: `ctx.run` for side effects, durable sleeps, awakeables for external events, RPC between services and virtual objects that keep per-key state. The runtime records progress in a distributed log, so a crashed handler resumes from the last completed step instead of repeating side effects.

## Why It's in the Arsenal

Restate competes with Temporal and newer durable-execution libraries such as DBOS, but its model is shaped around low-latency functions and stateful virtual objects rather than poll-worker workflows. That maps closely to agent workloads: a long-running agent session is effectively a stateful actor that sleeps between turns, calls tools and waits for approvals. The catalogue also needs to record the licence boundary clearly: the self-hosted server is free under the Business Source License 1.1, which is source-available rather than OSI open source.

## Key Features

- Durable functions, workflows and virtual objects with keyed state.
- Durable steps, sleeps, promises and awakeables for external events and human approval.
- RPC and messaging between services, plus SDKs for several languages.
- Restate Cloud with a free action allowance, paid usage tiers and a bring-your-own-cloud option.
- Agent-focused primitives including durable actors and the Restate Harness.

## Architecture / How It Works

Application handlers run in the developer's own processes and communicate with the Restate server through an SDK. As a handler executes, the SDK journals completed actions and state changes. On retry after a failure, the server replays the journal so completed steps return their recorded results and only unfinished work runs again. Virtual objects route requests for a key to one active invocation and persist state beside it, which gives agents a natural session boundary. The server is a single binary that can run locally or as a replicated cluster; Restate Cloud and BYOC supply the managed control plane while handlers stay in the customer's environment.

## Getting Started

Start with one service that performs a tool call inside a durable step and stores a small piece of state in a virtual object. Run the server locally and use the SDK to register the service, then kill the process during a wait to confirm that replay resumes without repeating the recorded step. Move to Restate Cloud or BYOC when you need managed operations; self-hosting is possible but requires running and upgrading the server.

## Use Cases

1. A customer-support agent pauses for human approval, then resumes the same session without losing earlier tool results.
2. A payment or order workflow retries downstream APIs while keeping external side effects idempotent.
3. A coding agent keeps per-repository state across long sessions and survives worker restarts.
4. A multi-step research job sleeps between data collection stages and wakes on an external callback.

## Strengths

- Durable state, sleeps, events and RPC share one programming model instead of separate systems.
- Virtual objects give agents per-session state with single-writer semantics.
- The single-binary server is easier to operate than a full workflow cluster.
- BYOC and self-hosting keep handler execution inside the customer's network.

## Limitations / When NOT to Use

- The server licence is BSL 1.1, not an OSI-approved open-source licence, which matters for some procurement policies.
- Hosted billing is based on durable actions; agents that write large payloads consume more actions per step.
- Developers must learn durable-execution constraints such as deterministic replay and side-effect boundaries.
- The ecosystem and community are smaller than mature workflow engines, so hiring and third-party integration options are narrower.

## Integration Patterns

Wrap model calls and external APIs in durable steps, and keep session or conversation state in a virtual object keyed by thread ID. Use awakeables for human approvals and webhooks so a paused agent resumes on an event rather than polling. Keep handlers in your own service alongside existing business logic, and place an API gateway in front of Restate endpoints. For BYOC, deploy the managed data plane into your VPC and connect handlers over private networking.

## Resources

- [Restate](https://restate.dev/)
- [Documentation](https://docs.restate.dev/)
- [Pricing](https://restate.dev/pricing)
- [GitHub repository](https://github.com/restatedev/restate)

## Buzz & Reception

Independent review: [New Runtime](https://newruntime.com/tested/durable-workflow-engines-2026-12). Product and pricing claims come from Restate's website and documentation read on that date; performance and customer statements on the vendor site were not independently verified.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
