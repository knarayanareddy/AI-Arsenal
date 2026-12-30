---
id: miniskydive
name: MiniSkydive
version_tracked: "v0.2.1-windows-preview"
artifact_type: platform
category: agents
subcategory: autonomous
description: "Open-source real-time desktop agent that streams voice and screen frames, interrupts running actions and ships a live GUI benchmark"
github_url: "https://github.com/MiG-NJU/MiniSkydive"
license: Apache-2.0
primary_language: Python
org_or_maintainer: "MiG-NJU"
tags: [agents, multimodal, voice, tool-use, local, memory]
maturity: alpha
cost_model: open-source
github_stars: 1609
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://miniskydive.github.io"
demo_url: null
paper_url: "https://arxiv.org/abs/2612.35593"
paper_id: null
phase: agent-system
domain: [multimodal, audio, general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, research-origin, community-driven, experimental]
ecosystem_role:
  - "Research-oriented real-time desktop agent that acts on streaming speech and screen changes, with an open Skydive-style benchmark for live interaction"
best_for:
  - "You want a voice-driven desktop agent that can act while speech and screen frames are still streaming, rather than waiting for a complete turn."
  - "You need a reproducible real-time desktop benchmark for testing streaming perception, memory and interruption behaviour."
avoid_if:
  - "You need production-stable cross-platform automation; macOS is the complete native target and Windows, Linux and Android are previews."
  - "You cannot send screen frames, audio or shell commands to a hosted vision model, or need strict app-level permission isolation."
alternatives: [freefall, open-codex-computer-use, ui-tars-desktop]
integrates_with: []
upstream_dependencies: []
downstream_consumers: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched repo/README and GitHub/ungh metadata on 2026-12-28: created 2026-12-16; 1,609 stars; pushed 2026-12-28; Apache-2.0; Python; v0.2.0 released 2026-12-21 and Windows preview 2026-12-24; README links arXiv:2612.35593. No app or benchmark run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

MiniSkydive is an open-source desktop agent and research project from MiG-NJU that explores continuous, voice-driven computer use. It listens while the user speaks, watches screen changes, begins actions before a sentence is finished and stops when interrupted. Alongside the app, the team publishes Skydive-Arena, a controlled benchmark of 13 live desktop tasks, and an arXiv paper covering its method and results.

## Why it's in the Arsenal

Most computer-use demos treat interaction as a sequence of completed turns: the user finishes speaking, the model plans, then actions execute. MiniSkydive makes streaming part of the agent loop, including proactive action while speech is still arriving and rolling screen memory across apps. The accompanying Skydive-Arena benchmark also fills a gap between static desktop benchmarks and conversational benchmarks that omit GUI control. The repository was created on 2026-12-16, reached 1,609 stars by 2026-12-28, and published v0.2.0 on 2026-12-21.

## Architecture

The native macOS application combines a floating bar, continuous audio capture, screen recording and a model client that can speak to an OpenAI-compatible vision LLM, an OpenAI Realtime API endpoint or a Gemini Live endpoint. It ships a local `SenseVoice-Small int8` ASR model so speech recognition works out of the box, while a cloud or local vision-capable model handles screen understanding. The documented loop has a fast mode for immediate GUI actions and spoken replies, and a planning mode that verifies whether a task succeeded, recalls past screen states and can run shell tools while new frames continue recording in the background. "Computer memory" indexes accessible screen history across browsers, files, docs, chats, terminals and IDEs by time range rather than by app silo. The repository also includes an MCP/Skill plugin and a web-editable `skydive-arena/` harness: 13 tasks across dynamic vision, audio-visual coordination, real-time collaboration, long-horizon memory and comprehensive challenges, driven by a non-blocking world clock and scored programmatically out of 1,000 points.

## Ecosystem Position

MiniSkydive overlaps with [Freefall](./freefall.md), [UI-TARS Desktop](./ui-tars-desktop.md) and [Open Codex Computer Use](./open-codex-computer-use.md) in the desktop-agent space, but it is the most research-facing of the group: it ships a paper, a named benchmark and a reproducible offline arena. Freefall targets voice control with broad model choice; UI-TARS Desktop is a cross-platform GUI agent platform; MiniSkydive emphasises streaming latency, interruption, screen memory and an evaluation harness for those behaviours. It is an open exploration of the Skydive interaction style rather than a client for a single vendor endpoint.

## Getting Started

Prebuilt builds cover macOS (Apple silicon and Intel), Windows x64 preview, Linux x86_64 preview and an Android APK. To build from source on macOS 14+ with Xcode Command Line Tools and Python 3.11+:

```bash
git clone https://github.com/MiG-NJU/MiniSkydive.git
cd MiniSkydive
./install.sh
cp .env.example .env.local   # set API base URL, model and token
./start_app.sh
```

On first launch, grant Microphone, Accessibility and Screen Recording permissions. Configure the model under **Settings → API & Model**; a local ASR model runs without a separate speech service. The benchmark can be opened offline from `skydive-arena/index.html?lang=en` or tried online through the Hugging Face Space.

## Key Use Cases

1. **Interruptible voice tasks**: speak a sequence of desktop actions, correct the agent mid-sentence or ask it to stop, and keep the current task state rather than replaying the request.
2. **Streaming-agent research**: compare fast-action and deep-planning modes on live screen input, using Skydive-Arena's tasks and JSON score export.
3. **Temporal screen recall**: search what was on screen in a browser, editor or chat earlier in a session and feed that context into a follow-up action.
4. **Agent integration experiments**: expose MiniSkydive's computer-use capability through its bundled MCP plugin or skill file for a compatible coding agent.

## Strengths

- Treats speech, screen frames and interruption as continuous streams rather than isolated turns.
- Ships a local ASR model and supports multiple vision backends, including HTTP vision LLMs, OpenAI Realtime and Gemini Live.
- Includes a named 13-task benchmark, an offline arena and an online Space, making claims testable.
- Indexes screen history across applications by time range, which helps with long-horizon tasks and post-action verification.
- Provides a packaged macOS app plus source setup and an MCP/Skill plugin.

## Limitations

macOS is the only complete native experience; Windows, Linux and Android are preview releases, and the Windows build is explicitly labelled a preview. MiniSkydive sends screen frames, prompts and optional audio to a configured vision or realtime model, and the shell-tool path expands the blast radius beyond GUI clicks; users should start on a test machine. The app is an early research release with frequent fixes, and its benchmark and quantitative claims come from the project's own paper and README rather than independent replication. Skydive-Arena's synthetic audio and deterministic tasks may not match production app noise, permissions or network variability. I verified the repository, README and metadata; I did not install the app or run the benchmark.

## Relation to the Arsenal

MiniSkydive joins [Freefall](./freefall.md), [UI-TARS Desktop](./ui-tars-desktop.md) and [Open Codex Computer Use](./open-codex-computer-use.md) as a computer-use project, with a stronger evaluation component than most peers. It also relates to benchmark and paper entries in the catalog because Skydive-Arena is part of the repository, and to local-model projects through its on-device ASR. Teams comparing desktop agents should read MiniSkydive next to Skyfall's local-first guard model and Dardo's plan-reuse approach.

## Resources

- [GitHub repository](https://github.com/MiG-NJU/MiniSkydive)
- [Project homepage](https://miniskydive.github.io)
- [arXiv paper](https://arxiv.org/abs/2612.35593)
- [Skydive-Arena benchmark on Hugging Face](https://huggingface.co/spaces/lxysl/skydive-arena)
- [Releases](https://github.com/MiG-NJU/MiniSkydive/releases)
