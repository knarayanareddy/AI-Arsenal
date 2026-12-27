---
id: serena
name: Serena
type: tool
job:
  - prototyping
description: "Open-source MCP toolkit that gives coding agents semantic code retrieval, symbol editing, and refactoring"
url: "https://oraios.github.io/serena/"
cost_model: open-source
pricing_detail: "Open-source under GPL-3.0-or-later with MIT-licensed SolidLSP; free to run locally, with an optional paid JetBrains plugin."
tags:
  - code-gen
  - agents
  - tool-use
  - mcp
  - local
free_tier: true
free_tier_limits: "Serena and the language-server backend are free; the optional JetBrains plugin is paid with a free trial."
maturity: production
stack:
  - python
self_hostable: true
open_source: true
source_url: "https://github.com/oraios/serena"
docs_url: "https://oraios.github.io/serena/"
github_url: "https://github.com/oraios/serena"
alternatives:
  - context7
  - codebase-memory-mcp
  - repomix
  - code2prompt
integrates_with:
  - claude-code
  - openai-codex-cli
  - gemini-cli
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Gives any MCP client IDE-level symbol tools and works with 40+ languages; the GPL licence and optional paid JetBrains backend are the main adoption tradeoffs."
status: active
phase: dx-and-tooling
audience:
  - production
  - prototype
best_when:
  - "Your coding agent has an MCP client and needs symbol lookup, reference search, and semantic edits in a large codebase."
  - "You want language-server-backed navigation across many languages without giving the agent line-number search tools."
  - "You need a memory and project configuration layer that works beside AGENTS.md and existing agent instructions."
avoid_when:
  - "You need an all-in-one coding agent, because Serena supplies tools to an LLM client rather than its own model loop."
  - "Your organisation cannot accept GPL-3.0-or-later obligations for the application code, since only SolidLSP is MIT licensed."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against github.com/oraios/serena and oraios.github.io/serena. 32,545 stars; pushed 2026-12-23; GPL-3.0-or-later, MIT SolidLSP; 40+ language LSP; optional paid JetBrains plugin; MCP stdio/HTTP. Independent paired 550-task test (https://tianhuil.github.io/blog/does-serena-improve-efficiency) found no pass-rate gain and 21% higher cost. No hands-on test."
corresponding_project_entry: null
---

## Overview

Serena is a model context protocol server and Python toolkit that gives coding agents IDE-like capabilities. It exposes symbol search, reference lookup, diagnostics, semantic editing, safe refactoring, and memory through MCP so clients such as Claude Code, Codex, OpenCode, Gemini CLI, Cursor, and JetBrains assistants can work at the symbol level instead of reading whole files.

## Why It's in the Arsenal

Text search and whole-file reads are expensive and error-prone for large codebases. Serena puts a language-server abstraction between the agent and the repository, so a rename or reference lookup becomes one semantic tool call instead of a chain of grep and edit turns. It works with any MCP client, supports more than 40 languages through LSP, and offers a paid JetBrains backend for deeper IDE analysis. That makes it a practical upgrade for existing agents without replacing the agent loop.

## Key Features

- Symbol-level tools: find symbol, file symbol overview, find references, find declaration, find implementations, and diagnostics.
- Semantic edits: replace symbol body, insert before or after a symbol, safe delete, and symbol rename.
- Optional JetBrains plugin for type hierarchy, dependency search, file moves, inlining, and interactive debugging.
- Memory management for knowledge shared across sessions and projects, plus configurable tool sets per client.
- Language-server backend covering 40+ languages, including Python, TypeScript, Go, Rust, Java, C/C++, C#, Kotlin, Ruby, Swift, and Scala.

## Architecture / How It Works

Serena runs as an MCP server over stdio or HTTP. For each project it starts or connects to language servers through SolidLSP, maps symbols and references, and registers tools with the MCP client. Client configuration and project YAML choose the active tool set, language backend, and memory settings. When the JetBrains plugin is selected, the server routes retrieval, refactoring, and debugging calls into the IDE's analysis engine instead of open-source language servers. Because tools are namespaced by project, agents can query dependencies and external projects without reading unrelated source.

## Getting Started

Serena is managed with `uv`, then initialised and connected to an MCP client:

```bash
uv tool install -p 3.13 serena-agent
serena init
```

`serena init` selects the language-server backend by default; pass `-b JetBrains` to use the paid plugin. Register the launch command or HTTP URL in your MCP client's configuration.

## Use Cases

- Renaming a symbol across a Python monorepo with one atomic MCP call instead of multi-file search and replace.
- Letting a terminal coding agent inspect call graphs and diagnostics before editing a Java or TypeScript service.
- Keeping long-lived project notes in Serena's memory so a new session can retrieve architecture decisions.
- Running an agent against a client that has no native code-indexing tools, such as a generic desktop MCP client.

## Strengths

- The MCP boundary means one setup serves Claude Code, Codex, Gemini CLI, IDEs, and desktop clients.
- Symbol tools cut context usage and avoid brittle regex edits on large files.
- Broad language coverage comes from existing open-source language servers, so no per-language agent plugin is needed.
- Per-project modes and tool filtering keep the exposed tool list small for clients with tight context budgets.

## Limitations / When NOT to Use

Serena is not a coding agent: it needs an LLM client that supports MCP and a model to decide what to do. The application is GPL-3.0-or-later, with only SolidLSP under MIT, which matters for redistribution or embedding. Some advanced capabilities, including move, inline, type hierarchy for external deps, and interactive debugging, require the paid JetBrains plugin; Rider and CLion are unsupported. Language-server coverage depends on installing the right server and toolchain, and some refactorings vary by language. There is no hosted service or built-in evaluation harness.

## Integration Patterns

- Add Serena as an MCP server in the agent's config and disable overlapping built-in file tools to keep the tool set focused.
- Enable only the retrieval and editing tools a task needs through project YAML to reduce tool-selection noise.
- Pair symbol-level edits with the agent's test command so semantic changes are verified after each step.
- Use the JetBrains backend when Java or Kotlin refactoring precision matters, and keep LSP for other languages.

## Resources

- [Serena documentation](https://oraios.github.io/serena/)
- [Serena GitHub repository](https://github.com/oraios/serena)
- [Serena tools reference](https://oraios.github.io/serena/01-about/035_tools.html)

## Buzz & Reception

Serena's repository had 32,545 stars and a push on 2026-12-23. The README includes agent-authored testimonials and a self-run evaluation; those are first-party. Independent test: Michael Li's [paired 550-task comparison](https://tianhuil.github.io/blog/does-serena-improve-efficiency) found no meaningful pass-rate change while typical task cost and time rose 21%.
