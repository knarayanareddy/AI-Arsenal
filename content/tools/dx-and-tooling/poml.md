---
id: poml
name: POML
type: tool
job:
  - prompt-management
  - structured-output
description: "Microsoft's Prompt Orchestration Markup Language for structured prompts, data embedding, styling, and Python/Node SDKs"
url: "https://microsoft.github.io/poml/"
cost_model: open-source
pricing_detail: "MIT-licensed Python and Node SDKs plus VS Code extension; free to use, with model API costs billed separately by your provider."
tags:
  - llm
  - structured-output
  - orchestration
free_tier: true
free_tier_limits: "MIT-licensed SDKs and VS Code extension are free; testing prompts calls the model provider you configure."
maturity: beta
stack:
  - typescript
  - python
self_hostable: true
open_source: true
source_url: "https://github.com/microsoft/poml"
docs_url: "https://microsoft.github.io/poml/"
github_url: "https://github.com/microsoft/poml"
alternatives:
  - baml
  - instructor
  - dspy
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "A well-documented way to version prompts as structured documents with data and styling, but it renders prompts rather than managing evaluation or production traffic."
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - "Your prompts embed documents, tables, or images and you want semantic markup instead of string concatenation."
  - "You want to change formatting or verbosity with stylesheets without rewriting the underlying task logic."
  - "Your team uses both Python and TypeScript and wants one prompt source rendered by either SDK."
avoid_when:
  - "You only send short plain-text prompts and have no templating or data-embedding pain, since POML adds a parser and file format."
  - "You need an end-to-end prompt evaluation, deployment, or observability platform; POML stops at the prompt document and SDK."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against github.com/microsoft/poml and microsoft.github.io/poml. MIT; 4,963 stars; pushed 2026-12-21; Python/Node SDKs and VS Code extension; paper arXiv:2508.13948. Independent: Better Stack deep dive (https://betterstack.com/community/guides/ai/poml-markup). No hands-on test."
corresponding_project_entry: null
---

## Overview

POML is a markup language from Microsoft for writing prompts as structured documents. It uses HTML-like components such as `<role>`, `<task>`, `<example>`, `<document>`, and `<img>`, adds a CSS-like stylesheet system for presentation, and includes a templating engine with variables, loops, conditionals, and local definitions. SDKs render POML in Python and Node.js, and a VS Code extension previews and tests prompts.

## Why It's in the Arsenal

Prompt code often becomes string concatenation with untracked formatting rules. POML separates task content from presentation and data sources, so a prompt can be readable in review and still render differently for different models. Its data components handle tables, documents, and images directly, and its templating engine covers dynamic inputs. That makes it relevant to teams that treat prompts as source files, though it is a document format rather than an evaluation or deployment system.

## Key Features

- Semantic prompt components for roles, tasks, examples, documents, tables, images, and output formats.
- Stylesheet support for changing verbosity or syntax presentation without editing task instructions.
- Templating with `{{ }}` variables, `for` loops, `if` conditionals, and `<let>` bindings.
- Python SDK (`poml`), Node.js SDK (`pomljs`), and a VS Code extension with syntax highlighting, completion, diagnostics, live preview, and testing.
- Paper and examples, plus community implementations in Rust, Ruby, and Julia.

## Architecture / How It Works

A `.poml` file is parsed into a component tree, evaluated against variables and data sources, and rendered into the message format expected by an LLM provider. Stylesheets apply presentation rules to the tree, while the templating layer resolves variables and control flow before rendering. The SDK exposes the renderer for Python and Node.js applications; the VS Code extension embeds the same toolkit and talks to configured model providers so a prompt can be tested in-editor. External files and images are resolved relative to the document, and model credentials stay in the editor settings or application environment.

## Getting Started

Install the Python package or Node package, then render a `.poml` file from code:

```bash
pip install poml
```

For editor previews and interactive testing, install the POML extension from the VS Code Marketplace and set the model provider, API key, and endpoint in settings. The README shows a minimal `<poml>` document with role, task, image, and output-format components.

## Use Cases

- Rendering the same evaluation prompt in a compact or verbose style for different models without duplicating the task text.
- Embedding a CSV table or a document image into a prompt with consistent formatting and structure.
- Letting product and prompt engineers edit structured prompt files in VS Code with previews before code review.
- Generating data-driven few-shot prompts in a Python or TypeScript service using loops and conditionals.

## Strengths

- Structure is visible in diffs, which makes prompt review easier than reading concatenated Python strings.
- Stylesheets decouple formatting experiments from the core prompt logic.
- The same document can be rendered from both Python and Node.js services.
- VS Code tooling provides diagnostics and an interactive path that plain template files lack.

## Limitations / When NOT to Use

POML is a prompt authoring and rendering format, not a hosted management, tracing, or evaluation service. Its VS Code testing path requires a configured model provider and endpoint, and no model calls happen without credentials. The project is research-origin and its SDKs and syntax may change before a 1.0 release. Styles and components are specific to POML, so prompts must be ported rather than reused directly in other frameworks. The Microsoft CLA and trademark terms also apply to contributions and branding.

## Integration Patterns

- Store `.poml` prompts beside application code and render them at runtime with the Python or Node SDK.
- Keep model-specific styling in separate stylesheets and select one from configuration.
- Use the VS Code extension to iterate on prompts, then pin the rendered output in tests.
- Pair POML with an evaluation or tracing tool when production scoring and rollout control are needed.

## Resources

- [POML documentation](https://microsoft.github.io/poml/)
- [POML GitHub repository](https://github.com/microsoft/poml)
- [POML paper (arXiv:2508.13948)](https://arxiv.org/abs/2508.13948)

## Buzz & Reception

The POML repository had 4,963 stars and a push on 2026-12-21 (ungh.cc snapshot). It has an academic paper and Microsoft-backed tooling, but no independent third-party review was fetched for this draft on 2026-12-26.
