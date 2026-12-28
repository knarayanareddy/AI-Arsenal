---
id: agent-desktop
name: Agent Desktop
version_tracked: null
artifact_type: tool
category: agents
subcategory: tools
description: Computer-use CLI and C library that exposes desktop-app accessibility trees to AI agents without screenshot matching
github_url: https://github.com/vercel-labs/agent-desktop
license: Apache-2.0
primary_language: Rust
org_or_maintainer: Vercel Labs
tags:
  - agents
  - tool-use
  - local
  - mcp
maturity: beta
cost_model: open-source
github_stars: 29680
github_stars_last_30d: 106
trending_score: 38
last_commit: "2026-12-23"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Accessibility-tree computer-use layer that lets an agent see and operate desktop apps through JSON element refs
best_for:
  - You need to automate a native desktop application and want structured accessibility-tree elements rather than pixel coordinates
  - You are building an agent loop that works consistently on macOS, Windows, and Linux and can read the UI after every action
  - You want a CLI or C library with no model embedded, so the planner stays in your own agent or MCP client
avoid_if:
  - The target application exposes no useful accessibility tree, such as a canvas game or a custom-drawn interface; screenshot or coordinate control is then required
  - You need the tool to make decisions for you; Agent Desktop has no model inside and only returns UI state and actions
  - Your environment cannot grant accessibility or automation permissions to a helper process
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - agent-browser
  - agent-s
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26. Official: GitHub repo, README and commits feed (29,574 stars; Apache-2.0; last commit 2026-12-20). Independent: AI Parabellum field test (https://aiparabellum.com/vercel-agent-desktop-claude-code-tested) found clicks work but saving needs the app in front. No hands-on test.'
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Agent Desktop is a computer-use CLI and C library from Vercel Labs that reads the accessibility tree of a desktop application and returns JSON with a reference for every actionable element. It aims to give an agent desktop control without screenshots or pixel matching: the calling agent clicks or types on a reference, then reads the UI again to verify the result. The README is explicit that the loop lives in the agent and that no model is embedded.

## Why it's in the Arsenal

- It provides a cross-platform structured view of native applications, filling the gap between browser-only agents and brittle screenshot automation.
- The accessibility-tree approach produces text and element handles that are easier to debug and cheaper in context than full-screen images.
- A CLI, MCP mode, and C library let teams integrate the same control layer into scripts, agents, or native host applications.

## Architecture

Platform helpers read the operating system's accessibility API, flatten the current app window into a JSON tree, and assign stable references to controls. The agent invokes a command against a reference to click, type, or query the UI, then takes a fresh snapshot. Native binaries cover x64 and ARM64 on macOS, Windows, and Linux, and the C library exposes the same primitives for embedding. Clipboard reads, screenshots, and debug artifacts can contain private desktop content, so output handling is part of the security boundary.

## Ecosystem Position

Agent Desktop overlaps Agent Browser and Agent S on computer use, but it targets native desktop applications through accessibility trees rather than browser snapshots or pixel-based GUI agents. Compared with Agent S, it deliberately excludes a planning model; compared with Agent Browser, it operates desktop apps instead of web pages. It is complementary to browser CLIs in a multi-tool agent and is not a replacement for application-specific APIs.

## Getting Started

Install with `npm install -g agent-desktop` (the package includes platform binaries), use Homebrew on macOS or Linux, or download a native archive from the releases page. Start with a snapshot command to inspect the accessibility tree, then add click and type commands from the agent loop. The README also documents MCP setup and an agent-skill install path.

## Key Use Cases

1. **Legacy desktop automation**: drive an internal app that has no API by reading its accessibility tree and acting on named controls.
2. **Agent skill for desktop workflows**: give a coding agent a CLI it can call to fill forms or inspect settings in a native app.
3. **Hybrid web-and-desktop tasks**: pair Agent Desktop with a browser tool when a workflow crosses a website and a desktop client.

## Strengths

- Structured JSON snapshots with element references are easier to audit than raw screenshots.
- Cross-platform native binaries plus CLI, MCP, and C library surfaces.
- Keeps the planner separate, so teams can use their own model, policy, and approval logic.

## Limitations

- Applications with poor accessibility support, custom-drawn canvases, or game-like rendering may expose few usable nodes, leaving Agent Desktop blind to parts of the UI.
- Snapshots can contain private desktop text or clipboard data; log redaction and access controls are required before feeding them to hosted models.
- Platform permission prompts and UI automation settings differ across macOS, Windows, and Linux, and the young project's command surface should be pinned and tested per target OS.

## Relation to the Arsenal

Agent Desktop sits in the agent-systems phase with the other computer-use tools. Use it beside Agent Browser for web tasks and Agent S or Freefall when a full planning loop or voice interface is needed. It is the accessibility-first option when a native application must be operated without screenshots.

## Resources

- [GitHub repository](https://github.com/vercel-labs/agent-desktop)
- [Releases and native archives](https://github.com/vercel-labs/agent-desktop/releases)
- [Agent Desktop documentation](https://github.com/vercel-labs/agent-desktop/tree/main/docs)
