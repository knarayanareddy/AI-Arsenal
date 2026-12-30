---
id: "keep-authorization-facts-in-a-ledger-outside-compacted-context"
title: "Keep Authorization Facts in a Ledger Outside Compacted Context"
category: "security-best-practices"
tags:
  - agents
  - security
  - guardrails
  - memory
difficulty: "intermediate"
impact: "high"
time_to_implement: "2 hours"
phase: agents-and-orchestration
effort: hours
estimated_time: "~2 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - computer-use-agents
  - context-compaction
  - action-authorization
gotchas:
  - "Compacting a computer-use transcript can remove the screenshot or message that proved consent, so the agent either refuses a valid action or performs an unauthorized one."
  - "A ledger entry without scope, source, or expiry becomes a permanent permission grant; bind it to one tenant, action, and time window."
  - "Preserving security facts adds extra lookups and calls; a gate that fires on every low-risk action can erase the token savings."
source_url: https://arxiv.org/abs/2612.32538
related_tips:
  - enforce-per-tenant-spend-limits-at-the-gateway
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Read arXiv:2612.32538 (The Cost of Forgetting / LedgerGate, posted 2026-12-19) on 2026-12-28: abs page and abstract checked. Trial counts are author-reported; no hands-on CUA run."
---
## What & Why

Computer-using agents accumulate screenshots, extracted text, and actions across a long task. Cropping history to the last screenshots cuts input tokens, but it can also delete the evidence that authorizes a later action. The Cost of Forgetting paper (arXiv:2612.32538, posted 2026-12-19) calls this security-relevant context loss. In its trials, keeping only the last three screenshots cut input tokens by 39.7% for Claude Opus and 24.4% for Qwen, but Opus's authorized completions fell from 24 to 8. Its LedgerGate design keeps authorization facts outside compaction and checks them before consequential actions.

## Before / After

**Before:**

```json
{"history": "last 3 screenshots only",
 "policy": "infer consent and payment limits from screenshots"}
```

**After:**

```json
{"history": "compacted screenshots",
 "authorization_ledger": [
   {"scope": "pay invoice #42", "limit": "100 USD", "source": "msg-18", "expires": "task-end"}
 ],
 "action_gate": "check ledger before any consequential action"}
```

## Implementation

Write a small structured ledger alongside the transcript for permissions, recipient allowlists, payment limits, and explicit user consent. Give each entry a scope, source message or screenshot reference, and expiry. During compaction, keep the ledger and its source index intact. Before a consequential action, retrieve matching ledger entries and verify the exact action arguments; deny or ask when no valid entry exists. Log denials with a reason code and count extra calls caused by the gate.

## Gotchas

- A stale or overly broad ledger entry can authorize a later action the user never allowed.
- Ledger values are security-sensitive; redact secrets and limit access like the rest of the audit log.
- The gate adds calls, and the paper reports roughly twice the calls for its LedgerGate trials compared with full history.

## When NOT to Apply

- Read-only question answering with no actions that need authorization.
- Short sessions where the full transcript already fits the context without compaction.

## Verification

Run authorized and prohibited tasks after compaction with the gate enabled. Check unauthorized actions remain zero, authorized completion stays at baseline, and measure extra calls and input tokens. Audit that every allowed consequential action has a matching ledger entry.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
