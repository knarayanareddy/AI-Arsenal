---
id: "add-a-dry-run-mode-to-agent-write-tools"
title: "Add a Dry-Run Mode to Agent Write Tools"
category: "agent-reliability"
tags:
  - agents
  - tool-use
  - structured-output
difficulty: "intermediate"
impact: "high"
time_to_implement: "3 hours"
phase: agents-and-orchestration
effort: hours
estimated_time: "~3 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - write-tools
  - mcp-servers
  - human-in-the-loop
gotchas:
  - "A dry run that skips validation or permission checks gives false confidence; run the same argument, authorization, and version checks as the real write, then stop before side effects"
  - "If a preview consumes the idempotency key or creates a draft record, the following real call can replay the preview instead of applying the change; keep previews side-effect free"
  - "The world can change between preview and execution; bind the preview to a resource version or ETag and reject the write if it no longer matches"
source_url: https://docs.qwairy.co/mcp/write/overview
related_tips:
  - require-approval-to-match-the-exact-tool-action-payload
  - validate-tool-arguments-server-side-before-execution
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: Qwairy MCP write docs (https://docs.qwairy.co/mcp/write/overview) confirm dryRun preview with effect/cost/warnings and confirmationToken. Independent: Start Debugging MCP preview-confirm-apply (https://startdebugging.net/2026/08/safe-file-write-tools-for-an-agent-preview-confirm-apply) binds approval to exact diff and rechecks state. No run."
---

## What & Why

An agent write tool normally validates arguments and executes in one step, so the model and reviewer never see the resulting diff, cost, or warnings before data changes. A dry-run mode splits that into a validated preview and an explicit apply. MCP write APIs such as Qwairy's expose `dryRun: true`, which returns the effect, cost, and warnings without changing anything; Cursor's tool SDK similarly distinguishes `read` from `write` effects and returns a stubbed result in a dry-run session. The pattern lets an agent check a plan before committing it.

## Before / After

**Before:**

```json
{"tool": "update_record", "arguments": {"id": "inv_42", "status": "paid", "amount": 120}}
```

The call writes immediately; the agent cannot verify what changed.

**After:**

```json
{"tool": "update_record", "arguments": {"id": "inv_42", "status": "paid", "amount": 120}, "dry_run": true}
```

Response:

```json
{"ok": true, "dry_run": true, "would_change": {"status": {"from": "open", "to": "paid"}},
 "warnings": ["amount differs from invoice total"], "version": "v7"}
```

A second call with the same arguments, `dry_run: false`, and the matching version applies the write.

## Implementation

Route write tools through a handler with two phases. In preview phase, parse and validate arguments, authorize the actor, lock or read the current resource, compute the diff and warnings, and return them with the resource version. Do not write, enqueue jobs, send emails, or consume idempotency keys. In apply phase, rerun validation, require the version to still match, execute once with an idempotency key, and audit both phases. Mark preview results in traces so evals and dashboards do not count them as completed writes.

## Gotchas

- Read tools can still have side effects (race-condition logging, caches); classify effects explicitly.
- Preview and apply can drift if another writer changes the target; compare the version before applying.
- Return a stable shape in both modes so the model can compare preview and result.
- Dry-run cost may still hit rate limits; document that in the tool description.

## When NOT to Apply

- Reversible, low-cost writes inside an isolated sandbox do not need a preview round trip.
- High-volume internal writes where the preview doubles latency and cost may use sampling or a verify-after path instead.
- External tools with no dry-run support may need a local validator and a compensating action rather than a full preview.

## Verification

Call each write tool with `dry_run: true` and assert no row, message, job, or charge was created. Compare the preview's validation errors with the real call. Change the resource between preview and apply and confirm the mismatch is rejected. Inspect traces to confirm preview calls are labeled and do not increment completed-write metrics.
