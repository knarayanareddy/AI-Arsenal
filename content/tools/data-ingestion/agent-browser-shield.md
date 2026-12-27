---
id: agent-browser-shield
name: Agent Browser Shield
type: tool
job:
  - security-and-guardrails
  - web-scraping
description: Secure AI web browsing by cleaning content and masking PII during agent runs
url: https://github.com/pixiebrix/agent-browser-shield
cost_model: freemium
pricing_detail: "Source-available under PolyForm Shield 1.0.0 (free for most uses; commercial licence required to offer a competing product); PixieBrix browser platform from $5/user/month (annual)"
tags:
  - security
  - retrieval
maturity: beta
stack:
  - python
free_tier: true
free_tier_limits: "The extension is free to use under PolyForm Shield 1.0.0; a commercial licence is required for competing products"
self_hostable: true
open_source: false
source_url: "https://github.com/pixiebrix/agent-browser-shield"
docs_url: "https://pixiebrix.github.io/agent-browser-shield/"
github_url: "https://github.com/pixiebrix/agent-browser-shield"
alternatives: []
integrates_with: []
added_date: '2026-06-14'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: data-ingestion
audience:
  - production
best_when:
  - Your agents browse the web autonomously and you need to mask PII and sanitize content before it reaches the model
  - You need a defensive layer against prompt-injection-via-webpage attacks during agentic browsing
avoid_when:
  - Your agents never browse untrusted live web content (the risk this tool addresses doesn't apply)
  - You need an OSI open-source licence or a hosted service with an SLA
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: repo verified on GitHub (38 stars, last push 2026-12-23); source-available under PolyForm Shield 1.0.0 (not OSI open source), browser extension with 35+ rules; PixieBrix pricing checked (Starter $5/user/mo annual). Source-based check; no hands-on run."
verdict: watching
verdict_rationale: New PII-masking browser layer; verify coverage of your data classes
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a security-and-guardrails tool
---

## Overview

A browser extension from PixieBrix that applies 35+ rules to keep an AI agent safe while browsing, sanitizing page content and masking PII before it reaches the model and defending against prompt-injection-via-webpage attacks.

## Why It's in the Arsenal

Agent Browser Shield is catalogued here on the strength of its own documentation and public record rather than an independent measurement, so treat the claims below as what the project states about itself until you have run it.

## Key Features

- Content sanitization for agent web browsing
- PII masking during agent runs
- Defense against indirect prompt injection from web content

## Architecture / How It Works

Intercepts content fetched during an agent's browsing session, applies sanitization/masking rules, and passes only the cleaned result into the agent's context.

The pipeline is fetch to parse to normalise, and each stage drops information; the stage that drops the most is usually the one that matters for your corpus. Inspect the normalised output at each boundary, because a parser that silently loses a table looks exactly like one that worked on clean input. The execution model matters more than the feature surface for Agent Browser Shield on the security-and-guardrails, web-scraping path; under a freemium cost model; with `agent-browser-shield`, `name`, `agent`. A call either returns, times out, or is rate-limited, and which of those you get under load is what separates a working integration from a demo.

## Getting Started

```bash
# Load the unpacked extension (Node >= 24, Bun >= 1.3, Chrome 148+) or follow the README:
# https://github.com/pixiebrix/agent-browser-shield
```

## Use Cases

1. **Where it sits**: on the security-and-guardrails, web-scraping leg, which means the decisions that matter are timeout, retry and degraded-mode behaviour, plus an interface boundary so Agent Browser Shield can be swapped without touching callers.
2. **Measuring it**: the two numbers this entry does not give you are end-to-end latency at your real request shape and the error rate when the upstream is degraded; both are worth recording before you depend on Agent Browser Shield.
3. **Deciding at all**: nothing is catalogued against Agent Browser Shield here, so the honest first step is confirming the security-and-guardrails, web-scraping job needs a dedicated tool rather than the simpler approach you already have.

## Strengths

- The implementation detail worth reading before adopting Agent Browser Shield is specific — intercepts content fetched during an agent's browsing session, applies sanitization/masking rules, and passes only the cleaned result into the agent's context — and that is where a capability claim either survives contact with your data or does not.
- No direct sibling is catalogued for Agent Browser Shield in this phase, so it is the reference point for the job here; treat the absence as a gap in the catalog rather than as evidence that nothing else fits.
- Agent Browser Shield is a service call, so its failure surface is timeouts, quotas and key expiry rather than anything you can patch.
- Marked beta, so Agent Browser Shield's interface may still move; pin the version you build against rather than tracking latest.

## Limitations / When NOT to Use

- The licence is source-available (PolyForm Shield 1.0.0), not OSI open source: use is free, but offering a competing product requires a commercial licence from PixieBrix.
- Documentation for Agent Browser Shield describes capability, not behaviour at your request shape; latency, concurrency and failure handling are the parts you must measure yourself.
- Agent Browser Shield is beta, so interface churn is expected; read the changelog before an upgrade rather than after one breaks you.

## Integration Patterns

- *Wiring*: adopt Agent Browser Shield as a Python dependency or sidecar service against the `security-and-guardrails, web-scraping` job.  For a RAG pipeline this is the retrieval leg: keep the embedding model and the index in separate services so you can re-embed the corpus without touching the query path, and re-run the benchmark after any change to the chunking or the vector store.
- *Alternatives*: no direct sibling is catalogued in this phase yet, which makes this entry the reference point for the job. Treat that as a gap to check rather than as evidence of uniqueness: the honest comparison is against whatever your team already runs for this job.
- *Deployment and cost*: Confirm which tier you are on before committing: free-tier limits change, and a self-hosted option usually exists if the hosted quota becomes the constraint.
- *Before production*: measure latency and error rate at your real traffic shape, set an explicit timeout and retry policy on every call, and decide what happens when the dependency is unavailable — a cached response, a degraded answer, or a hard failure. Add the calls to your tracing so the cost of this integration is visible next to the rest of the request.

## Resources

- [Agent Browser Shield](https://github.com/pixiebrix/agent-browser-shield)

## Buzz & Reception

- Featured in [Techpresso](https://toolradar.com/featured/techpresso).

---

_Last reviewed: 2026-12-27 by @maintainer; repo and licence verified on GitHub._
