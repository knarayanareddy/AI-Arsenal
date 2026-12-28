---
id: mobilerun
name: MobileRun
version_tracked: null
artifact_type: framework
category: agents
subcategory: autonomous
description: Open-source mobile agent framework and MCP server that lets AI agents operate Android and iOS phones from plain-language goals
github_url: https://github.com/droidrun/mobilerun
license: MIT
primary_language: Python
org_or_maintainer: Droidrun
tags:
  - agents
  - tool-use
  - mcp
  - local
  - vision
maturity: beta
cost_model: open-source
github_stars: 10540
github_stars_last_30d: 49
trending_score: 34
last_commit: "2026-12-26"
docs_url: https://docs.mobilerun.ai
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
ecosystem_role:
  - Python framework and MCP server for phone-use agents across local Android and iOS devices and cloud phones
best_for:
  - You want an agent to operate an Android or iOS app from a plain-language goal for testing, data collection, or repetitive mobile workflows
  - You need an MCP server that lets a chat client control a phone, or a Python API that scripts taps step by step
  - You are evaluating cloud-phone execution versus a local device and want macros, recordings, and credential masking in the same tool
avoid_if:
  - Your workflow can run against a service API or a mobile emulator with deterministic automation; an LLM-driven phone agent is slower and less repeatable
  - You need an iOS path with no host Mac or device setup, or a production support contract; the project is young and phone integrations vary by platform
  - The task involves payments, account deletion, or other irreversible actions that should not be delegated without a human approval gate
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - agent-s
  - browser-use
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26. Official: repo, README, docs and commits feed (10,491 stars; MIT; last commit 2026-12-12). Independent: UseCarly explainer (https://www.usecarly.com/blog/droidrun) confirms Android/iOS control and the Droidrun to MobileRun rename. No device run performed.'
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

MobileRun is an open-source framework for giving an AI agent control of an Android or iOS phone. It offers a Python API, an MCP server for chat clients, local device connections, and cloud phones, with features such as recordings, macros, credential masking, and agent task execution. The README frames the target workloads as mobile app testing, sign-ups, and data collection where a plain-language goal replaces hand-written device scripts.

## Why it's in the Arsenal

- Mobile apps are a blind spot for most desktop and browser agents; MobileRun extends the computer-use pattern to phones.
- It offers several integration levels: scripted Python taps, an MCP server, and prebuilt agent runners, so teams can start small.
- Credential masking and recordings are useful operational features for auditing what an agent did on a device.

## Architecture

The Python package connects to a local phone through a device bridge or to a cloud-phone service, exposes UI state to a model or scripted policy, and executes touch, text, and navigation actions. The MCP server wraps those controls as tools for chat clients, while an optional agents package adds higher-level `mobilerun agent run` loops. Recordings and macros capture action sequences for replay, and credential masking filters sensitive text before it reaches a model. Platform support and bridge requirements differ between Android and iOS, so the device setup is part of the deployment.

## Ecosystem Position

MobileRun overlaps Agent S, Agent Browser, and Agent Desktop on computer use, but it is the mobile-specific option instead of a browser or desktop tool. Compared with generic GUI agents, it knows about phone device bridges, app lifecycle, and mobile input events. It is not a mobile test framework replacement such as Appium; it is a model-driven layer that can sit beside deterministic tests and should be paired with them for regression coverage.

## Getting Started

Install the core package with `pip install mobilerun`; add `pip install mobilerun-agents` for the agent runner. Connect a local phone or configure a cloud-phone provider, then try an MCP client or run `mobilerun agent run "goal"`. The docs link device setup, recordings, macros, and agent-task examples; begin with a test device and a reversible task.

## Key Use Cases

1. **Mobile app smoke testing**: ask an agent to walk a signup or checkout path on a test device and inspect the recording when it fails.
2. **Data collection from apps**: navigate a list-based app with a model-guided loop where no API exists.
3. **Chat-driven phone control**: expose an MCP server so a desktop assistant can tap through a phone app on request.

## Strengths

- Covers both local devices and cloud phones with a Python SDK and MCP interface.
- Recordings, macros, and credential masking support auditability and safer prompts.
- MIT-licensed, actively developed, with dedicated documentation for device setup.

## Limitations

- Model-driven phone control is non-deterministic and can misfire on slow networks, pop-ups, or app updates; pin test devices and keep deterministic checks around it.
- The iOS and Android bridges require different host and device setup, and cloud-phone features depend on a provider account and network latency.
- The project is young and its agent add-on is still evolving; do not assume a stable API or full parity across app frameworks, and review permission grants on any device with real accounts.

## Relation to the Arsenal

MobileRun belongs in the agent-systems phase with other computer-use frameworks. Compare it with Agent S and Agent Desktop for desktop and web coverage, and with browser-use for web-only loops. It is the right catalog entry when the target surface is an Android or iOS app rather than a browser or a native desktop window.

## Resources

- [GitHub repository](https://github.com/droidrun/mobilerun)
- [MobileRun documentation](https://docs.mobilerun.ai)
- [MCP and device setup notes](https://github.com/droidrun/mobilerun#mcp-server-for-android-and-ios)
