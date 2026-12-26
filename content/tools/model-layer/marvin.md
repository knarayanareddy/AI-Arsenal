---
id: marvin
name: Marvin
type: tool
job:
  - structured-output
  - orchestration
description: Python library for typed LLM extraction, classification, generation, and tool-using tasks on Pydantic AI
url: https://askmarvin.ai/
cost_model: open-source
pricing_detail: "Apache-2.0 open-source Python library; free to install, while model provider API usage is billed separately."
tags:
  - llm
  - structured-output
  - agents
  - tool-use
  - memory
  - self-hosted
maturity: beta
stack:
  - python
free_tier: true
free_tier_limits: "Apache-2.0 library with no licence fee; you pay your model provider and compute costs."
self_hostable: true
open_source: true
source_url: https://github.com/PrefectHQ/marvin
docs_url: https://askmarvin.ai/
github_url: https://github.com/PrefectHQ/marvin
alternatives:
  - instructor
  - outlines
  - pydantic-ai-tool
integrates_with:
  - pydantic-ai-tool
  - prefect
added_date: '2026-12-26'
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Ergonomic typed extraction and task API for Python teams already using Pydantic AI; younger than Instructor and its API is still evolving."
status: active
phase: model-layer
audience:
  - prototype
  - production
best_when:
  - "You want to extract Pydantic objects, classify text, or generate examples with one Python call instead of writing prompts and parsers by hand."
  - "Your team already uses Pydantic AI or Prefect and wants reusable agents, tools, and conversation threads without a new orchestration platform."
avoid_when:
  - "You need a non-Python stack or cannot add Pydantic as a core dependency."
  - "You need durable workflow guarantees across services; use a workflow engine such as Prefect or Temporal rather than a library-level task runner."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: PrefectHQ/marvin README, askmarvin.ai docs, Apache-2.0 LICENSE, ungh.cc stats (6,227 stars, push 2026-12-23). Independent: tomrochette.com Marvin analysis (https://www.tomrochette.com/agents/hybrid-execution/marvin) confirms the typed extraction and task API. No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Marvin is a Python library from Prefect for extracting structured data and running tasks with language models. Its README describes typed helpers such as `cast`, `extract`, `classify`, and `generate`, plus `task` and `Agent` abstractions that accept instructions, context, and tools. It builds on Pydantic AI for model access and validation, requires Python 3.11 or newer, and stores conversation threads in a database.

## Why It's in the Arsenal

Many LLM applications start with a simple need: turn unstructured text into a typed Python object. Marvin provides that with a few functions while keeping the schema in Pydantic, so downstream code receives validated objects instead of raw text. When the logic grows into tool-using tasks, the same library adds agents and persistent threads. It is a lightweight bridge between script-level extraction and a full agent framework.

## Key Features

- Typed helpers: `cast`, `extract`, `classify`, and `generate`, each with async counterparts.
- `marvin.run` for tasks with a result type, instructions, context, and tool functions.
- `Agent` for reusable model settings, instructions, and tools.
- `Thread` for shared conversation history stored in a database.
- Built on Pydantic AI, with model configuration through that provider layer.

## Architecture / How It Works

Marvin sends a prompt and a Pydantic type to a model through Pydantic AI, then validates the returned data against the type. Simple helpers wrap the common single-shot patterns; `run` adds tools that the model can call and a typed result. Agents hold reusable configuration, and Threads persist messages in a database so separate calls can continue a conversation. The library uses OpenAI by default but supports other providers through Pydantic AI configuration. The README cautions that a result's type establishes structure, not factual correctness.

## Getting Started

The README shows installation with `uv` and an extraction example:

```bash
uv add marvin
export OPENAI_API_KEY="your-api-key"
```

```python
import marvin
from pydantic import BaseModel

class Contact(BaseModel):
    name: str
    email: str

contacts = marvin.extract("Email Ada at ada@example.com", Contact)
print(contacts)
```

For tool-using work, `marvin.run` accepts `result_type`, `tools`, instructions, and context.

## Use Cases

1. **Document field extraction**: parse invoices, emails, or support tickets into Pydantic models before validation and storage.
2. **Classification and routing**: label incoming text with a fixed set of categories and route it in Python.
3. **Small internal agent**: give a task instructions and a few Python tool functions without introducing a separate orchestration service.

## Strengths

- Pydantic types serve as both the prompt schema and the validation layer.
- Simple helpers cover common extraction patterns in one call, with tools and agents available when needs grow.
- Built on Pydantic AI and maintained by Prefect, with an Apache-2.0 licence.

## Limitations / When NOT to Use

Marvin is a library, not a workflow engine: retries, long-running jobs, and cross-service durability are outside its scope and require Prefect or another orchestrator. It is Python-only and requires Python 3.11+, which may not fit older applications. The project is younger than Instructor and other structured-output libraries, so APIs can change; pin versions and read release notes. Validation guarantees shape, not truth, and model API costs remain separate.

## Integration Patterns

- Start with `extract` or `cast` for one-shot parsing, then add `run` only when the model must call tools.
- Keep Pydantic schemas small and field descriptions clear; schema complexity directly affects model reliability.
- Store generated results with the source text hash so extraction can be replayed or compared across models.
- Hand scheduled or durable orchestration to Prefect once a task needs retries, observability, and deployment management.

## Resources

- [Marvin documentation](https://askmarvin.ai/)
- [GitHub repository](https://github.com/PrefectHQ/marvin)
- [Pydantic AI](https://ai.pydantic.dev/)

## Buzz & Reception

The GitHub repository showed 6,227 stars, Apache-2.0 licensing, and a last push on 2026-12-23 via ungh.cc on 2026-12-26. The README and docs supplied the API and dependency details above. No hands-on run or independent benchmark was verified for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
