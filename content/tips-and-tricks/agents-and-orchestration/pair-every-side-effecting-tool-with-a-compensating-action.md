---
id: "pair-every-side-effecting-tool-with-a-compensating-action"
title: "Pair Every Side-Effecting Tool With a Compensating Action"
category: "agent-reliability"
tags:
  - agents
  - tool-use
  - stateful
difficulty: "advanced"
impact: "high"
time_to_implement: "1 day"
phase: agents-and-orchestration
effort: day
estimated_time: "~1 day"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - multi-step-agents
  - workflow-agents
  - tool-orchestration
gotchas:
  - "Not every action can be undone: a sent email, a completed payment, or a published post may have no true inverse; flag those as irreversible and require approval before the run starts"
  - "Compensation itself can fail or be retried; log each compensation attempt, make it idempotent, and alert when the stack cannot be unwound"
  - "Compensating in the wrong order can violate dependencies; undo completed actions in reverse order and skip steps that never succeeded"
source_url: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-patterns.html
related_tips:
  - checkpoint-agent-state-after-each-tool-call
  - require-human-approval-for-irreversible-actions
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: AWS saga patterns (https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-patterns.html) pair steps with compensating transactions. Independent: Microsoft Compensating Transaction pattern (https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction) confirms undo on failure. No run."
---

## What & Why

A multi-step agent can leave external systems half-changed when a later step fails. The saga pattern from distributed systems addresses the same problem: every completed step records a compensating action that semantically undoes it, and a failure triggers the completed steps' compensations in reverse order. Applying that pattern to agent tools turns a failed workflow from an unexplained partial state into a recoverable one.

## Before / After

**Before:**

```python
create_invoice(order_id)      # succeeds
reserve_inventory(order_id)   # succeeds
charge_card(order_id)         # raises
# invoice and reservation remain; no cleanup path
```

**After:**

```python
completed = []
def step(name, run, compensate):
    result = run()
    completed.append((name, compensate, result))
    return result

try:
    step("invoice", lambda: create_invoice(order_id), lambda r: void_invoice(r.invoice_id))
    step("reserve", lambda: reserve_inventory(order_id), lambda r: release_inventory(r.reservation_id))
    step("charge", lambda: charge_card(order_id), lambda r: refund_charge(r.charge_id, idempotency_key=r.charge_id))
except Exception as exc:
    for name, compensate, result in reversed(completed):
        compensate(result)
    raise
```

## Implementation

For each write tool, define whether it is reversible and, if so, which tool and arguments compensate it. Record a step row with the tool, normalized arguments, result identifiers, whether it succeeded, and whether compensation is done. On failure, loop over successful steps in reverse and call each compensation with an idempotency key derived from the original step ID. Do not compensate steps that never started. For irreversible actions, stop the workflow before executing them unless a human approved the full plan. Mark the run's terminal state as `compensated`, `partially-compensated`, or `unrecoverable`.

## Gotchas

- A compensation is a new external action, not a database rollback; it can fail and must be retried and audited.
- Idempotency keys prevent duplicate refunds or duplicate release calls.
- Refunding a charge does not necessarily void the invoice or restore inventory if those steps failed in a different order.
- Agents can retry a failed workflow; check the saga record first so a second run does not repeat completed steps.

## When NOT to Apply

- Read-only lookups and searches have no side effects and need no compensation.
- A single transaction inside one database can use the database's native rollback instead.
- Actions whose effects cannot be undone and whose approval cost is acceptable for every run may be better handled by a human-gated checkpoint than by a compensation stack.

## Verification

Inject a failure at each step of a test workflow and assert the final external state matches the initial state, or is marked `unrecoverable` with an alert. Confirm no step is compensated twice under retries. Check the saga log contains step order, result IDs, compensation status, and timestamps. Verify a failed compensation triggers an alert and does not report the workflow as cleanly rolled back.
