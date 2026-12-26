---
id: log-denied-tool-calls-with-reason-codes
title: Log Denied Tool Calls With Stable Reason Codes
category: security-best-practices
tags:
  - security
  - observability
  - tracing
  - tool-use
difficulty: intermediate
impact: high
time_to_implement: 3 hours
phase: debugging-and-observability
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-observability
  - tool-authorization
gotchas:
  - Denied calls can carry sensitive arguments; log a safe target reference and reason code instead of the raw payload
  - The denial event must come from the enforcement point, not from the model, because the model can misreport what happened
  - Without a stable code list, dashboards fragment into hundreds of free-text error strings
source_url: https://hosseinhezami.blogspot.com/2026/11/instrumenting-ai-tool-calls-for.html
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Logging only executed calls hides attempts the runtime blocked. A November 2026 guide to instrumenting AI tool calls recommends emitting a denial event at the authorization boundary with the proposed tool, a safe target reference, the policy decision, and a stable reason code such as tenant_mismatch. A useful trace then shows the proposed call, the denial, and the fact that the tool never ran.

## Before / After

**Before:** An agent tries to update a record in another tenant. The policy layer blocks it and returns a generic error. Logs show no tool call and no trace of the attempt, so nobody can tell a blocked attack from a tool that was never chosen.

**After:** The authorization layer writes a denial event with the operation ID, tool name, target type, reason code, and policy version. The trace links the model's proposed call to that event, and the audit record shows that no side effect occurred.

## Implementation

Define an enum of denial reasons at the policy boundary. Emit one structured event for every denied tool proposal before returning the error to the agent. Include tenant or user context, tool name, argument names or a hashed target reference, and the deciding rule. Return a safe message to the model that helps it recover without revealing policy internals. Build a dashboard for denial counts by tool and reason code, and alert on unusual spikes.

## Gotchas

- Raw arguments can contain secrets or personal data; log only what the audit needs.
- A denial log written by the model is a claim; the enforcement layer must be the source of truth.
- A policy that silently allows unknown tools produces no denial event; fail closed for new tools.

## When NOT to Apply

- No policy layer exists yet; add one before logging denials. For a trivial read-only tool with no permissions, there is nothing to deny.
- The environment logs full request payloads in a secure audit store; avoid duplicating sensitive fields in general traces.

## Verification

Attempt a tool call outside the allowed tenant and confirm a denial event appears with the expected reason code and no execution audit record. Test that a normal allowed call does not create a denial event. Count denials per tool for a day and check that the top reason codes are meaningful.
Source: https://hosseinhezami.blogspot.com/2026/11/instrumenting-ai-tool-calls-for.html
