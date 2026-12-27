---
id: recursi
name: Recursi
type: tool
job:
  - prototyping
description: Recursively self-improving vibe-coding environment; AGPL-3.0 source on GitHub, with the hosted site offline as of 2026-12-27
url: https://github.com/Lunocracy/recursi
cost_model: open-source
pricing_detail: "Free and open source (AGPL-3.0); no API fees"
tags:
  - agents
  - code-gen
maturity: beta
stack:
  - typescript
free_tier: true
free_tier_limits: "AGPL-3.0 source available on GitHub; hosted site recursi.dev did not resolve on 2026-12-27"
self_hostable: true
open_source: true
source_url: https://github.com/Lunocracy/recursi
docs_url: https://github.com/Lunocracy/recursi
github_url: https://github.com/Lunocracy/recursi
alternatives: []
integrates_with: []
added_date: '2026-06-14'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: dx-and-tooling
audience:
  - prototype
best_when:
  - You are evaluating vibe-coding UX patterns or want to read the AGPL-3.0 source of a client-side AI builder
  - You want a browser-based builder that works with web chatbot UIs and no API fees, and you are prepared to self-host the repository yourself
avoid_when:
  - You need a maintained product — the hosted site recursi.dev was offline on 2026-12-27 and the repository has not been pushed since 2026-07-04
  - You need supported production tooling, an API or a vendor commitment — the project is a small single-maintainer experiment
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: recursi.dev no longer resolves (DNS check); GitHub repo redirects to Lunocracy/recursi (AGPL-3.0, 9 stars, last push 2026-07-04). Marked deprecated; kept for reference. Source-based check; no hands-on run."
verdict: deprecated
verdict_rationale: "Hosted site no longer resolves and the upstream repository is inactive (9 stars, last push 2026-07-04); kept for reference only"
status: deprecated
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a production-serving tool
---

> **TL;DR:** Recursi is an inactive experiment. The hosted site recursi.dev no longer resolves (checked 2026-12-27), and the source repository — now under Lunocracy/recursi, AGPL-3.0, 9 stars — has not been pushed since 2026-07-04. The idea is a client-side "vibe coding" environment that drives web chatbots without API fees; do not depend on it.

## Overview

Recursi described itself as a recursively self-improving vibe-coding environment: a browser-based workspace ("Vibes") for building web pages from small composable functions while working inside web chatbot interfaces such as Claude, Gemini via AI Studio or ChatGPT, without paying model API fees. It launched on Product Hunt in June 2026, was released as AGPL-3.0 source on GitHub, and positioned itself as a fast, visual, human-in-the-loop environment that was partly built with itself. By 2026-12-27 the hosted site recursi.dev did not resolve, the repository had redirected from RecursiveSelfImprovement/recursi to Lunocracy/recursi, and its last push was 2026-07-04.

## Why It's in the Arsenal

It stays catalogued because "inactive" is useful information: the entry records a 2026 experiment in chatbot-driven, no-API-fee vibe coding and warns readers not to build on it. The source remains available under AGPL-3.0 for anyone studying the UX pattern or self-hosting, but there is no live service, no support and no recent development.

## Key Features

These are the features shipped before the project went inactive in July 2026.

- Browser workspace that keeps the user in the conversation while AI generates web pages from small composable functions
- Workflow designed around existing web chatbot UIs rather than paid model APIs, so no API fees
- Sample apps and templates, including a YouTube playlist app and a piano MIDI game
- AGPL-3.0 source on GitHub; client-side, no sign-up required for the hosted version while it was live

## Architecture / How It Works

The project is a client-side web application: the UI runs in the browser (using browser capabilities such as file system access and IndexedDB) and composes pages from small functions, with the user copying prompts and results to and from web chatbot interfaces instead of calling a model API directly. That design explains the "no API fees" claim and also why the project depended on a hosted front end; with recursi.dev offline, the only remaining path is to clone the GitHub repository and run it yourself.

## Getting Started

The hosted app is unavailable. To inspect or run the source:

```bash
git clone https://github.com/Lunocracy/recursi
cd recursi
# inspect package.json / web/ for local run instructions
```

Expect an experiment rather than a maintained install path; the repository has not been pushed since 2026-07-04.

## Use Cases

1. **Reading the pattern**: study how a client-side workspace bridges web chatbot UIs and generated web pages without API keys.
2. **Self-hosted experiment**: clone and run the AGPL-3.0 source locally if you accept that it is unmaintained.
3. **Historical reference**: compare with actively maintained vibe-coding or agent builders when evaluating no-API-fee approaches.

## Strengths

- The no-API-fee, chatbot-driven approach is an unusual and cheap way to experiment with AI-assisted page building.
- The source is published under AGPL-3.0, so it can be read, forked and self-hosted.
- The June 2026 Product Hunt launch and newsletter coverage give a clear record of the original promises.

## Limitations / When NOT to Use

- **Hosted site is offline**: recursi.dev did not resolve on 2026-12-27, so the product is not usable as a service.
- **Inactive repository**: last push 2026-07-04 and only 9 stars; no support or security updates.
- **Relies on web chatbot interfaces**, which can change or block automation, and the "self-improving" framing was marketing rather than a demonstrated architecture.
- **Not production tooling**: no API, no team features, no vendor commitment.

## Integration Patterns

- *Study or fork*: clone the AGPL-3.0 repository and treat it as a sketch; check licence obligations before reusing code in another product.
- *Alternatives*: for an actively maintained agent builder, evaluate `claude-artifact-player` (Vesta Player) for local artifact playback or a maintained coding agent entry for building pages; for a self-hosted chat UI, evaluate `open-webui`.
- There is no live API or hosted endpoint to integrate with.

## Resources

- [GitHub repository](https://github.com/Lunocracy/recursi)
- [Original Product Hunt listing](https://www.producthunt.com/products/recursi-self-improving-vibe-coding-env)
- [ToolRadar listing](https://toolradar.com/tools/recursi)

## Buzz & Reception

- Launched on Product Hunt in June 2026 ("Self improving vibe coding env with no API fees") and featured in Techpresso; a Hacker News Showcase analysis called the self-improving claim marketing rather than architecture.
- By December 2026 the hosted site was offline and the repository had not been updated since July 2026.

---

_Last reviewed: 2026-12-27 by @maintainer; verified via DNS check, GitHub repository and launch listings._
