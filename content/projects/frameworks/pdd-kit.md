---
id: pdd-kit
name: "Proof-Driven Development Kit (PDD Kit)"
version_tracked: "0.0.17"
artifact_type: tool
category: tooling
subcategory: tools
description: "GitHub Next research kit that gives coding agents skills and tools to write, test and prove code against approved logical rules"
github_url: "https://github.com/githubnext/pdd-kit"
license: "MIT"
primary_language: "TypeScript"
org_or_maintainer: "GitHub Next / Microsoft Research"
tags: [agents, code-gen, reasoning, tool-use, experimental]
maturity: experimental
cost_model: open-source
github_stars: 1164
trending_score: 0
last_commit: "2026-12-26"
docs_url: "https://githubnext.com/projects/pdd-kit/"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, reasoning, general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "Coding-agent skill and verifier bridge that turns approved behaviour into proofs in Lean, Verus, LemmaScript, Pulse or Gobra"
best_for:
  - "You want a coding agent to prove a small pure function or boundary condition in Lean, Verus, LemmaScript, Pulse or Gobra and keep the check in CI."
  - "Your team already uses Claude Code, Codex, Copilot CLI or another supported agent and needs a spec-review step before proofs."
avoid_if:
  - "You need a supported production verification product; PDD Kit is a 0.0.x research prototype from GitHub Next and Microsoft Research."
  - "The target behaviour cannot be stated as logical rules you are willing to review, or the proof backend lacks support for the language features in use."
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README, LICENSE (MIT), releases 0.0.14-0.0.17 (2026-12-20 to 2026-12-22), GitHub Next project link, ungh metadata (1,164 stars, created 2026-12-09, pushed 2026-12-26). Install and proof-backend docs checked; no install or proof run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=50939627"
    date: "2026-12-17"
    description: "Proof-Driven Development Kit link reached 3 points on 2026-12-17."
featured: false
status: active
---

## Overview

PDD Kit (Proof-Driven Development Kit) is a research prototype from GitHub Next and Microsoft Research that gives coding agents skills and tools to prove code matches approved logical rules. The repository was created on 2026-12-09 and published 0.0.x releases through 2026-12-22. A developer describes the desired behaviour, the agent writes it as a spec, a verifier checks the implementation, and the proof check can be added to CI.

## Why it's in the Arsenal

Ordinary tests check chosen examples, so a boundary bug can survive a test suite that only samples values near a cutoff. PDD Kit makes formal verification accessible through the coding agent already editing the repository: the agent asks clarifying questions, writes a plan, waits for the human to approve the rules, then invokes the appropriate proof backend. It fills a gap between test runners and specialist proof assistants, and it is honest about what a proof does and does not cover.

## Architecture

The kit supplies agent skills that decide when a task needs a plan, a verifier bridge, and proof backends selected by language: Lean for Lean, Verus for Rust, LemmaScript for TypeScript, Pulse for C and C#, and Gobra for Go. For a larger task the agent writes a plan under `plans/`; after the plan says `Status: ready to prove`, the agent runs the verifier, tests the specification against examples, and adds the check to CI. Reports separate Proven, Tested, Trusted and Not applicable claims. External functions without proofs are listed as the trusted code base, protocol or state-machine work can use a TLA+ model, and separate agents look for cases where the proof passes but the behaviour is still wrong.

## Ecosystem Position

PDD Kit is not an agent runtime or a test framework; it occupies a verification layer between a coding agent and proof tools. Coding-agent harnesses such as [Claude Agent SDK](claude-agent-sdk.md) or [OpenAI Agents SDK](openai-agents-sdk.md) own model calls and tool execution, while PDD Kit adds skills, spec review and proof-backend invocation. Compared with property-based testing, a proof covers every input allowed by the specification, but the guarantee is only as good as the rules and trusted assumptions the human approves. No other catalog entry packages multiple proof backends behind coding-agent skills in this way.

## Getting Started

PDD Kit needs macOS, Linux or Windows, a current Node.js LTS release with npm, and a supported coding agent. On macOS or Linux:

```bash
curl -fsSL https://raw.githubusercontent.com/githubnext/pdd-kit/main/scripts/install.sh | bash
```

On Windows PowerShell:

```powershell
irm https://raw.githubusercontent.com/githubnext/pdd-kit/main/scripts/install.ps1 | iex
```

Open a project in a supported agent and ask `Verify my codebase.` Answer the agent's questions about intended behaviour, review the plan in `plans/`, then send `Prove the plan.` when the plan is ready.

## Key Use Cases

1. **Boundary-condition proof**: verify a shipping-fee rule at exactly the cutoff, where tests at nearby values can miss an off-by-one comparison.
2. **Verified migration**: preserve a shipping or pricing rule while moving checkout into a new service, and ask the agent which behaviours can be proven equivalent.
3. **CI invariant**: add a proof check so a later pull request that removes a discount step fails even when isolated unit tests still pass.

## Strengths

- The human approves the logical rules before proof work starts, making the specification a reviewable artifact rather than hidden agent reasoning.
- One workflow spans Lean, Rust, TypeScript, C, C# and Go through the matching proof tool.
- Reports distinguish proven properties from tested examples and trusted assumptions, which helps reviewers see the guarantee boundary.
- The kit plugs into existing coding-agent workflows such as Claude Code, Codex, Copilot CLI, OpenCode, Gemini CLI and others instead of requiring a new editor.

## Limitations

PDD Kit is an explicitly named research prototype that can change significantly between 0.0.x releases, and it is not a supported production verification product. A proof covers only the rules and assumptions the user approves; a wrong or missing rule can still let proven code do the wrong thing. Not every feature of each language is supported by the underlying proof backend, and a TLA+ model check does not prove the implementation by itself. The installer modifies supported agent configurations and needs Node.js plus a compatible agent, and this entry did not install or run the tool.

## Relation to the Arsenal

PDD Kit complements [Claude Agent SDK](claude-agent-sdk.md) and other coding-agent harnesses by adding a specification and verification workflow instead of replacing the agent loop. Use [OpenAI Agents SDK](openai-agents-sdk.md) or [LangGraph](langgraph.md) when the task is building the agent itself, and reach for PDD Kit when a small, critical function needs a proof that CI can replay. Its split between Proven, Tested and Trusted claims is also a useful vocabulary for any verification-heavy engineering workflow.

## Resources

- [GitHub repository](https://github.com/githubnext/pdd-kit)
- [GitHub Next project page](https://githubnext.com/projects/pdd-kit/)
- [Installation guide](https://github.com/githubnext/pdd-kit/blob/main/docs/getting-started/installation.md)
- [Supported proof backends](https://github.com/githubnext/pdd-kit/blob/main/packages/core/docs/proof-backends.md)
- [Hacker News link](https://news.ycombinator.com/item?id=50939627)
