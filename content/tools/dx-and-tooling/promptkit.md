---
id: promptkit
name: PromptKit
type: tool
job:
  - prompt-management
description: "Microsoft's MIT-licensed library of composable personas, protocols, formats, and task templates for engineering prompts"
url: "https://github.com/microsoft/PromptKit"
cost_model: open-source
pricing_detail: "MIT-licensed prompt component library, CLI, and agent skills; free to use, with model usage billed by the LLM CLI or provider you connect."
tags:
  - llm
  - structured-output
  - agents
  - tool-use
free_tier: true
free_tier_limits: "MIT-licensed components, CLI, and skills are free; interactive workflows use your existing Copilot, Claude Code, or Codex CLI and its model access."
maturity: beta
stack:
  - typescript
self_hostable: true
open_source: true
source_url: "https://github.com/microsoft/PromptKit"
docs_url: "https://github.com/microsoft/PromptKit"
github_url: "https://github.com/microsoft/PromptKit"
alternatives:
  - poml
  - promptlayer
  - promptbranch
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: watching
verdict_rationale: "A well-structured component model for engineering prompts, but it is a young library rather than a runtime platform and depends on an external coding CLI for interactive use."
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - "You want to assemble prompts from reusable personas, reasoning protocols, output formats, and task templates instead of writing one long string."
  - "You run prompts inside Copilot CLI, Claude Code, or Codex CLI and want an interactive workflow for specs, code review, or drift audits."
  - "You want prompts stored as reviewable Markdown and YAML components in git."
avoid_when:
  - "You need a hosted prompt registry with runtime deployments and online evaluation, because PromptKit has no server component."
  - "You need a generic chatbot prompt library; PromptKit is aimed at software and engineering workflows with structured protocols and taxonomies."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against github.com/microsoft/PromptKit and releases. MIT; 157 components (15 personas, 48 protocols, 21 formats, 5 taxonomies, 64 templates); npx CLI; v0.6.0 hardware workflow. Independent Sashiko issue #313 (https://github.com/sashiko-dev/sashiko/issues/313) records a PromptKit PR informed by its review skill. No hands-on test."
corresponding_project_entry: null
---

## Overview

PromptKit is a Microsoft open-source library that treats prompts as composed engineering artifacts. It separates a persona, reasoning protocols, output formats, taxonomies, and task templates, then assembles them through a manifest and bootstrap prompt. The repository includes an npx CLI for searching and assembling components and interactive workflows that run inside Copilot CLI, Claude Code, or Codex CLI.

## Why It's in the Arsenal

Long prompts tend to mix identity, reasoning method, output schema, and domain rules into one hard-to-review block. PromptKit makes those layers explicit and reusable. Its protocols include anti-hallucination, instruction-fidelity, self-verification, adversarial falsification, and traceability audits; templates cover requirements documents, code review, protocol engineering, and maintenance workflows. The library is useful as a reference for prompt architecture even if a team does not adopt its CLI.

## Key Features

- Five component layers: personas, protocols, formats, taxonomies, and templates, indexed by `manifest.yaml`.
- About 157 components, including 15 personas, 48 protocols, 21 formats, 5 taxonomies, and 64 templates.
- npx CLI for listing, searching, showing, and assembling prompts with parameter values.
- Three interactive lifecycle workflows: bootstrap specs from a repository, evolve them under change, and detect specification drift.
- Compatible with GitHub Copilot CLI skills, Claude Code (manual bootstrap), Codex CLI, or manual prompt copy-paste.

## Architecture / How It Works

Each template references a persona, one or more reasoning protocols, an optional taxonomy, and an output format. The manifest indexes every component and its cross-references. `bootstrap.md` reads the manifest and asks the LLM which components a task needs, then assembles them into a single prompt. Interactive workflows are Markdown procedures with phases, adversarial audits, and verification steps rather than executable orchestration code. The npx CLI is a thin Node.js wrapper that resolves and prints assembled prompts; tests in the repository compare generated prompts with known-good references.

## Getting Started

Run the CLI without cloning the repository, or launch interactive mode to detect a supported LLM CLI:

```bash
npx @alan-jowett/promptkit
npx @alan-jowett/promptkit search "code review"
```

Claude Code users are instructed to open the repository and run `claude "Read and execute bootstrap.md"` because Claude Code lacks CLI skills. The full component catalogue can be browsed with `list --all`.

## Use Cases

- Assembling a specification-traceability audit prompt that checks requirements, design, and validation documents for drift.
- Giving a coding agent a code-review prompt with explicit anti-hallucination and self-verification protocols.
- Bootstrapping requirements and design documents from an unfamiliar repository.
- Maintaining prompt components as versioned Markdown files that can be reviewed like source code.

## Strengths

- The separation of persona, protocol, format, and template makes prompt design modular and inspectable.
- Protocols and taxonomies encode domain-specific failure modes rather than generic instructions.
- Components live in git as plain files, so changes are diffable and can be reviewed in pull requests.
- Works with multiple coding CLIs and can be used manually with any LLM.

## Limitations / When NOT to Use

PromptKit is a library and workflow pattern, not a service; it provides no hosted storage, access control, runtime deployment, A/B testing, or production trace capture. Interactive mode needs a supported LLM CLI, and Claude Code requires a manual bootstrap rather than a skill. The component library is focused on software and engineering documents, with hardware and protocol examples that may be irrelevant to product or marketing teams. At roughly 120 stars and launched in March 2026, it has limited external adoption and no independent evaluation of prompt outcomes.

## Integration Patterns

- Use the npx CLI in a build step to assemble a prompt for a specific task, then pass the output to a model in a script.
- Keep project-specific components in a fork or overlay while tracking upstream templates as a reference.
- Invoke the spec-extraction or maintenance workflow inside a coding agent on a schedule to detect drift.
- Pair PromptKit with an evaluation tool to measure whether a composed prompt actually improves task results.

## Resources

- [PromptKit GitHub repository](https://github.com/microsoft/PromptKit)
- [PromptKit bootstrap file](https://github.com/microsoft/PromptKit/blob/main/bootstrap.md)
- [PromptKit manifest](https://github.com/microsoft/PromptKit/blob/main/manifest.yaml)

## Buzz & Reception

The PromptKit repository had 120 stars and a push on 2026-10-28 (ungh.cc snapshot). Microsoft-published open-source project; external adoption is still thin, though an unrelated Sashiko issue records a PromptKit PR informed by its review skill (2026-07-08): https://github.com/sashiko-dev/sashiko/issues/313. No independent outcome evaluation found.
