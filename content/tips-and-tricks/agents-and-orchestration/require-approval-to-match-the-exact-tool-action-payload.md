---
id: "require-approval-to-match-the-exact-tool-action-payload"
title: "Require Approval to Match the Exact Tool Action Payload"
category: "security-best-practices"
tags:
  - agents
  - security
  - guardrails
  - tool-use
difficulty: "advanced"
impact: "high"
time_to_implement: "3–4 hours"
phase: agents-and-orchestration
effort: hours
estimated_time: "3–4 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - human-in-the-loop
  - high-impact-tools
  - agent-authorization
gotchas:
  - "A boolean user_confirmed flag or a session-level approval can be replayed for a different amount, recipient, or target; the runtime must verify the approval against the exact tool call"
  - "If the preview is rendered by the model rather than from the validated action fields, the reviewer may approve a summary that differs from what executes"
  - "Approvals that are checked and consumed in separate steps can be used twice by concurrent requests; consume the approval atomically immediately before execution"
source_url: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html
related_tips:
  - require-human-approval-for-irreversible-actions
  - keep-a-kill-switch-for-agent-actions
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. OWASP AI Agent Security Cheat Sheet (https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) binds approval to actor, tool, target, params, timestamp, expiry, with atomic single use. Implementation: Vercel AI SDK docs (https://ai-sdk.dev/docs/agents/tool-approvals) bind signed approvals to tool name, call ID, input args. No run."
---

## What & Why

"Approve this action?" is not an authorization control if the approval is a boolean attached to the conversation. OWASP's AI Agent Security Cheat Sheet says a `user_confirmed` flag is insufficient: the execution component must verify that the approval belongs to the current actor and exact tool call, is still valid, and has not been consumed. Without that binding, a model or attacker can show a harmless preview, then execute a different payload under the same approval.

## Before / After

**Before:**

```python
if state.get("user_confirmed"):
    refund(account_id, amount)   # amount can change after confirmation
```

**After:**

```python
approval = db.consume_approval(approval_id, now=utcnow())  # atomic single use
expected = action_digest(
    actor=approval.actor,
    tool="refund",
    target=account_id,
    args={"account_id": account_id, "amount": amount},
    policy_version="refund-policy-v4",
)
if not approval or approval.expired or approval.actor != auth.actor:
    fail_closed("approval_invalid")
if not hmac.compare_digest(expected, approval.action_digest):
    fail_closed("approval_does_not_match_call")
refund(account_id, amount, idempotency_key=approval.id)
```

## Implementation

Create a server-owned pending action before asking for approval. Freeze the actor, tool name and version, target resource, normalized arguments, policy version, and expiry. Compute a SHA-256 digest over canonical JSON (sorted keys, no duplicate keys, defaults resolved). Show the reviewer a preview built from those same fields. Immediately before execution, reload the action, recompute the digest, compare in constant time, verify actor role and expiry, and mark the approval consumed in one transaction. Pass the same payload to the idempotent tool call.

## Gotchas

- Different JSON serializers can change key order or number representation; use one canonical encoder on both sides.
- If the target record changed after review, bind the expected version or revision and require re-approval.
- A reviewer can approve a tool name while missing the normalized amount or destination; show target and diff, not prose alone.
- Expired approvals must fail closed, including when the clock crosses expiry during execution.

## When NOT to Apply

- Read-only or fully reversible actions with no external effect can use normal policy checks instead of a human approval payload.
- Low-risk actions that already require a separate confirmation token from the provider may not need a second digest, provided the token binds the same fields.
- Fully autonomous batch jobs with no human reviewer have no approval step; use policy allowlists and rate limits instead.

## Verification

Approve a call, change one argument, and confirm execution is refused. Replay a consumed approval and confirm it is rejected. Run two concurrent execution attempts with the same approval and assert exactly one succeeds. Inspect the audit log for actor, tool, digest, policy version, approver, and expiry, and test that an unknown tool or failed policy lookup fails closed.
