---
id: promptlayer
name: PromptLayer
type: tool
job: [prompt-management]
description: Prompt registry, evaluation and observability platform that shut down permanently on 2026-12-22; dashboard and API are offline
url: "https://www.promptlayer.com/"
cost_model: freemium
pricing_detail: "Service closed permanently on 2026-12-22; former Free/Pro/Team/Enterprise plans are no longer offered, and the dashboard and API are offline"
tags: [llm, observability, cloud]
maturity: production
stack: [python, typescript]
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: "https://docs.promptlayer.com/overview"
github_url: null
alternatives: [langfuse-prompts, langsmith-hub]
integrates_with: []
added_date: "2026-06-13"
last_reviewed: "2026-12-27"
added_by: maintainer
reviewed_by: ai-assisted
phase: dx-and-tooling
audience: [production]
best_when:
  - You stored provider API keys in PromptLayer and need to understand the December 2026 breach and what to do now — revoke those keys at each provider immediately
  - You are researching the incident or planning a migration to a working prompt registry or observability platform
avoid_when:
  - You need a working prompt registry, evaluation or observability platform — PromptLayer is closed; use an actively operated alternative such as langfuse-prompts or langsmith-hub
  - You are evaluating vendors and need a live service — the dashboard and API are permanently offline
verdict: deprecated
verdict_rationale: "Company closed permanently on 2026-12-22 after an attacker stole customer provider API keys on 2026-12-18/19; the dashboard and API are offline, so the product is not adoptable"
status: deprecated
enrichment_status: verified
enrichment_notes: "Refreshed 2026-12-27: PromptLayer posted a security incident report and company closure notice dated 2026-12-22. Company closed; dashboard and API permanently offline after an attacker stole customer provider API keys on 2026-12-18/19. Customers told to revoke stored keys."
---

> **TL;DR:** PromptLayer is closed. The company announced on 22 December 2026 that it was shutting down permanently after an attacker stole customer API keys for third-party AI providers on 18–19 December 2026. The dashboard and API are offline and will not return. If you ever stored provider keys there, revoke them with each provider now.

## Overview

PromptLayer was a closed-source platform for prompt management, LLM evaluation and observability: a prompt registry with versions and release labels, Tables for datasets and evals, tracing with cost and latency, and Python/TypeScript SDKs. On 22 December 2026 the company published a security incident report and a company update stating that it had closed permanently. An attacker accessed production infrastructure on 18–19 December 2026 and stole customer API keys stored for third-party model providers, including keys the company confirmed it could decrypt for OpenAI and Anthropic. The dashboard and API were taken offline on 20 December and will remain offline permanently.

## Why It's in the Arsenal

It stays catalogued because the shutdown is a correctness fact, not a routine freshness update: anyone who finds the old PromptLayer entry needs to know the service is gone and that stored keys should be revoked. The entry now serves incident awareness and migration planning. Do not adopt PromptLayer for prompt management, evals or tracing; choose an actively operated platform instead.

## Key Features

These were the shipped capabilities before the service went offline on 20 December 2026.

- Prompt registry with immutable versions, release labels (`prod`, `staging`), review state and webhook events
- Production tracing with requests, responses, cost, latency, tags and OpenTelemetry ingest
- Tables for datasets and evaluations, with code, human and LLM-as-judge scores
- Python and TypeScript SDKs plus framework integrations
- Former plans: Free, Pro ($49/mo), Team ($500/mo) and Enterprise with self-hosted options; all discontinued

## Architecture / How It Works

PromptLayer ran as a hosted server-side registry: prompts were stored as templates with version history, labels pointed at versions, and an API resolved `(prompt name, label)` to the current template; traces carried the resolved version identifier. Instrumentation used native SDK wrappers or OTLP ingest, and evaluations ran against Tables. The proprietary store, hosted control plane and stored provider credentials were the assets involved in the December 2026 breach; the company chose to close rather than restore the service.

## Getting Started

PromptLayer is offline, so there is no sign-up or setup path. If your application still calls PromptLayer or you stored keys there:

1. Revoke and replace every provider API key (OpenAI, Anthropic and any other provider) that was ever stored in PromptLayer, at the provider itself.
2. Remove SDK calls and runtime prompt fetches that depend on PromptLayer; do not wait for the API to return.
3. Export or reconstruct prompt templates, datasets and version history from your own repositories and logs where possible; the hosted data is no longer available.
4. Rotate any related credentials that may have been exposed, and review provider usage for unexpected charges.

## Use Cases

1. **Incident response**: confirm whether the breach affects you, when keys were stolen, and which credentials need rotation.
2. **Migration planning**: move prompt management to `langfuse-prompts` or `langsmith-hub`, and move tracing to an OTel-based or open-source observability stack.
3. **Vendor due diligence**: use the incident as a case study for why prompt/observability vendors should not hold long-lived provider keys and why export paths matter.

## Strengths

- Before closure, the registry's review-and-release model was a clear implementation of prompts as versioned artefacts with human approval.
- Tracing, datasets, scores and prompt versions shared one store, so a trace linked to the exact prompt version.
- Runtime prompt fetch by label removed prompt redeploys, and OpenTelemetry ingest limited tracing lock-in.
- The public incident report and closure notice are unusually direct about what happened and what customers should do.

## Limitations / When NOT to Use

- **Service is permanently offline** since December 2026; there is no dashboard, API or self-hosted deployment to adopt.
- **Stored provider credentials were compromised**; every credential stored there should be treated as exposed.
- **Data export is not a normal path**: the company said it would process export requests, with no published deadline; do not assume full recovery of prompts, datasets or scores.
- **Business continuity**: a small vendor held both prompt delivery and tracing data, and the company closed within four days of the intrusion.

## Integration Patterns

- *Replace*: evaluate `langfuse-prompts` for an open-source, self-hostable registry plus tracing, and `langsmith-hub` if your stack is already LangChain/LangSmith.
- *Prompt delivery*: resolve prompts at request time from a registry or config service with a bundled fallback, and never let the registry be a hard serving dependency.
- *Key hygiene*: keep provider keys in your own secret manager and call providers directly; avoid giving a prompt or observability SaaS long-lived provider credentials it can decrypt.
- *Tracing*: prefer OpenTelemetry-native backends whose data remains portable if a vendor exits.

## Resources

- [PromptLayer closure notice and incident report](https://www.promptlayer.com/)
- [PromptLayer status page](https://status.promptlayer.com/)
- [PromptLayer documentation (still online)](https://docs.promptlayer.com/overview)
- [Former public SDK repository](https://github.com/MagnivOrg/prompt-layer-library)

## Buzz & Reception

- On 22 December 2026 PromptLayer announced it was closing permanently after the 18–19 December breach; coverage on 22–26 December focused on revoking every stored provider key and on treating the platform as permanently offline.
- The closure left existing prompt registry and observability customers migrating to open-source or larger-vendor alternatives.

---

*Last reviewed: 2026-12-27 by @maintainer; verified via the company closure notice, status page and incident coverage.*
