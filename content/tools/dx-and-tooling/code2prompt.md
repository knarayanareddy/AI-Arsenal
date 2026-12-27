---
id: code2prompt
name: Code2Prompt
type: tool
job:
  - prototyping
description: "Rust CLI and library that turns a codebase into a structured LLM prompt with templates, git context, and token estimates"
url: "https://code2prompt.dev/"
cost_model: open-source
pricing_detail: "MIT-licensed CLI, Rust library, Python SDK, and MCP server; free to run locally, with model inference billed separately by your provider."
tags:
  - code-gen
  - llm
  - local
  - tool-use
free_tier: true
free_tier_limits: "MIT-licensed CLI and libraries are free; no account is required, and model usage is billed by whichever provider receives the prompt."
maturity: production
stack:
  - rust
  - python
self_hostable: true
open_source: true
source_url: "https://github.com/mufeedvh/code2prompt"
docs_url: "https://code2prompt.dev/docs/welcome/"
github_url: "https://github.com/mufeedvh/code2prompt"
alternatives:
  - repomix
  - gitingest
  - codebase-memory-mcp
integrates_with:
  - claude-code
  - openai-codex-cli
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Fast, scriptable repository-to-prompt conversion with templates and token estimates; it prepares context but does not reason about what belongs in the prompt."
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - "You need to turn a filtered repository tree into one prompt for a model, Claude Code skill, or MCP client."
  - "You want Handlebars templates and git diff or log context in the generated prompt."
  - "You need a Rust binary or Python SDK that fits into a script or agent pipeline."
avoid_when:
  - "You need an agent that chooses relevant files automatically, because Code2Prompt packages the files you select and leaves retrieval to you."
  - "Your repository is too large for context even after filtering, since the tool estimates tokens but does not compress or summarise source code."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against its GitHub repo and code2prompt.dev. MIT; 7,802 stars; pushed 2026-12-25; Rust CLI, Python SDK, MCP server, Handlebars templates, token estimates and git context. Independent: CodeTycoon hands-on comparison (https://codetycoon.dev/blog/repomix-vs-gitingest-vs-code2prompt) tested it on one repo; no secret scan. No hands-on test here."
corresponding_project_entry: null
---

## Overview

Code2Prompt converts a codebase into a single formatted prompt for a large language model. It includes a Rust CLI with an interactive TUI, a Rust core library, a Python SDK, an MCP server, and an agent skill. File filtering respects `.gitignore`, templates use Handlebars, and the output includes a source tree, token estimates, and optional git diffs or logs.

## Why It's in the Arsenal

Getting the right files into context is still a manual step in many scripting and CI workflows. Code2Prompt makes that step repeatable: one command can select files with globs, apply a template, include git history, and estimate token count before anything is sent to a model. The Rust core keeps it fast on large trees, and the MCP server and Python SDK let agents and RAG pipelines call the same packaging logic instead of reimplementing it.

## Key Features

- Terminal UI and CLI with include/exclude globs, `.gitignore` handling, and output to stdout, a file, or the clipboard.
- Handlebars templates for output formats, with an automatic source tree and token counting.
- Token estimates use parallel per-file counts and template overhead; the full rendered prompt is not re-tokenised.
- Git integration for diffs, logs, and branch comparisons.
- Rust core library, Python SDK (`code2prompt-rs`), MCP server, and an installable agent skill.

## Architecture / How It Works

The Rust core traverses the selected directory, applies ignore and glob rules, reads supported file formats, and builds a structured representation of paths and contents. A Handlebars template renders that representation, and git metadata is attached when requested. The CLI wraps the core with a TUI and output adapters; the Python package exposes the same engine as a native module; and the MCP server runs the conversion as a local service for agent clients. Because token counts are estimated per file rather than by tokenising the final rendered string, actual prompt length can differ from the estimate.

## Getting Started

Install with Cargo or Homebrew, then generate a prompt from the current directory:

```bash
cargo install code2prompt
code2prompt . --output-file prompt.txt
```

Use `-c` to copy the output to the clipboard. For scripted agent use, install the optional skill with `npx skills add mufeedvh/code2prompt` or run the MCP server.

## Use Cases

- Packaging a small service or module for an architectural review prompt with a token budget in mind.
- Generating a git-diff context bundle for a pull-request review task.
- Letting an agent retrieve scoped repository context through the MCP server without loading the whole repo.
- Building a repeatable prompt bundle in a Python pipeline for batch code analysis.

## Strengths

- A single Rust binary handles large repositories quickly and produces deterministic output for the same filters.
- Templates and git metadata allow different prompt shapes without custom scripts.
- The MCP server and Python SDK use the same core, so agent and pipeline workflows stay consistent.
- Token estimates and include/exclude controls make context budgeting visible before spending model tokens.

## Limitations / When NOT to Use

The tool packages the files you choose; it does not rank relevance, summarise code, or decide which files a question needs. The token estimate is approximate and excludes the JSON output envelope, so tight context limits need a safety margin. Large monorepos still require careful globs, and binary or unsupported formats need preprocessing. It does not scan for secrets or compress code; CodeTycoon's comparison found it sent a planted fake credential, while Repomix removed one. It is not a prompt manager or evaluation platform; once a prompt is generated, versioning, testing, and deployment remain external concerns. The CLI and MCP server run locally and have no hosted dashboard.

## Integration Patterns

- Store a small set of Handlebars templates in the repository and select one per review or refactor task.
- Use `.gitignore` plus explicit include globs to keep generated files and lockfiles out of prompts.
- Run Code2Prompt inside CI to attach a source bundle to an automated review job, then enforce a token ceiling.
- Expose the MCP server to coding agents so they can request a scoped context bundle instead of reading files one by one.

## Resources

- [Code2Prompt documentation](https://code2prompt.dev/docs/welcome/)
- [Code2Prompt GitHub repository](https://github.com/mufeedvh/code2prompt)
- [Code2Prompt website](https://code2prompt.dev/)

## Buzz & Reception

The Code2Prompt repository had 7,802 stars and a push on 2026-12-25 (ungh.cc snapshot). CodeTycoon ran it against Repomix and Gitingest on one repository on 2026-12-12; it confirmed templates, git diffs, token map and TUI, and found it included a planted fake credential that Repomix removed.
