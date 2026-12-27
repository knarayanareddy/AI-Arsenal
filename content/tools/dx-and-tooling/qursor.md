---
id: qursor
name: Qursor
type: tool
job:
  - structured-output
description: Chrome extension that turns annotated UI elements into structured, code-aware context for AI coding agents
url: https://qursor.xyz/
cost_model: freemium
pricing_detail: "Free plan (3 picks per day); Yearly $29/year or Lifetime $39 one-time for unlimited picks"
tags:
  - structured-output
  - code-gen
maturity: beta
stack:
  - typescript
free_tier: true
free_tier_limits: "3 picks per day on the free plan"
self_hostable: false
open_source: false
source_url: null
docs_url: null
github_url: null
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
  - You want to point at a UI element on a live site, staging build or localhost and give an AI agent the exact selectors, classes, styles and annotations instead of a screenshot
  - You want a cheap browser extension for front-end fix loops, with a free tier and a one-time lifetime option
avoid_when:
  - Your workflow needs a programmatic API or self-hosted service — Qursor is a closed-source Chrome extension with no documented API
  - You work outside Chrome-based browsers or cannot install extensions in your environment
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: qursor.com is parked; official site is qursor.xyz. Chrome extension is live with Free (3 picks/day), Yearly $29/yr and Lifetime $39 pricing. Closed-source; no API. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: Low-cost Chrome extension that turns UI annotations into structured context for agents; useful niche, but a small vendor and no API
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as an orchestration tool
---

## Overview

Qursor is a Chrome extension that gives AI coding agents precise UI context. Instead of describing a change or uploading a screenshot, you hover or click an element on any page — production, staging or localhost — see its fonts, colours, spacing and layout, optionally edit styles in place, add a note, and copy structured, code-aware context: selectors, classes, surrounding markup and your annotations. It can also export components as HTML, CSS or JSX, pick colours, detect fonts and download page assets. Pricing is a free plan with 3 picks per day, or $29/year or $39 one-time for unlimited picks. The official site is qursor.xyz; the qursor.com domain resolves to a parked lander.

## Why It's in the Arsenal

Front-end fixes done by agents fail in a predictable way: the agent cannot see the rendered page and guesses the wrong element, wasting tokens on screenshots or codebase-wide searches. Qursor's mechanism is a small deterministic bridge — extract the target's real selectors, classes, computed styles and the user's note, and paste that into the agent's prompt. It is a lightweight, low-cost tool for a specific loop rather than a full design or browser-automation platform.

## Key Features

- Hover or click any element to see fonts, colours, spacing, padding and margins
- Copy structured context with selectors, classes, styles and surrounding markup
- Annotate elements and make quick style edits before copying, so the note travels with the context
- Export components as HTML, CSS or JSX; pick colours, detect fonts and download images/SVGs
- Works on production sites, staging and localhost from the same extension

## Architecture / How It Works

A content script in the Chrome extension inspects the page DOM and computed styles for the selected element, builds a structured description (selectors, classes, styles, nearby markup and any annotation), and puts it on the clipboard as formatted Markdown/text. JSX/CSS extraction transforms the selected node into component code. There is no backend model or account required for the core flow: the extension runs in the browser, and the output is pasted into whichever agent the developer already uses. That also means there is no API, no server-side storage and no self-hosted edition.

## Getting Started

Install Qursor from the Chrome Web Store, open any page, activate the extension, hover an element, add a note or style edit if needed, and copy the generated context into your AI coding agent.

```text
https://qursor.xyz/
https://chromewebstore.google.com/detail/qursor/hombhnppflgpncghdihdoclanondbkmf
```

## Use Cases

1. **Precise front-end fixes**: point at the exact button or card that is wrong, copy context, and ask the agent to make the change.
2. **Client or designer annotations**: let a reviewer annotate live UI elements and hand the structured notes to the developer or agent.
3. **Component extraction**: pull a live element out as HTML/CSS/JSX for a quick prototype or comparison.
4. **Design QA**: inspect fonts, colours and spacing without opening DevTools.

## Strengths

- Replaces vague descriptions and screenshots with exact selectors, classes and styles, which cuts failed attempts by agents.
- Very low cost: free for light use, $29/year or a $39 lifetime plan for unlimited picks.
- No account or backend model required for the core copy-context flow.
- Works on any Chrome-reachable page, including localhost.

## Limitations / When NOT to Use

- Chrome extension only; not available for Firefox/Safari or headless CI.
- Closed-source with no documented API, so it cannot be scripted or integrated into automated pipelines.
- The exported context is a snapshot; dynamic state, auth-gated flows and canvas/WebGL content are not fully represented.
- Small vendor and young product; long-term support is not guaranteed.
- The qursor.com domain is parked — use qursor.xyz.

## Integration Patterns

- *Agent loop*: Qursor → clipboard → paste into Claude Code, Codex, Cursor or any chat agent, then let the agent edit the repo and verify in the browser.
- *Design feedback*: have a designer or client annotate a staging page with Qursor and send the copied Markdown to the implementing team.
- *Pairing*: use it with a browser inspector such as `chrome-devtools-mcp` when you need runtime traces or console data in addition to element context.

## Resources

- [Qursor](https://qursor.xyz/)
- [Qursor — Chrome Web Store](https://chromewebstore.google.com/detail/qursor/hombhnppflgpncghdihdoclanondbkmf)
- [Qursor — Product Hunt](https://www.producthunt.com/products/qursor)

## Buzz & Reception

- Launched on Product Hunt in June 2026 (593 followers) and covered as a lightweight UI-context extension for AI coding agents; pricing listed as Free (3 picks/day), $29/year or $39 lifetime as of December 2026.

---

_Last reviewed: 2026-12-27 by @maintainer; verified via qursor.xyz, the Chrome Web Store listing and third-party pricing trackers._
