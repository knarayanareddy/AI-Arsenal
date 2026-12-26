---
id: read-progress-file-to-resume-long-running-agents
title: Read a Progress File to Resume Long-Running Agents
category: agent-reliability
tags:
  - agents
  - memory
  - planning
  - stateful
difficulty: intermediate
impact: high
time_to_implement: 3 hours
phase: agents-and-orchestration
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - long-running-agents
  - coding-agents
  - batch-agents
gotchas:
  - A progress file that lists tasks but not verification state causes the next session to trust unverified work
  - Resuming a non-idempotent side effect can duplicate a payment, email, or external write unless the step records an idempotency key
  - Progress notes and transcripts can accumulate credentials or personal data and need redaction
source_url: https://blog.suryarao.in/2026/12/11/agentic-development-4-agents-in-production/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

An agent that runs for hours across several context windows behaves like a batch job. Surya Rao's December 2026 production notes recommend splitting work into units with clear done criteria, checkpointing after each unit, and starting every new session from that record rather than from a long chat history. The progress file, git history, and tests become the shared state a fresh context can trust.

## Before / After

**Before:** A migration agent crashes after two hours. A new session reloads the transcript, loses track of which files were verified, and repeats edits that already landed.

**After:** Each unit ends with a commit, a PROGRESS.md entry that names the next unit and its done check, and a recorded idempotency key for external writes. A new session reads the file, runs git log and the tests, then continues from the first unfinished unit.

## Implementation

Define units small enough to finish within one context window. After each unit, write three fields to the progress file: done with evidence, next with a done check, blocked with what is needed. Make steps idempotent so a resume after a crash cannot double-apply a side effect. Start a fresh session for the next unit when context grows stale, and begin by reading the progress file, git log, and test output.

## Gotchas

- A done marker without a test result or command output is a claim, not evidence.
- External side effects need an idempotency key stored with the unit.
- A progress file can go stale if a step fails after writing it; update it only after verification.

## When NOT to Apply

- The task fits in one context window and finishes in minutes.
- The work has irreversible external side effects that cannot be made idempotent or gated by human approval.

## Verification

Kill an agent mid-unit and restart from the progress file. Confirm it picks up at the unfinished unit, reruns the verification check, and does not duplicate side effects. Compare token use and time to a full replay from transcript.
Source: https://blog.suryarao.in/2026/12/11/agentic-development-4-agents-in-production/
