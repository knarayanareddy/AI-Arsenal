---
id: continue-dev
name: Continue
type: tool
job:
  - prototyping
description: Open-source IDE extension and CLI for custom AI coding assistants; acquired by Cursor in June 2026 and no longer maintained
url: https://continue.dev
cost_model: freemium
pricing_detail: "Free and open source (Apache-2.0); bring your own API keys. Hosted hub/team plans ended after the 2026 Cursor acquisition"
tags:
  - code-gen
  - llm
  - tool-use
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: Apache-2.0 code and final 2.0.0 releases remain free; repository is read-only and unmaintained
self_hostable: true
open_source: true
source_url: https://github.com/continuedev/continue
docs_url: https://docs.continue.dev
github_url: https://github.com/continuedev/continue
alternatives:
  - cline
  - github-copilot
  - tabby-ml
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
  - You are keeping an existing Continue setup running — the final 2.0.0 VS Code extension and CLI still install and work with your own model keys
  - You want to read or fork an Apache-2.0 coding-agent codebase as a foundation for another tool
avoid_when:
  - You are choosing a coding agent for new work — Continue is unmaintained and its repository is read-only since June 2026; use Cline, Claude Code or another active tool
  - You need a hosted team hub, shared agents or vendor support — those services ended after the acquisition
  - You need a working JetBrains plugin in current IDEs — the last JetBrains release was March 2026
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: Cursor acquired Continue in June 2026; continue.dev carries a notice and the GitHub repo is read-only. Final 2.0.0 VS Code/CLI releases remain Apache-2.0 with BYO keys; hosted service ended. No hands-on run."
verdict: deprecated
verdict_rationale: Development ended after Cursor's June 2026 acquisition; the final Apache-2.0 extension and CLI still run with your own model keys, but there are no fixes or support
status: deprecated
buzz_sources:
  - source: github-trending
    url: https://github.com/continuedev/continue
    date: '2026-12-27'
    description: 36,743 stars on GitHub as of 2026-12-27 (GitHub API); repository read-only since June 2026
---

## Overview

Continue was an open-source AI coding assistant for VS Code, JetBrains and the terminal: chat, tab autocomplete, inline edits and agent mode, configurable to any model provider including local stacks via Ollama or vLLM. In June 2026 Cursor acquired Continue. The continue.dev homepage now carries a notice that Continue has joined Cursor, the GitHub repository is read-only and described as no longer actively maintained, and recurring billing and the hosted hub/team services ended. The final 2.0.0 releases of the VS Code extension, CLI and JetBrains plugin shipped in June 2026 and remain available under Apache-2.0 with your own model keys.

## Why It's in the Arsenal

It stays catalogued because it was one of the main open alternatives to GitHub Copilot, and its codebase is still a useful Apache-2.0 foundation for a fork. The practical question in 2026 is maintenance, not capability: the extension and CLI work in a frozen state, but nothing will be fixed upstream. Entries that need an active assistant should start from Cline or another maintained option, while teams already running Continue can keep the final release with a pinned version and BYO keys.

## Key Features

- Chat, autocomplete, edit and agent modes in one extension, plus a CLI (`cn`)
- Any provider: hosted APIs or local models (Ollama, vLLM, llama.cpp) via `config.yaml`
- Shareable assistant configs and context providers in the final 2.0.0 release
- Final release removed anonymous telemetry and account authentication, so it runs with no Continue account
- Apache-2.0 source remains available for forking and inspection

## Architecture / How It Works

Continue routed each mode (autocomplete vs chat vs edit) to independently configured models, assembled context from providers (files, docs, terminal, codebase index), and applied edits as diffs in the editor; a local index powered codebase-wide retrieval. The final 2.0.0 release can run entirely from a local `~/.continue/config.yaml` with your own keys. There is no live Continue-hosted control plane any more: the hub, billing and sign-in flows were retired after the acquisition.

## Getting Started

Install the final VS Code extension from the marketplace or the CLI, then configure your own model keys. No Continue account is needed.

```bash
# VS Code: install the Continue extension (final 2.0.0 release)
npm install -g @continuedev/cli   # CLI, Node.js 20+
cn                                 # or cn -p for headless mode
# put provider keys in ~/.continue/config.yaml
```

## Use Cases

1. **Existing installations**: keep a pinned final release in an air-gapped or BYO-key setup where the frozen state is acceptable.
2. **Fork foundation**: start from the Apache-2.0 codebase when building a custom assistant or internal fork.
3. **Migration source**: read the config format and context-provider design while moving to an actively maintained agent.

## Strengths

- Apache-2.0 throughout, with a genuinely configurable provider layer and local-model support.
- The final VS Code extension and CLI still install and run with no account or telemetry.
- The codebase and documentation remain online as a reference for building custom assistants.
- Deep configuration fits teams that already invest in their own model routing and context providers.

## Limitations / When NOT to Use

- **Unmaintained and read-only since June 2026**: no bug fixes, security patches or compatibility work for new editor versions.
- **Hosted services ended**: the hub, team plans, billing and account sign-in are gone; only local BYO-key use remains.
- **JetBrains plugin is stale**: the last plugin release was March 2026 and may not load in current IDEs; the project recommended the CLI instead.
- **Not a choice for new work**: picking a frozen assistant adds migration debt from day one.

## Integration Patterns

- *Legacy wiring*: pin the extension and CLI versions, store provider keys in `~/.continue/config.yaml`, and keep a local backup of the release artefacts.
- *Headless use*: `cn -p` runs prompts from scripts, but check its tool permissions in headless mode before putting it in automation.
- *Alternatives*: `cline`, `github-copilot` and `tabby-ml` solve the same job. For an open-source, actively maintained agent, evaluate Cline; for a vendor loop, evaluate Claude Code or Copilot.

## Resources

- [Official Site](https://continue.dev)
- [Documentation](https://docs.continue.dev)
- [GitHub (read-only)](https://github.com/continuedev/continue)

## Buzz & Reception

- 36,743 stars on GitHub as of 2026-12-27 (verified via the GitHub API); last push 2026-12-24 is documentation cleanup after the repository went read-only in June 2026.
- Acquired by Cursor in June 2026; the community kept the final Apache-2.0 releases, and forks have begun to appear.

---

*Last reviewed: 2026-12-27 by @maintainer; verified via the official site, GitHub, and acquisition coverage.*
