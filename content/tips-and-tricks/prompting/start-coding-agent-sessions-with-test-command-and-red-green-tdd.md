---
id: start-coding-agent-sessions-with-test-command-and-red-green-tdd
title: Start Coding-Agent Sessions With the Test Command and Red-Green TDD
category: agent-reliability
tags:
  - agents
  - code-gen
  - evaluation
difficulty: beginner
impact: high
time_to_implement: 10 minutes
phase: prompting
effort: minutes
estimated_time: ~10 minutes
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - coding-agents
  - tdd-workflows
gotchas:
  - A slow or flaky test suite makes red-green loops painful; fix the test command first
  - An agent can write tests that assert current wrong behavior; review the new tests for real expected behavior
  - An existing failing baseline confuses the loop, so record known failures before starting
source_url: https://simonwillison.net/2026/Mar/14/pragmatic-summit/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Coding agents work better when they know how to check their own work. Simon Willison's March 2026 fireside chat describes his standard opening for a coding session: state the exact test command, for example "run the test with uv run pytest", then say "use red-green TDD". After instructing the agent, it writes a failing test, makes it pass, and keeps going. The setup costs a few tokens and raises the chance of working code.

## Before / After

**Before:** "Implement email validation on signup." The agent writes code, guesses that it works, and reports success without running the test suite.

**After:** "Run tests with npm test. Use red-green TDD: write a failing test for the invalid-email case, run it, implement the smallest change to pass, then run the full suite." The session ends with a test, a code change, and a recorded test run.

## Implementation

Start by finding the exact test command and confirming it passes on the current branch. Tell the agent the command, the TDD pattern, and any test files it must not modify. Ask for a failing test first and inspect it for real expected behavior. After each change, require the test output. Keep a note of known failures so a red run is not misread.

## Gotchas

- A flaky or slow suite breaks the rhythm; stabilize the command first.
- Agents can write tests that encode existing bugs; review the assertions.
- A broken baseline hides whether the new test fails for the right reason.

## When NOT to Apply

- The repository has no runnable test setup; write characterization tests first.
- The task is exploratory research where writing tests before knowing the design slows discovery.

## Verification

Compare first-pass test pass rate and rework loops with and without the test command and TDD instruction. Inspect the git diff to confirm the test was added before or alongside the implementation. Require a green test output in the final report.
Source: https://simonwillison.net/2026/Mar/14/pragmatic-summit/
