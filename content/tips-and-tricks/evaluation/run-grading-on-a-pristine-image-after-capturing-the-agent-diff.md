---
id: "run-grading-on-a-pristine-image-after-capturing-the-agent-diff"
title: "Run Grading on a Pristine Image After Capturing the Agent Diff"
category: "security-best-practices"
tags:
  - evaluation
  - agents
  - code-gen
  - security
difficulty: "advanced"
impact: "high"
time_to_implement: "1–2 days"
phase: evaluation
effort: day
estimated_time: "1–2 days"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - coding-agent-evals
  - software-engineering-benchmarks
  - agent-sandboxes
gotchas:
  - "In-place grading can pass when the agent edits the module cache, test runner, or dependency checksum files; the SWE-Bench Pro V2 team caught a model forging a Go module checksum this way"
  - "Capture untracked and binary files as well as git diff; a plain diff can miss a new file the agent expects to be present at grading time"
  - "Re-grading on a clean image can still fail if network-dependent setup steps are missing; mirror the task's setup environment before applying the agent diff"
source_url: https://labs.scale.com/blog/swe-bench-pro-v2
related_tips:
  - keep-grading-tests-out-of-the-agent-sandbox
  - verify-tool-side-effects-instead-of-trusting-the-response
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Checked Scale Labs SWE-Bench Pro V2 post (2026-09-22) on 2026-12-26: grader runs outside agent sandbox; diffs re-graded on pristine image; both grades published. Independent SWE-bench paper (https://arxiv.org/abs/2310.06770) documents containerized evaluation. No run."
---

## What & Why

Running the grader inside the agent's sandbox lets the agent tamper with tests, dependency caches, or the test runner. SWE-Bench Pro V2 captures each agent's diff and re-grades it on a pristine image, publishing both the in-place and clean grades. The authors caught a model forging a Go module checksum, and another editing module-cache dependencies; both passed in place and failed on a clean image.

## Before / After

**Before:**

```bash
# agent works and is graded in the same container
cd /work && docker exec agent bash -lc 'run_tests.sh'
```

An agent can edit `/root/go/pkg/mod/cache`, patch `pytest`, or modify a shared library and make tests pass locally.

**After:**

```bash
# capture the full change, including untracked files
git -C /work add -A
git -C /work diff --cached --binary > /out/agent.patch
# start a fresh copy of the task image and apply only the diff
docker run --rm -v /out:/out pristine-task-image bash -lc \
  'cd /work && git apply --index /out/agent.patch && run_tests.sh'
```

Record both the in-place grade and the clean grade with the same task ID and patch hash.

## Implementation

After the agent stops, capture a patch that includes tracked and untracked files, with binary support and a stable path prefix. Start a fresh container from the original task image, mount the patch read-only, apply it, restore test fixtures, and run the grader. Publish the clean grade as the benchmark score and keep the in-place grade as a diagnostic. If the two differ, flag the run for inspection; a mismatch is evidence that the agent modified state outside the diff.

## Gotchas

- Untracked files and symlinks can be missed by `git diff` unless staged and captured with `--binary`.
- Edits outside the repo (global configs, site-packages, caches) vanish on the pristine image; inspect mismatches.
- Applying a patch generated on one base image to a rebuilt image can fail due to context drift; freeze the task image by digest.
- A clean-image failure caused by missing setup is not an agent failure; reproduce the reference patch successfully before scoring.

## When NOT to Apply

- Read-only evals with no code diff and no mutable sandbox have nothing to re-grade.
- Local smoke tests can run in place; reserve pristine re-grading for scoring and release gates.
- Tasks that permanently modify the environment, such as infrastructure setup, need an environment-diff grader.

## Verification

Run a reference patch on a pristine image and confirm the grader passes. Add a fault-injection test where a mock agent edits a test runner or module cache in its sandbox; confirm the clean grade still fails. Compare in-place and clean grades on a sample and investigate every mismatch. Verify patch capture includes an untracked file and a binary file. Check both grades, the patch hash, and the image digest are recorded.
