---
id: "run-independent-judge-trials-and-report-the-flip-rate"
title: "Run Independent Judge Trials and Report the Flip Rate"
category: "debugging-llm-apps"
tags:
  - evaluation
  - llm
difficulty: "intermediate"
impact: "high"
time_to_implement: "45 minutes"
phase: evaluation
effort: hours
estimated_time: "~45 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - llm-judges
  - pairwise-evals
  - high-stakes-evals
gotchas:
  - "Serving the same judge request from a response cache hides stochastic instability; disable judge caching or vary the sampling seed across trials"
  - "A judge can be stable across repeated runs and still be wrong; repeat trials measure reliability, not agreement with human labels"
  - "Ten trials per pair multiplies judge cost by ten; reserve this protocol for close calls, high-stakes decisions, or judge validation samples"
source_url: https://aclanthology.org/2026.groundlm-1.64.pdf
related_tips:
  - run-evals-multiple-times-before-trusting-deltas
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Checked The Coin Flip Judge? (GroundLM 2026) on 2026-12-26: identical pair re-runs had 11-14% mean flip rate; recommends K>=10 trials and reporting flip rate. Independent IJCNLP-AACL 2025 Judging the Judges (https://aclanthology.org/2025.ijcnlp-long.18/) covers judge position bias and variance. No run."
---

## What & Why

A single judge call looks authoritative but is a sample from a stochastic process. The 2026 paper "The Coin Flip Judge?" repeated identical evaluations across six judges and found pairwise verdicts with an 11–14% mean flip rate on re-runs, with no improvement across model generations. It recommends at least 10 trials per item, balanced presentation order, reporting the majority verdict with its flip rate, and treating items above a pre-registered flip threshold (for example 20%) as undecided.

## Before / After

**Before:**

```python
winner = judge(question, a, b)   # one sample, reported as fact
```

**After:**

```python
verdicts = []
for trial in range(10):
    # alternate A/B order with the trial index
    if trial % 2 == 0:
        v = judge(question, a, b)
    else:
        v = judge(question, b, a)
        v = swap_labels(v)
    verdicts.append(v)

wins = sum(v == "a" for v in verdicts)
losses = sum(v == "b" for v in verdicts)
flip_rate = min(wins, losses) / (wins + losses) if wins + losses else 0
majority = "a" if wins > losses else "b" if losses > wins else "tie"
status = "undecided" if flip_rate >= 0.20 else majority
```

## Implementation

Pre-register trial count and the flip threshold before running. Call the judge independently for each trial, balance the response order, and keep the judging prompt and rubric fixed. Compute the majority verdict and the minority share; log per-item flip rate, label distribution, and any invalid outputs. Report aggregate win rates with uncertainty and list undecided items instead of forcing a winner. If the model API supports seeds or temperature controls, record them, but do not assume determinism; verify by actual repeated calls.

## Gotchas

- A cached identical request can return the same answer and hide instability.
- Majority voting can hide a systematic bias shared by every trial; pair with human validation.
- A single item above the flip threshold may be genuinely close rather than broken; report its verdict as undecided, not as an error.
- Ten trials for every comparison is expensive; use it on validation sets and close calls.

## When NOT to Apply

- Deterministic graders such as unit tests, exact match, or schema validation do not need repeated trials.
- A quick internal exploration where no decision depends on small differences does not justify ten times the cost.
- If the judge model has a hard determinism setting and repeated calls are verified identical, repetitions add no information beyond order and prompt controls.

## Verification

Re-run the same 20 items ten times and compute the agreement with the majority verdict and the per-item flip rate. Confirm the reported consistency resembles the paper's test-retest setup. Check no cache headers or seed values made trials identical when they should be independent. Flag items over the pre-registered threshold and verify a sample manually.
