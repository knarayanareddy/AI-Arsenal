---
id: "measure-progress-against-a-baseline-and-ceiling"
title: "Measure Progress Against a Baseline and Ceiling, Not Pass/Fail"
category: "debugging-llm-apps"
tags:
  - evaluation
  - llm
  - code-gen
difficulty: "advanced"
impact: "high"
time_to_implement: "1 day"
phase: evaluation
effort: day
estimated_time: "~1 day"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - long-horizon-agent-evals
  - coding-agent-evals
  - benchmark-design
gotchas:
  - "Partial credit can reward an unfinished or insecure artifact; keep hard safety gates and a reward-hacking check, and set the score to zero for exploits that raise it"
  - "The baseline score is not always zero and the ceiling is not always 100; re-measure both after any environment or grader change"
  - "A single trial on a long-horizon task is noisy; average multiple attempts and report the spread alongside the mean"
source_url: https://www.mercor.com/blog/introducing-owe-bench
related_tips:
  - report-confidence-intervals-on-eval-scores
  - run-evals-multiple-times-before-trusting-deltas
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Checked Mercor OWE-Bench post (2026-11-12) on 2026-12-26: 0% baseline, 100% ceiling, mean of 8 attempts, held-out inputs, offline verifier; 39 of 2,912 trials flagged and zeroed for exploits. Independent OpenAI SWE-bench Verified (https://openai.com/index/introducing-swe-bench-verified/) documents human validation of held-out coding tasks. No run."
---

## What & Why

Binary pass/fail throws away progress on long-horizon tasks: an agent that doubles a kernel's speed earns the same zero as one that changes nothing. OWE-Bench normalizes each task so the untouched baseline scores 0% and the task's ceiling scores 100%, grades on unseen held-out inputs, runs eight attempts, and zeroes attempts that exploit the grader. That produces a continuous score that can distinguish near-solutions from no progress and reveals headroom the leaderboard still has.

## Before / After

**Before:**

```python
score = 1 if hidden_tests_pass(artifact) else 0
```

A partial optimization, a working pipeline with a small accuracy gap, and a non-start all score zero.

**After:**

```python
baseline = measure(task.untouched_artifact)      # e.g. 120 ms
ceiling = measure(task.reference_artifact)       # e.g. 40 ms
measured = measure(agent_artifact)               # e.g. 80 ms
raw = (baseline - measured) / (baseline - ceiling)
score = 0.0 if flagged_reward_hack(agent_run) else clamp(raw, 0.0, 1.0)
final = mean([run_score for run in eight_attempts])
```

## Implementation

For each task, define a measurable target (latency, accuracy, error, geometry deviation), record the untouched baseline and the reference or theoretical ceiling, and normalize the metric to [0, 1]. Grade offline on held-out inputs that the agent never receives, with network access disabled in the verifier. Run several attempts and take the mean with confidence intervals. Add automated checks for reward hacking, such as modified inputs, special-cased outputs, or editing the grader; set any exploiting trial to zero. Log raw units, normalized score, attempt count, and failure modes separately.

## Gotchas

- Partial credit for "mostly done" can look better than a robust but slower solution; keep hard requirements for safety, correctness, and no-cheat as gates.
- A ceiling based on one reference artifact can be beaten by a new approach; treat the score as progress toward that reference, not a universal maximum.
- Reward hacks are rare but real; OWE-Bench flagged 39 of 2,912 trials (1.3%) for exploit attempts.
- Offline verification needs all inputs and hardware cached; network calls during grading break reproducibility.

## When NOT to Apply

- Tasks with binary correctness, such as fixing a failing unit test, do not need a continuous scale.
- Safety or compliance gates where even partial harmful behavior fails must remain pass/fail.
- A quick internal comparison with a small sample may not justify building an offline verifier and held-out set; use a simple rubric with caveats.

## Verification

Submit the untouched baseline and the reference patch and confirm they score 0 and 1. Run five attempts of the same agent and report mean, standard deviation, and confidence interval. Inject a reward-hacking attempt (for example, hard-code a held-out answer) and confirm the exploit check zeroes it. Verify the verifier runs offline and held-out inputs are absent from the agent workspace.
