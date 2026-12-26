---
id: store-trace-id-with-user-feedback
title: Store the Trace ID With Every User Feedback Event
category: debugging-llm-apps
tags:
  - observability
  - tracing
  - evaluation
  - llm
difficulty: beginner
impact: high
time_to_implement: 2 hours
phase: debugging-and-observability
effort: hours
estimated_time: ~2 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - llm-apps
  - agent-observability
gotchas:
  - Trace retention may be shorter than feedback retention; copy the trace or extend retention for flagged runs
  - Feedback text can contain personal data, so apply the same privacy rules as traces
  - A conversation can contain several traces; store the response or message ID used by the feedback UI as well as the trace ID
source_url: https://mlflow.org/articles/llm-agent-tracing
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A thumbs-down without a trace ID is hard to investigate. MLflow's September 2026 guide to agent tracing recommends tying online feedback directly to the trace ID instead of keeping a separate feedback table with its own join keys. Separate keys get lost between the online product and the offline evaluation dataset, and the failing run cannot be replayed.

## Before / After

**Before:** The feedback table records user ID, message text, rating, and timestamp. An engineer cannot find the exact prompt, retrieved context, tool calls, and model version behind the bad answer.

**After:** Each feedback event stores trace_id, span or response ID, rating, optional comment, and user or session ID. A dashboard link opens the full trace for that run, and engineers can copy it into a regression dataset.

## Implementation

Return a trace or request ID to the frontend with each response. Include it in every feedback request from thumbs buttons, surveys, and support forms. Store it next to the rating and link it to the trace backend. Add a query that lists low-rated traces for weekly review. When a trace is selected for an eval dataset, keep the trace ID so future runs can be compared.

## Gotchas

- Trace storage often expires before feedback records do; archive flagged traces or extend retention.
- Free-text feedback may include personal data; redact it and restrict access.
- A multi-turn conversation has multiple traces; use the response ID from the rated message.

## When NOT to Apply

- The application has no tracing yet; add request IDs first, then connect feedback.
- Feedback is fully anonymous and cannot be linked to a run; keep it aggregate only and label it that way.

## Verification

Submit a thumbs-down in staging and open the linked trace from the feedback record. Confirm the prompt, tool calls, and model version are present. Check that a trace-retention job does not delete flagged runs before review.
Source: https://mlflow.org/articles/llm-agent-tracing
