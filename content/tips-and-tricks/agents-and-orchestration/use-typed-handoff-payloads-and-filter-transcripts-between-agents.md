---
id: "use-typed-handoff-payloads-and-filter-transcripts-between-agents"
title: "Use Typed Handoff Payloads and Filter the Transcript Between Agents"
category: "agent-reliability"
tags:
  - agents
  - structured-output
  - orchestration
difficulty: "intermediate"
impact: "high"
time_to_implement: "45 minutes"
phase: agents-and-orchestration
effort: hours
estimated_time: "~45 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - multi-agent-systems
  - customer-support-agents
  - agent-handoffs
gotchas:
  - "By default a handoff passes the entire conversation; filtering the history can remove the tool call or approval pair the next agent needs to continue"
  - "A typed payload that still accepts arbitrary strings can carry prompt injection or secrets; validate enums, lengths, and allowed fields before forwarding"
  - "Filtering only model-visible input can leave sensitive data in the persisted session, so apply redaction before storage as well"
source_url: https://openai.github.io/openai-agents-python/handoffs
related_tips:
  - give-subagents-a-self-contained-task-brief
  - separate-untrusted-input-agents-from-acting-agents
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: OpenAI Agents SDK handoffs docs (HandoffInputData, input_filter, remove_all_tools; default forwards full history; nested history does not redact). Independent: Agent Loop Notes (https://agentloopnotes.com/posts/openai-agents-handoffs-vs-agents-as-tools) tested remove_all_tools and confirms it is not a privacy filter. No hands-on test."
---

## What & Why

A handoff defaults to giving the receiving agent the entire conversation history. That is convenient for a simple triage-to-specialist switch, but it also forwards irrelevant tool output, stale attempts, and any secrets that appeared earlier in the thread. A typed handoff payload makes the transfer explicit, while an input filter limits what the next agent sees. OpenAI's Agents SDK exposes both: a schema for handoff arguments and an `input_filter` that returns modified `HandoffInputData`.

## Before / After

**Before:**

```text
triage agent
  -> handoff("billing agent")
  -> billing agent receives all 42 prior messages, including logs and tool output from unrelated accounts
```

**After:**

```text
handoff tool arguments:
{"issue": "duplicate_charge", "account_id": "acct_123", "evidence": ["ch_889"], "customer_request": "refund"}

input filter:
- keep system instructions and the last user request
- keep the handoff payload and the last billing tool output
- remove unrelated tool calls and older messages
```

## Implementation

Define a small schema with required fields such as `reason`, `account_id`, `evidence`, and `requested_action`. Register one handoff per destination and validate the payload in the handoff callback before control transfers. Use the runtime's input filter to drop earlier tool output and unrelated turns, then check that the remaining message list still pairs every tool call with its result. Apply the same redaction to persisted session history, not only to model input.

## Gotchas

- OpenAI's docs warn that nested handoff history is not a redaction mechanism; sanitize the source items explicitly.
- Removing a tool call without its matching result can make the next API request invalid.
- A filter that drops the reason for the handoff leaves the specialist without context and causes it to re-ask the user.
- Schema validation is not authorization; keep account and tool permission checks in the runtime.

## When NOT to Apply

- The specialist genuinely needs the previous turns to avoid asking the user to repeat themselves, and the transcript contains no sensitive data.
- The handoff is only a typed function call within the same agent loop, not a transfer to a new agent with a different prompt.
- A single-agent design can handle the request with less coordination overhead.

## Verification

Log the message array sent to the receiving agent and assert that unrelated tool output is absent. Replay a handoff with a malformed payload and confirm it is rejected before transfer. Add a test where the previous turn contains a secret marker and verify it appears in neither the model input nor the stored session. Check tool-call and tool-result pairs are balanced after filtering.
