---
id: code-arena
name: Code Arena
type: tool
job:
  - evaluation
description: Benchmark and compare AI coding models by having them build apps side by side, with community votes feeding public leaderboards
url: https://arena.ai/code
cost_model: freemium
pricing_detail: Free to use; no paid tier advertised
tags:
  - evaluation
maturity: beta
stack:
  - python
free_tier: true
free_tier_limits: Free to use; a free account is optional to save work
self_hostable: false
open_source: false
source_url: https://arena.ai/
docs_url: https://arena.ai/blog/code-arena
github_url: null
alternatives: []
integrates_with: []
added_date: '2026-06-14'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: evaluation-and-observability
audience:
  - research
best_when:
  - You want to benchmark and compare AI models' coding ability head-to-head in a competitive format
  - You're choosing a code-generation model and want comparative signal beyond static leaderboards
avoid_when:
  - You need a rigorous, reproducible benchmark suite for a research paper (use established academic coding benchmarks instead)
  - You need an open-source or self-hostable evaluation harness
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: Code Arena is Arena's (formerly LMArena) coding workspace at arena.ai/code; codearena.ai resolves. Models build apps side by side; anonymous votes feed public WebDev and Fullstack leaderboards. Free to use. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: Benchmarking tool; useful alongside existing evaluation frameworks
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a evaluation tool
---

## Overview

Arena's Code Arena (formerly LMArena) is a free workspace where AI coding models build apps side by side from the same prompt. In Battle mode two anonymous models answer, the user votes, and the votes feed public WebDev and Fullstack leaderboards; Fullstack builds add PostgreSQL, auth and deployments.

## Why It's in the Arsenal

The case for Code Arena rests on its documentation and observed adoption rather than a controlled comparison here; the sections below state what it claims and what depending on it would commit you to.

## Key Features

- Battle mode: two anonymous models build the same app and your vote ranks them
- Public WebDev and Fullstack leaderboards driven by community votes
- Side-by-side and direct modes for non-ranked comparisons

## Architecture / How It Works

Models act as agents inside controlled environments: they plan, create and edit files through tool calls and render a live preview. Votes cast while model names are hidden feed the leaderboard.

The flow is request to span to aggregate: spans are written asynchronously, so a dashboard can lag the request that produced it, and any sampling or batching setting changes what the aggregate score represents. Internally the work is request to normalisation to result: the input is transformed into the shape the backend expects and returned in a form your code can parse on the evaluation path; under a freemium cost model; with `code-arena`, `name`, `code`. That intermediate representation is the thing to log when the output is wrong, because a silent transformation is the usual reason a result cannot be reproduced.

## Getting Started

```bash
# Open the project page and follow the documented onboarding.
# https://arena.ai/code
```

## Use Cases

1. **What it does in a system**: Code Arena sits on the evaluation leg of the pipeline, so the work is deciding its timeout, retry and degraded-mode behaviour and putting it behind an interface that lets you replace it without a rewrite.
2. **Validating the choice**: put Code Arena and its named alternatives on the same task with the same data, and record the number that would make you switch — that criterion, not the feature list, is the decision.
3. **Deciding at all**: nothing is catalogued against Code Arena here, so the honest first step is confirming the evaluation job needs a dedicated tool rather than the simpler approach you already have.

## Strengths

- What Code Arena gives you that its headline description does not: models are pitted against shared coding tasks or against each other, with results aggregated into comparative rankings, which is the part to check against your own pipeline before trusting the feature list.
- No direct sibling is catalogued for Code Arena in this phase, so it is the reference point for the job here; treat the absence as a gap in the catalog rather than as evidence that nothing else fits.
- Code Arena is reached over an API rather than vendored, so replacing it is a client swap; the offset is that its availability and pricing are the vendor's to change.
- Marked beta, so Code Arena's interface may still move; pin the version you build against rather than tracking latest.

## Limitations / When NOT to Use

- Depending on Code Arena means depending on someone else's availability and pricing, and the exit cost rises with how deeply it is wired into your call sites.
- Documentation for Code Arena describes capability, not behaviour at your request shape; latency, concurrency and failure handling are the parts you must measure yourself.
- Code Arena is beta, so interface churn is expected; read the changelog before an upgrade rather than after one breaks you.

## Integration Patterns

- *Wiring*: adopt Code Arena as a Python dependency or sidecar service against the `evaluation` job.  Wire it behind a thin adapter so the rest of your system depends on your interface rather than on this tool's API surface, which keeps a swap or a rollback cheap.
- *Alternatives*: no direct sibling is catalogued in this phase yet, which makes this entry the reference point for the job. Treat that as a gap to check rather than as evidence of uniqueness: the honest comparison is against whatever your team already runs for this job.
- *Deployment and cost*: Confirm which tier you are on before committing: free-tier limits change, and a self-hosted option usually exists if the hosted quota becomes the constraint.
- *Before production*: measure latency and error rate at your real traffic shape, set an explicit timeout and retry policy on every call, and decide what happens when the dependency is unavailable — a cached response, a degraded answer, or a hard failure. Add the calls to your tracing so the cost of this integration is visible next to the rest of the request.

## Resources

- [Code Arena](https://arena.ai/code)
- [How Code Arena works](https://arena.ai/blog/code-arena)

## Buzz & Reception

- Featured in [Techpresso](https://toolradar.com/featured/techpresso).

---

_Last reviewed: 2026-12-27 by @maintainer_
