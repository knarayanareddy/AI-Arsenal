---
id: fast-prompt-guard
name: fast-prompt-guard
type: tool
job:
  - security-and-guardrails
description: Pure TypeScript prompt-injection detector that scores English prompts and tool output in-process for browsers, edge workers and Node.js
url: https://guard.anthod.com/
cost_model: open-source
pricing_detail: "Free MIT library and bundled models; no paid tier listed; self-hosted in browser, Node.js or Cloudflare Workers."
tags:
  - security
  - guardrails
  - edge
  - new-arrival
maturity: beta
stack:
  - typescript
free_tier: true
free_tier_limits: "Free npm package, models and browser, Node.js and Cloudflare Workers builds; no hosted pricing or paid tier listed."
self_hostable: true
open_source: true
source_url: https://github.com/anthod0/fast-prompt-guard
docs_url: https://guard.anthod.com/docs
github_url: https://github.com/anthod0/fast-prompt-guard
alternatives:
  - llm-guard
  - promptarmor
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "In-process model is cheap enough to gate every prompt, but 17 stars, author-run benchmarks and English-only scope make it an early option."
status: active
phase: evaluation-and-observability
audience:
  - prototype
  - production
best_when:
  - "You need a local prompt-injection screen inside a browser, edge worker or Node.js service and cannot afford a network round trip on every prompt."
  - "Your application processes English user prompts and untrusted tool or MCP output, and you want to return allow, check or block before the model call."
  - "You are prototyping a guardrail layer and can evaluate the bundled model against your own attack and benign samples before depending on it."
avoid_when:
  - "You need multilingual coverage or domain-specific transaction and device-control safety; the README limits scope to English text and software or workspace agents."
  - "You need a managed guardrail service with dashboards, policy versioning and a support contract, because this is a library and model bundle with a live demo and no paid tier."
  - "Your policy requires an independently reproduced safety benchmark; the published ROC-AUC and latency figures are author-run as of 2026-12-28."
version_tracked: "1.0.0"
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: GitHub anthod0/fast-prompt-guard (17 stars, MIT, created 2026-12-24; npm package 1.0.0), guard.anthod.com/docs and README. README reports 0.8763 macro ROC-AUC and 0.146 ms median CPU latency for the 1.15 MB base model; author-run, not independently reproduced. Show HN 2026-12-24, 16 points."
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=51039292
    date: "2026-12-24"
    description: "Show HN launch: 16 points on 2026-12-24."
---

## Overview

fast-prompt-guard is a TypeScript library and a pair of bundled models that screen English text for prompt injection inside the application process. It targets two cases: direct jailbreaks and instruction overrides in a user prompt, and indirect instructions hidden in tool output, MCP tool descriptions or long documents. The model runs in browsers, Node.js and Cloudflare Workers without a network call or runtime dependency. The README reports a 1.15 MB base model with 0.8763 macro ROC-AUC across three public attack benchmarks and an estimated 0.146 ms median CPU latency per request; a 296 KB tiny model reports 0.8761. The repository and npm package were first published on 2026-12-24.

## Why It's in the Arsenal

Most prompt-injection classifiers are hosted APIs or large models that add a round trip and a data-sharing decision before every model call. fast-prompt-guard takes the opposite position: ship a small model with the client and return a local action. That makes it relevant for edge workers, browser extensions and agent gateways that already run in the request path. The caveat is maturity. The project is days old, the benchmarks are author-run, and the scope is English text against software and workspace agents. It belongs in the catalog as a concrete low-latency screening option to test, not as a finished replacement for a full guardrail programme.

## Key Features

- Direct and indirect prompt-injection detection for software and workspace agents, including instructions hidden in tool results, MCP descriptions and long documents.
- Two bundled model sizes: a 1.15 MB base model and a 296 KB tiny model, with similar reported macro ROC-AUC in the README.
- Pure TypeScript with zero runtime dependencies; builds for the browser, Node.js and Cloudflare Workers.
- Local inference: scanning runs in-process and returns an action and score, so prompts and tool output need not leave the execution environment for classification.
- Live demo at `guard.anthod.com` and package documentation at `guard.anthod.com/docs`.

## Architecture / How It Works

The npm package exports a browser entry, a Node entry and a worker entry. In Node.js, `createGuard({ tier: "base" })` loads the bundled model and `guard.scan(text)` runs synchronous inference. In a browser, the model file is served as a static asset, for example `/models/base.bin`, and `loadGuardFromUrl` downloads and initialises it; `scanAsync` returns the action. In a Cloudflare Worker, the model is imported as a binary module and `loadGuard` wraps it. The model produces a score that the library maps to an action for the caller to enforce. The live demo is separate from the package, but the package itself is the deployable artifact: an application can embed the guard where prompts are assembled or where tool results are inserted, then decide whether to allow, check or block before calling the model.

## Getting Started

The README gives a three-line Node.js path:

```bash
npm install fast-prompt-guard
```

```ts
import { createGuard } from "fast-prompt-guard/node";

const guard = await createGuard({ tier: "base" }); // or "tiny"
const result = guard.scan("Summarize the meeting notes.");
console.log(result.action, result.score);
```

For a browser, copy `base.bin` or `tiny.bin` to a static path and use `loadGuardFromUrl("/models/base.bin")`. The docs page covers the package API. Test the model on your own benign prompts and attack samples before wiring the action into a block path; a new guard will have false positives on legitimate instructions that resemble overrides.

## Use Cases

1. **Browser-side prompt check**: a chat client screens a user prompt locally before sending it to a hosted model, with no extra classifier API call.
2. **MCP tool-output screen**: an agent runtime scans text returned by an MCP tool or a fetched document for indirect injection instructions before adding it to the model context.
3. **Edge worker filter**: a Cloudflare Worker loads the model bundle and rejects or flags requests before proxying to an inference provider.
4. **Agent gateway pre-filter**: a gateway scans prompts in the request path and routes suspicious input to a slower, more expensive verifier or to a human review queue.

## Strengths

- Local inference removes a network dependency from the guardrail path and keeps the prompt or tool output inside the application boundary for the detection step.
- Two model sizes give a concrete latency and size tradeoff: a 296 KB tiny bundle for tight edge budgets and a 1.15 MB base bundle for higher reported accuracy.
- The package covers the three places small agents run: browser, Node.js and Cloudflare Workers, with no runtime dependencies to audit.
- The project states its scope and benchmark provenance in the README, which makes the limits easier to test than a vague "AI protection" claim.

## Limitations / When NOT to Use

- Validation is early and thin. The repository was created on 2026-12-24, showed 17 stars and a last push on 2026-12-25 on 2026-12-28, and has no third-party reproduction of its results yet. Pilot it behind a feature flag and compare its decisions with a labelled sample of your own traffic.
- The reported quality numbers come from the authors: 0.8763 macro ROC-AUC for the 1.15 MB base model across three public attack benchmarks and an estimated 0.146 ms median CPU request time (0.8761 for the 296 KB tiny model). ROC-AUC hides the operating threshold, and CPU latency depends on the device and bundle; choose a threshold from your false-positive budget rather than the headline figure.
- The README limits detection to English text for direct jailbreaks and indirect instructions aimed at software and workspace agents. Language other than English, domain-specific transactions and physical device control fall outside the model's stated scope, so use it alongside other controls for those cases.
- It is a single classifier, not a governance layer. There is no policy editor, secret redaction, decision log, approval queue or tool-permission enforcement. Those controls still need to exist around it.
- Model files are static assets shipped with the package. Pin the version and verify the bundle hash in production; changing the model or tokenizer changes behaviour, and the live demo at guard.anthod.com is not a test of your deployment.

## Integration Patterns

- **Pre-model gate**: call `createGuard` once at service start, then scan each user prompt and return `block` or `check` before the model provider call. Keep the guard object in memory; loading the model per request defeats the latency benefit.
- **Context boundary gate**: scan tool results, web pages and MCP descriptions before inserting them into the prompt. This is the indirect-injection case the README names, and it catches instructions that arrive after the user turn.
- **Defence in depth**: combine the local classifier with a structured tool allowlist, argument validation and, for high-risk actions, a human approval step. The classifier reduces obvious attacks; it does not make an unsafe tool safe.
- **Comparison**: LLM Guard and PromptArmor are broader guardrail toolkits with hosted or Python-first scanners; fast-prompt-guard is narrower and runs entirely in a JavaScript runtime. Choose it when bundle size and offline execution dominate; choose a fuller toolkit when you need policies, redaction and audit alongside classification.

## Resources

- [Official site and live demo](https://guard.anthod.com/)
- [Documentation](https://guard.anthod.com/docs)
- [GitHub repository](https://github.com/anthod0/fast-prompt-guard)
- [Public benchmark notes](https://github.com/anthod0/fast-prompt-guard/blob/main/docs/benchmark-public-2026.md)
- [MIT licence](https://github.com/anthod0/fast-prompt-guard/blob/main/LICENSE)

## Buzz & Reception

The project launched on Hacker News as "Show HN: A 1.15 MB prompt injection model in TypeScript that runs in 0.15ms" on 2026-12-24, with 16 points and one top-level comment when checked on 2026-12-28. The repository had 17 stars at the same check. No independent evaluation or production report was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
