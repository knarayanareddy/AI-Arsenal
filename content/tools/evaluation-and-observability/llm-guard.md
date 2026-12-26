---
id: llm-guard
name: LLM Guard
type: tool
job: [security-and-guardrails]
description: Open-source security toolkit of input/output scanners for LLM interactions — prompt injection, PII, toxicity, and more
url: "https://protectai.github.io/llm-guard/"
cost_model: open-source
pricing_detail: MIT open source; some scanners run local ML models (compute cost), no SaaS required
tags: [security, guardrails, self-hosted]
maturity: production
stack: [python]
free_tier: true
free_tier_limits: Fully open source
self_hostable: true
open_source: true
source_url: "https://github.com/protectai/llm-guard"
docs_url: "https://protectai.github.io/llm-guard/"
github_url: "https://github.com/protectai/llm-guard"
alternatives: [nemo-guardrails, guardrails-ai, rebuff]
integrates_with: [langchain]
added_date: "2026-07-08"
last_reviewed: "2026-12-26"
added_by: maintainer
reviewed_by: ai-assisted
phase: evaluation-and-observability
audience: [production]
best_when:
  - You need a self-hosted, composable scanner pipeline (prompt-injection, PII anonymization, toxicity, secrets, ban-topics) in front of and behind an LLM
  - Data-residency rules forbid sending prompts to a third-party moderation API — LLM Guard's scanners run locally
avoid_when:
  - You need dialogue-flow-level policy control (what the bot may talk about, tool-use rules) — that's NeMo Guardrails' territory, not per-message scanning
  - Latency budgets are tight and you enable many ML-based scanners; each adds inference time to every request
version_tracked: null
verdict: use-with-caution
verdict_rationale: "A well-structured scanner library whose catalogue is now frozen; keep it for the architecture, and do not rely on it alone against current injection patterns"
status: archived
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official protectai/llm-guard repo and docs checked; repo archived 2026-07-09 and Hugging Face models are no longer maintained. Independent StationX review (https://app.stationx.net/articles/llm-guard) reports archive flag 9 July 2026, last release 0.3.16 (May 2025), MIT, and unmaintained models. Treat as reference, not a primary security layer."
---

> **TL;DR:** LLM Guard is the catalogued option for the security-and-guardrails job. The capability is documented; the false-positive rate on your own traffic is not, so measure it before routing production input through it. Read Strengths and Limitations together — this entry states what it claims to do and what depending on it would commit you to operating.

## Overview

LLM Guard (Protect AI) is a security toolkit structured as composable input and output scanners: input scanners include prompt-injection detection (transformer-based), PII anonymization, secrets detection, and token limits; output scanners include PII deanonymization control, toxicity, ban-topics, and factual-consistency checks. Scanners run locally as Python components (~3K stars, MIT).

## Why It's in the Arsenal

The Arsenal's security guidance (treat retrieved text as untrusted; run prompt-injection regression tests) needs an enforcement layer, and LLM Guard is the broadest open-source one: a single pipeline abstraction covering the common input/output risks without a SaaS dependency. It slots between the app and the model as a policy checkpoint on both directions of traffic.

## Key Features

- 15+ input scanners and 15+ output scanners, individually composable
- Local ML-based prompt-injection and toxicity detection (no external API)
- PII anonymize-on-input / deanonymize-on-output round-trip
- API deployment mode for polyglot stacks

## Architecture / How It Works

Each scanner takes the prompt (or output), returns a sanitized version plus a validity flag and risk score; scanners chain sequentially into a pipeline. ML-based scanners load Hugging Face models locally at startup, so detection quality and latency are controlled by which scanners you enable.

## Getting Started

Install the Python package and its runtime dependencies first, then make one call to confirm the credentials, network path and configuration are reachable before wiring LLM Guard into anything else. The command below runs against the `security-and-guardrails` job and returns a result you can inspect directly.

```bash
pip install llm-guard
```

Follow the official documentation at https://protectai.github.io/llm-guard/ for the authentication and configuration options, because the defaults in the quickstart are the ones most likely to need changing for real traffic.

## Use Cases

1. **What it does in a system**: LLM Guard sits on the security-and-guardrails leg of the pipeline, so the work is deciding its timeout, retry and degraded-mode behaviour and putting it behind an interface that lets you replace it without a rewrite.
2. **Validating the choice**: put LLM Guard and its named alternatives on the same task with the same data, and record the number that would make you switch — that criterion, not the feature list, is the decision.
3. **Choosing between candidates**: LLM Guard's comparison set is `nemo-guardrails`, `guardrails-ai`, `rebuff`; the axis that separates them is what you operate, so answer that before reading the feature lists.

## Strengths

- What LLM Guard gives you that its headline description does not: each scanner takes the prompt (or output), returns a sanitized version plus a validity flag and risk score; scanners chain sequentially into a pipeline. ML-based scanners load Hugging Face models locally at startup, so detection quality and latency are controlled by which scanners you enable, which is the part to check against your own pipeline before trusting the feature list.
- LLM Guard overlaps `nemo-guardrails`, `guardrails-ai`, `rebuff` in this phase. Read those entries before choosing: the feature comparison is usually closer than the deployment comparison, and the latter is what you inherit.
- Pin the client library rather than the API: LLM Guard is reachable through `langchain`, and those adapters change defaults without a major version bump.
- What this entry cannot give you is measured behaviour: measure LLM Guard's latency and its error rate under a degraded upstream before it carries production traffic.

## Limitations / When NOT to Use

- Depending on LLM Guard means depending on someone else's availability and pricing, and the exit cost rises with how deeply it is wired into your call sites.
- Documentation for LLM Guard describes capability, not behaviour at your request shape; latency, concurrency and failure handling are the parts you must measure yourself.
- Where LLM Guard overlaps `nemo-guardrails`, `guardrails-ai`, `rebuff`, choosing on feature lists alone is the mistake; the deciding axis is operational.
- Archived upstream: the scanner catalogue and its heuristics will not gain coverage, which matters most for a guardrail whose value is keeping up with new injection patterns.

## Integration Patterns

- *Wiring*: adopt LLM Guard as a Python dependency or sidecar service against the `security-and-guardrails` job.  Wire it behind a thin adapter so the rest of your system depends on your interface rather than on this tool's API surface, which keeps a swap or a rollback cheap.
- *Alternatives*: `nemo-guardrails`, `guardrails-ai`, `rebuff` solve the same job in this phase. The decision between them is usually deployment model and operational cost rather than feature list, so compare what each one asks you to run: a managed service you pay per call, a self-hosted process you operate, or a library you embed in your own service.
- *Known integrations*: `langchain` are the documented surfaces worth starting from, because they establish the expected request and response contract. Pin the version you build against — a client library upgrade can change default retrieval or batching behaviour without a breaking version bump.
- *Deployment and cost*: The Apache/MIT licence means there is no per-seat or per-call charge to design around; budget for the hosting instead.
- *Before production*: measure latency and error rate at your real traffic shape, set an explicit timeout and retry policy on every call, and decide what happens when the dependency is unavailable — a cached response, a degraded answer, or a hard failure. Add the calls to your tracing so the cost of this integration is visible next to the rest of the request.

## Resources

- [Documentation](https://protectai.github.io/llm-guard/)
- [Source](https://github.com/protectai/llm-guard)

## Buzz & Reception

- Included because LLM Guard is the most-referenced open-source scanner toolkit in LLM security comparisons and OWASP-LLM-Top-10 mitigation writeups.

---
*Last reviewed: 2026-07-08 by @maintainer*
