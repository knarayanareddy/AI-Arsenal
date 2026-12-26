---
id: "validate-eval-tasks-with-empty-and-reference-patches"
title: "Validate Eval Tasks With Empty and Reference Patches"
category: "debugging-llm-apps"
tags:
  - evaluation
  - agents
  - code-gen
difficulty: "intermediate"
impact: "high"
time_to_implement: "4 hours"
phase: evaluation
effort: hours
estimated_time: "~4 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - software-engineering-benchmarks
  - coding-agent-evals
  - eval-task-authoring
gotchas:
  - "A task whose empty patch already passes is broken; it grades the environment, not the bug fix, and will inflate every agent's score"
  - "A task whose reference patch fails may be missing a dependency, flaky test, or inconsistent instruction; fix or drop it instead of counting the failure as model difficulty"
  - "Passing the reference patch does not prove the instruction is solvable by a blind reader; a second engineer should solve it from the prompt alone"
source_url: https://labs.scale.com/blog/swe-bench-pro-v2
related_tips:
  - use-golden-questions-for-every-bug-fix
  - run-grading-on-a-pristine-image-after-capturing-the-agent-diff
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Checked Scale Labs SWE-Bench Pro V2 post (2026-09-22) on 2026-12-26: two-sided gate requires reference patch pass and empty patch fail; 89 invalid tasks dropped from 731. Independent OpenAI SWE-bench Verified validation (https://openai.com/index/introducing-swe-bench-verified/) supports task checks. No run."
---

## What & Why

Benchmark scores are only meaningful if every task is solvable and actually tests a defect. SWE-Bench Pro V2 applies a two-sided gate: every task's reference patch must pass, and an empty patch must fail. The refresh dropped 89 tasks found invalid from the original 731, corrected 69 tasks whose instructions contradicted their tests, and had a second engineer solve corrected instructions blind from the prompt alone. An empty-patch pass or reference-patch failure makes a task invalid, not hard.

## Before / After

**Before:**

```text
Task accepted when a maintainer wrote a prompt and a test patch.
No check that the bug is present before changes or that a valid fix passes.
```

**After:**

```bash
run_task_gate() {
  task_dir="$1"
  apply_empty_patch_and_run_tests "$task_dir" && { echo "INVALID: empty patch passes"; return 1; }
  apply_reference_patch_and_run_tests "$task_dir" || { echo "INVALID: reference patch fails"; return 1; }
  echo "VALID: two-sided gate passes"
}
for task in tasks/*; do run_task_gate "$task" || quarantine "$task"; done
```

## Implementation

Run every task through the gate in a pristine image. First apply the test patch without a code fix and confirm the relevant tests fail for the intended reason, not an environment error. Next apply the reference patch and confirm the tests pass, then rerun to check for flakiness. Quarantine failures and record why: environment, test bug, ambiguous instruction, or unsolvable. For instruction quality, have a second engineer or a separate agent solve the task from the prompt alone without seeing the reference patch. Release only tasks that pass both sides and the blind solve.

## Gotchas

- Some tasks legitimately need a data-only or configuration change; define the empty patch as no code fix and include allowed setup separately.
- A flaky test can make the reference patch fail intermittently; run it multiple times or mark it unstable.
- The test patch can include tests that fail for unrelated reasons; isolate target tests from the full suite.
- A reference patch that passes with modifications to tests is not a valid gate; keep the test patch fixed and restore fixtures.

## When NOT to Apply

- Open-ended or subjective tasks with no reference solution cannot use a reference-patch gate; use rubric and human agreement instead.
- Exploratory research benchmarks may score partial progress against a baseline and ceiling rather than require a single patch.
- Pure unit-test-writing tasks have no bug fix to grade; validate the tests against known mutants instead.

## Verification

Report counts for reference-patch pass, empty-patch fail, and quarantined tasks, with reasons. For a sample of tasks, have a second engineer or agent solve blindly from the instruction and record whether it passes hidden tests. Re-run the reference gate after any environment change. Track task-level gate states in the dataset manifest so invalid tasks cannot enter scoring.
