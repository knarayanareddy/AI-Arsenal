---
id: kimi-code
name: Kimi Code
type: tool
job:
  - prototyping
description: "Moonshot's Kimi Code CLI, desktop app, and VS Code extension for agentic coding with Kimi K3.2 models"
url: "https://www.kimi.com/code/docs/en"
cost_model: paid
pricing_detail: "Included with Kimi membership plans (Plus and above) with a monthly quota and 5-hour rate limits; Extra Usage top-ups are billed at usage rates."
tags:
  - code-gen
  - agents
  - tool-use
free_tier: false
free_tier_limits: null
maturity: beta
stack:
  - typescript
self_hostable: false
open_source: true
source_url: "https://github.com/MoonshotAI/kimi-code"
docs_url: "https://www.kimi.com/code/docs/en"
github_url: "https://github.com/MoonshotAI/kimi-code"
alternatives:
  - claude-code
  - openai-codex-cli
  - qwen-code
integrates_with:
  - claude-code
  - openai-codex-cli
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "A credible multi-surface coding agent tied to Kimi membership, with an Anthropic- and OpenAI-compatible endpoint; the shared quota and subscription lock-in are the main tradeoffs."
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - "You already have a Kimi membership (Plus or above) and want the CLI, desktop app, and VS Code extension to share one quota."
  - "You want to run Kimi models inside Claude Code, Codex, OpenCode, or another tool through an OpenAI- or Anthropic-compatible endpoint."
  - "You need long-context coding work with K3.2 Flash, which supports up to 1M tokens plus image and video input."
avoid_when:
  - "You want a free coding agent with no subscription, because Kimi Code access starts at the Plus membership tier."
  - "You must keep all inference on your own hardware, since the Kimi Code service sends model calls to Moonshot's endpoints."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against kimi.com/code docs, membership docs and github.com/MoonshotAI/kimi-code. MIT repo; 8,495 stars; pushed 2026-12-26; Plus plan needed; K3.2 Flash has a 1M context and image/video input. Independent: Artificial Analysis (https://artificialanalysis.ai/articles/kimi-k3-2-flash) reports the 1M window and benchmark. No hands-on test."
corresponding_project_entry: null
---

## Overview

Kimi Code is Moonshot AI's coding agent product, delivered as a terminal CLI, desktop apps for macOS and Linux and Windows, and a VS Code extension. It runs Kimi's flagship models and can also be reached through an OpenAI- or Anthropic-compatible API endpoint from other coding tools. Usage is tied to a Kimi membership and shares quota across clients and API keys.

## Why It's in the Arsenal

Kimi Code is one of the few coding agents that ships a full set of surfaces and a compatible model endpoint. A team can use the Kimi CLI directly or point Claude Code, Codex, or OpenCode at `api.kimi.ai/coding/v1` and keep one membership. The K3.2 Flash model advertises a 1M-token window with image and video input, which is relevant for large repositories and long documents. The open-source CLI repository (MIT) makes the client inspectable even though the hosted model service is paid.

## Key Features

- Terminal CLI written in TypeScript, distributed by install script or npm, plus desktop and VS Code clients.
- Model IDs for K3.2 Flash, K3.1 Pro, K3.1 Pro Highspeed, K3, K3-256k, and Kimi coding previews, with context and reasoning options that vary by tier.
- OpenAI-compatible Chat Completions and Responses endpoints and Anthropic-compatible Messages endpoint.
- Interactive TUI with `/login`, `/model`, `/compact`, `/fork`, `/sessions`, and a Plan mode.
- Shared quota across CLI, desktop, VS Code, and third-party tools; `/usage` reports remaining quota.

## Architecture / How It Works

The CLI is a local TypeScript process that reads, edits, and runs code through tool calls. It talks to the Kimi Code API, which accepts OpenAI-style and Anthropic-style requests, so the same model can serve native Kimi clients and third-party coding agents. Requests count against the Kimi membership quota, with a rolling five-hour rate window and a monthly total. Session data, configuration, and logs live under `~/.kimi-code/` unless `KIMI_CODE_HOME` overrides the path. The CLI preserves a real client identity; the docs warn that modifying the User-Agent is treated as a membership violation.

## Getting Started

Install with the official script (recommended) or npm, then start the agent and log in:

```bash
curl -fsSL https://code.kimi.com/kimi-code/install.sh | bash
kimi
# then type /login to choose Kimi Code OAuth or a platform API key
```

For a single non-interactive prompt, run `kimi -p "summarise this repository"`. API keys can also be configured in third-party tools using the compatible base URL from the docs.

## Use Cases

- Refactoring a large repository with K3.2 Flash's 1M-token context and checking the result with `/compact` and a fresh session.
- Using the VS Code extension for editor-side edits while keeping the same membership quota as the terminal.
- Pointing Claude Code or Codex at Kimi's endpoint when a team wants to compare model quality inside an existing agent loop.
- Automating a review or test-fix prompt with `kimi -p` in a shell script.

## Strengths

- Native clients and a compatible API endpoint let one subscription cover multiple coding surfaces.
- The context window and multimodal input on K3.2 Flash support large codebases and screenshot-heavy debugging.
- Open-source TypeScript CLI and public docs make the client behaviour and configuration inspectable.
- Plan mode, session fork, and context compaction are built into the terminal workflow.

## Limitations / When NOT to Use

The membership is a subscription, not a free tier; the Go tier has no coding quota, and Kimi Code needs Plus or above. Quota is shared across every logged-in device and API key, so one heavy session can consume a team's allowance. The five-hour rate window and monthly cap can interrupt long tasks unless Extra Usage is enabled and funded. Extra Usage is billed in RMB, generally non-refundable, and has no cap until you set one. The service depends on Moonshot's hosted models, and the docs show K3 and K3-256k being retired, so model names and availability can shift.

## Integration Patterns

- Set the OpenAI- or Anthropic-compatible base URL in Claude Code, Codex, or OpenCode and use a Kimi Code API key from the console.
- Choose a model ID per task: 1M-context K3.1 Pro for architecture work and K3.2 Flash for faster routine changes.
- Set a monthly Extra Usage cap if the team enables overage, then monitor `/usage` after large refactors.
- Keep project conventions in repository instructions so the CLI's edit loop follows local tests and lint rules.

## Resources

- [Kimi Code documentation](https://www.kimi.com/code/docs/en)
- [Membership benefits](https://www.kimi.com/code/docs/en/kimi-code/membership.html)
- [Kimi Code CLI getting started](https://www.kimi.com/code/docs/kimi-code-cli/guides/getting-started.html)
- [GitHub repository](https://github.com/MoonshotAI/kimi-code)

## Buzz & Reception

The Kimi Code CLI repository had 8,495 stars and a push on 2026-12-26 (ungh.cc snapshot). Docs present it as part of Kimi's paid membership. Artificial Analysis (2026-12-21) reported K3.2 Flash with a 1M-token window and image/video input; no hands-on test was run for this entry.
