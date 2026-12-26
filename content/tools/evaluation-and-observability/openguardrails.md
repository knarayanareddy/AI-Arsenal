---
id: "openguardrails"
name: "OpenGuardrails"
type: "tool"
job: ["security-and-guardrails","evaluation"]
description: "Open-source guardrail gateway with permissions, sandboxes and an optional hosted policy judge model"
url: "https://openguardrails.com"
cost_model: "freemium"
pricing_detail: "Open-source Apache-2.0 gateway free to self-host; hosted model judge Pro $20/mo, Max $100-$200/mo; AIRS enterprise platform from $1,000/mo."
tags: ["guardrails","security","self-hosted","agents"]
maturity: "beta"
stack: ["polyglot"]
free_tier: true
free_tier_limits: "Local open-source gateway and policy rules are free; Pro $20/mo and Max $100-$200/mo add hosted model-judge quota; AIRS starts at $1,000/mo."
self_hostable: true
open_source: true
source_url: null
docs_url: null
github_url: null
alternatives: ["llm-guard","nemo-guardrails","guardrails-ai","rebuff"]
integrates_with: ["litellm","vllm-tool","portkey"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Open-source core is attractive for local guardrails; hosted pricing and a young product mean pilot on one policy set before broad rollout."
status: "active"
phase: "evaluation-and-observability"
audience: ["prototype","production"]
best_when: ["You want guardrail rules and a gateway you can run locally or inspect under Apache-2.0 rather than a closed hosted filter.","You need contextual policy checks that can combine deterministic rules with an optional model judge."]
avoid_when: ["You need a mature vendor with a long support history and public case studies, because OpenGuardrails is a newer product with limited public references.","You want free hosted model judging at volume, since the hosted judge plans charge monthly and AIRS starts at $1,000/month."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against openguardrails.com/pricing and independent Help Net Security coverage (https://www.helpnetsecurity.com/2025/11/06/openguardrails-open-source-make-ai-safer, 2025-11-06). Apache-2.0 gateway; local open-source rules; Ngila judge for contextual policy; Pro $20/mo, Max $100/$200/mo; AIRS from $1,000/mo. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

OpenGuardrails is an open-source guardrail and gateway project for controlling AI agents. Its product areas include permissions, guardrails, sandboxes and edge deployment. Deterministic rules run locally in the gateway, while a model called the Ngila judge handles policies that need contextual review; the company also sells hosted judge capacity and an enterprise AIRS platform.

## Why It's in the Arsenal

Teams that want guardrails in their own request path often choose between simple rule engines and closed filtering APIs. OpenGuardrails offers a middle path: an Apache-2.0 gateway with local rules plus an optional model judge for ambiguous policies.

## Key Features

- Apache-2.0 guardrail gateway with local rule evaluation.
- Ngila judge for contextual policy decisions beyond regex or keyword rules.
- Permissions, sandboxing and edge deployment modules.
- Budget and rate-limit controls in the gateway.
- Optional hosted model API for teams that do not want to supply their own judge model.

## Architecture / How It Works

The gateway sits in front of model or agent traffic and evaluates configured policies on requests and responses. Deterministic rules return decisions immediately; policies needing contextual review call the Ngila judge, which can run against the user's own model provider or the hosted OpenGuardrails model API. Policy results can allow, block or redact content. Enterprise deployment adds authentication and organization features, while local deployment keeps traffic and model keys inside your environment.

## Getting Started

Deploy the open-source gateway from the project's GitHub repository, configure a minimal rule set and point a test client at the gateway endpoint. Add the Ngila judge only for policies that need it, supplying your own model key or a hosted plan. Measure latency and false positives on a sample of real prompts before enabling blocking in production.

## Use Cases

- Blocking prompts that contain secrets or disallowed content for an internal assistant.
- Enforcing contextual policies such as role-specific tool access using the judge model.
- Running a self-hosted guardrail layer in front of an OpenAI-compatible model service.

## Strengths

- Open-source Apache-2.0 gateway can be inspected, self-hosted and tested locally.
- Hybrid rule-plus-judge design avoids paying model costs for decisions simple rules can make.
- Includes budget and rate limits alongside guardrails.
- Hosted judge plans and an enterprise AIRS option offer an upgrade path.

## Limitations / When NOT to Use

The project and company are new, with limited independent case studies, and the product surface spans several modules whose maturity may differ. Model-judge calls add latency and token cost; hosted plans charge monthly, and the enterprise AIRS platform starts at $1,000/month. Rules and policies require tuning and ongoing review, and the local gateway is not a substitute for a full security program. Self-hosting shifts upgrades, sandbox configuration and availability to your team, and public documentation links outside the main site were limited at review time.

## Integration Patterns

- Place the gateway in front of LiteLLM or vLLM and apply deterministic rules first, escalating only ambiguous requests to the judge.
- Keep policies in version control and test changes against a fixed prompt set to catch false positives.
- Run the open-source gateway in a private network with your own model key when data cannot leave the environment.
- Combine gateway logs with tracing and alerting to track block rates and latency by policy.

## Resources

- [OpenGuardrails](https://openguardrails.com)
- [OpenGuardrails pricing](https://openguardrails.com/pricing)
- [OpenGuardrails docs path](https://openguardrails.com/docs)

## Buzz & Reception


Help Net Security covered OpenGuardrails on 2025-11-06 as an open-source project offering configurable policy adaptation for detecting unsafe or manipulated LLM content. OpenGuardrails' own site and pricing page remain the official source; no hands-on test was run for this entry.

