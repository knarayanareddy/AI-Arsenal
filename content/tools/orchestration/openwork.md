---
id: openwork
name: OpenWork
type: tool
job:
  - orchestration
  - deployment
description: "OpenCode-based desktop workspace where agents edit local files, share team skills and MCP tools, and connect to self-hosted gateways"
url: "https://openworklabs.com/"
cost_model: freemium
pricing_detail: "Free up to 5 users; Team $10/user/month; Enterprise custom; self-hosted free up to 5 users; optional Cloud Computer $50/member/month and managed models $10/user/month."
tags:
  - agents
  - orchestration
  - code-gen
  - self-hosted
  - mcp
  - local
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: "Free up to 5 users: MIT desktop app, full self-hosted platform for organisations up to 5 users, bring-your-own keys, desktop downloads for macOS, Windows and Linux, and community support."
self_hostable: true
open_source: true
source_url: "https://github.com/different-ai/openwork"
docs_url: "https://openworklabs.com/docs"
github_url: "https://github.com/different-ai/openwork"
alternatives:
  - rowboat
  - omnigent-tool
  - openagents
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Mature desktop agent workspace with an MIT core, 24.9k stars and a clear self-hosting path; enterprise features sit under a separate EE licence and the release cadence is fast."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "A team wants a local desktop workspace around OpenCode where agents edit local files and share skills, MCP connections and automations."
  - "You need to self-host the control plane for up to five users at no licence cost while keeping model keys on your own accounts."
avoid_when:
  - "You need every enterprise feature under a single OSI licence; the Den control plane and enterprise folders use a separate OpenWork EE Licence."
  - "You want a browser-only or fully managed agent product with no local installation and no self-hosting decisions."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: openworklabs.com, /pricing, /docs, GitHub repo (TypeScript, 24,909 stars, pushed 2026-12-28), releases v0.18.80 (2026-12-14) and v0.18.81 (2026-12-15). No desktop install or run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

OpenWork is a desktop application for macOS, Windows and Linux built on OpenCode. It gives coding agents a local workspace where they can edit project files, share skills and MCP servers across a team, preview Office documents beside a chat, and run cloud or local automations. An optional control plane called OpenWork Den adds members, roles, usage and enterprise controls for teams that want central management.

The project has a large following and a rapid release stream. Its 2026-12-14 and 2026-12-15 releases, v0.18.80 and v0.18.81, added visual `.docx` and `.pptx` previews, GitHub-synced team skills with supporting files, automatic tool refresh after a server restart, spending-limit retry stops and Helm profile changes.

## Why It's in the Arsenal

OpenWork is a workstation layer, not an agent framework. It packages an agent desktop, local file access, shared skills, an MCP connection store and an optional gateway into one product that teams can also self-host. That makes it a useful reference for organisations that want an open core and local data ownership without asking every developer to assemble separate CLI tools and configuration files.

The licensing split is the other reason to track it: the desktop and core components are MIT-licensed, while the Den control plane and enterprise features under `ee/` carry a separate source-available licence.

## Key Features

- Desktop app built on OpenCode for macOS, Windows and Linux, with a chat session and workspace file preview side by side.
- Team skills can be imported from Claude or GitHub, uploaded as ZIP archives up to 40 MB, and kept read-only when synced so edits are not overwritten.
- Visual previews render formatted Word and PowerPoint pages, tables, charts, images and links beside the conversation.
- MCP connections, skills and provider settings are shared through the workspace; a provider spending limit stops retries instead of looping.
- OpenWork Den adds SSO/SAML, SCIM, audit logs, spend observability, desktop policies and white-labeling on higher plans.
- A Cloud Computer add-on gives each member a browser-accessible machine, and managed model inference is available as a separate per-user add-on.

## Architecture / How It Works

The desktop client surrounds an OpenCode agent runtime and works against a local project folder. Skills are stored as folders with instructions and supporting scripts or assets; a team can push them through GitHub sync, where workspace approval is required before connecting or syncing a source. The client connects to a control plane for identity, member roles, automations and usage. Self-hosted installations run the control-plane services and database, with Helm charts offering Standard and Minimal profiles; the managed cloud adds hosted infrastructure and optional Cloud Computers.

OpenWork Den and enterprise features live under `ee/` and use the OpenWork Enterprise Edition Licence, while code outside that folder is MIT. The releases also add routing through providers such as TrueFoundry and Bedrock, and verify pricing before attributed spend logs use it. An AI Gateway can be exposed through Kubernetes Ingress or Gateway API routes.

## Getting Started

Download the desktop app for your platform, connect a model provider or bring your own keys, and add a local repository. Create a workspace, connect an MCP server, and test a small agent task before importing team skills or enabling cloud automations. Teams that need central identity should evaluate the Den control plane: self-hosting is free for up to five users, with a 30-day full-feature evaluation for larger organisations.

The cloud plan starts with a free tier for up to five users. Team costs $10 per user per month, includes SSO and cloud automations, and adds the Cloud Computer and managed-model add-ons separately.

## Use Cases

1. **Local coding-agent workspace**: a developer runs OpenCode against a repository with file previews, MCP tools and skills in one desktop window.
2. **Shared team skills**: an engineering team syncs validated skill folders from GitHub and distributes supporting scripts and templates to each member.
3. **Self-hosted team control plane**: a small organisation runs the control plane on its own infrastructure and keeps model keys on its accounts.
4. **Document review beside an agent**: a team reviews formatted Word and PowerPoint output next to the chat that generated it.

## Strengths

- The MIT core and free self-hosting for five users make it easy to evaluate without a procurement cycle.
- Skills, MCP connections and provider keys are managed as team assets rather than copied between machines by hand.
- The release notes document concrete reliability work, such as reconnecting to tool updates after a server restart and stopping retries at a spending limit.
- The desktop app runs on all three major operating systems and keeps agent work tied to local files.

## Limitations / When NOT to Use

- The codebase has two licence zones: the client and core services are permissively licensed, but the enterprise control-plane directories under `ee/` carry a separate source-available enterprise licence with restrictions. Audit which image or Helm profile enables those directories before a rollout.
- Releases ship at high frequency; versions v0.18.80 and v0.18.81 changed Helm defaults, gateway routing, skill sync and billing. Pin an image or app version, and test upgrades in a staging namespace.
- The default workflow assumes projects cloned to developer machines and agent CLIs installed locally. Organisations that keep repositories off endpoints will need a different architecture.
- Cloud Computers and managed inference are priced per member on top of the subscription, and model-provider usage remains a variable cost outside the subscription.
- Self-hosting is free only through five people; beyond that size the organisation needs a paid control-plane agreement, and the restricted enterprise directories are not part of the free allowance.

## Integration Patterns

Use the desktop client as the daily surface for local OpenCode sessions, with a repository-level setup that pins skills and MCP servers. Push reusable skills from a reviewed GitHub folder so team members receive the same instructions and supporting scripts. For a small team, self-host the Den control plane and keep model keys in the organisation's provider accounts; for larger teams, connect SSO or SCIM and route inference through the supported gateways.

When adding a provider spending limit, verify that the gateway or provider is configured to report the limit so OpenWork can stop retrying. Review the EE licence before enabling white-labeling or audit features, and test Helm upgrades in a staging namespace because profile defaults can change.

## Resources

- [OpenWork](https://openworklabs.com/)
- [Pricing](https://openworklabs.com/pricing)
- [Documentation](https://openworklabs.com/docs)
- [GitHub repository](https://github.com/different-ai/openwork)
- [v0.18.80 release](https://github.com/different-ai/openwork/releases/tag/v0.18.80)
- [v0.18.81 release](https://github.com/different-ai/openwork/releases/tag/v0.18.81)
- [Open Orchestrators release catch-up, 2026-12-22](https://openorchestrators.org/news/openwork-0-18-81-office-previews-team-skills-gateway/)

## Buzz & Reception

Open Orchestrators published a catch-up on 2026-12-22 covering OpenWork v0.18.72 through v0.18.81, including Office previews, team skills, Helm profiles and Enterprise billing. The GitHub API returned 24,909 stars, TypeScript as the primary language and a push on 2026-12-28. No independent hands-on review was found; the entry is based on the vendor's site, pricing page, docs, release notes and repository metadata.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
