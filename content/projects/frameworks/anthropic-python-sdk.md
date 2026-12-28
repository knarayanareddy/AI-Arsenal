---
id: anthropic-python-sdk
name: Anthropic Python SDK
version_tracked: null
artifact_type: library
category: llms
subcategory: libraries
description: "Official Python client for the Claude API with sync and async clients, streaming, tool use and typed responses"
github_url: "https://github.com/anthropics/anthropic-sdk-python"
license: Apache-2.0
primary_language: Python
org_or_maintainer: Anthropic
tags: [anthropic, llm, tool-use, streaming]
maturity: production
cost_model: open-source
github_stars: 4238
github_stars_last_30d: 15
trending_score: 31
last_commit: "2026-12-22"
docs_url: "https://platform.claude.com/docs/en/api/sdks/python"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "Vendor-maintained Python client for Anthropic's Claude API, exposing Messages and related resources as typed SDK calls"
best_for:
  - "Your Python service speaks directly to the Claude API and needs the vendor client with typed content blocks, streaming and both sync and async entry points."
  - "You want to send tool definitions, handle tool-use blocks and manage long-running batch calls without writing HTTP handling yourself."
avoid_if:
  - "You need the Claude Code filesystem-and-shell agent loop rather than raw model calls; Claude Agent SDK wraps that runtime instead."
  - "You need one client for OpenAI, Gemini and local models; a multi-provider abstraction or gateway is a better fit."
upstream_dependencies: []
downstream_consumers: []
alternatives: [openai-python-sdk, google-genai-sdk, claude-agent-sdk]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub README and platform docs (4,223 stars, pushed 2026-12-22, Apache-2.0, Python 3.10+, v1 migration). Independent: SU8 Codes guide (https://www.su8.codes/blog/anthropic-python-sdk) checked install, streaming and tools on v2.16.0. No live API call."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

The Anthropic Python SDK is Anthropic's official Python client for the Claude API. It wraps the Messages API and related endpoints in typed Python objects, with environment-based key handling and a migration path from the 0.x releases to the current major version. The README shows a minimal `messages.create` call and directs developers to the Claude API SDK documentation for the full surface.

## Why it's in the Arsenal

Teams building directly on Claude need a reliable baseline for typing, authentication and API versioning. This SDK is that baseline, and it is also the lower layer under many agent frameworks that support Anthropic models. Cataloguing it beside Claude Agent SDK separates two different choices: a model API client versus an embedded coding-agent runtime. That distinction prevents teams from adopting the heavier agent SDK when a plain API client is enough.

## Architecture

The client is instantiated with an API key or from `ANTHROPIC_API_KEY` in the environment. Applications call resource methods such as `client.messages.create()` with a model identifier, `max_tokens` and a list of role/content messages; responses arrive as typed content blocks rather than untyped dictionaries. The package supports synchronous and asynchronous clients, streaming responses, tool-use blocks and batch message workflows, and it ships a migration guide for projects moving from 0.x to v1. Python 3.10 or newer is required. Model identifiers and API versions are passed by the caller, so an application can pin a model while upgrading the client independently.

## Ecosystem Position

Anthropic Python SDK overlaps with OpenAI Python SDK and Google Gen AI SDK as a first-party direct client, with each targeting a different provider. It is upstream of Claude Agent SDK, which uses Anthropic's models and Claude Code runtime to run an agent loop; the SDK alone does not decide tools, file edits or session state. Multi-provider gateways and routers compete with direct SDK use by adding fallback and spend control, while agent frameworks such as Pydantic AI or LangGraph can layer orchestration over this client. It is a building block, not a competitor to MCP protocol libraries.

## Getting Started

```bash
pip install anthropic
```

```python
import os
from anthropic import Anthropic

client = Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))
message = client.messages.create(
    max_tokens=1024,
    model="claude-opus-5-6",
    messages=[{"role": "user", "content": "Hello, Claude"}],
)
print(message.content)
```

Check the current model catalogue in Anthropic's documentation; the model string above follows the README snapshot used for this entry.

## Key Use Cases

1. **Direct Claude backend**: call the Messages API from a Python service with typed content blocks and a single vendor dependency.
2. **Tool-calling application**: declare tools and process tool-use blocks in your own orchestration loop without adopting a full agent framework.
3. **Batch or streaming workloads**: use batch message calls for offline jobs and streaming for interactive responses through the same client family.
4. **Framework lower layer**: keep the vendor SDK available for debugging or fallback when an agent framework's provider adapter hides request details.

## Strengths

- Official vendor maintenance keeps request and response types aligned with the Claude API.
- The Python 3.10+ client covers synchronous and asynchronous usage with familiar resource methods.
- A published migration guide and major-version boundary make upgrades from 0.x explicit.
- The package stays at the API-client layer, leaving orchestration choices to the application.

## Limitations

- The SDK is Anthropic-specific and does not provide cross-provider routing, fallback or spend governance.
- Model IDs and API behaviour evolve on the provider's schedule; services should pin client versions and review Anthropic's deprecation notices.
- Agent-style features such as filesystem editing and shell execution belong to Claude Agent SDK or another runtime, not to this library.
- This entry reviewed the README and docs but did not make a live API call or test batch or tool-use flows.

## Relation to the Arsenal

Anthropic Python SDK is a library-phase entry beside OpenAI Python SDK and Google Gen AI SDK. Use it for direct Claude API access; choose Claude Agent SDK when the requirement is the Claude Code agent loop, and a gateway when multiple providers must sit behind one endpoint. Agent frameworks such as Pydantic AI or LangGraph can consume this client when they need Anthropic support.

## Resources

- [GitHub repository](https://github.com/anthropics/anthropic-sdk-python)
- [Anthropic Python SDK documentation](https://platform.claude.com/docs/en/api/sdks/python)
- [0.x to v1 migration guide](https://github.com/anthropics/anthropic-sdk-python/blob/main/MIGRATION.md)
