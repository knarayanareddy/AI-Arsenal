---
id: promptbranch
name: PromptBranch
type: tool
job:
  - prompt-management
  - evaluation
description: "Local-first prompt library with version branches, multi-model runs, LLM-judge ratings, and a human-approved MCP server"
url: "https://github.com/PromptBranch/promptbranch"
cost_model: open-source
pricing_detail: "MIT-licensed desktop app, CLI, MCP server, and execution engine; free to use; model inference is billed by the providers you connect."
tags:
  - llm
  - mcp
  - local
  - security
free_tier: true
free_tier_limits: "MIT-licensed app and CLI are free; provider API keys are stored locally and model runs are billed directly by the provider."
maturity: alpha
stack:
  - typescript
self_hostable: true
open_source: true
source_url: "https://github.com/PromptBranch/promptbranch"
docs_url: "https://github.com/PromptBranch/promptbranch/blob/main/docs/SUMMARY.md"
github_url: "https://github.com/PromptBranch/promptbranch"
alternatives:
  - promptlayer
  - promptkit
  - langfuse-prompts
  - poml
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: watching
verdict_rationale: "A thoughtful local-first prompt workflow with agent proposal approval, but the README labels it work in progress and adoption is very small."
status: active
phase: dx-and-tooling
audience:
  - prototype
  - research
best_when:
  - "You want prompt branches, diffs, and version history stored on your own machine rather than in a hosted prompt registry."
  - "You want to run one prompt against up to six models and compare outputs, latency, token use, and estimated cost."
  - "You want coding agents to suggest prompt variations while a human explicitly approves each change."
avoid_when:
  - "You need a mature, team-wide prompt platform with SSO and central administration, because PromptBranch is an alpha desktop tool with no account system."
  - "You need automatic internet sync between remote devices, since multi-device sync only works when devices share a local network or VPN."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against github.com/PromptBranch/promptbranch. MIT; 12 stars; pushed 2026-12-16; desktop/CLI/MCP share SQLite; up to 6 models; humans approve agent changes. Independent: Serverdex health check (2026-12-18; https://serverdex.io/server/io-github-promptbranch-promptbranch) confirms registry listing and maintenance. Early-stage project; no hands-on test."
corresponding_project_entry: null
---

## Overview

PromptBranch is a local-first prompt library, version-control system, and evaluation workbench. A desktop app, CLI, and MCP server share one SQLite database, so prompts, branches, notes, runs, and ratings stay on the user's machine. Users can run a prompt against several models, compare results, and let coding agents propose improvements that only take effect after approval.

## Why It's in the Arsenal

Prompt tools usually force a choice between a hosted team workspace and loose text files. PromptBranch explores a third model: the library is local, versioned with branches and change notes, and exposed to agents through MCP with a hard rule that agents propose while humans approve. It also bundles evaluation primitives such as four-dimension ratings, side-by-side comparison, and an LLM judge. The idea is stronger than its current maturity, so it belongs on the watch list.

## Key Features

- Local library with tags, collections, full-text search, history, backups, and JSON import/export.
- Branching and version history with stable IDs, diffs, save-as-new, amendments, and variations.
- Runs against up to six models concurrently through OpenAI, Anthropic, Google, or OpenAI-compatible endpoints, with latency, token, and cost tracking.
- Four-dimension ratings, run logs, side-by-side comparison, and an LLM judge.
- CLI and MCP server sharing the desktop database; agents can fetch prompts, report runs, add notes, and suggest variations for approval.
- Optional immutable share links through promptbranch.app and LAN-only device sync with paired certificates.

## Architecture / How It Works

All three entry points open the same `library.db` file, so a change written by the MCP server is visible in the desktop app when it refreshes. Provider keys are encrypted through the operating system's credential store; model metadata comes from a locally cached models.dev catalogue. Agent suggestions are inserted as pending versions that are hidden from search and cannot become current until a human approves them in the Suggestions view. Multi-device sync uses mDNS discovery, a one-time pairing code, and mutually pinned TLS, exchanging an operation log with deterministic conflict rules.

## Getting Started

Download a desktop release, or run the CLI and MCP server from npm. Register the MCP server in a stdio-capable client:

```json
{
  "mcpServers": {
    "promptbranch": {
      "command": "npx",
      "args": ["-y", "@promptbranch/mcp@latest"]
    }
  }
}
```

Open Settings, connect an AI provider, and copy the ready-made agent config from Settings → Agent integration.

## Use Cases

- Maintaining a personal library of system prompts with branches for different models and clients.
- Comparing how six models answer the same reviewer prompt before choosing one for production.
- Letting Claude Code or Codex propose a tightened prompt variation while keeping the live version unchanged until review.
- Sharing an immutable prompt snapshot with a teammate through a revocable link.

## Strengths

- Local SQLite storage keeps prompt IP and run history on the user's machine.
- The agent-proposes, human-approves rule is enforced in the data model, not just in a prompt instruction.
- Multi-model runs with cost and token estimates make prompt comparison concrete.
- The same data is available from the desktop UI, shell scripts, and MCP clients.

## Limitations / When NOT to Use

The README warns that PromptBranch is a work in progress with possible bugs and changing features, and it had 12 GitHub stars at the time of this check. There is no multi-user account system, role-based access, or hosted team workspace; the optional portal only serves immutable shared snapshots. Sync works only on a local network or VPN, not across the internet through a relay. MCP agents can read and suggest but cannot publish shares. The models.dev catalogue and per-provider pricing estimates can drift from actual billing.

## Integration Patterns

- Treat the local library as the source of truth and export prompts or snapshots into git for review.
- Use the CLI `report-run` and `add-note` commands from scripts so external evaluations also appear in the prompt history.
- Expose the MCP server to a coding agent and review pending suggestions in the app before merging.
- Pair with a team prompt registry only when central governance is needed; keep PromptBranch for individual iteration.

## Resources

- [PromptBranch GitHub repository](https://github.com/PromptBranch/promptbranch)
- [PromptBranch documentation index](https://github.com/PromptBranch/promptbranch/blob/main/docs/SUMMARY.md)
- [PromptBranch releases](https://github.com/PromptBranch/promptbranch/releases)

## Buzz & Reception

The PromptBranch repository had 12 stars and a push on 2026-12-16 (ungh.cc snapshot). It is an early open-source project with no independent third-party review fetched for this draft on 2026-12-26.
