---
id: claude-agent-sdk
name: Claude Agent SDK for Python
version_tracked: null
artifact_type: framework
category: agents
subcategory: agent-frameworks
description: "Anthropic's Python SDK that drives the Claude Code agent runtime with async queries, in-process MCP tools and hooks"
github_url: "https://github.com/anthropics/claude-agent-sdk-python"
license: MIT
primary_language: Python
org_or_maintainer: Anthropic
tags: [agents, anthropic, tool-use, mcp, orchestration]
maturity: beta
cost_model: open-source
github_stars: 8898
github_stars_last_30d: 33
trending_score: 33
last_commit: "2026-12-28"
docs_url: "https://platform.claude.com/docs/en/agent-sdk/python"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Anthropic-maintained Python embedding of the Claude Code agent runtime for application and workflow developers"
best_for:
  - "You want Claude Code's file-editing and shell tool loop embedded in a Python service, scheduler or internal developer tool."
  - "You need process-local custom tools and lifecycle hooks without operating additional MCP server subprocesses."
avoid_if:
  - "You need a model-agnostic agent abstraction that can swap between Anthropic, OpenAI and local models under one API."
  - "Your runtime cannot bundle or invoke the Claude Code CLI; the SDK drives that agent runtime rather than being a standalone HTTP model client."
upstream_dependencies: []
downstream_consumers: []
alternatives: [openai-agents-sdk, google-adk, pydantic-ai]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub README and API (8,865 stars, pushed 2026-12-24, MIT), platform docs. Independent: Brandefense tutorial (https://brandefense.io/blog/claude-agent-sdk-python-triage-agent) runs query(), an MCP server, a hook and approval; 4 turns/$0.0274. No live agent run here."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Claude Agent SDK for Python is Anthropic's package for calling the Claude Code agent from Python code. The distribution bundles the Claude Code CLI and exposes both a one-shot async iterator (`query()`) and a bidirectional client (`ClaudeSDKClient`). Applications can configure working directories, system prompts, allowed tools and custom tool servers while the underlying CLI performs file edits and command execution.

## Why it's in the Arsenal

Teams that already trust Claude Code for repository work often want the same tool loop inside a batch job or internal service instead of an interactive terminal. This SDK packages that runtime with Python-level control. It also makes custom tools and hooks first-class, which matters when an agent action must pass through an application's own audit or approval logic.

## Architecture

`query()` launches a session, sends one prompt and yields typed message objects as an async iterator. `ClaudeSDKClient` keeps a session open for multiple turns and adds two extension points. Custom tools are Python functions decorated with `@tool`, collected by `create_sdk_mcp_server()` and exposed to Claude as an in-process MCP server, avoiding a separate subprocess and IPC hop. Hooks are Python callbacks that run at lifecycle points and can observe or constrain agent actions. `ClaudeAgentOptions` lets callers set the working directory, system prompt, CLI path and pre-approved tools; README notes that `allowed_tools` pre-approves a tool for execution but does not control whether it is available.

## Ecosystem Position

This SDK sits at the agent-runtime layer, beneath application code and above Anthropic's model API. It differs from OpenAI Agents SDK, Google ADK and Pydantic AI because those frameworks expose provider abstractions that can target multiple models, while this package is explicitly tied to the Claude Code CLI and Claude models. It complements MCP servers and FastMCP: external MCP servers remain usable, and in-process SDK MCP servers remove process management for tools that live inside the same Python service.

## Getting Started

```bash
pip install claude-agent-sdk
```

```python
import anyio
from claude_agent_sdk import query, AssistantMessage, TextBlock

async def main():
    async for message in query(prompt="Summarise this repository"):
        if isinstance(message, AssistantMessage):
            for block in message.content:
                if isinstance(block, TextBlock):
                    print(block.text)

anyio.run(main)
```

For multi-turn work, use `ClaudeSDKClient` and define hooks or in-process tools before opening the session.

## Key Use Cases

1. **Repository maintenance jobs**: run a scheduled Python worker that inspects a checkout, edits files and runs tests through the bundled agent runtime.
2. **Domain tools in one process**: expose internal Python functions with `@tool` and an SDK MCP server so tool calls do not require deploying another service.
3. **Audited interactive sessions**: keep a `ClaudeSDKClient` open and attach hooks that log tool requests or block actions outside an allowlist.

## Strengths

- In-process MCP tools avoid subprocess management, IPC overhead and a second deployment unit for Python-only tools.
- The bundled CLI reduces setup work, while `cli_path` still lets operators use a separately managed Claude Code version.
- Two session shapes cover both short queries and stateful, interactive workflows.
- Documentation and release management come from the same vendor that maintains the model and CLI.

## Limitations

- The package is bound to Claude Code and Anthropic's models; switching to another provider means adopting a different agent framework or rewriting the integration.
- Custom tools and hooks are available through `ClaudeSDKClient`, not the simpler `query()` helper, so the richer features require managing a session lifecycle.
- Running the CLI inside a service adds OS, filesystem and permission requirements that a pure HTTP client would not have.
- The SDK is recorded as beta here; method signatures and option names can change between releases, and this review did not execute an agent session.

## Relation to the Arsenal

Claude Agent SDK is a framework-phase peer of OpenAI Agents SDK, Google ADK and Pydantic AI. Prefer one of those when provider portability is the main requirement; prefer this SDK when Claude Code's filesystem agent loop is the product you intend to embed. For protocol-level tool servers, see the MCP Python SDK and FastMCP entries in this folder.

## Resources

- [GitHub repository](https://github.com/anthropics/claude-agent-sdk-python)
- [Claude Agent SDK Python documentation](https://platform.claude.com/docs/en/agent-sdk/python)
- [Repository README](https://github.com/anthropics/claude-agent-sdk-python/blob/main/README.md)
