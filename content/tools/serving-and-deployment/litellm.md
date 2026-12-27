---
id: litellm
name: LiteLLM
type: tool
job:
  - production-serving
  - prompt-management
description: A proxy and SDK for routing requests across many LLM providers
url: https://www.litellm.ai
cost_model: open-source
pricing_detail: Open-source proxy with enterprise options
tags:
  - llm
  - cloud
  - monitoring
maturity: production
stack:
  - python
free_tier: true
free_tier_limits: See official pricing page; limits may change
self_hostable: true
open_source: true
source_url: https://github.com/BerriAI/litellm
docs_url: null
github_url: https://github.com/BerriAI/litellm
alternatives: []
integrates_with: []
added_date: '2026-06-13'
last_reviewed: '2026-12-26'
added_by: maintainer
reviewed_by: ai-assisted
phase: serving-and-deployment
audience:
  - prototype
  - production
best_when:
  - You want a single OpenAI-compatible interface to call dozens of LLM providers, with built-in fallback and load balancing
  - You need to swap or route between model providers without rewriting application code
avoid_when:
  - You only ever call one provider's API directly and don't need a routing/abstraction layer
  - You need deep, provider-specific features that an abstraction layer would otherwise mask
version_tracked: null
verdict: recommended
verdict_rationale: Useful option for production-serving, prompt-management workflows when it matches your stack and cost constraints
status: active
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: litellm.ai docs and BerriAI/litellm README. Independent: TechCrunch linked Mercor's breach to the March 2026 LiteLLM supply-chain compromise (https://techcrunch.com/2026/03/31/mercor-says-it-was-hit-by-cyberattack-tied-to-compromise-of-open-source-litellm-project/); SafeDep analysed the 1.107.0 backdoor."
---

## Overview

An open-source proxy and SDK that exposes a single OpenAI-compatible interface for calling dozens of different LLM providers, with built-in fallback and load-balancing logic.

LiteLLM is reached over a documented surface on the production-serving, prompt-management path; under a open-source cost model; with `litellm`, `name`, `type`, which means the things to measure are end-to-end latency at your real request shape, the error rate when the upstream is degraded, and what your system does when the call times out — none of which the feature list tells you.

## Why It's in the Arsenal

The entry exists because LiteLLM is A proxy and SDK for routing requests across many LLM providers. No direct sibling is catalogued in this phase, which makes this the reference point for the job rather than evidence of uniqueness.

## Key Features

- One interface for many LLM providers
- Built-in fallback and load balancing across providers/keys
- Usable as an embedded SDK or a standalone proxy server

## Architecture / How It Works

Requests are made against LiteLLM's unified API; it translates them into the target provider's native format and can route, retry, or fall back across multiple configured providers.

## Getting Started

```bash
# Visit the official documentation for installation and setup.
# URL: https://www.litellm.ai
```

## Use Cases

1. **What it does in a system**: LiteLLM sits on the production-serving, prompt-management leg of the pipeline, so the work is deciding its timeout, retry and degraded-mode behaviour and putting it behind an interface that lets you replace it without a rewrite.
2. **Validating the choice**: put LiteLLM and its named alternatives on the same task with the same data, and record the number that would make you switch — that criterion, not the feature list, is the decision.
3. **Deciding at all**: nothing is catalogued against LiteLLM here, so the honest first step is confirming the production-serving, prompt-management job needs a dedicated tool rather than the simpler approach you already have.

## Strengths

- What LiteLLM gives you that its headline description does not: requests are made against LiteLLM's unified API; it translates them into the target provider's native format and can route, retry, or fall back across multiple configured providers, which is the part to check against your own pipeline before trusting the feature list.
- No direct sibling is catalogued for LiteLLM in this phase, so it is the reference point for the job here; treat the absence as a gap in the catalog rather than as evidence that nothing else fits.
- LiteLLM is a service call, so its failure surface is timeouts, quotas and key expiry rather than anything you can patch.
- What this entry cannot give you is measured behaviour: measure LiteLLM's latency and its error rate under a degraded upstream before it carries production traffic.

## Limitations / When NOT to Use

- Depending on LiteLLM means depending on someone else's availability and pricing, and the exit cost rises with how deeply it is wired into your call sites.
- Documentation for LiteLLM describes capability, not behaviour at your request shape; latency, concurrency and failure handling are the parts you must measure yourself.
- The PyPI distribution had two supply-chain compromises in 2026: the March incident linked to a Mercor breach (TechCrunch) and the October 1.107.0 backdoor (SafeDep). Pin versions and verify package provenance.

## Integration Patterns

- *Wiring*: adopt LiteLLM as a Python dependency or sidecar service against the `production-serving, prompt-management` job.  Wire it behind a thin adapter so the rest of your system depends on your interface rather than on this tool's API surface, which keeps a swap or a rollback cheap.
- *Alternatives*: no direct sibling is catalogued in this phase yet, which makes this entry the reference point for the job. Treat that as a gap to check rather than as evidence of uniqueness: the honest comparison is against whatever your team already runs for this job.
- *Deployment and cost*: The Apache/MIT licence means there is no per-seat or per-call charge to design around; budget for the hosting instead.
- *Before production*: measure latency and error rate at your real traffic shape, set an explicit timeout and retry policy on every call, and decide what happens when the dependency is unavailable — a cached response, a degraded answer, or a hard failure. Add the calls to your tracing so the cost of this integration is visible next to the rest of the request.

## Resources

- [Official Site](https://www.litellm.ai)

## Buzz & Reception

LiteLLM's PyPI package was compromised twice in 2026. [TechCrunch](https://techcrunch.com/2026/03/31/mercor-says-it-was-hit-by-cyberattack-tied-to-compromise-of-open-source-litellm-project/) reported in March that Mercor was among thousands of companies affected by a supply-chain attack tied to LiteLLM; [SafeDep](https://safedep.io/litellm-pypi-compromise-credential-stealer-backdoor/) analysed the October 1.107.0 release, which installed a credential stealer and backdoor. No independent hands-on review was found.

---
*Last reviewed: 2026-12-26 by ai-assisted editorial pipeline*
