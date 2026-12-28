---
id: assistant-ui
name: assistant-ui
version_tracked: null
artifact_type: library
category: tooling
subcategory: libraries
description: "TypeScript and React library for AI chat interfaces with composable primitives, streaming, generative UI and backend adapters"
github_url: "https://github.com/assistant-ui/assistant-ui"
license: MIT
primary_language: TypeScript
org_or_maintainer: "assistant-ui"
tags: [agents, streaming, tool-use, voice]
maturity: production
cost_model: open-source
github_stars: 13814
github_stars_last_30d: 35
trending_score: 33
last_commit: "2026-12-28"
docs_url: "https://www.assistant-ui.com/docs"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "React frontend library for agent chat, with headless primitives, styled shadcn components and adapters to agent backends"
best_for:
  - "You are building a React chat product and need streaming, retries, attachments, markdown, voice dictation and accessible primitives without designing every interaction state."
  - "You want to render tool calls and JSON responses as custom React components and collect inline human approvals inside the thread."
avoid_if:
  - "Your frontend is neither React nor Vue, or you need only a transport contract; AG-UI covers the event protocol without UI components."
  - "You need a full-stack agent runtime or hosted model gateway; assistant-ui supplies the frontend layer and adapters, leaving orchestration to your backend."
upstream_dependencies: []
downstream_consumers: []
alternatives: [copilotkit, ag-ui, vercel-ai-sdk]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub (13,779 stars, pushed 2026-12-25, MIT), docs and README. Independent: Hokai review (https://hokai.io/hub/tools/assistant-ui) tested @assistant-ui/react 0.15.45; notes pre-1.0 status and 297.5 KB first-load JS. No UI render here."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

assistant-ui is an open-source TypeScript and React library for building AI chat experiences. It provides headless primitives for a thread, messages, composer and action bars, a set of pre-styled shadcn/ui components that the CLI copies into the application, and adapters that connect the frontend to agent backends. The project markets itself as a way to get ChatGPT-style production UX while keeping ownership of the component code.

## Why it's in the Arsenal

A model API call is the easy part of an agent product; the hard part is a chat interface that handles partial tokens, failed turns, attachments, tool-call rendering and approvals without becoming a pile of one-off state. assistant-ui is a popular React-level abstraction for that layer. It belongs in the catalog beside CopilotKit and AG-UI because it shows how the frontend consumes agent events and where those pieces stop: the UI library ends at the backend adapter.

## Architecture

The runtime separates state from rendering through primitives such as `ThreadPrimitive`, `ComposerPrimitive` and `MessagePrimitive`. Styled components live in a shadcn registry, so `npx assistant-ui@latest init` copies their source into `components/assistant-ui/` where the team can edit them. The library supplies streaming, auto-scroll, retries, attachments, markdown, code highlighting, voice dictation, keyboard shortcuts and accessibility behaviour. Generative UI renders tool calls or JSON payloads as React components, allows inline human approvals and exposes selected frontend actions to the model with typed tool schemas. Backend adapters cover Vercel AI SDK, LangGraph and LangChain, AG-UI and A2A protocols, Google ADK and OpenCode, plus a generic data-stream adapter. README warns that the older `@assistant-ui/react-ui` and `@assistant-ui/styles` packages are retired.

## Ecosystem Position

assistant-ui overlaps with CopilotKit as a React-level agent UI layer, but CopilotKit bundles a different runtime and integration set while assistant-ui emphasises headless primitives and copied shadcn components. It is complementary to AG-UI: AG-UI defines the event contract, and assistant-ui provides a React consumer through its `react-ag-ui` adapter. It also sits on top of Vercel AI SDK through `@assistant-ui/ai-sdk`, rather than replacing the model SDK. The boundary is clear: assistant-ui competes on interface construction and state handling, not on agent planning or protocol transport.

## Getting Started

```bash
npx assistant-ui@latest create
# add to an existing project:
npx assistant-ui@latest init
```

The interactive setup scaffolds a Next.js app or adds the components and runtime to an existing project. For manual installation, install `@assistant-ui/react` and wire one of the backend adapters; follow the current documentation because older tutorials may reference retired packages.

## Key Use Cases

1. **Customer-facing support chat**: get streaming answers, retries, attachments and accessible composer behaviour without building each state by hand.
2. **Agent operations console**: render tool-call JSON as tailored React cards so operators can inspect arguments and results inside the conversation.
3. **Approval and action workflow**: show an inline approval card for a proposed action and return the user's choice to the agent through the backend adapter.
4. **Voice-enabled assistant**: combine dictation and the thread runtime for hands-free data entry or guided support flows.

## Strengths

- Headless primitives allow a fully custom design while reusing thread, message and composer state logic.
- Backend adapters cover the main agent runtimes and open protocols, reducing bespoke frontend/backend glue.
- Copying styled shadcn components into the project gives teams direct control over markup and styling.
- Production-oriented interaction details such as auto-scroll, retries and accessibility are built into the runtime.

## Limitations

- The library is primarily React and TypeScript; a separate Vue binding package (@assistant-ui/vue) is still at 0.0.x, and Svelte or non-React server-rendered products need a different frontend layer.
- Adapter coverage depends on the backend: a custom agent endpoint needs the data-stream adapter or a new adapter implementation.
- Copying registry components means upgrades are deliberate code merges rather than a simple package version bump, and stale third-party tutorials may reference retired packages.
- This review did not render the components or run an accessibility audit; visual behaviour and screen-reader results still need verification in the target app.

## Relation to the Arsenal

assistant-ui is a library-phase entry in the framework vertical, adjacent to CopilotKit and the AG-UI protocol. Choose it when the product is a React app and you want ownership of the chat UI; choose AG-UI when you only need the event contract between an agent and any frontend; choose CopilotKit when its bundled integrations better match the stack. It is not an agent framework and does not replace backend orchestration.

## Resources

- [GitHub repository](https://github.com/assistant-ui/assistant-ui)
- [assistant-ui documentation](https://www.assistant-ui.com/docs)
- [Installation guide](https://www.assistant-ui.com/docs/installation)
