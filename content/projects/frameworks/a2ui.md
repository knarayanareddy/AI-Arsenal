---
id: a2ui
name: A2UI
version_tracked: null
artifact_type: framework
category: agents
subcategory: agent-frameworks
description: Open generative-UI protocol and renderers that let agents stream native interface layouts instead of text-only replies
github_url: https://github.com/a2ui-project/a2ui
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: A2UI Project
tags:
  - agents
  - streaming
  - structured-output
  - orchestration
  - tool-use
maturity: beta
cost_model: open-source
github_stars: 20568
github_stars_last_30d: 118
trending_score: 39
last_commit: "2026-12-28"
docs_url: https://a2ui.org
demo_url: https://a2ui-project.github.io/composer/
paper_url: null
paper_id: null
phase: framework
domain:
  - general-purpose
relation_to_stack:
  - build-on-top
  - deploy-as-is
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Protocol and SDK family for streaming declarative UI from agents into native web and mobile renderers
best_for:
  - You want an agent to answer with interactive widgets, forms, or cards that render natively in an existing React, Angular, Flutter, SwiftUI, or Compose application
  - You need a low-latency streaming UI protocol so a user sees progress while an agent is still composing the interface
  - You are building an agent client in TypeScript, Python, Dart, or Swift and want one UI schema across platforms
avoid_if:
  - A plain Markdown or text response meets the need; adding a UI protocol, renderer, and schema increases client complexity
  - You need a mature standard with broad third-party support; A2UI is a young specification and its protocol may still change
  - Your threat model cannot tolerate model-generated UI layouts; untrusted agents need strict component allowlists and validation before rendering
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub (20,450 stars, pushed 2026-12-24, Apache-2.0), README and a2ui.org. Independent: AIAgentInterviews protocol stack (https://aiagentinterviews.com/blog/agent-protocol-stack-late-2026-mcp-a2a-acp-ag-ui) confirms A2UI 1.0 stable since 2026-11-11. No renderer integration built."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

A2UI (Agent-to-User Interface) is an open framework for generative user interfaces. It defines a protocol for streaming dynamic UI layouts with low latency, native renderers for web and mobile frameworks, and agent SDKs in several languages, including TypeScript and Python. The project asks how an agent can communicate through natively rendered widgets and controls in addition to text, and ships a browser-based Composer for trying compositions.

## Why it's in the Arsenal

- It addresses an emerging part of agent UX: structured, interactive output rather than Markdown alone.
- The protocol is separated from renderers and agent SDKs, making it reusable across React, Angular, Lit, Flutter, SwiftUI, and Jetpack Compose clients.
- It is backed by an active open project with a public specification and live Composer demo, so engineers can inspect the wire format before adopting it.

## Architecture

An agent emits declarative layout data that conforms to the A2UI protocol; a renderer maps those components to native widgets on the client. The protocol is designed for streaming so the UI can incrementally appear while generation continues, and SDKs provide agent-side helpers plus renderer packages for multiple platforms. A Composer demonstrates the format in the browser. Because the agent controls layout and data, the host application must validate component types, props, and actions against an allowlist before rendering; the protocol is not a security boundary by itself.

## Ecosystem Position

A2UI overlaps agent UI SDKs and generative-UI experiments, but its distinction is a shared specification plus native renderers across web and mobile rather than a single vendor widget library. It is not a full application framework or a design system; compared with returning HTML from a model, A2UI keeps rendering native and constrains the component vocabulary. It is complementary to agent frameworks and MCP tool servers, which can supply the data an A2UI surface displays.

## Getting Started

Read the protocol specification and SDK links at a2ui.org, try the browser Composer, then add the matching agent SDK and renderer package to an existing app. Define a small allowlisted component set, stream one card or form from an agent, and verify that actions return to the agent without allowing arbitrary component or URL injection.

## Key Use Cases

1. **Interactive agent answers**: return a form, choice list, or chart card that the user can act on without leaving the chat or app.
2. **Cross-platform agent clients**: share one UI schema between a web React app and a Flutter or SwiftUI mobile client.
3. **Progress and approval surfaces**: stream a live checklist or confirmation widget while a long-running agent works.

## Strengths

- Open specification with several official renderer and agent SDK implementations.
- Streaming-first design fits progressive agent output and low-latency interaction.
- Native rendering keeps the client's look, accessibility, and event handling instead of embedding generated HTML.

## Limitations

- The project is young and the specification can evolve; pin SDK versions and keep a fallback text path for clients that cannot render a component.
- Model-generated interfaces introduce prompt-injection and unsafe-URL risks; host apps must restrict component types, validate props, and require explicit approval for side-effecting actions.
- Building a protocol, SDK, and multiple renderers is a large surface for a small team, and no end-to-end app integration was tested here; the live demo is a better signal than star count alone.

## Relation to the Arsenal

A2UI belongs in the frameworks phase as an agent-to-UI protocol. It sits beside agent orchestration frameworks and MCP tooling rather than replacing them: those layers produce decisions and data, while A2UI defines how a client renders the agent's structured response. Read it when evaluating interactive agent UX, not as a model-serving runtime.

## Resources

- [GitHub repository](https://github.com/a2ui-project/a2ui)
- [A2UI website](https://a2ui.org)
- [Protocol specification](https://a2ui.org/specification/v1.0-a2ui/)
- [A2UI Composer](https://a2ui-project.github.io/composer/)
