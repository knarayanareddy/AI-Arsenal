---
id: dardo
name: Dardo
version_tracked: "v0.5.3"
artifact_type: tool
category: agents
subcategory: autonomous
description: "Rust voice-control agent for macOS that drives apps through Claude Code or ChatGPT plans while keeping speech on the device"
github_url: "https://github.com/manurueda/dardo"
license: MIT
primary_language: Rust
org_or_maintainer: "manurueda"
tags: [agents, voice, tool-use, local, security]
maturity: beta
cost_model: open-source
github_stars: 214
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://github.com/manurueda/dardo/blob/main/docs/REFERENCE.md"
demo_url: "https://heydardo.com"
paper_url: null
paper_id: null
phase: agent-system
domain: [multimodal, general-purpose]
relation_to_stack: [deploy-as-is]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Rust macOS voice agent that borrows an existing Claude or ChatGPT plan to control the desktop and keeps audio local"
best_for:
  - "You want hands-free control of macOS apps and already pay for a Claude Pro-or-higher plan, so per-task usage counts against that plan."
  - "You need voice audio processed on-device and escalation for payments or bulk messages before actions run."
avoid_if:
  - "You need a typed chat interface or cross-platform parity; Dardo is voice-first on macOS and Windows and Linux are terminal previews."
  - "You need unattended automation or zero model cost; it can make mistakes with your mouse and requires a paid plan for the full experience."
alternatives: [freefall, open-codex-computer-use]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched repo/README and ungh metadata on 2026-12-28: created 2026-12-22; 214 stars; pushed 2026-12-28; MIT; Rust; v0.5.3 released 2026-12-27; Show HN 97 points on 2026-12-22. README reports 27/30 spoken tasks and 42/42 small orders in its own tests. No run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Dardo is a voice-first computer-use agent for macOS written in Rust. It listens for spoken requests, looks at the screen, and controls the mouse and keyboard through the user's existing Claude Code or ChatGPT plan, or another configured model. Speech recognition runs locally, and the app adds a safety layer that announces unmentioned actions, pauses for payments or group messages, and stops when the user touches the keyboard or mouse.

## Why it's in the Arsenal

Dardo is a focused alternative to hosted computer-use assistants that meter listening time or require a separate subscription. It reuses the model access a developer already has, keeps the audio pipeline on the Mac and makes the confirmation policy legible in the interface. It also shows how a small Rust desktop agent can combine local speech, screen understanding and explicit safety gates without becoming a full personal-agent platform. The repository was created on 2026-12-22, earned 97 Hacker News points the same day and released v0.5.3 on 2026-12-27.

## Architecture

Dardo is a native Rust application for Apple silicon Macs. The README describes a local speech model of about 481 MB, with voice audio staying on the device; the transcript and screenshots of the active screen go to the configured model through the user's Claude Code login or another provider. In password, card and verification fields, the app blacks out the region before capture and does not read it. Execution runs through a safety policy: actions the user did not mention are announced with a three-second cancel window, payments wait for an explicit yes, messages to three or more people are confirmed unless each recipient was named, and moving the mouse or keyboard stops the run unless it works behind windows. Switches let the user separately allow sending messages, paying or typing passwords, and the app reports at the end whether the screen shows the action succeeded. It also has a menu-bar panel with recent requests, token usage and a mute switch, and can be stopped by pressing Esc twice in under 50 milliseconds according to the README.

## Ecosystem Position

Dardo sits in the same computer-use cluster as [Freefall](./freefall.md), [Skyfall](./skyfall.md) and [Open Codex Computer Use](./open-codex-computer-use.md), and its README compares it with OpenAI Skydive, Freefall, Opensky, DeskDive and Glide. Freefall is a broader voice-and-screen agent with more model choices and an MIT licence; Dardo's distinction is its Rust implementation, reuse of an existing Claude or ChatGPT plan and local audio path. Skyfall pushes everything, including planning, onto the Mac, while Dardo keeps only speech local and uses a hosted or user-supplied reasoning model. That makes Dardo a lighter, Mac-only option rather than a general cross-platform computer-use framework.

## Getting Started

On Apple silicon with macOS 14 or later, download the release zip, drag Dardo to Applications and grant microphone, accessibility and screen-recording permissions:

```text
1. Download Dardo-for-Mac.zip from the latest GitHub release and drag it to Applications.
2. Click Allow for microphone, accessibility and screen access when macOS asks.
3. Wait for the 481 MB speech model, then say "open Notes".
4. Press Esc twice to stop any action.
```

If something is missing, run:

```bash
/Applications/Dardo.app/Contents/MacOS/Dardo doctor
```

Windows and Linux previews start from a terminal and are documented in `docs/preview.md`; the README says they are typing-first rather than voice-first.

## Key Use Cases

1. **Hands-free Mac control on an existing plan**: open apps, draft messages and move between windows while the per-request model usage counts against a Claude or ChatGPT subscription rather than separate speech credits.
2. **Voice work with local audio**: keep speech recognition on the Mac while sending only the transcript and needed screen images to the chosen reasoning model.
3. **Reviewed spending and messaging**: let the agent prepare a payment or a group message, then hold the final step until the user explicitly confirms.
4. **Compare computer-use safety rules**: study the app's announcements, three-second cancellation, blocked fields and per-action switches as a practical policy design for desktop agents.

## Strengths

- Uses the model plan a developer already has instead of adding a separate computer-use subscription.
- Keeps speech recognition local and blacks out password, card and code fields before screenshots leave the Mac.
- Has explicit safeguards for payments, group messages and unmentioned actions, plus an immediate Esc stop and mouse/keyboard takeover.
- Is a compact Rust application with a diagnostics command and a detailed public reference for privacy and safety behaviour.
- Documents its own limitations and benchmark comparisons instead of hiding them behind a landing page.

## Limitations

Dardo is a small, young Mac-first project: the repository had 214 stars at review time, and the README reports that its own test got 27 of 30 spoken tasks right and that it makes mistakes with the user's mouse. The full experience needs a paid Claude plan, and usage counts toward that plan's limits; the README also says the app is voice-only on macOS, with typed input on the Windows and Linux previews instead. Its benchmark comparisons with Skydive, Freefall, Opensky, DeskDive and Glide are author-run and were not independently reproduced. Screen content can prompt-inject a computer-use agent, and Dardo warns users not to leave it alone with anything they would not want done; its safety switches reduce risk but do not make the agent a sandbox. I verified the repository, README and release metadata without installing or running the app.

## Relation to the Arsenal

Dardo is a Mac-focused peer of [Freefall](./freefall.md), [Skyfall](./skyfall.md) and [Open Codex Computer Use](./open-codex-computer-use.md) in the computer-use group. Skyfall is the on-device planning option, Freefall is the broader voice-agent alternative, and Dardo is the option that leans on an existing Claude or ChatGPT plan with local speech. Teams evaluating desktop control should compare Dardo's explicit confirmation model with browser-focused agents such as [Agent Browser](./agent-browser.md), since browser automation can use DOM-level controls while Dardo works through the native desktop.

## Resources

- [GitHub repository](https://github.com/manurueda/dardo)
- [Dardo website](https://heydardo.com)
- [Reference documentation](https://github.com/manurueda/dardo/blob/main/docs/REFERENCE.md)
- [Security policy](https://github.com/manurueda/dardo/blob/main/SECURITY.md)
- [Releases](https://github.com/manurueda/dardo/releases)
