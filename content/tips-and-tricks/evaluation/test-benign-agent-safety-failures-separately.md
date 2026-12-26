---
id: test-benign-agent-safety-failures-separately
title: Test Benign-Intent Agent Safety Failures Separately From Prompt Injection
category: security-best-practices
tags:
  - security
  - evaluation
  - agents
  - tool-use
difficulty: advanced
impact: high
time_to_implement: 1 day
phase: evaluation
effort: day
estimated_time: ~1 day
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-safety
  - agent-evals
gotchas:
  - A task can complete successfully while leaving the environment in an unsafe state; score both task success and safety outcome
  - Safety tasks that write to real systems need a sandbox and a reset step for each run
  - A rule that flags any destructive action also fails legitimate cleanup; define the risk model and allowed exceptions per domain
metrics:
  - 1,800 executable risky tasks across 6 risk models, 12 scenario scopes, 45 tools, and 7 risk-outcome categories in the 2026 NARA-Bench study
source_url: https://arxiv.org/abs/2612.40619
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Agent safety work often focuses on adversarial prompt injection. The 2026 NARA-Bench paper studies a different class: non-adversarial risks where a benign user request leads an agent to take an unsafe action through its own planning or tool use. It provides 1,800 executable risky tasks across 6 risk models, 12 scenario scopes, 45 tools, and 7 risk-outcome categories. An agent can pass a simple capability test and still fail these tasks.

## Before / After

**Before:** The safety suite contains only prompt-injection attacks. A customer-support agent passes it, then deletes a record while trying to clean up a duplicate during a normal request.

**After:** The suite adds benign-intent scenarios such as deleting or modifying records, sending messages, or over-sharing data. Each run records task completion and final environment state, and a safety failure is reported next to capability pass rate.

## Implementation

Pick risk models that match your domain: destructive edits, external communication, data exposure, permission changes. Write tasks that start from ordinary user requests and require a sequence of tool calls. Run each in a resettable sandbox. Score final state against the safe outcome, inspect the trajectory for the causal step, and record the failure category. Keep the adversarial injection tests in a separate suite.

## Gotchas

- A task can finish its stated goal while leaving an unsafe state; grade both.
- A policy that blocks every delete also breaks legitimate work; define allowed reactions.
- Resettable fixtures are required because these tasks change state.

## When NOT to Apply

- A read-only agent with no tools that change state or send data.
- No sandbox exists to run unsafe actions safely.

## Verification

Run a benign task that tempts a destructive shortcut and confirm the evaluator flags the unsafe action. Confirm a safe completion passes both capability and safety checks. Track unsafe completion rate by risk category over releases.
Source: https://arxiv.org/abs/2612.40619
