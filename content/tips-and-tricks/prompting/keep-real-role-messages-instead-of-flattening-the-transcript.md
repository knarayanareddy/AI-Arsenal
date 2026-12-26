---
id: "keep-real-role-messages-instead-of-flattening-the-transcript"
title: "Keep Real Role Messages Instead of Flattening the Transcript"
category: "prompting"
tags:
  - llm
  - tool-use
  - agents
difficulty: "beginner"
impact: "medium"
time_to_implement: "30 minutes"
phase: prompting
effort: minutes
estimated_time: "~30 minutes"
reversible: true
verification_status: "community-reported"
verified_by: "official documentation checked 2026-12-26"
applies_to:
  - chat-assistants
  - tool-calling-apps
  - conversation-history
gotchas:
  - "Flattening roles into one user string loses the precedence boundary between instructions and user text, making prompt injection and accidental instruction following harder to diagnose"
  - "Providers store and return tool-use blocks and reasoning items in role-aware turns; rebuilding the transcript as plain text breaks tool-call pairing and reasoning continuity"
metrics: []
related_tips:
  - "separate-system-and-task-prompts"
  - "separate-user-content-from-system-instructions"
source_url: "https://platform.claude.com/docs/en/build-with-claude/working-with-messages"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26: Claude Messages API docs and Hugging Face chat templating docs (https://huggingface.co/docs/transformers/chat_templating): roles, content blocks, top-level system; provider mechanics vary. No live API test."
---

## What & Why

Chat APIs carry roles and structured content blocks for a reason: system rules have different authority from user text, and assistant turns hold tool calls that must stay paired with tool results. Flattening a conversation into one string such as `"System: ...\nUser: ...\nAssistant: ..."` discards those boundaries. The model may treat quoted user text as an instruction, and the next tool call can fail because its result is no longer in the expected block.

## Before / After

**Before:**

```python
prompt = f"System: {rules}\nUser: {user_text}\nAssistant:"
response = client.messages.create(
    model=model, max_tokens=512,
    messages=[{"role": "user", "content": prompt}],
)
```

**After:**

```python
response = client.messages.create(
    model=model, max_tokens=512, system=rules,
    messages=[
        {"role": "user", "content": user_text},
        *history,  # prior user/assistant/tool turns as structured blocks
    ],
)
```

## Implementation

Keep the conversation as a list of typed messages. Put durable instructions in the provider's system field, user input in `user` content blocks, and tool results in the provider's tool-result role or block. When showing retrieved documents, send them as document or text blocks inside the user message rather than splicing them into the system string. If your app supports multiple providers, keep an internal message model and adapt it to each provider's role names at the edge.

## Gotchas

- Flattening roles erases the authority boundary between instructions and user text, which makes injection attempts harder to reason about.
- Tool-use blocks and their results must stay paired in structured history or the next call can be rejected or misread.
- Chat APIs differ: Anthropic puts the system prompt in a top-level field and does not accept a `system` role message in `messages`; map roles at the adapter layer.
- Do not put raw user content in the system prompt to keep the history short; that changes which instructions the model treats as authoritative.

## When NOT to Apply

- Skip role separation for a one-shot completion API that has no roles; in that case a labelled plain prompt is the only available interface.
- Do not add multi-turn history when the app is stateless by design; rebuild each request from the system prompt and current user turn instead.

## Verification

Community-reported: log the rendered request for one conversation with a tool call and confirm each turn keeps its role and block type. Trigger a request containing instruction-like user text and inspect whether the model follows system rules rather than treating the user text as authority.
