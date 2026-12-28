---
id: freehand
name: Freehand
version_tracked: null
artifact_type: tool
category: agents
subcategory: autonomous
description: "Minimal shell-only agent harness that gives the model bash, self-managed context and timeouts instead of preset workflows"
github_url: "https://github.com/microsoft/FreeHand"
license: MIT
primary_language: Python
org_or_maintainer: Microsoft
tags: [agents, tool-use, local, efficiency]
maturity: beta
cost_model: open-source
github_stars: 14984
github_stars_last_30d: 255
trending_score: 50
last_commit: "2026-12-28"
docs_url: "https://microsoft.github.io/FreeHand/"
demo_url: null
paper_url: "https://arxiv.org/abs/2612.02442"
paper_id: null
phase: agent-system
domain: [general-purpose]
relation_to_stack: [deploy-as-is, study-and-reference]
health_signals: [org-backed, research-origin, actively-maintained, community-driven]
ecosystem_role:
  - "Research harness that reduces the agent loop to one bash tool, a short runtime prompt and model-managed memory"
best_for:
  - "You want to test how much scaffolding a frontier model actually needs on shell, coding and OS tasks"
  - "You prefer a single bash tool and explicit model-set timeouts over a large fixed tool schema and automatic compaction"
  - "You are researching agent harness design and want a small, inspectable implementation with published benchmarks"
avoid_if:
  - "You need a sandbox or approval prompt before shell commands; Freehand runs with your permissions and has no built-in sandbox"
  - "You run untrusted repositories or prompts without a container, VM or separate user account"
  - "You need a polished IDE integration, a large plugin ecosystem or vendor support with an SLA"
upstream_dependencies: []
downstream_consumers: []
alternatives: [mini-swe-agent, opencode, deepseek-harness]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README, project page, arXiv 2612.02442 and ungh.cc (14,729 stars; MIT; push 2026-12-26). Independent: Orange Tomato analysis (https://orange-tomato.com/articles/freehand-least-deciding-harness) notes author-run benchmark gains and reversals on cheaper models. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Freehand is a Microsoft research harness built on the Bitter Lesson argument: preset workflows help weaker models but can constrain frontier models. It gives the model one `bash` tool, a short descriptive runtime prompt, control over command timeouts and detached jobs, and responsibility for managing its own context. Automatic compaction remains optional and is off by default.

## Why it's in the Arsenal

Most agent frameworks accumulate tools, workflow prompts and context policies. Freehand is the opposing design point, and it makes that argument testable with a small codebase, a paper and benchmark results. It belongs in the Arsenal as both a runnable harness and a reference implementation for anyone deciding how much scaffolding their model needs on shell and computer-use tasks.

## Architecture

The README describes the design as one shell, model-owned memory and a meter. Instead of dozens of named tools, the model receives a `bash` tool and builds what it needs from the shell. Instead of fixed timeout and polling rules, the model sets each command's timeout and may run jobs detached. Instead of automatic compaction at a threshold, the model manages context at runtime; compaction is available as an opt-in setting. The model provider layer is configurable, and the product ships as a local Python tool with a terminal interface and a beta desktop app.

Security is deliberately minimal: commands run as the current user with access to files, network, credentials and environment variables. The README states there is no sandbox and no approval prompt, and recommends a container or VM for untrusted code. Repository content is treated as untrusted input, `AGENTS.md` and project skills load only in trusted folders, and the tool sends no telemetry beyond configured model and MCP endpoints, apart from fetching site favicons for web links in replies.

## Ecosystem Position

Freehand competes with coding and general-purpose harnesses such as mini-swe-agent, OpenCode and DeepSeek Harness. Compared with OpenCode, it has fewer built-in tools and no editor or provider marketplace; compared with mini-swe-agent, it also exposes a desktop app and a model-owned context policy from a published research program. The main difference is architectural: Freehand treats workflow design as model work, not harness configuration. It is not a multi-agent orchestrator, a sandboxed execution service or a project-management layer like Paperclip.

## Getting Started

Install the Python package with `pip install freehand-ai` or `uv tool install freehand-ai`, then run it in the repository or directory where you want the agent to work. The README also links the project page for the desktop beta, provider configuration and benchmark commands. Start in a disposable container or a non-sensitive repository: every shell command runs with your account's permissions.

```bash
pip install freehand-ai
# Then start Freehand from the directory the agent should work in.
```

Check the provider settings before the first run. The README notes that model service access, MCP servers and provider keys are configured locally; no hosted control plane is required.

## Key Use Cases

1. **Harness research**: compare model performance with minimal prompting and one shell tool against a workflow-heavy harness on the same benchmarks.
2. **Local shell automation**: run an agent against a disposable checkout or container where it can install packages, edit files and execute tests freely.
3. **Benchmark reproduction**: use the published commands and provider configuration to inspect the author-reported Terminal-Bench and OSWorld comparisons.

## Strengths

- Small, inspectable design makes the effect of individual harness decisions easier to study.
- One bash tool avoids loading a large tool schema and lets the model compose commands as needed.
- Model-managed timeouts and detached jobs avoid hard-coded limits that may not fit the task.
- Explicit security documentation states the lack of a sandbox and recommends container or VM isolation.

## Limitations

- The absence of a sandbox or approval prompt makes Freehand dangerous on untrusted repositories, prompts or hosts with valuable credentials.
- A model that manages its own context can still lose critical state; less capable models may perform worse without workflow scaffolding.
- Benchmark results in the README and paper are author-run; no independent reproduction was verified for this entry.
- Desktop app support is labeled beta, and the local tool is primarily a terminal workflow.
- The README notes that trusted folders and `AGENTS.md` loading depend on user-controlled trust decisions; a mistake can expose repository content to the model.

## Relation to the Arsenal

Freehand belongs in agent-systems beside mini-swe-agent, OpenCode and DeepSeek Harness. It is the minimal end of the harness spectrum, complementing larger orchestration systems and the sandbox and guardrail patterns covered elsewhere in the Arsenal. Use the linked paper as a research reference when choosing between model-managed and harness-managed planning.

## Resources

- [Project page and documentation](https://microsoft.github.io/FreeHand/)
- [Paper: Freehand: The Bitter Lesson Comes to Agent Harnesses](https://arxiv.org/abs/2612.02442)
- [GitHub repository](https://github.com/microsoft/FreeHand)
- [PyPI package](https://pypi.org/project/freehand-ai/)
