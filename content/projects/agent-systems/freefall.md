---
id: freefall
name: Freefall
version_tracked: null
artifact_type: tool
category: agents
subcategory: browser-agents
description: Open-source voice and screen agent for desktop that streams audio and display context and can act through a fast decision model
github_url: https://github.com/walidboulanouar/freefall
license: MIT
primary_language: Python
org_or_maintainer: walidboulanouar
tags:
  - agents
  - voice
  - tool-use
  - local
  - streaming
maturity: beta
cost_model: open-source
github_stars: 46180
github_stars_last_30d: 2641
trending_score: 70
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - audio
  - vision
  - general-purpose
relation_to_stack:
  - deploy-as-is
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Desktop computer-use agent that fuses live voice and screen streams with a fast decision model and a larger planning model
best_for:
  - You want a hands-free desktop assistant that can see the screen and act while you are still speaking, on macOS with Windows and Linux preview builds
  - You need to run the agent against a local model or switch between OpenAI, Anthropic, Google Gemini, and OpenRouter providers per task
  - You are studying low-latency voice-plus-screen agent loops and want an inspectable Python implementation with an MCP entry point
avoid_if:
  - You need a mature cross-platform product with stable Windows and Linux behavior; those builds are explicitly previews and the macOS path is the primary target
  - You cannot grant screen capture, microphone, or input-control permissions to a desktop process
  - Your use case is text-only automation in a headless server with no display or audio stream; a browser or terminal agent is a better fit
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - agent-s
  - agent-desktop
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26. Official: README, commits feed and freefall.run (43,539 stars; MIT; last commit 2026-12-25). Independent: Hidden Logic Lab Linux test (https://www.hiddenlogiclab.com/reviews/freefall) found background-mode gaps, an unconfirmed send, and early Private frames showing another window. No hands-on desktop test.'
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Freefall is a local voice-and-screen agent for macOS, with Windows and Linux described as previews. It streams the display and microphone input, starts taking actions while the user is still speaking, and splits fast judgments from slower planning so a small decision model can keep latency down while a frontier model plans. It can call OpenAI, Anthropic, Google Gemini, OpenRouter, or a locally hosted model and exposes an MCP entry point for other agents.

## Why it's in the Arsenal

- It is a concrete open-source implementation of real-time multimodal computer use, combining audio, screen capture, and input actions in one loop.
- The two-model split is an explicit latency design choice: a fast local or cheap model decides quick actions while a larger model handles planning.
- Running against local models plus a local-first voice path gives teams a way to test sensitive desktop workflows without sending everything to a hosted API.

## Architecture

A Python runtime captures screen frames and voice audio, feeds them to a model router, and dispatches mouse or keyboard actions through an operating-system input layer. The README separates a fast decision path from the planning model and documents local speech-model installation through a whisper.cpp build; an MCP mode lets another agent ask Freefall to act on the desktop. Because the agent controls a live desktop session, the operating-system permission grants for screen recording, accessibility, and input monitoring are part of the runtime boundary.

## Ecosystem Position

Freefall overlaps computer-use agents such as Agent S and desktop-control CLIs such as Agent Desktop, but its distinguishing axis is bidirectional voice plus screen streaming rather than a scripted click loop. It is not an alternative to browser-only agents such as Agent Browser; those return accessibility trees to a text loop, whereas Freefall accepts spoken intent and watches pixels. Compared with hosted voice assistants, it lets users choose a local model and keep more of the processing on the machine.

## Getting Started

Install from the release page or clone the repository and install the Python package with the voice extra, then download a speech model from the app settings or CLI. Grant macOS screen and microphone permissions, choose a provider or local model, and start in text mode before enabling live voice. The README documents official download locations and warns about look-alike domains.

## Key Use Cases

1. **Hands-free desktop work**: speak a request while looking at the screen and let the agent click or type through the visible interface with quick confirmation.
2. **Local-model evaluation**: point the agent at a local model for sensitive desktop material and compare task success against a hosted provider.
3. **Agent-to-desktop bridge**: call Freefall through MCP when another agent needs a voice or screen operator on a macOS host.

## Strengths

- Real-time voice and screen input are first-class, with a documented fast-decision model split.
- Provider flexibility includes local models and multiple hosted vendors.
- Open MIT implementation with a macOS app, CLI, MCP mode, and benchmark-style latency notes in the README.

## Limitations

- The project is macOS-first; Windows and Linux are previews, and the README notes the security surface of downloading an app that controls the desktop.
- Voice and screen agents are hard to evaluate reproducibly: microphone quality, display state, and permission prompts vary by machine, so the README's latency and success claims need local verification.
- A desktop agent with input and screen permissions can read private data and trigger irreversible actions; use approval gates and a dedicated test account, and do not treat the fast decision model as a security control.

## Relation to the Arsenal

Freefall belongs in the agent-systems phase beside other computer-use agents and browser-automation CLIs. It is the voice-first counterpart to Agent Browser and Agent Desktop and a peer to Agent S; pick it when spoken interaction and screen streaming matter more than deterministic accessibility-tree automation.

## Resources

- [GitHub repository](https://github.com/walidboulanouar/freefall)
- [Freefall website](https://freefall.run)
- [Release downloads](https://github.com/walidboulanouar/freefall/releases)
