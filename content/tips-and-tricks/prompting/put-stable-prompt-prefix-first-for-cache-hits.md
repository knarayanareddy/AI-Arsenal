---
id: "put-stable-prompt-prefix-first-for-cache-hits"
title: "Put Stable Prompt Prefix First for Cache Hits"
category: "prompting"
tags:
  - llm
  - caching
difficulty: "intermediate"
impact: "medium"
time_to_implement: "45 minutes"
phase: prompting
effort: hours
estimated_time: "~45-60 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - llm-api-prompts
  - multi-turn-assistants
  - agent-system-prompts
gotchas:
  - "The cache key is the exact byte prefix up to the cache breakpoint, so a timestamp, request ID, or reordered tool list in the prefix invalidates every later breakpoint"
  - "Prompt caches are model-specific and expire after a limited time-to-live, so cache reads are a bonus on repeated traffic and cannot be assumed for one-off requests"
metrics: []
related_tips:
  - "store-prompts-with-release-versions"
  - "separate-system-and-task-prompts"
source_url: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: Anthropic prompt caching docs and Fireworks caching guide (https://docs.fireworks.ai/guides/prompt-caching): caches match exact token prefixes; static content first, variable last; any prefix change invalidates. No latency/cost test."
---

## What & Why

Prompt caches match an exact prefix from the start of the request. A single changed byte in the prefix, such as a timestamp or a reordered tool definition, causes a cache miss for that breakpoint and every breakpoint after it. Prompt assembly often puts volatile values first, which makes caching ineffective even when a `cache_control` marker is present.

## Before / After

**Before:**

```python
system = f"You are a support agent. Current time: {utc_now()}\n{STATIC_POLICY}"
messages = [{"role": "user", "content": ticket_text}]
```

**After:**

```python
system = [
    {"type": "text", "text": STATIC_POLICY,
     "cache_control": {"type": "ephemeral"}},
]
messages = [{"role": "user",
             "content": f"Request time: {utc_now()}\n\n{ticket_text}"}]
```

## Implementation

Order prompt sections from least to most volatile: tool definitions, static system rules, shared documents or examples, session context, then the current user turn. Place the cache breakpoint on the final static block. Move timestamps, request IDs, user-specific flags, and dynamic tool lists after the breakpoint or into the user message. Keep tool definitions and their order stable across requests.

## Gotchas

- Exact-prefix matching means a timestamp, request ID, or reordered tool list in the prefix invalidates every later breakpoint.
- Prompt caches are model-specific and short-lived, so they help repeated traffic, not one-off requests.
- Adding a second breakpoint after changing only one volatile block still rewrites that block and everything after it; verify the rendered prefix, not only the template source.

## When NOT to Apply

- Skip caching work for low-volume, single-shot requests where a prefix never repeats before the cache expires.
- Do not restructure prompts around caching when your provider or model does not support prompt caching, or when the stable prefix is shorter than the provider's minimum cacheable length.

## Verification

Community-reported: compare usage responses for two consecutive requests with identical leading bytes and confirm a cache-read token count above zero; then add a timestamp to the prefix and confirm the cache-read count falls to zero.
