---
id: give-every-side-effecting-tool-a-durable-operation-id
title: Give Every Side-Effecting Tool a Durable Operation ID
category: production-gotchas
tags:
  - tracing
  - agents
  - tool-use
  - observability
difficulty: intermediate
impact: high
time_to_implement: 1 day
phase: debugging-and-observability
effort: day
estimated_time: ~1 day
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-tools
  - audit-logging
  - idempotency
gotchas:
  - Let the runtime or application mint the operation ID, not the model; a model-generated ID can collide or be reused across tasks
  - The downstream API must accept the ID as an idempotency key for it to prevent duplicate side effects
  - Operation IDs live longer than traces; keep the mapping readable after trace retention expires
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

A provider request ID identifies one API call, and a model tool-call ID identifies one generated call. Neither identifies a business operation across retries, queue redeliveries, or a human approval step. A November 2026 guide to instrumenting AI tool calls recommends creating an operation_id for each logical side effect and attaching it to the task trace, policy decision, network attempts, idempotency key, durable record, and approval events.

## Before / After

**Before:** A refund request times out. The agent retries with a new tool-call ID, the payment provider sees two unrelated calls, and the customer is refunded twice.

**After:** The runtime creates one operation_id before the first attempt. Both network tries send that ID as the idempotency key. The provider applies one refund, and all logs, approval events, and webhooks can be joined on the same ID.

## Implementation

Generate an operation ID when the system first accepts a side-effecting request, before the model calls a tool. Store it in the task state and pass it to every tool attempt. Send it as the downstream idempotency key where supported. Write a durable operation record with status, attempts, and outcome. Emit trace and log fields containing the operation ID, tool name, and policy decision. Include a safe target reference, not sensitive payloads.

## Gotchas

- A model-minted ID is not a reliable idempotency key; mint it in the system of record.
- An ID is useful only if the downstream accepts it; otherwise keep a dedupe table on your side.
- Operational records need retention and access rules separate from short-lived traces.

## When NOT to Apply

- Read-only tools with no external side effect; a trace ID and call ID are enough.
- A downstream API has no idempotency support and duplicates are acceptable; still log the operation ID for audit.

## Verification

Simulate a timeout after the provider accepted the request, then retry. Confirm one downstream side effect exists and both attempts share the operation ID. Query the audit log by operation ID and confirm the policy decision, attempts, and final status are present.
Source: https://hosseinhezami.blogspot.com/2026/11/instrumenting-ai-tool-calls-for.html
