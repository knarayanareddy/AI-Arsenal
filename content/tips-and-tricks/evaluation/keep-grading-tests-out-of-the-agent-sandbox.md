---
id: "keep-grading-tests-out-of-the-agent-sandbox"
title: "Keep Grading Tests Out of the Agent Sandbox"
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
  - "Removing tests from the repository makes the task harder to understand; keep the task instruction explicit about expected behavior so the agent is not guessing at hidden assertions"
  - "The fixing commit, reflogs, stashes, hooks, and test files can leak the answer from git history; build the sandbox from a sanitised bundle rather than deleting a few files from a clone"
  - "The grader must restore or re-inject the hidden tests after the agent finishes and before the test patch is applied, and drop agent edits to fixtures and snapshots"
source_url: https://labs.scale.com/blog/swe-bench-pro-v2
related_tips:
  - run-grading-on-a-pristine-image-after-capturing-the-agent-diff
  - test-agents-stop-after-success
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Checked 2026-12-26 against Scale Labs SWE-Bench Pro V2: sanitised bundle excludes fixing commit, refs, stashes, hooks and tests; hidden tests restored before grading; grader runs on a pristine image. Independent: SWE-bench paper (https://arxiv.org/abs/2310.06770) keeps its test patch separate and runs it after the model patch. No run."
---

## What & Why

If the agent can read the tests that grade it, it can hard-code expected outputs, edit assertions, or search git history for the fixing commit. SWE-Bench Pro V2 rebuilds each task image from a sanitised bundle that excludes the fixing commit, stray refs, stashes, hooks, and test files. The verifier restores hidden-test paths before applying the test patch and reverts agent edits to fixtures and snapshots.

## Before / After

**Before:**

```bash
git clone https://github.com/org/repo.git task
cd task && git checkout agent-base   # repo includes tests, full history, issue references
```

The agent can run `git log --all`, read test files, or recover the fix from refs.

**After:**

```bash
# build a sanitised bundle with only the base tree; no test paths, hooks, refs or fixing commit
git archive --format=tar agent-base | tar -x -C task
find task -path '*/tests/*' -prune -exec rm -rf {} +
git init task && git -C task add -A && git -C task commit -m base
# probe from inside the sandbox
test ! -e task/tests && test -z "$(git -C task log --all --oneline | grep -i fix)" && echo clean
```

## Implementation

Create the task image from an export of the base tree, not a clone with history. Strip test directories, fixtures that contain expected outputs, CI configs that reveal the solution, git hooks, stashes, and unreachable objects. Keep the hidden tests and grading harness outside the agent image. After the agent finishes, capture its diff, restore the hidden tests and pristine fixture files, apply the test patch, and grade. Add a release-time probe that runs inside the child container and fails if test files, the fixing commit, or stray refs are present. Keep visible smoke tests separate from hidden grading tests.

## Gotchas

- Some tasks need visible examples; provide smoke tests that do not overlap hidden assertions.
- Removing `.git` can break tools that expect a repository; create a single-commit repo with no history.
- A test path hidden by `.gitignore` or file permissions can still be readable if it was copied into the image.
- Agents can modify shared caches or installed packages outside the repo; grade on a pristine image.

## When NOT to Apply

- The benchmark intentionally gives the agent the tests, for example a test-driven coding exercise or a task about repairing tests themselves.
- Open-ended evaluation with no hidden assertions uses a rubric rather than grading tests.
- A local development workflow can keep tests available, but still verify final tests independently.

## Verification

From inside the agent sandbox, run `git log --all`, list test directories, and search for fix-related refs; all should be absent or empty. Run the probe in CI for every task image. After a sample agent run, compare the agent's in-place test result with the pristine grader result; any gap indicates tampering or leaked tests. Inspect the verifier logs for restored test paths and reverted fixtures.
