---
id: octop
name: Octop
version_tracked: null
artifact_type: platform
category: agents
subcategory: platforms
description: "Self-hosted multi-user AI assistant that serves a web UI, CLI, chat channels and scheduled jobs from one Python control plane"
github_url: "https://github.com/TencentCloud/Octop"
license: MIT
primary_language: Python
org_or_maintainer: TencentCloud
tags: [agents, self-hosted, tool-use, memory]
maturity: beta
cost_model: open-source
github_stars: 14088
github_stars_last_30d: 38
trending_score: 33
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [org-backed, community-driven, actively-maintained]
ecosystem_role:
  - "Single-process, self-hosted assistant platform that serves a web UI, CLI, scheduled jobs and chat channels from one control plane"
best_for:
  - "A household or small team wants one self-hosted assistant with separate users, experts and workspaces on its own machine"
  - "You need the same agent to answer from a web dashboard, CLI and chat apps such as Telegram, Discord or Slack without running separate bots"
  - "You want scheduled prompts, browser automation and local memory with SQLite as the default state store"
avoid_if:
  - "You need a managed multi-tenant service with an uptime guarantee and vendor support; Octop is a self-hosted single-process application"
  - "Your team standardizes on one agent runtime and wants only a thin UI; Octop bundles its own harness, gateway, memory and channel adapters"
  - "You cannot run Python 3.12 or a long-lived process with access to chat bot credentials and browser profiles"
upstream_dependencies: []
downstream_consumers: []
alternatives: [openclaw, librechat, astrbot]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README, PyPI and ungh.cc metadata (14,050 stars; MIT; push 2026-12-26). Independent: Wavect review (https://wavect.io/blog/tencent-octop-ai-assistant-review) calls it a broad self-hosted starting point but warns builds are beta and maintenance is not free. No hands-on install."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Octop is a self-hosted AI assistant platform aimed at individuals, families and small teams. One Python process serves a web dashboard, a CLI, ten or more IM channels and cron automation, all sharing a control-plane database under `~/.octop/`. It is built from Tencent Cloud's Octop Harness stack and gives each user a set of specialized agents that can be switched per task.

## Why it's in the Arsenal

Chat-based personal agents are easy to start and awkward to share. Octop is a concrete implementation of the shared case: multiple users, several chat surfaces, scheduled jobs, separate experts and a single on-device state store. That makes it a useful reference for how a self-hosted assistant handles identity, channel normalization, memory scope and browser tools without an external message broker.

## Architecture

The core technology table in the README lists Python 3.12+, FastAPI and uvicorn for the web layer, React 18 with TypeScript and Vite for the frontend, APScheduler for time-based jobs, and SQLite in WAL mode by default with PostgreSQL as an option. The process composes four components from the Octop stack: Octop Harness for model routing, tools, skills and conversation checkpointing; Octop Gateway for normalizing messages from Feishu, DingTalk, QQ, WeChat, Telegram, Discord, Slack, WhatsApp and WeCom into one pipeline; Octop Memory for hierarchical recall with full-text search; and Octop Browser for CDP-based automation with persistent profiles.

The README states that every surface, including Web UI, IM and cron, routes through the same pipeline instead of an external queue or broker. Experts, knowledge and plugins, themes and an Agent Client Protocol bridge sit on top of that pipeline. Optional extras add Playwright Chromium for browser control and a local ONNX embedding model cache, so basic operation does not require a hosted vector service.

## Ecosystem Position

Octop overlaps with OpenClaw, AstrBot and LibreChat, but the boundary is different. OpenClaw is a personal agent that a single operator reaches through chat and a workspace of files; Octop builds multi-user accounts, role boundaries and a shared server around that pattern. AstrBot focuses on chat-bot channels and plugin automation; Octop adds a browser, a memory subsystem and a web dashboard for experts and knowledge. LibreChat centers on a multi-provider chat interface, while Octop centers on agent runs that can reach tools and scheduled jobs. Choose Octop when self-hosted multi-user access and channel fan-in matter more than a single polished chat UI.

## Getting Started

The recommended install is the one-line shell installer, which provisions Python 3.12 under `~/.octop/` with uv; Windows has PowerShell and batch variants, and desktop builds are published in GitHub Releases. A pip install with the package name `octop` is also listed in the README's project badges. After installation, open a new shell, start the service and create users and experts in the dashboard. Configure provider keys there rather than pasting them into channel configs, and install the browser extra only on hosts that should run browser automation.

```bash
curl -fsSL https://download.octop.cloud/octop/scripts/install.sh | bash
# Optional browser automation support:
curl -fsSL https://download.octop.cloud/octop/scripts/install.sh | bash -s -- --extras browser
```

## Key Use Cases

1. **Family or small-team assistant**: create separate users and agent teams while keeping conversations and credentials on hardware the operator controls.
2. **Message-channel triage**: connect several chat apps and route each conversation through the same tools, memory and scheduled-task layer.
3. **Scheduled browser work**: run recurring prompts that inspect a site, capture a screenshot or fill a form through the bundled browser tooling.

## Strengths

- Multi-user and multi-channel design with one SQLite database by default keeps deployment compact.
- Bundled harness, gateway, memory and browser components share one process instead of requiring separate services.
- Expert switching and per-user workspaces make many small assistants practical without separate deployments.
- Scheduled tasks use natural-language cron setup and share the same tools as interactive chats.

## Limitations

- A single long-lived process with browser profiles, bot tokens and model keys is a high-value target; operators must secure the host, database file and channel secrets.
- Channel connectors depend on external platform APIs and bot policies that can change outside the project's control.
- SQLite writes and one process are a poor fit for high-concurrency teams; PostgreSQL is available but adds an external dependency.
- Automated browser sessions and scheduled jobs can take actions with real side effects, so permission review and audit logging are operator responsibilities.
- The README roadmap marks browser-skill recording and self-evolution as planned, not shipped features; do not plan around those entries.

## Relation to the Arsenal

Octop belongs in agent-systems alongside OpenClaw, AstrBot and LibreChat. It is the multi-user, channel-heavy alternative for teams that like the personal-agent model. Pair it with model providers and local inference from the tools vertical, and with tracing or guardrail entries when a deployment touches credentials, browsers or external chat platforms.

## Resources

- [GitHub repository](https://github.com/TencentCloud/Octop)
- [PyPI package](https://pypi.org/project/octop/)
- [License](https://github.com/TencentCloud/Octop/blob/main/LICENSE)
