---
id: skyfall
name: Skyfall
version_tracked: "v0.4.0"
artifact_type: platform
category: agents
subcategory: autonomous
description: "Local-first macOS computer-use agent that reads the screen with on-device Gemma models and asks before acting"
github_url: "https://github.com/PycKamil/skyfall"
license: MIT
primary_language: Other
org_or_maintainer: "PycKamil"
tags: [agents, tool-use, local, multimodal, security, experimental]
maturity: alpha
cost_model: open-source
github_stars: 3258
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://skyfallmac.github.io/"
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [multimodal, general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, community-driven, experimental]
ecosystem_role:
  - "On-device macOS computer-use agent and MCP server that turns accessibility-tree reads into permission-gated click, type and scroll actions"
best_for:
  - "You want an agent to operate macOS apps without sending screen frames, prompts or transcripts to a hosted model."
  - "You need to expose a narrow, approval-gated computer-use tool set to Claude Code, Codex or Cursor through MCP."
avoid_if:
  - "You work on Intel Macs or macOS versions before 27; Skyfall requires Apple silicon and the Core AI/LiteRT-LM runtime."
  - "You need unattended automation without per-app approvals or risky-action confirmation, or require a stable API rather than alpha nightly dependencies."
alternatives: [freefall, open-codex-computer-use, ui-tars-desktop]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched repo/README and ungh metadata on 2026-12-28: created 2026-12-19; 3,258 stars; pushed 2026-12-28; MIT; Swift; v0.4.0 released 2026-12-25. README documents alpha status, local Gemma/LiteRT-LM and MCP tools. No app run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Skyfall is a menu-bar computer-use agent for Apple silicon Macs. A request is planned on the machine with LiteRT-LM and Gemma 4 E2B, screen state is read through the macOS accessibility tree with optional vision grounding, and every action is presented as a reviewable step. It can also act as a local MCP server so coding agents can ask it to inspect a window or work inside an app without giving those agents direct control of the mouse and keyboard.

## Why it's in the Arsenal

Most computer-use stacks send screenshots and action traces to a hosted model, which limits use on confidential work and makes offline operation impossible. Skyfall explores a different point in the design space: local inference, a bounded accessibility-tree tool set and explicit human approval at app and action boundaries. It matters for privacy-sensitive desktop automation and as a reference for how to put a guardrail between an MCP client and real UI actions.

## Architecture

Skyfall is split into a Swift app, a command-line tool and an MCP bridge. The app hosts the menu-bar panels, settings and onboarding flow; the CLI exposes `ax-dump`, `act`, `bench` and MCP entry points. For a task, a decision cascade first applies deterministic rules, then uses the local Gemma model to classify or choose an element, and falls back to vision grounding when the accessibility tree does not expose a control. After each action it waits for the screen to settle and rereads state, up to a 20-action limit. MCP requests arrive through a private local socket rather than a network listener, and tools such as `look`, `click`, `type`, `scroll`, `press`, `drag`, `open`, `screenshot` and `stop` act on specific control identifiers. App allowlists, risky-action confirmations, a second local model opinion, per-agent limits and blocked terminal/system/password apps form the guard layer.

## Ecosystem Position

Skyfall competes with [Freefall](./freefall.md), [Open Codex Computer Use](./open-codex-computer-use.md) and [UI-TARS Desktop](./ui-tars-desktop.md), but its boundary is narrower: macOS only, on-device inference and a review-first interaction model. Freefall targets voice-driven computer use with a choice of models, while UI-TARS Desktop is a broader cross-platform GUI agent; Skyfall instead treats the Mac's accessibility tree as the primary interface and keeps hosted inference out of the loop. It complements a coding agent through MCP rather than replacing that agent's planning or coding loop.

## Getting Started

Release builds are distributed through [skyfallmac.github.io](https://skyfallmac.github.io/) and GitHub releases. Building requires an Apple silicon Mac on macOS 27 or later, a Swift 6.4+ toolchain and Accessibility plus Screen Recording permissions for the terminal:

```bash
cd swift
swift build -c release
swift test
../scripts/build_app.sh --release
open build/Skyfall.app
```

To connect Claude Code as an MCP client, enable **Settings › Agents** in the app and run:

```bash
claude mcp add --scope user skyfall -- '/Applications/Skyfall.app/Contents/MacOS/Skyfall' --mcp
```

The first launch downloads the Gemma 4 E2B Core AI model and an optional Parakeet voice model; download URLs and hashes are pinned in `config/models.lock`.

## Key Use Cases

1. **Operate a private desktop**: read a Mail or Safari window and perform a small sequence of clicks and text entry while keeping frames and prompts on the Mac.
2. **Give a coding agent limited UI access**: expose `look`, `type` and `click` to Claude Code or Cursor when a task needs a native app, with each app and risky step gated by the user.
3. **Try an on-device agent workflow**: prototype local planning and screen understanding with Gemma and Core AI on an Apple silicon machine, then measure results with the included benchmark commands.
4. **Study agent permission design**: use the app-allowlist, second-opinion and blocked-app rules as a concrete reference for supervising computer-use tools.

## Strengths

- Keeps inference, screen frames and action logs on the Mac by rejecting hosted model calls and non-loopback endpoints.
- Uses accessibility-tree control identifiers instead of blind coordinate clicks, so actions target the control the user reviewed.
- Exposes the same capability through MCP while keeping risky actions tied to physical user confirmation.
- Includes a local benchmark harness for tasks, pointing and the second-opinion classifier, which makes safety tradeoffs measurable.
- Ships a macOS onboarding flow with pinned model hashes, checksum verification and explicit permission steps.

## Limitations

Skyfall is alpha software built on nightly LiteRT-LM and Core AI builds, so model behavior and APIs can change between releases. It requires Apple silicon and macOS 27 or newer, which excludes Intel Macs and most current fleets, and the 3.2 GB Gemma model plus optional speech model raises disk and memory needs. The guard is explicitly not a sandbox: apps that do not expose controls to Accessibility cannot be reached by identifier, an agent can use another name to avoid per-agent limits, and the README reports that the local second-opinion model asked about 17 of 20 risky and 2 of 20 harmless synthetic steps. Screen text can still mislead the planner, and agents' reads leave the Mac through whatever model the connected agent uses.

## Relation to the Arsenal

Skyfall is the privacy-first option beside [Freefall](./freefall.md) and [UI-TARS Desktop](./ui-tars-desktop.md) in the computer-use group. It also pairs with coding agents such as [T3 Code](./t3-code.md) through MCP: the coding agent plans the work, while Skyfall handles OS-level actions under its own permission model. For teams building local-first agents, compare its accessibility-tree approach with the screenshot-driven pipelines used by browser agents such as [Agent Browser](./agent-browser.md).

## Resources

- [GitHub repository](https://github.com/PycKamil/skyfall)
- [Skyfall website and releases](https://skyfallmac.github.io/)
- [README](https://github.com/PycKamil/skyfall/blob/main/README.md)
- [Model lock file](https://github.com/PycKamil/skyfall/blob/main/config/models.lock)
- [Releases](https://github.com/PycKamil/skyfall/releases)
