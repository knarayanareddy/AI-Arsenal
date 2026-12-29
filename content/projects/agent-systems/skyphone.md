---
id: skyphone
name: Skyphone
version_tracked: "v0.3.4"
artifact_type: tool
category: agents
subcategory: autonomous
description: "Rust CLI and standalone Android app that controls a phone by voice through ChatGPT Skydive and exposes device tools over MCP"
github_url: "https://github.com/qybaihe/skyphone"
license: MIT
primary_language: Rust
org_or_maintainer: "qybaihe"
tags: [agents, voice, tool-use, mcp, experimental]
maturity: alpha
cost_model: open-source
github_stars: 1324
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://skyphone.dev"
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [general-purpose, multimodal]
relation_to_stack: [deploy-as-is]
health_signals: [actively-maintained, community-driven, experimental]
ecosystem_role:
  - "Rust phone-control bridge that streams Android screen and audio to ChatGPT Skydive for low-latency voice control and exposes local device tools over MCP"
best_for:
  - "You want to control an Android phone or emulator by voice or text with a single Rust CLI and no desktop mirroring stack."
  - "You need local MCP device tools such as screenshot, tap, swipe and launch_app without signing in to Skydive."
avoid_if:
  - "You need a permission-gated mobile agent; live mode has no confirmation prompts or app allowlists, and MCP control needs ADB access."
  - "You do not have a paid ChatGPT plan for live Skydive control, or your target is a physical iPhone; iOS Simulator support is only an optional build feature."
alternatives: [mobileagent, mobilerun]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched repo/README and GitHub/ungh metadata on 2026-12-28: created 2026-12-20; 1,324 stars; pushed 2026-12-28; MIT; Rust; v0.3.4 released 2026-12-28; README notes Trendshift #18 on 2026-12-22. No device or Skydive run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Skyphone is a Rust command-line tool and Android app for controlling a phone through ChatGPT's Skydive computer-use product. On a computer it bridges an Android device or emulator to Skydive over WebRTC, streams voice and screen media with low overhead, and offers a local MCP server for device actions. On Android 11+ the standalone APK can run without a computer, USB or ADB, signing in through the phone browser and sending screen and audio directly to the cloud session.

## Why it's in the Arsenal

Phone control is usually split between ADB scripts, a screen-mirroring stack and a separate agent loop. Skyphone compresses that into a Rust bridge with low-level media handling, an MCP tool surface and a one-sentence agent setup path. It is useful both as a practical way to give a coding agent phone eyes and hands and as a detailed reference for low-latency Android streaming and coordinate mapping. The repository was created on 2026-12-20, reached 1,324 stars by 2026-12-28 and released v0.3.4 the same day.

## Architecture

Skyphone's Rust core adapts devices through scrcpy for Android, emulator presets and an optional iOS Simulator path. Video already encoded by the phone's MediaCodec is packetised from H.264/H.265 Annex-B into RTP with keyframe recovery rather than being decoded and re-encoded on the host. Microphone PCM and optional phone audio are mixed into Opus RTP, while text and UIAutomator XML provide alternate input. A WebRTC peer talks to the Skydive `/realtime/sd` endpoint and receives `computer.commands`. An atomic `GeometrySnapshot` binds wire dimensions, encoded video dimensions, rotation epoch and physical pixels so taps stay accurate across rotation and foldable-display changes; a 32-byte multi-pointer scrcpy control channel carries the resulting input. Multi-device sessions use a per-device random scid, dynamic ADB forwarding and a session registry. The local MCP server exposes `list_devices`, `screenshot`, `tap`, `swipe`, `tap_text`, `launch_app`, `list_notifications`, `nav`, `start_session`, `send_instruction` and `stop_session`; device tools that do not need Skydive sign-in work over ADB alone.

## Ecosystem Position

Skyphone competes with mobile-agent projects such as [Mobile-Agent](./mobileagent.md) and [MobileRun](./mobilerun.md), but it does not provide its own planner; it connects a phone to ChatGPT Skydive and exposes local MCP tools. Compared with a full device-cloud platform, it runs on a local emulator or phone via ADB and adds an optional standalone Android app. The tradeoff is dependency on a third-party product endpoint and a paid ChatGPT plan for live control, which is not an official OpenAI API contract and can change.

## Getting Started

Install a release or build the Rust 1.85+ CLI from source:

```bash
# macOS dependencies and build
brew install opus pkg-config android-platform-tools
git clone https://github.com/qybaihe/skyphone.git
cd skyphone
cargo install --path .

skyphone login          # or: skyphone login --import-codex
skyphone run --once --max-duration 60 --text "Open Settings and check battery usage"
```

For an interactive voice session, run `skyphone up --voice`; `--mic phone` uses an Android 11+ phone microphone and `--speed ultrafast` selects the lowest-latency tier. To wire the phone into an agent, run `skyphone skill install`, `skyphone mcp install --agent codex` (or `claude`/`cursor`) and `skyphone doctor --json`.

## Key Use Cases

1. **Voice-control a spare Android phone**: open apps, navigate settings and run short tasks through ChatGPT Skydive while the phone stays connected over ADB or runs the standalone APK.
2. **Give a coding agent phone tools**: register Skyphone's MCP server so an agent can list devices, take screenshots, tap text, launch apps and read notifications without starting a live voice session.
3. **Test mobile automation on emulators**: use the MuMu, LDPlayer, Nox or BlueStacks presets and bounded `run --once` commands for repeatable checks.
4. **Inspect mobile media pipelines**: study the zero-transcode RTP path and geometry snapshot as a reference for building low-latency device bridges.

## Strengths

- Keeps video encoding on the phone and packets RTP on the host, avoiding a decode/re-encode loop in the critical path.
- Binds model coordinates to physical pixels through a geometry snapshot, covering rotation and foldable display changes.
- Supports wired, wireless ADB and emulator connections, with reconnect policies and multi-device session isolation.
- Ships a standalone Android 11+ app that needs no computer or ADB, plus a desktop CLI and MCP server.
- Provides `skyphone doctor --json` with executable fixes and a dry-run check that verifies video and audio without signing in.

## Limitations

Live control is a third-party client of ChatGPT's Skydive product endpoint, not OpenAI's public Realtime API; the README says project testing requires an active paid ChatGPT subscription and warns that backend permissions or protocol changes may break access. Live sessions send phone screen frames and optional audio to ChatGPT, and the README states there are no confirmation prompts, app allowlists or rate limits, so a user must restrict it to owned or authorized devices and ideally an emulator or spare phone. The CLI needs ADB and system libraries, credentials are stored in `~/.skyphone/auth.json` and importing Codex login creates a separate copy, and standalone Android reconnect may lose previous conversation context. The project is days old with rapid 0.3.x releases; I verified the README and metadata without connecting a device or starting a paid session.

## Relation to the Arsenal

Skyphone is a voice-first counterpart to [DroidPod](./droidpod.md): DroidPod turns a phone into an OAuth-protected remote MCP server, while Skyphone streams the phone to Skydive and also exposes local MCP device tools. It sits beside [Mobile-Agent](./mobileagent.md) and [MobileRun](./mobilerun.md) as a device bridge rather than a planner, and connects to the broader computer-use cluster around [Freefall](./freefall.md) by bringing the same voice-control style to Android.

## Resources

- [GitHub repository](https://github.com/qybaihe/skyphone)
- [Skyphone website](https://skyphone.dev)
- [README](https://github.com/qybaihe/skyphone/blob/main/README.md)
- [Releases](https://github.com/qybaihe/skyphone/releases)
- [Security policy](https://github.com/qybaihe/skyphone/blob/main/SECURITY.md)
- [Discussions](https://github.com/qybaihe/skyphone/discussions)
