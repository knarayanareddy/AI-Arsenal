---
id: gemini-api
name: Gemini API
type: tool
job:
  - production-serving
  - prototyping
  - structured-output
description: Google AI Studio and Gemini Developer API for multimodal Gemini models, with free-tier access on selected models
url: https://ai.google.dev/
cost_model: usage-based
pricing_detail: "Paid per 1M tokens: Gemini 3.6 Flash $0.75 in / $3.75 out through 2026-12-31; Gemini Helium $1.50 / $7.50; 2.5 Flash-Lite $0.10 / $0.40; some models have a free tier."
tags:
  - llm
  - inference
  - cloud
  - multimodal
  - tool-use
maturity: production
stack:
  - python
  - typescript
  - java
  - go
free_tier: true
free_tier_limits: "Free tier for eligible models such as Gemini Helium, Gemini 3.6 Flash, and 2.5 Flash-Lite, with rate limits; Gemini Carbon has no free tier; free-tier inputs may be used to improve Google products."
self_hostable: false
open_source: false
source_url: null
docs_url: https://ai.google.dev/gemini-api/docs
github_url: null
alternatives:
  - openai-api
  - anthropic-api
  - openrouter
  - azure-ai-studio
integrates_with:
  - gemini-cli
  - adk-python
  - langchain-tool
added_date: '2026-12-26'
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: recommended
verdict_rationale: "Broad multimodal model family with a real free tier on several models and an Interactions API; pricing tiers and data-use terms differ by model."
status: active
phase: model-layer
audience:
  - prototype
  - production
best_when:
  - "You want to prototype on a free tier before paying, then move the same SDK calls to a paid project when usage grows."
  - "Your application needs multimodal input, long context, Google Search grounding, or structured output across text, image, audio, and video."
avoid_when:
  - "You cannot allow free-tier prompts to be used to improve Google products; use a paid tier or another provider for sensitive data."
  - "Your workload requires self-hosted or open-weight models inside your own network."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: ai.google.dev Gemini API docs, pricing and quickstart (free-tier availability, Interactions API, SDK install). Independent: Artificial Analysis Gemini Helium measurements (https://artificialanalysis.ai/models/gemini-helium) report Intelligence Index 55, 1M context and $1.50/$7.50 per 1M tokens. No API call."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

The Gemini API is Google's developer interface to Gemini models, available through Google AI Studio, the Gemini Developer API, and the `google-genai` SDKs. The platform offers text, reasoning, image, audio, video, and multimodal models, with a free tier on selected models and a paid tier with per-token pricing. The current quickstart uses the Interactions API, and the model catalog includes Gemini Helium, Gemini Neon, Gemini Carbon, and Gemini 3.6 Flash among others.

## Why It's in the Arsenal

Gemini is one of the few frontier model families with a genuine free tier and a broad multimodal catalog. That makes it a practical starting point for prototypes and for applications that process audio, images, or long documents. The API also exposes Google Search grounding, Maps grounding, code execution, URL context, file search, and computer use, which makes it a credible all-in-one platform for agent-like workflows.

## Key Features

- Interactions API with streaming, background tasks, structured output, and tool calls.
- Multimodal models for text, image, audio, video, image generation, and live conversations.
- Tools for Google Search, Google Maps, code execution, URL context, file search, and computer use.
- Context caching, batch API, Flex and Priority inference tiers, and token counting.
- Free tier on selected models, plus an OpenAI-compatibility endpoint and several SDK languages.

## Architecture / How It Works

A request goes to the Gemini API through an API key, with the Interactions API as the current primary surface. The caller names a model such as `gemini-helium`, supplies text or media, and can attach tools or a response schema. Google runs inference on its infrastructure and returns output, citations, or generated files. Paid tier billing is per million tokens; search grounding has monthly free allowances followed by per-request charges. Some free-tier requests are used to improve Google products, while paid-tier requests are not.

## Getting Started

Install the SDK and call the Interactions API with the example model from the quickstart:

```bash
pip install -U google-genai
export GEMINI_API_KEY="YOUR_API_KEY"
```

```python
from google import genai

client = genai.Client()
interaction = client.interactions.create(
    model="gemini-helium",
    input="Explain how AI works in a few words",
)
print(interaction.output_text)
```

The quickstart also shows multimodal generation, structured output, tool calls, and background tasks.

## Use Cases

1. **Multimodal intake**: send audio, images, or video to a Gemini model and extract structured fields without operating separate transcription or vision services.
2. **Search-grounded assistant**: enable Google Search grounding and return answers with URL citations to users.
3. **Free-tier prototype**: build a proof of concept with AI Studio and the free tier, then move to a paid project before handling sensitive data at scale.

## Strengths

- Free-tier access to selected models makes early experimentation cheap.
- One platform spans text, image, audio, video, live conversations, and generation.
- Built-in tools such as Search grounding, URL context, and code execution reduce custom orchestration.

## Limitations / When NOT to Use

Pricing is model-specific and changes over time; some promotional rates expire, and free-tier availability is not uniform across models (Gemini Carbon, for example, has no free tier). Free-tier inputs may be used to improve Google products, which is a data-governance constraint for sensitive workloads. Tool usage has separate free allowances and per-request charges, and the platform is hosted-only. Model naming and API surfaces have changed repeatedly, so pin model IDs and review release notes before upgrades.

## Integration Patterns

- Use AI Studio for exploration, but provision a separate paid Google Cloud project for production workloads so free-tier data terms do not apply.
- Define one model adapter for Gemini and other providers; normalise the Interactions API output into your application's message format.
- Enable context caching for long system prompts and repeated documents, and use Batch or Flex tiers for non-urgent bulk jobs.
- For search-grounded answers, keep citation metadata from the response and verify high-stakes claims against the linked pages.

## Resources

- [Google AI Studio / Gemini API](https://ai.google.dev/)
- [Pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Quickstart](https://ai.google.dev/gemini-api/docs/quickstart)
- [Documentation](https://ai.google.dev/gemini-api/docs)

## Buzz & Reception

Artificial Analysis independently measures Gemini Helium at Intelligence Index 55, 1M context and $1.50/$7.50 per 1M tokens ([Artificial Analysis](https://artificialanalysis.ai/models/gemini-helium)). The official pricing and quickstart pages supplied the free-tier details and code example above. No API call was made for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
