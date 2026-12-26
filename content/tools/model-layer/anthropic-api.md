---
id: anthropic-api
name: Anthropic API
type: tool
job:
  - production-serving
  - prototyping
  - structured-output
description: First-party Claude API with Messages, managed agents, tool use, MCP, structured outputs, and prompt caching
url: https://www.anthropic.com/api
cost_model: usage-based
pricing_detail: 'No free tier; prepaid from $5. Per MTok: Fable 5.2 $8 in / $40 out, Opus 5.5 $4 / $20, Sonnet 5.5 $2 / $10, Haiku 5.5 from $0.10 / $0.50.'
tags:
  - llm
  - inference
  - cloud
  - anthropic
  - tool-use
  - structured-output
maturity: production
stack:
  - python
  - typescript
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://platform.claude.com/docs
github_url: null
alternatives:
  - openai-api
  - gemini-api
  - openrouter
  - azure-ai-studio
integrates_with:
  - claude-code
  - langchain-tool
  - llama-index
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: recommended
verdict_rationale: Strong fit for long-horizon coding and tool-using agents with 1M-token models; there is no free API tier and usage is entirely hosted.
status: active
phase: model-layer
audience:
  - prototype
  - production
best_when:
  - You are building coding agents, tool-using assistants, or long-context workflows that benefit from Claude's 1M-token models and prompt caching.
  - You want first-party support for MCP, skills, structured outputs, citations, batch processing, and managed agents in one platform.
avoid_when:
  - You need a free tier or self-serve trial; the Claude API has none and requires at least a $5 credit purchase.
  - Your workload requires open-weight or on-premises models; this is a hosted, closed API.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: platform.claude.com docs (pricing, models, get-started) and anthropic.com/pricing; no free tier, $5 minimum, per-MTok prices. Independent: Artificial Analysis Anthropic provider page (https://artificialanalysis.ai/providers/anthropic) tracks measured Claude performance, price and providers. No API call.'
corresponding_project_entry: null
buzz_sources: []
---

## Overview

The Anthropic API gives applications access to hosted Claude models through the Messages API. The platform documentation covers current models including Claude Fable 5.2, Opus 5.5, Sonnet 5.5, and Haiku 5.5, along with tool use, MCP, skills, structured outputs, citations, prompt caching, batch processing, and managed agents. Pricing is per million input and output tokens, with separate rates for cache writes and cache hits.

## Why It's in the Arsenal

Anthropic's models are a common default for coding agents and tool-heavy assistants, and the platform exposes those capabilities directly rather than only through a gateway. The API is a useful reference for teams comparing frontier providers: it has a clear no-free-tier posture, 1M-token context on current models, and explicit prompt-caching and batch pricing. It also anchors a large ecosystem of MCP servers and agent tools that target Claude.

## Key Features

- Messages API with streaming, tool use, structured outputs, citations, PDF and image inputs, and extended thinking.
- Current models with 1M-token context: Fable 5.2, Opus 5.5, Sonnet 5.5, and Haiku 5.5, each with API aliases.
- Prompt caching with separate write and read rates, plus Batch API discounts.
- Managed Agents, skills, MCP support, context editing, and memory tooling in the platform docs.
- Python, TypeScript, Go, Java, PHP, and CLI quickstarts.

## Architecture / How It Works

Requests go to the Claude API with an API key and name a model alias such as `claude-opus-5-5`. A Messages request contains system instructions, message turns, and optional tool definitions; the model can return text, tool-use blocks, or structured data depending on the request. Prompt caching stores reusable prefixes so repeated system prompts or documents are billed at cache-hit rates instead of full input rates. Batch jobs process groups of requests at reduced token prices, and managed-agent endpoints add sessions and scheduled work on the platform side.

## Getting Started

The docs provide a Python quickstart with the current Opus alias:

```python
import anthropic

client = anthropic.Anthropic()

message = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=1000,
    messages=[
        {
            "role": "user",
            "content": "What should I search for to find the latest developments in renewable energy?",
        }
    ],
)
for block in message.content:
    if block.type == "text":
        print(block.text)
```

Install the SDK with `pip install anthropic` and set `ANTHROPIC_API_KEY` in the environment.

## Use Cases

1. **Coding assistant**: give Claude Code or a custom agent repository context and tool access, using prompt caching for stable system prompts and project instructions.
2. **Long-document analysis**: send long reports or contracts that fit the 1M-token context and ask for structured findings with citations.
3. **Batch classification**: submit large groups of requests through the Batch API when latency is less important than price.

## Strengths

- Current models combine 1M-token context with strong tool use and coding performance, based on the platform's published specs.
- Prompt caching, batch processing, and model tiers give several cost-control levers without changing providers.
- First-party support for MCP, structured outputs, citations, and managed agents reduces glue code.

## Limitations / When NOT to Use

The Claude API has no free tier or self-serve trial, and new accounts start with a minimum $5 credit purchase. All inference is hosted, and current models have published retirement dates, so production code should use stable aliases and track deprecations. Token prices vary by model and prompt length; Haiku 5.5 has one rate up to 100,000 tokens and a higher rate above that. Managed-agent and session features are newer surfaces, so their API contracts may evolve faster than the core Messages endpoint.

## Integration Patterns

- Put a thin provider adapter around the Messages API so applications can switch between Claude, OpenAI, and gateway providers without rewriting prompts.
- Cache stable system prompts and reference documents, and place variable conversation content after the cached prefix.
- Choose Haiku for classification and extraction, Sonnet for general production work, and Opus or Fable for hard coding and reasoning tasks.
- Log token usage and cache-hit statistics per feature, and validate structured outputs against a schema before downstream use.

## Resources

- [Anthropic API](https://www.anthropic.com/api)
- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Get started](https://platform.claude.com/docs/en/get-started)

## Buzz & Reception

No independent third-party benchmark was verified in this pass. The official docs supplied the model IDs, prices, no-free-tier statement, and quickstart example above. No API call was made for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
