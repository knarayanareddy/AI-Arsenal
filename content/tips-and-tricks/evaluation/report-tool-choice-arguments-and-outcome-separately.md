---
id: report-tool-choice-arguments-and-outcome-separately
title: Report Tool Choice, Arguments, and Outcome as Separate Named Scores
category: debugging-llm-apps
tags:
  - evaluation
  - agents
  - tool-use
  - llm
difficulty: intermediate
impact: high
time_to_implement: 4 hours
phase: evaluation
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-evals
  - tool-use
gotchas:
  - Exact tool-name matching rejects valid alternative paths, so allow any-order or required-tool sets when several paths work
  - A correct tool call with an allowed but semantically wrong argument looks normal in logs, such as looking up the wrong customer ID
  - An outcome check must read final state; a polished reply can claim a change that never happened
source_url: https://slavadubrov.com/blog/2026/06/10/agent-evals-traces-to-test-suites/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A single pass or fail hides where an agent failed. Slav Dubrov's June 2026 agent eval guide separates tool correctness, argument correctness, and task outcome. A run can call the right tool with the wrong customer ID, or reach a passing answer through the wrong path. Each failure needs a different fix: tool description, argument extraction, or planning.

## Before / After

**Before:** A failed refund request gets one label: answer wrong. Nobody knows whether the agent picked a lookup instead of a refund tool, passed the wrong order ID, or refunded the wrong record.

**After:** The report lists three named scores: tool choice pass or fail, argument validity and expected-value match, and final state match. The failure line shows tool_use, arguments, and state diff for each run.

## Implementation

For tool choice, check that required tools appear in the trace; allow any order when the workflow has independent steps. For arguments, validate JSON schema and required fields with code, then compare semantic values against expected labels or rules. For outcome, compare the final system state or a code verifier with the expected state. Keep a separate judge only for free-text qualities that code cannot check. Store all scores on the run record.

## Gotchas

- Exact sequence matching punishes an extra harmless lookup; use required-tool invariants for flexible flows.
- Argument schema validation passes wrong values; add expected-value checks for IDs and amounts.
- A final reply is not the final state; read the database or file after the run.

## When NOT to Apply

- A conversation-only assistant with no tools or side effects; score answer correctness and grounding instead.
- A task where only one fixed tool path is valid and exact match is a fair check.

## Verification

Inject three failure variants: wrong tool name, correct tool with wrong ID, and right calls with a false success claim. Confirm each lowers the matching named score and not the others. Review ten real passes to check for hidden wrong-argument runs.
Source: https://slavadubrov.com/blog/2026/06/10/agent-evals-traces-to-test-suites/
