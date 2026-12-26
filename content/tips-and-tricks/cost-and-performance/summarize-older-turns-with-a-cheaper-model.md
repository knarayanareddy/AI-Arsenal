---
id: summarize-older-turns-with-a-cheaper-model
title: "Summarize Older Conversation Turns With a Cheaper Model"
category: "cost-reduction"
tags:
  - agents
  - memory
  - llm
difficulty: "intermediate"
impact: "high"
time_to_implement: "1-2 hours"
phase: "cost-and-performance"
effort: hours
estimated_time: "~1-2 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-workflows
gotchas:
  - "Summaries drop exact IDs, dates, and figures; keep a structured state object for those fields and retrieve raw turns by ID when a task needs verbatim detail."
  - "Repeatedly summarizing a summary accumulates drift. Fold new turns into the prior summary once, keep the original messages until retention expires, and version the summary prompt."
metrics: []
source_url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"
added_date: "2026-12-26"
added_by: repo-maintainer
last_reviewed: "2026-12-26"
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Anthropic context-engineering post (compaction near context limit). Independent: MemGPT paper https://arxiv.org/abs/2310.08560 confirms recursive summarization and tiered memory for older turns. Pattern; no hands-on test."
---

## What & Why

Sending every prior turn on every model call makes cost grow with conversation length and eventually hits the context limit. A cheaper model can compress older turns into a running summary while the primary model keeps the recent turns verbatim. The Anthropic context-engineering guidance describes this compaction pattern and warns that the choice of what to keep determines whether critical details survive.

## Before / After

**Before:** Turn 40 sends the entire transcript, including tool outputs from turn 3. Input tokens keep climbing, and one large output can push the request past the context window.

**After:** Turns older than the last eight are replaced by a short running summary plus a structured record of open tasks, IDs, and decisions. The primary model sees the recent turns in full, and summarization runs only when a token threshold is crossed.

## Implementation

Trigger compaction by token count, not turn count. Summarize the oldest turns with the cheaper model, merge them into the existing summary, and leave recent messages untouched.

```python
async def compact_if_needed(messages, summary, token_count, max_tokens, cheap_llm):
    if token_count < max_tokens * 0.75 or len(messages) <= 8:
        return messages, summary
    old, recent = messages[:-8], messages[-8:]
    prompt = [
        {"role": "system", "content": "Update the running summary. Keep decisions, open tasks, IDs, constraints, and unresolved errors. Omit small talk."},
        {"role": "user", "content": f"Prior summary:\n{summary}\n\nNew turns:\n{old}"},
    ]
    summary = await cheap_llm(prompt, max_output_tokens=600)
    return [{"role": "system", "content": f"Conversation summary:\n{summary}"}] + recent, summary
```

## Gotchas

- Check that the cheap model preserves names, order IDs, and constraints on a sample of real sessions. Low summarization cost is not useful if the agent loses the task.
- Prompt injection inside an old tool result can survive into the summary. Summarize as data and keep high-risk content out of the running memory.
- Keep summary tokens in the cost dashboard. Compaction should reduce the next turn's input, not become an invisible second bill.

## When NOT to Apply

- Short sessions below the threshold never need compaction, and proactive summarization adds cost without benefit.
- Recordings or tasks that require verbatim history, such as legal review or exact diff editing, should keep the original transcript and retrieve it by ID.

## Verification

Compare input tokens per turn on the same long scripted conversation with and without compaction. Run a fact-retention check that asks for IDs and decisions from early turns, and verify they remain in the summary or structured state. Community-reported pattern based on published context-engineering guidance; no production deployment was measured.
