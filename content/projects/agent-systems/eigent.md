---
id: eigent
name: Eigent
version_tracked: null
artifact_type: platform
category: agents
subcategory: platforms
description: "Apache-licensed desktop AI workspace for single- and multi-agent tasks with local folders, skills, automations and MCP tools"
github_url: "https://github.com/eigent-ai/eigent"
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: eigent-ai
tags: [agents, mcp, tool-use, local, orchestration]
maturity: beta
cost_model: open-source
github_stars: 16086
github_stars_last_30d: 13
trending_score: 31
last_commit: "2026-12-28"
docs_url: "https://www.eigent.ai/docs/self-hosting"
demo_url: "https://www.eigent.ai/download"
paper_url: null
paper_id: null
phase: agent-system
domain: [general-purpose]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [org-backed, actively-maintained, community-driven]
ecosystem_role:
  - "Local-first desktop cowork workspace that coordinates a multi-agent workforce over local folders, skills and MCP tools"
best_for:
  - "You want an open-source desktop workspace where one or several agents work against local folders and browser or terminal tools"
  - "You need scheduled tasks or webhook-triggered runs while keeping task files and SQLite state on your own machine"
  - "You want to choose a hosted model, bring an API key or point the workspace at a local Ollama model"
avoid_if:
  - "You only need a headless coding agent in a terminal; Eigent's value is the desktop workspace and multi-agent task surface"
  - "You cannot run an Electron frontend plus a Python agent backend, or you need a small single-binary service"
  - "You need a mature access-control and audit stack today; the README marks team features as coming soon and lists enterprise capabilities separately"
upstream_dependencies: []
downstream_consumers: []
alternatives: [openclaw, anything-llm]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README, self-hosting docs and ungh.cc (16,073 stars; Apache-2.0; push 2026-12-25). Independent: ReviewRamble (https://www.reviewramble.com/github-repos/eigent) notes full user-rights shell/GUI access and a short security record including a one-click RCE. No install test."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Eigent is an open-source desktop workspace that positions itself as a local, self-hostable alternative to Claude Cowork. A user gives it a task, a local folder or a scheduled trigger, and one agent or a workforce of specialized agents uses browser, terminal, file and MCP tools to carry it out. The desktop app stores task state in SQLite and can connect to hosted models, bring-your-own-key providers or a local Ollama runtime.

## Why it's in the Arsenal

Eigent is a useful example of the "agent workspace" category: a GUI, task queue, local filesystem permissions and worker agents in one product. It is different from a coding CLI and from a RAG chat UI because it combines local folder access, multi-agent assignment and automation triggers. The project is also explicit about its architecture, which makes it a readable reference for teams building a desktop agent product.

## Architecture

The backend uses Python 3.11 and the CAMEL agent runtime behind FastAPI and uvicorn. Local desktop storage is SQLite; the self-hosted server adds FastAPI, SQLModel, PostgreSQL and OAuth 2.0 with PyJWT and Passlib. The frontend is an Electron desktop app built with React, TypeScript and Vite, using Tailwind CSS, Radix UI, Zustand and TanStack Query. This split matters operationally: the desktop build is optimized for local files and quick setup, while the server deployment exists for shared or enterprise use and brings a separate database and auth stack.

Task execution supports a single agent, a multi-agent workforce, and automations started by a schedule or webhook. Agents can be given Skills and local folders as Spaces with per-agent change permissions. Model routing accepts hosted APIs, API keys or local Ollama, and tool access covers browser and terminal actions plus MCP servers. Enterprise features such as SSO, access control, monitoring and evaluation are offered outside the core open-source workspace, so do not assume they are present in a local checkout.

## Ecosystem Position

Eigent competes with proprietary desktop agent workspaces and overlaps with OpenClaw and AnythingLLM. OpenClaw is a chat-first personal assistant with a file workspace; Eigent is a task-and-folder desktop UI with a multi-agent workforce. AnythingLLM is primarily a local RAG workspace over documents, while Eigent focuses on actions such as editing files, browsing and running terminal commands. Compared with a terminal coding harness, Eigent trades scriptability for a visual task board, local Spaces and automation triggers. It is not a hosted RAG platform and does not replace a dedicated coding agent CLI.

## Getting Started

The quickest evaluation is the desktop download from eigent.ai. For a local build, clone the repository and follow the README's separate frontend and backend steps: install the Node dependencies in the repository root, create the backend environment with uv, and start the Electron app and Python backend. Self-hosting documentation lives under eigent.ai/docs/self-hosting; review it before exposing a server instance because the auth and database configuration differ from the desktop app.

```bash
git clone https://github.com/eigent-ai/eigent.git
# Follow README local deployment for frontend (npm) and backend (uv) steps.
```

Start with a single agent and one local folder to confirm what the agent can read and change. Add a second worker only after the folder permissions, model provider and tool set are clear.

## Key Use Cases

1. **Local file and browser work**: ask one agent to compare local files, browse a site or summarize changes without sending the files to a hosted workspace.
2. **Small multi-agent task**: split research, analysis and file editing across specialized agents and review the combined result.
3. **Recurring reports**: start a task from a schedule or webhook and let the agent build the report from local or connected sources.

## Strengths

- Open-source desktop stack with explicit frontend, backend and database components.
- Local Spaces and per-agent change permissions give the user direct control over which folders agents may touch.
- Combines single-agent tasks, multi-agent teams and automations in one workspace.
- Supports hosted APIs, bring-your-own keys and local Ollama models.

## Limitations

- The Electron plus Python backend footprint is substantial and more complex to update than a single CLI binary.
- The README lists team features as coming soon and enterprise controls separately, so local deployments should not be treated as a complete enterprise governance product.
- Giving agents browser, terminal and local file tools creates real side-effect risk; Space permissions and task review are essential.
- Multi-agent runs multiply model calls and cost, and quality depends heavily on the chosen model and tool permissions.
- Local SQLite state and a fast-moving feature set make version pinning and backups important.

## Relation to the Arsenal

Eigent sits in agent-systems next to OpenClaw, AnythingLLM and desktop agent clients. It is a practical reference for the desktop cowork pattern: local folders as a permission boundary, a multi-agent task board and MCP tools. Pair it with model providers and local runtimes from the tools vertical, and with observability or guardrail entries when agents can run browser and terminal actions.

## Resources

- [Self-hosting documentation](https://www.eigent.ai/docs/self-hosting)
- [Download](https://www.eigent.ai/download)
- [GitHub repository](https://github.com/eigent-ai/eigent)
