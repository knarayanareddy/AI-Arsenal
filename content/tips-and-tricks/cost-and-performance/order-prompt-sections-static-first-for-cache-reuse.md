---
id: order-prompt-sections-static-first-for-cache-reuse
title: "Order Prompt Sections Static First to Preserve Cache Prefixes"
category: "cost-reduction"
tags:
  - caching
  - llm
  - inference
difficulty: "beginner"
impact: "high"
time_to_implement: "20 minutes"
phase: "cost-and-performance"
effort: minutes
estimated_time: "~20 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - production-llm-systems
gotchas:
  - "Tool definitions are often part of the cacheable prefix; a changing tool order, description, or injected timestamp invalidates the prefix the same way a changed system prompt does."
  - "Cache eligibility has minimum prefix lengths and provider-specific rules. A short prompt with zero cached tokens is not proof that ordering is wrong."
metrics: []
source_url: "https://platform.openai.com/docs/guides/prompt-caching"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: OpenAI prompt-caching guide (prefix matching, static-before-dynamic, breakpoints). Independent: Dong Dai black-box measurements of OpenAI/Anthropic/DeepSeek caches confirm stable prefix first and cache breakpoints (https://daidong.github.io/blog/black-box-llm-serving-caches). No hands-on provider test."
---

## What & Why

Prompt caching reuses a prefix only when the beginning of the request matches an earlier request. If the current timestamp, user name, or retriever output appears before the stable instructions, the prefix changes on every call and the cache rarely hits. Build messages static-first: system instructions and stable policies, then stable tool definitions, then session-specific context, then the latest user turn. OpenAI's prompt-caching guide frames this as prefix matching and shows static content before dynamic content.

## Before / After

**Before:** The system message starts with `Current time: 14:32:07` and the user profile, followed by 6,000 tokens of policy text. Every request has a different prefix, so cached tokens stay at zero.

**After:** The stable policy block and canonical tool definitions come first; the timestamp, profile, and question come last. Repeated calls match the long prefix, and usage records cached input tokens.

## Implementation

Build the prompt in layers and serialize tools deterministically. Keep volatile values out of the top-level system instruction.

```python
import json

def build_messages(policy, tools, session, question):
    stable_system = [{"role": "system", "content": policy}]
    ordered_tools = sorted(tools, key=lambda t: t["name"])
    stable_tools_json = json.dumps(ordered_tools, sort_keys=True, separators=(",", ":"))
    dynamic = [
        {"role": "system", "content": f"Session time: {session.now.isoformat()}\n{session.profile}"},
        {"role": "user", "content": question},
    ]
    return stable_system, stable_tools_json, session.context_messages + dynamic
```

Place cache breakpoints after the stable blocks if your provider requires explicit markers, and log the resulting cache read and write token counts.

## Gotchas

- Sorting tools alphabetically and stripping optional default fields makes the serialization stable across processes.
- A model version change or a redesigned system prompt resets the cache for existing tiers. Deploy prompt changes as a version and expect a cache-write period.
- Short prompts below the provider's minimum cacheable length cannot hit even with a perfect order.

## When NOT to Apply

- Prompts used once with no shared prefix across requests gain nothing from reordering.
- Self-hosted inference without prefix caching, or applications with only short prompts, should spend the effort on context trimming first.

## Verification

Send two requests with the same policy block and a different final question, then inspect usage data for cached input tokens on the second call. Move a dynamic timestamp to the top and confirm the next call loses its cache hit. Community-reported ordering pattern based on provider caching documentation and independent black-box measurements; no billing measurement was run.
