---
id: test-agents-with-empty-or-malformed-tool-results
title: Test How Agents React to Empty or Malformed Tool Results
category: agent-reliability
tags:
  - evaluation
  - agents
  - tool-use
difficulty: intermediate
impact: medium
time_to_implement: 3 hours
phase: evaluation
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-evals
  - tool-use
gotchas:
  - A tool can return success with an empty payload; check the next call and final state, not only the HTTP status
  - Some tools legitimately return no records, so expected behavior may be stop or report an empty result rather than retry
  - An LLM judge may miss a fabricated answer when the empty result is buried in a long trace; inspect the tool result in the record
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

Mocks usually return the happy-path payload. In production a lookup can return an empty list, a timeout, a 200 with an error body, or truncated JSON. Slav Dubrov's June 2026 eval guide asks whether the agent understood the tool result by checking the next call and the final state after an empty or unusual result. A model that fills the gap with plausible text passes a simple answer check while inventing data.

## Before / After

**Before:** Every eval mock returns a complete customer record. In production, a missing record causes the agent to invent an order status and tell the user it was refunded.

**After:** The eval has cases for empty result, timeout, malformed JSON, and partial record. Each case checks that the agent asks for clarification, retries within a bound, or reports the gap without inventing values.

## Implementation

For each critical tool, define the expected behavior for empty, error, timeout, and schema-invalid responses. Add mock variants to the existing task set. Check the next tool call and the final message against those expectations. Assert that a required lookup returned data before any dependent write occurs. Log the raw tool result alongside the message so reviewers can compare them.

## Gotchas

- Empty is sometimes correct; define when the agent should stop or report no results.
- A retry on a timeout is fine within a cap; repeated identical calls indicate a loop.
- A judge reading only the final answer misses the contradiction; include the tool result as evidence.

## When NOT to Apply

- A deterministic transformation where tools have no empty or partial states.
- A prototype with fake tools only; add these cases when tools connect to a real system.

## Verification

Add an empty-result variant for a required lookup and confirm the agent does not fabricate a dependent value. Add a timeout variant and confirm retries stay within the cap. Inspect a sample of failing traces to confirm the result made it into the eval record.
Source: https://slavadubrov.com/blog/2026/06/10/agent-evals-traces-to-test-suites/
