---
id: promptpro
name: PromptPro
type: tool
job:
  - prompt-management
description: "Apache-2.0 local prompt library for macOS and Linux with version history, browser extension, CLI, MCP server and A/B testing"
url: https://github.com/jacob-adm/promptpro
cost_model: open-source
pricing_detail: "Apache-2.0 desktop app and CLI; free to use. No hosted tier or paid plan is listed."
tags: [mcp, local, self-hosted, tool-use]
maturity: beta
stack: [typescript, rust]
free_tier: true
free_tier_limits: "Open-source local app is free; macOS/Linux only, with no Windows or Intel Mac build yet."
self_hostable: true
open_source: true
source_url: https://github.com/jacob-adm/promptpro
docs_url: https://github.com/jacob-adm/promptpro/tree/main/docs
github_url: https://github.com/jacob-adm/promptpro
alternatives: [promptbranch, promptkit, langfuse]
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "New local prompt manager with version history, extension, CLI and MCP; macOS/Linux only and early adoption, but it fills a self-hosted prompt-library gap."
status: active
phase: dx-and-tooling
audience: [prototype, production]
best_when:
  - "You use macOS or Linux and want prompts, version history, variables, clipboard capture and an MCP interface stored locally instead of in a cloud prompt service."
  - "You want an open-source desktop prompt library whose code and workflow tests can be inspected and audited."
avoid_when:
  - "You need Windows, an Intel Mac build, team cloud sync or RBAC; those are not available in the checked release."
  - "You store secrets in prompts and require encryption at rest, because the local SQLite database is explicitly not encrypted."
version_tracked: "1.1.19"
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: repo (Apache-2.0, created 2026-12-07, 2 stars), docs and release v1.1.19 (2026-12-25); launch post 2026-12-26. Tauri/React/Rust app with SQLite, version history, extension, CLI and MCP; v1.1.18/1.19 fixed template injection flaws. DB not encrypted; macOS/Linux only. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

> **TL;DR:** PromptPro keeps a prompt library in a local SQLite file and lets you call it from a desktop hotkey, a browser side panel, scripts or an MCP client. It is aimed at single-machine use; team hosting and encryption are absent.

## Overview

PromptPro is an open-source prompt manager for macOS and Linux, launched as a working desktop app in December 2026. It keeps prompts in a local SQLite library with categories, libraries, version history, restore, search and deletion recovery. A browser extension for Chrome and Firefox inserts prompts into web pages, a command-line tool reads and writes the library, and an MCP server exposes prompts to coding agents.

The project grew out of a 2023 software-requirements sketch and became a real Tauri desktop app in December 2026. The repository was created on 2026-12-07; version 1.1.19 was released on 2026-12-25, and the author published an accompanying launch post on 2026-12-26. The app also captures clipboard text into an inbox or clip queue and includes a text inspector that flags secrets before pasting.

## Why It's in the Arsenal

Prompt libraries are often either cloud-hosted SaaS products or ad hoc folders of text files. PromptPro takes a third route: a local-first desktop database with a browser extension, a CLI and an MCP server sharing the same file. That makes it relevant to developers who want prompt reuse and version history without sending their prompt library to a third-party server.

Its MCP interface is also notable. Agents can list prompts, fetch and render a prompt, and run a text-inspection tool, while the CLI can be opened read-only for scripts. For anyone building with coding agents, that provides a controlled way for an agent to reuse a curated prompt library without granting it a cloud prompt-management account.

## Key Features

- Local prompt library with categories, favorites, libraries, full-text search, restore from a 30-day trash and version history.
- Command Deck global shortcut for finding a prompt and inserting it into the active app, or copying it to the clipboard.
- Browser extension side panel for Chrome, Chromium, Brave, Edge and Firefox, with prompt insertion and "Save Selection as Prompt".
- Clipboard inbox and clip queue with a global hotkey and optional filtering of secret-like text.
- Command-line tool for prompt management, secret inspection, read-only scripts and MCP server mode.
- MCP tools for listing prompts, showing a prompt, using a prompt and inspecting text for secrets.
- A/B testing screens for comparing prompt variants and logging results.
- A text inspector that names detected secrets by kind and line without printing the secret.

## Architecture / How It Works

PromptPro uses a Tauri 1 desktop shell with a Rust backend, a React 18 and TypeScript interface, and SQLite through `rusqlite`. Its database has 14 tables covering prompts, prompt versions, deleted prompts, hotkeys, contexts, app contexts, libraries, shared-library design placeholders, experiments, variants, experiment logs, inbox and settings. The database is not encrypted; Settings exposes its folder and backup controls.

The browser extension talks to the desktop app through a native messaging helper over standard input and output, with no network ports opened. Without the desktop app, the extension keeps working from browser storage. The CLI opens the database read-only for listing and inspection, and needs write permission for add, edit, favorite, delete, restore, import or MCP writes. Every user workflow has an ID in the workflow inventory, and workflows marked verified have end-to-end tests that drive the built app. The 1.1.18 and 1.1.19 releases fixed template-injection flaws where text from files, clips or pages could execute prompt codes; users should not run earlier versions.

## Getting Started

Download the release for your platform from the GitHub Releases page. On macOS, open the `.dmg`, drag PromptPro to Applications and open it; the app is signed and notarized. On Linux, install the `.deb` or run the `.AppImage`. Start the app once before installing the extension so the native messaging helper is registered, then load the unpacked browser extension in developer mode. There is no auto-update, so install new releases the same way.

The quick-start flow is: create a prompt on the Prompts page, press Cmd+Shift+Space on macOS or Ctrl+Shift+Space on Linux to open the Command Deck, type to find the prompt, then press Enter to insert it or Alt+Enter to copy it. On macOS, insertion requires Accessibility permission; until it is granted, the prompt goes to the clipboard. For agents, the docs show a command to register the MCP server with Claude Code.

## Use Cases

1. **Local prompt reuse**: keep a personal library of coding, writing and analysis prompts with variables, versions and fast insertion from any app.
2. **Agent-accessible prompt library**: let a local coding agent fetch and render prompts over MCP while the library stays in a local SQLite file.
3. **Prompt iteration and A/B tests**: save versions of a prompt, compare variants and log results without moving prompts into a cloud service.

## Strengths

- Fully local data store with no network listener from the desktop app's extension bridge.
- Version history, trash restore, variables, contexts and browser extension cover the daily prompt-reuse loop.
- CLI and MCP interfaces make the same library usable from scripts and agents.
- Open-source code, published architecture docs and an end-to-end workflow inventory make the implementation auditable.

## Limitations / When NOT to Use

- The project is new: 2 GitHub stars on 2026-12-28, first repository creation on 2026-12-07 and version 1.1.19. Expect rough edges and rapid changes.
- It supports macOS and Linux only; there is no Windows or Intel Mac build, and the browser extension is installed manually rather than from a store.
- The SQLite database is not encrypted. Do not store secrets or regulated data in prompts, and use the text inspector as a guard rather than a vault.
- There is no hosted cloud sync, team RBAC or server-side canary release. The shared-libraries design is unshipped; teams needing multi-user governance should use a platform such as PromptBranch, PromptKit or Langfuse.
- Two security fixes landed in 1.1.18 and 1.1.19 for template injection. Verify the version before use, and treat prompt template codes as untrusted input.
- This entry found no independent review on 2026-12-28; the evidence is the repository, releases and author launch post.

## Integration Patterns

- Pair PromptPro with a coding agent through its MCP server and keep the agent's write access to prompt updates explicit; use read-only CLI calls for scripts that only need to render prompts.
- Back up the SQLite database and keep exports of prompt text under version control if you need portability to another prompt manager.
- Run `promptpro inspect` or the MCP text-inspection tool on pasted text before sending it to a model, and avoid storing credentials in prompt defaults.

## Resources

- [PromptPro repository](https://github.com/jacob-adm/promptpro)
- [PromptPro documentation](https://github.com/jacob-adm/promptpro/tree/main/docs)
- [PromptPro releases](https://github.com/jacob-adm/promptpro/releases)
- [Architecture overview](https://github.com/jacob-adm/promptpro/blob/main/docs/architecture/README.md)
- [Command-line and MCP manual](https://github.com/jacob-adm/promptpro/blob/main/docs/manual/command-line.md)

## Buzz & Reception

The author published a launch post on LinkedIn on 2026-12-26 describing PromptPro as a real open-source desktop app and noting the 1.1.19 release. The repository had 2 stars on 2026-12-28, and no independent review or benchmark was found. The main documented reception is the author's launch post and the release notes, which emphasize the two template-injection fixes in 1.1.18 and 1.1.19.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
