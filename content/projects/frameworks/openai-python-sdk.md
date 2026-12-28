---
id: openai-python-sdk
name: OpenAI Python SDK
version_tracked: null
artifact_type: library
category: llms
subcategory: libraries
description: "Official OpenAI Python library for Responses, Realtime, streaming, vision and typed API access with sync and async clients"
github_url: "https://github.com/openai/openai-python"
license: Apache-2.0
primary_language: Python
org_or_maintainer: OpenAI
tags: [openai, llm, structured-output, streaming, multimodal]
maturity: production
cost_model: open-source
github_stars: 32475
github_stars_last_30d: 26
trending_score: 32
last_commit: "2026-12-28"
docs_url: "https://platform.openai.com/docs/api-reference"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, general-purpose, multimodal]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Official low-level Python client for OpenAI's model and platform APIs, with synchronous and asynchronous parity"
best_for:
  - "Your Python service calls OpenAI APIs directly and needs typed request and response models, streaming and sync or async clients from the vendor."
  - "You need Responses API, Realtime API or multimodal inputs covered by one maintained client with environment-based authentication."
avoid_if:
  - "You need one API surface for several model vendors; a gateway or multi-provider SDK avoids importing a separate vendor client per provider."
  - "Your runtime is TypeScript or Go; use the matching OpenAI SDK instead of shelling out to Python."
upstream_dependencies: []
downstream_consumers: []
alternatives: [anthropic-python-sdk, google-genai-sdk]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README (32,460 stars, push 2026-12-26, Apache-2.0, Python). Independent: Florian Narr's code review (https://www.codeline.co/thoughts/repo-review/2023/openai-python-sdk-internals) covers SSE streaming and retry internals; a Hacker News thread (https://news.ycombinator.com/item?id=49477212) discusses the v3.0 HTTPX2 migration. No API call tested."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

The OpenAI Python SDK is the vendor's official Python client for its API. README names the Responses API as the primary interface and shows `OpenAI` for synchronous calls and `AsyncOpenAI` for asyncio code. The library supports typed request parameters and response objects, server-sent events for streaming, the Realtime API, vision inputs, pagination and workload identity authentication.

## Why it's in the Arsenal

Most Python teams calling OpenAI start here, yet the client is more than a thin `requests` wrapper: it carries generated types, streaming helpers and transport hooks that shape how production code is written. Documenting it beside multi-provider gateways and agent frameworks gives readers a clear baseline for "direct vendor SDK" versus "abstraction over several vendors." It is also the dependency that many agent frameworks and evaluation tools ultimately call.

## Architecture

The package exposes two mirrored clients: `OpenAI` for synchronous use and `AsyncOpenAI` for asyncio, with matching methods and parameter types. Calls are grouped by API resource; `client.responses.create()` returns typed response data, and `response.output_text` is the convenience accessor shown in the README. Streaming uses server-sent events, and the README has separate sections for Realtime API sessions, vision inputs, typed models, pagination and nested parameters. Authentication normally reads `OPENAI_API_KEY` from the environment, and the README also documents workload identity authentication for environments that should not hold a static key. The default HTTP client in this README generation is HTTPX2, with guidance for custom transports, timeouts, authentication handlers, event hooks and request mocks.

## Ecosystem Position

This SDK occupies the vendor-client layer. It overlaps with Anthropic Python SDK and Google Gen AI SDK as a first-party Python client, but each targets only its own provider. It is complementary to multi-provider gateways and routers in the tools vertical, which sit above vendor SDKs and add fallback, caching or spend controls. Agent frameworks such as OpenAI Agents SDK, Pydantic AI and LangGraph may call this library underneath, while OpenAI Agents SDK adds orchestration on top rather than replacing the model client.

## Getting Started

```bash
pip install openai
```

```python
import os
from openai import OpenAI

client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))
response = client.responses.create(
    model="gpt-6.2-sol",
    input="Explain the difference between a process and a thread.",
)
print(response.output_text)
```

Use `AsyncOpenAI` for concurrent asyncio workloads; the README states that sync and async clients otherwise expose the same functionality.

## Key Use Cases

1. **Responses API backend**: call OpenAI from a Python API service with typed output objects and environment-based authentication.
2. **High-concurrency worker**: use `AsyncOpenAI` and streaming to process many requests without blocking a thread per call.
3. **Realtime or multimodal client**: drive Realtime sessions, image inputs and file workflows through the same package and auth configuration.
4. **Direct-vendor baseline**: compare gateway or framework behaviour against a minimal vendor SDK call when debugging latency and token accounting.

## Strengths

- Sync and async clients keep the same surface, so moving a prototype into an async service does not require learning a second API.
- Typed parameters and responses catch many mistakes before a request is sent.
- Streaming, vision, Realtime and pagination are documented as first-class usage patterns.
- OpenAI maintains the client alongside the API, so new endpoints and auth modes arrive in the official library.

## Limitations

- The SDK is OpenAI-specific and provides no provider routing, fallback or spend controls across vendors.
- Generated types and API surfaces change as the platform evolves; pinning a version and reading release notes is necessary for long-lived services.
- The README documents an HTTPX2 migration for custom transports, timeouts and request mocks, so existing code that patches the HTTP layer needs review.
- This entry checks the client's documented surface only; it did not make a live API call, and rate limits, billing and regional availability remain account-level concerns.

## Relation to the Arsenal

OpenAI Python SDK is a library-phase entry in the framework vertical, beside Anthropic Python SDK and Google Gen AI SDK. Use it when direct OpenAI access is the requirement; choose a gateway when multiple providers need one interface, or OpenAI Agents SDK when you also need the agent loop. The vendor SDK remains useful underneath any of those layers for debugging and fallback paths.

## Resources

- [GitHub repository](https://github.com/openai/openai-python)
- [OpenAI API reference](https://platform.openai.com/docs/api-reference)
- [Repository README](https://github.com/openai/openai-python/blob/main/README.md)
