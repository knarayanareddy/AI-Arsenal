---
id: claude-artifact-player
name: Vesta Player (formerly Claude Artifact Player)
type: tool
job:
  - structured-output
description: Free macOS app that runs Claude and other AI-generated HTML, JSX, TSX, SVG and Markdown artifacts locally in a sandbox
url: https://creative-ai.studio/vesta
cost_model: freemium
pricing_detail: Free macOS app (App Store and Creative AI Studio); no paid tier listed
tags:
  - structured-output
  - code-gen
maturity: beta
stack:
  - typescript
free_tier: true
free_tier_limits: Free; requires macOS 15.0 or later
self_hostable: false
open_source: false
source_url: null
docs_url: https://apps.apple.com/us/app/vesta-player/id6775611640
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
  - You want to preview or run Claude-generated HTML, JSX, TSX, SVG or Markdown artifacts locally on a Mac without opening a browser or uploading files
  - You need responsive viewport checks or a local library of saved artifacts for demos and internal tools
avoid_when:
  - You are not on macOS 15 or later — the app is Mac-only
  - You need a hosted artifact manager or team collaboration — Vesta is a local sandbox player, not a cloud service
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: product now ships as Vesta Player by Creative AI Studio (free macOS 15+ app); official page and App Store listing verified. Runs .html/.jsx/.tsx/.svg/.md artifacts locally in a sandbox. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: Free, focused macOS player for AI-generated artifacts; useful locally, but narrow, closed-source and tied to macOS 15+
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a structured-output tool
---

## Overview

Vesta Player (launched as Claude Artifact Player) is a free macOS app from Creative AI Studio that opens `.html`, `.jsx`, `.tsx`, `.svg` and `.md` files — the formats Claude Artifacts and similar assistants produce — and runs them in a local sandbox. It watches a folder, builds a library of discovered artifacts, previews them at desktop, tablet and phone sizes, and renders JSX/TSX inside a sandboxed WebView without sending files off the machine. The product requires macOS 15.0 or later and moved from the Claude-specific name to Vesta Player after its June 2026 launch.

## Why It's in the Arsenal

The job is small but real: an artifact produced in a chat window is a file, and checking it usually means opening a browser tab or uploading it to a hosted sandbox. Vesta closes that loop locally on a Mac with no account and no cloud upload, which matters for offline demos, client work and internal prototypes. It is a niche single-purpose player rather than an app platform, so it belongs beside the prototyping tools that generate UI rather than replacing them.

## Key Features

- Runs `.html`, `.jsx`, `.tsx`, `.svg` and `.md` files locally in a sandboxed WebView
- Folder watching that builds an organized artifact library with recents and favourites
- Responsive previews at desktop, tablet and phone viewports
- Hot reload when files are edited outside the app
- Free with no account; all rendering happens on the Mac

## Architecture / How It Works

The app is a native macOS shell around a sandboxed WebView. A file watcher notices HTML, JSX, TSX, SVG and Markdown files in a chosen folder, transpiles JSX/TSX locally and loads the result into the sandbox for playback. There is no server component and no document upload; rendering stays on-device, which is also why the product is Mac-only and not self-hostable as a server.

## Getting Started

Download Vesta Player free from the Mac App Store or the Creative AI Studio product page. macOS 15.0 or later is required.

```text
https://creative-ai.studio/vesta
https://apps.apple.com/us/app/vesta-player/id6775611640
```

## Use Cases

1. **Offline artifact playback**: open or drag a Claude-generated HTML or JSX artifact and run it without a browser tab, network connection or cloud upload.
2. **Responsive QA**: switch between phone, tablet and desktop viewports to catch layout problems before sharing a prototype.
3. **Demo library**: keep a folder of artifacts watched so a demo or review session can open them from one library view.
4. **Client-safe previews**: inspect generated prototypes locally when files should not leave the machine.

## Strengths

- Local-first and free: no account, no cloud upload and no per-seat pricing.
- The format coverage is practical for AI-generated artifacts — HTML, JSX, TSX, SVG and Markdown in one player.
- Folder watching and viewport previews remove the manual open-copy-refresh loop from artifact review.
- Low setup cost: install from the Mac App Store and point it at a folder.

## Limitations / When NOT to Use

- Mac-only and requires macOS 15.0 or later, so Windows and Linux teams cannot use it.
- Closed source and single-purpose; it does not host apps, manage teams or replace a real deployment target.
- Sandboxed playback cannot validate a full application's network, storage or backend behaviour.
- The product was renamed after launch, so older links and listings still use the Claude Artifact Player name.

## Integration Patterns

Use Vesta at the end of a generation step: have Claude, Codex or another assistant write `.html`/`.jsx`/`.tsx` artifacts to a watched folder, then open them in Vesta for inspection. For deeper debugging, pair it with the browser tooling in `chrome-devtools-mcp`, since Vesta is a player rather than an inspector. It exposes no API or plugin surface, so any handoff to a production host or team demo is manual.

## Resources

- [Vesta Player — Creative AI Studio](https://creative-ai.studio/vesta)
- [Vesta Player — Mac App Store](https://apps.apple.com/us/app/vesta-player/id6775611640)
- [Original launch — Product Hunt](https://www.producthunt.com/products/claude-artifact-player/launches/claude-artifact-player)

## Buzz & Reception

Launched on Product Hunt in June 2026 as Claude Artifact Player and featured in Techpresso; now distributed on the Mac App Store as Vesta Player, free from Creative AI Studio.

---

_Last reviewed: 2026-12-27 by @maintainer; verified via the official product page and App Store listing._
