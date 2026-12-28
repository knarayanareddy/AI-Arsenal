---
id: google-genai-sdk
name: Google Gen AI SDK
version_tracked: null
artifact_type: library
category: llms
subcategory: libraries
description: "Google's Python SDK for Gemini models, covering Interactions API, streaming, tools, structured output and multimodal input"
github_url: "https://github.com/googleapis/python-genai"
license: Apache-2.0
primary_language: Python
org_or_maintainer: Google
tags: [llm, multimodal, tool-use, structured-output, streaming]
maturity: production
cost_model: open-source
github_stars: 4171
github_stars_last_30d: 6
trending_score: 30
last_commit: "2026-12-23"
docs_url: "https://googleapis.github.io/python-genai/"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, multimodal, vision]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Official Python client for Gemini across both the Gemini Developer API and Google's Gemini enterprise platform"
best_for:
  - "You build on Gemini through either the Gemini Developer API or the Gemini platform and want one Google-maintained Python client across text, image, PDF, audio and video."
  - "You are starting new code with the Interactions API and need multi-turn state, function calling, thinking and structured output under one interface."
avoid_if:
  - "You need a provider-neutral client for Anthropic or OpenAI models; use their SDKs or a gateway instead."
  - "Your runtime is TypeScript, Go, Java or another language; use the Google Gen AI SDK for that language rather than wrapping Python."
upstream_dependencies: []
downstream_consumers: []
alternatives: [openai-python-sdk, anthropic-python-sdk]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README/docs (4,165 stars, pushed 2026-12-23, Apache-2.0, Python). Independent: Goldwater.dev hands-on lab (https://goldwater.dev/labs/interactions-api) confirms Interactions is recommended for new projects while generate_content stays supported, and exercises state, function calling and combined tools. No live call tested here."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Google Gen AI SDK is the Google-maintained Python client for Gemini models. It works against both the Gemini Developer API and Google's Gemini enterprise platform, and the README now points new code at the Interactions API while keeping the older `client.models.generate_content()` path fully supported. The library covers text, images, PDF, audio, video, tools, structured output and thinking.

## Why it's in the Arsenal

Gemini's multimodal surface is wider than text chat, and Google's Python client has shifted its recommended interface from the legacy generate-content call to Interactions. That migration is exactly the kind of API-boundary change a curated catalog should record. The SDK also matters because Google's own agent framework, Google ADK, builds on Gemini while this package provides the lower-level building block for applications that do not want an agent framework.

## Architecture

The package is imported as `google.genai`; callers construct a `genai.Client` and choose either a Gemini Developer API key or Gemini platform credentials. The README recommends `client.interactions.create()` for new work and describes it as the standard interface for Gemini models and agents, with streaming, multi-turn state, tools, structured output, thinking and multimodal input and output. `client.models.generate_content()` remains available for existing code. The `types` module holds request and response types, and the README includes dedicated examples for system instructions, response streaming, multi-turn conversations, structured output, function calling with parallel calls, image input and PDF, audio and video input.

## Ecosystem Position

Google Gen AI SDK overlaps with OpenAI Python SDK and Anthropic Python SDK as a first-party Python client, but it is attached to Google's model and cloud surfaces. It sits below Google ADK and agent frameworks that can use Gemini: those frameworks decide planning and orchestration, while this SDK handles model requests and multimodal inputs. It competes with multi-provider gateways when an application only uses Gemini, and it complements them when a gateway forwards requests to a Gemini backend. The main boundary is direct vendor SDK versus an abstraction that routes across providers.

## Getting Started

```bash
pip install google-genai
```

```python
from google import genai
from google.genai import types

client = genai.Client()
# New code should use client.interactions.create(); see the README for a complete example.
```

The README shows both Gemini Developer API and Gemini platform client setup. Choose one API surface for a project, then add tools, structured output and streaming after a plain text call works.

## Key Use Cases

1. **Multimodal document or media pipeline**: send images, PDFs, audio or video to Gemini through one typed client and process the resulting text or structured output.
2. **Tool-using Gemini assistant**: define function calls, handle parallel tool requests and keep multi-turn state inside the Interactions API.
3. **Structured extraction**: request schema-constrained JSON from Gemini for ingestion or classification jobs instead of parsing free-form text.
4. **Agent-framework lower layer**: use the SDK directly for debugging or custom calls beneath Google ADK and other orchestrators.

## Strengths

- One official client covers both the Gemini Developer API and the Gemini enterprise platform.
- Multimodal inputs and outputs are first-class examples rather than afterthoughts.
- The Interactions API groups state, tools, structured output and thinking under one current interface.
- The package is actively maintained by Google and ships typed request and response objects.

## Limitations

- The SDK is tied to Google's APIs and credentials; it provides no cross-provider routing or fallback.
- The README carries two interfaces at once, with `generate_content` marked legacy and Interactions preferred for new code, so examples found online may target different APIs.
- Gemini models and platform features change frequently; pin the client, check regional availability and test model names before deployment.
- This review fetched the README and docs but did not make live Gemini calls, so tool-call and streaming behaviour on a real account remains unverified here.

## Relation to the Arsenal

Google Gen AI SDK is a library-phase entry beside OpenAI Python SDK and Anthropic Python SDK. Use it when the application is built on Gemini and needs the vendor client; choose Google ADK when an agent framework is required, or a multi-provider gateway when several model vendors sit behind one API. It can serve as the model layer under evaluation and retrieval systems in adjacent verticals.

## Resources

- [GitHub repository](https://github.com/googleapis/python-genai)
- [Google Gen AI SDK documentation](https://googleapis.github.io/python-genai/)
- [Gemini API documentation](https://ai.google.dev/gemini-api/docs)
