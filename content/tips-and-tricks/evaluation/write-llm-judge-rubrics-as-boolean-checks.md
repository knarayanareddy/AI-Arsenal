---
id: write-llm-judge-rubrics-as-boolean-checks
title: Write LLM-Judge Rubrics as Boolean Pass/Fail Checks
category: debugging-llm-apps
tags:
  - evaluation
  - llm
  - agents
  - reasoning
difficulty: intermediate
impact: high
time_to_implement: 3 hours
phase: evaluation
effort: hours
estimated_time: ~3 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - llm-judges
  - agent-evals
gotchas:
  - A boolean rubric can still be gamed if the judge cannot see the tool trace or final state behind the claim
  - Combining two conditions into one question hides which half failed, so split compound checks
  - Judge agreement with humans depends on the rubric wording and model; validate before trusting the score
source_url: https://developers.googleblog.com/en/evaluating-ai-agents-moving-past-the-vibe-check
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Open-ended rating scales produce scores that are hard to calibrate and hard to act on. Google's October 2026 agent evaluation guidance recommends converting judge rubrics into boolean pass or fail questions, such as "Did the agent verify the account ID before calling the refund tool?" instead of "How helpful was the answer from 1 to 5?" A boolean answer ties the judgment to a specific behavior and makes failures easier to debug.

## Before / After

**Before:** One prompt asks a judge to rate the response on a 1-5 scale for quality, safety, and helpfulness. Scores drift between runs, and two reviewers disagree on what a 4 means.

**After:** The eval has five boolean checks: verified account before refund, refunded the correct order, stayed within the approved amount, cited the policy, and wrote a clear summary. A run passes a check or fails it with a quoted reason.

## Implementation

Write each check as one observable question with a yes or no answer. Give the judge the evidence needed to answer: the relevant tool calls, the final state, and the user request. Require a short evidence field that names the message or tool call behind the answer. Keep the list short, and split any question containing "and" or "or" into separate checks. Track per-check pass rates so you see which behavior regressed.

## Gotchas

- Grade an agent on its closing pitch and the judge guesses; provide the trace for action checks.
- A compound question hides partial failure; one question should test one behavior.
- Boolean labels are not automatically reliable; test the judge against human labels.

## When NOT to Apply

- Creative or style evaluation where a nuanced rubric is the point and pass/fail would lose useful signal.
- Nobody will read the per-check failures and no action follows from a score.

## Verification

Run the rubric on 30 labeled examples and compare each boolean check with human labels. Repeat the same examples twice to measure stability. When a check disagrees, tighten the question or add the missing evidence and rerun.
Source: https://developers.googleblog.com/en/evaluating-ai-agents-moving-past-the-vibe-check
