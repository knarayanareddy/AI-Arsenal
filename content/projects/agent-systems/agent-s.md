---
id: agent-s
name: Agent S
version_tracked: null
artifact_type: framework
category: agents
subcategory: browser-agents
description: Open-source computer-use agent framework that operates desktop and web apps, with a private on-device model mode
github_url: https://github.com/simular-ai/Agent-S
license: Apache-2.0
primary_language: Python
org_or_maintainer: Simular
tags:
  - agents
  - tool-use
  - vision
  - planning
  - local
maturity: beta
cost_model: open-source
github_stars: 13366
github_stars_last_30d: 27
trending_score: 32
last_commit: "2026-12-26"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - vision
  - general-purpose
relation_to_stack:
  - build-on-top
  - deploy-as-is
health_signals:
  - actively-maintained
  - community-driven
  - research-origin
ecosystem_role:
  - Computer-use agent framework for desktop and web GUIs with pluggable models and an on-device sandbox option
best_for:
  - You need an open agent loop that clicks, types, and scrolls across macOS, Windows, or Linux applications rather than only calling APIs
  - You want to run the agent and a local model on the same Apple Silicon machine for privacy-sensitive desktop tasks
  - You are comparing computer-use agent designs and want a Python framework with published OSWorld-style evaluation history
avoid_if:
  - A deterministic accessibility-tree or browser MCP tool can finish the task without screenshots; pixel-level computer use is slower and more brittle
  - You need a support contract or stable long-term API; this is a research-derived project with frequent updates and a large surface of application-specific behavior
  - Your target environment has no GUI session or cannot grant screen and input permissions
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - browser-use
  - agent-desktop
  - freefall
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26. Official: GitHub README and commits feed (13,339 stars; Apache-2.0; last commit 2026-12-25). Independent: AI Agents List review (https://www.aiagentslist.io/agents/agent-s) notes the 72.6% OSWorld figure depends on Behavior Best-of-N, absent from the CLI. No hands-on run.'
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Agent S is a Python computer-use agent framework from Simular that operates desktop and web applications through screenshots and GUI actions. The README describes an open loop that can target macOS, Windows, and Linux, with a private on-device mode that runs both the agent and a local Ollama model on Apple Silicon. It publishes its OSWorld 2.0 and earlier Agent S3 results and presents itself as a research-grade framework rather than a managed product.

## Why it's in the Arsenal

- It is one of the few open computer-use frameworks with a documented public benchmark history and a downloadable desktop installer.
- The local sandbox option addresses the privacy problem of sending full-screen images to a hosted model while still allowing GUI control.
- Its Python code is a readable reference for planning, grounding, reflection, and action execution in a screenshot-driven agent.

## Architecture

The framework runs a perceive-plan-act loop: capture the current screen, ground the requested action to a visual element, execute mouse or keyboard input, then observe the resulting screen before the next step. Model providers are pluggable, and the private mode pairs the agent with a local Ollama model and a sandboxed target on macOS. Because actions go through ordinary GUI input, the operating system's accessibility, screen-recording, and input permissions are the real safety boundary; the README also documents versioned Agent S releases and citations.

## Ecosystem Position

Agent S overlaps Browser Use, Agent Browser, and Agent Desktop as a computer-use option, but it operates the whole desktop rather than only a browser or an accessibility-tree CLI. Compared with Freefall's voice-first loop, Agent S is oriented toward task benchmarks and repeatable screen action; it is not a replacement for API-based tools when a service already exposes a reliable structured interface. The local-mode path is its main distinction from hosted browser-agent services.

## Getting Started

Download the macOS or Windows installer from the README's releases, or install the Python framework from the repository for scripted runs. Choose a model provider, or select the on-device sandbox option on Apple Silicon with a local Ollama model, then give the agent a plain-language task. Start with a disposable account and a narrow app window before increasing the scope of actions.

## Key Use Cases

1. **Desktop task automation**: drive a legacy application that has no API by grounding clicks and typing in screenshots.
2. **Private on-device experiments**: run the agent and model locally on a Mac for material that should not leave the machine.
3. **Computer-use research**: reproduce or compare screenshot-action loops against OSWorld-style tasks and inspect the planner traces.

## Strengths

- Published benchmark history and an installable desktop path make the agent easier to compare than a demo script.
- Private on-device mode and pluggable models support privacy and cost tradeoffs.
- Python framework with a clear perceive-plan-act structure that can be extended for new environments.

## Limitations

- Screenshot-driven GUI control is brittle when layouts change, animations are slow, or text is small; success rates on a benchmark do not guarantee reliability in an arbitrary application.
- The project is research-derived and changes quickly, and README benchmark claims are self-reported rather than independently verified by the Arsenal.
- Giving an agent mouse and keyboard control over a real desktop creates a wide permission surface; isolate accounts, require confirmation for irreversible actions, and keep the host patched.

## Relation to the Arsenal

Agent S sits in the agent-systems phase next to other computer-use and browser agents. Read it with Browser Use for web-specific loops, Agent Desktop for accessibility-tree control without screenshots, and Freefall for voice-driven desktop interaction. It is a candidate to wrap or compare against, not an automatic upgrade to any existing agent.

## Resources

- [GitHub repository](https://github.com/simular-ai/Agent-S)
- [Releases and installers](https://github.com/simular-ai/Agent-S/releases)
- [Simular](https://simular.ai/)
