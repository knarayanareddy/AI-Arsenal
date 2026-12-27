---
id: vijil
name: Vijil
type: tool
job:
  - evaluation
  - security-and-guardrails
  - monitoring
description: Agent trust platform with inventory, adversarial testing, runtime guardrails, and signed evidence for policies
url: https://www.vijil.ai/
cost_model: freemium
pricing_detail: Dome guard library is open source and free; hosted console starts through a free-trial request; platform modules and six-week service engagements are custom-priced.
tags:
  - agents
  - security
  - guardrails
  - evaluation
  - monitoring
free_tier: true
free_tier_limits: Dome is open source and needs no account; the hosted console has a free start via a short request, with no credit card required.
maturity: beta
stack:
  - python
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.vijil.ai/concepts/welcome
github_url: null
alternatives:
  - proofagent
  - promptarmor
  - pyrit
  - lakera-guard
integrates_with: []
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: Covers agent inventory, adversarial evals, and runtime policy in one trust loop, with an open-source guard layer; the full platform is sold through enterprise services.
status: active
phase: evaluation-and-observability
audience:
  - production
  - research
best_when:
  - You need a repeatable trust loop that inventories agents, tests them on unseen prompts, and enforces runtime policy.
  - Your risk team wants test evidence and runtime blocks to share the same policy and audit record.
  - You want to start with the open-source Dome guard library before committing to a hosted platform.
avoid_when:
  - You want published self-serve pricing, because the modules and service engagements are quoted through sales.
  - You only need local prompt filtering without inventory, evaluation, or evidence, since a small guard library is less work to operate.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: vijil.ai and docs.vijil.ai; modules Discover, Diamond, Dome, Darwin; Dome open source; free trial console; pip SDKs; SOC 2 Type II. Independent llmthreat OWASP coverage: https://llmthreat.com/vendors/vijil — 5/10 risks covered. No hands-on test.'
corresponding_project_entry: null
---

## Overview

Vijil sells trust infrastructure for enterprise AI agents. Its platform is organised as a loop: Discover inventories agents, Diamond tests behaviour with adversarial suites, Dome enforces runtime limits on model and tool calls, and Darwin is an in-development evolution module. The company also publishes Dome as an open-source guard library.

## Why It's in the Arsenal

Agent teams often buy an evaluator, a scanner, and a runtime firewall separately, then struggle to connect the evidence. Vijil's design links runtime blocks to test probes and keeps a shared record for the risk owner and the builder. That is useful for organisations working against the EU AI Act, NIST AI RMF, or ISO 42001, where a policy decision needs evidence. The open-source Dome package gives engineers a low-commitment way to test the runtime half before purchasing the broader platform.

## Key Features

- Discover inventory with SPIFFE identity per agent across code, cloud, and endpoints.
- Diamond bespoke test suites and adversarial evaluations scored on prompts the agent was not trained on.
- Dome runtime guards for LLM and tool calls, with data labels and built-in OpenTelemetry metrics.
- Darwin, an in-development module for tracing failures and proposing rewrites as a pull request.
- CLI lifecycle commands and Python packages (`vijil-sdk`, `vijil-dome`) plus integrations with existing frameworks.

## Architecture / How It Works

Dome intercepts model and tool calls inside the agent through a Python decorator or two-line integration, evaluates them against policy labels, and emits metrics over OpenTelemetry. Diamond generates tests from the agent's declared capabilities and adversarial probes, then writes scores to the platform history. Discover maps deployed agents and assigns identities using SPIFFE. The product is designed so a blocked Dome event can become a Diamond probe, creating a feedback loop rather than three disconnected consoles. Frameworks remain customer-managed; Vijil supplies the SDK, guard layer, and evidence store.

## Getting Started

Install the guard package and SDK, then attach the policy decorator to a local agent call:

```bash
pip install vijil-dome vijil-sdk
```

The published snippet wraps a callable with `@control(policy="policy.yaml")` so inbound and outbound traffic pass through Dome. For managed inventory and evaluations, request the hosted console trial; the six-week service engagement is optional.

## Use Cases

- Testing a customer-facing booking agent with adversarial prompts before granting it refund or account-change tools.
- Blocking prompt-injection and PII leakage on model calls while emitting OpenTelemetry spans to the existing observability stack.
- Producing a policy-linked evidence pack for an internal risk review or external audit.
- Running Dome locally on a developer laptop to prototype guard rules before a platform rollout.

## Strengths

- The trust loop connects runtime enforcement, adversarial testing, and inventory instead of treating them as separate purchases.
- Dome is open source, so the runtime guard can be inspected and adopted without a sales process.
- Identity and policy evidence are aimed directly at regulated agent governance.
- Integration is designed for existing frameworks, with two-line decorators and an OpenTelemetry metrics path.

## Limitations / When NOT to Use

The complete platform is commercial, and the company does not publish module prices; a six-week service engagement is the stated starting path. The Darwin module is still in development, so autonomous remediation is not a shipping capability yet. Running Dome inline adds a component to the request path, and its effectiveness depends on the policy file and test coverage you supply. The vendor's own eleven-model latency and score comparison is first-party evidence and must be reproduced on your workloads. Teams without governance requirements can use a smaller open guard library.

## Integration Patterns

- Put Dome in front of model and tool calls and forward OpenTelemetry metrics to the same backend as application traces.
- Use Diamond after every prompt, tool, or model change and diff the scores against the previous baseline.
- Feed blocked production events back into the next Diamond probe set.
- Keep policy files in version control and review changes like code before deploying a new guard version.

## Resources

- [Vijil homepage](https://www.vijil.ai/)
- [Vijil documentation](https://docs.vijil.ai/concepts/welcome)
- [Vijil free trial](https://www.vijil.ai/free-trial/)

## Buzz & Reception

Vijil's site lists Gartner Cool Vendor 2025, the CB Insights AI 100, an Intellyx 2026 award, and SOC 2 Type II attestation. These are vendor-published credentials; llmthreat's editorial coverage maps the product to 5 of 10 OWASP LLM Top 10 risks ([llmthreat](https://llmthreat.com/vendors/vijil)).
