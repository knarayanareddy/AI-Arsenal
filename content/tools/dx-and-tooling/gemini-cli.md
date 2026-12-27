---
id: gemini-cli
name: Gemini CLI
type: tool
job:
  - prototyping
description: Google's open-source terminal coding agent, now scoped to Gemini Code Assist enterprise workflows; free and Pro/Ultra access moved to Antigravity CLI
url: https://github.com/google-gemini/gemini-cli
cost_model: usage-based
pricing_detail: "Open-source CLI; requires Gemini Code Assist Standard/Enterprise or Code Assist for GitHub on Google Cloud (legacy paid API/Vertex keys also supported). No free tier or Google AI Pro/Ultra access"
tags:
  - code-gen
  - agents
  - tool-use
maturity: production
stack:
  - typescript
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: true
source_url: https://github.com/google-gemini/gemini-cli
docs_url: https://geminicli.com/docs/
github_url: https://github.com/google-gemini/gemini-cli
alternatives:
  - claude-code
  - aider
  - openai-codex-cli
integrates_with: []
added_date: '2026-07-08'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - You have a Gemini Code Assist Standard/Enterprise or Code Assist for GitHub licence on Google Cloud and want Google's open-source terminal agent
  - You need to keep a legacy Gemini CLI workflow running with existing paid API or Vertex keys
avoid_when:
  - You use free individual access, Google AI Pro or Google AI Ultra — those moved to Antigravity CLI on 2026-06-18
  - You need Gemini 4-generation models or benchmark-grade Gemini results — the README says this CLI is not tuned for Gemini 4+ and is not for model benchmarks
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: verified google-gemini/gemini-cli live (110.3k stars, last push 2026-12-24). README now limits Gemini CLI to Gemini Code Assist Standard/Enterprise and Code Assist for GitHub; free and Google AI Pro/Ultra access moved to Antigravity CLI on 2026-06-18. No hands-on run."
verdict: use-with-caution
verdict_rationale: Open-source terminal agent now scoped to Gemini Code Assist enterprise workflows; free and Pro/Ultra users should use Antigravity CLI instead
status: active
buzz_sources:
  - source: github-trending
    url: https://github.com/google-gemini/gemini-cli
    date: '2026-12-27'
    description: 110,295 stars on GitHub as of 2026-12-27 (GitHub API)
---

## Overview

Gemini CLI is Google's open-source (Apache-2.0) terminal AI agent for Gemini models: a Node.js CLI with file editing, shell execution, MCP server support and built-in web tools. Its role narrowed sharply in 2026. The README now marks it as designed for Gemini Code Assist Standard/Enterprise licences and Code Assist for GitHub on Google Cloud, and states that free individual access plus Google AI Pro and Google AI Ultra moved to Antigravity CLI (`agy`) on 18 June 2026. It is also explicitly not tuned for Gemini 4-generation models and not intended for Gemini model benchmarks. Legacy paid API and Vertex keys still work, and the project remains actively maintained for enterprise Code Assist workflows.

## Why It's in the Arsenal

Gemini CLI was the lowest-friction free entry into terminal agentic coding in early 2026, and that is what this entry originally captured. The current picture is narrower: it is a maintained enterprise client for Google Cloud customers with Code Assist licences, while Google's free and consumer-facing terminal work moved to Antigravity CLI. It stays catalogued so engineers can tell the three Google CLIs apart — Antigravity CLI for Gemini 4 and consumer plans, Gemini CLI for Code Assist enterprises, and gemini-api-cli for stateless API access.

## Key Features

- Agent loop with file, shell and web-search/fetch tools
- MCP server support for custom tool integration
- Open-source Apache-2.0 client in TypeScript, installable with npm, npx, Homebrew or MacPorts
- Works with Gemini Code Assist Standard/Enterprise and Code Assist for GitHub; legacy paid API/Vertex keys supported
- Weekly preview releases and documented migration path to Antigravity CLI

## Architecture / How It Works

A Node.js CLI streams a ReAct-style loop against Gemini models: built-in tools (grep, file edit, terminal, web fetch/search) plus user-configured MCP servers are exposed to the model, with user confirmation before mutating actions. Authentication and entitlement now run through Google Cloud Code Assist or legacy API keys, which is why free personal Google accounts and Google AI Pro/Ultra plans are no longer supported. The same harness is not tuned for Gemini 4+, and the README warns against using it to benchmark Gemini models.

## Getting Started

Install the CLI, then authenticate with a Gemini Code Assist licence or a legacy API/Vertex key.

```bash
npm install -g @google/gemini-cli
gemini
```

Follow the official docs at https://geminicli.com/docs/ for authentication and configuration. If you were using the free tier or a Google AI Pro/Ultra plan, follow the migration guide to Antigravity CLI instead.

## Use Cases

1. **Enterprise Code Assist terminal agent**: give developers inside a Google Cloud organization a terminal agent covered by existing Gemini Code Assist Standard/Enterprise licences.
2. **Legacy API/Vertex workflows**: keep existing paid API or Vertex key setups running in the familiar CLI.
3. **Migration reference**: read the README's comparison table when deciding between Antigravity CLI, Gemini API CLI and Gemini CLI.

## Strengths

- Fully open-source Apache-2.0 client maintained by Google for enterprise Code Assist users.
- Mature agent loop with MCP support, weekly preview releases and broad install options.
- Clear published guidance on which Google CLI fits which account type and model generation.

## Limitations / When NOT to Use

- **Entitlement gate**: authentication requires a Cloud Code Assist subscription or legacy Vertex/API billing credentials, so personal accounts without that billing setup cannot use the agent.
- **Harness lag for newest checkpoints**: Google states the agent loop was not tuned for the latest model generation; tool-calling quality and latency on newer checkpoints must be measured rather than assumed.
- **Excluded from evaluation use**: the project documentation rules out using the CLI as a model benchmark harness, so it is unsuitable for producing comparable scores.
- **Hosted inference dependency**: the TypeScript client is Apache-2.0, but every request goes to Google's hosted endpoints, so there is no offline or alternative-provider mode.

## Integration Patterns

- *Enterprise wiring*: install the CLI where Cloud Code Assist authentication is available, and pin a version if you need stable agent behaviour.
- *Alternatives*: `claude-code`, `aider` and `openai-codex-cli` solve the same terminal-agent job. For free or consumer Google accounts, use Antigravity CLI (`agy`); for scripts and CI calling Gemini models directly, use Gemini API CLI (`gemini-api`).
- *MCP*: register MCP servers the same way as before; that surface is unchanged.

## Resources

- [Official Site](https://github.com/google-gemini/gemini-cli)
- [Documentation](https://geminicli.com/docs/)
- [Transition to Antigravity CLI](https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/)

## Buzz & Reception

- 110,295 stars on GitHub as of 2026-12-27 (verified via the GitHub API); last push 2026-12-24.
- Google moved free and consumer terminal access to Antigravity CLI in June 2026, leaving Gemini CLI as the enterprise Code Assist client.

---

*Last reviewed: 2026-12-27 by @maintainer; verified via the README, GitHub API and documentation.*
