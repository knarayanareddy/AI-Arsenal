---
id: "run-pairwise-judge-prompts-in-both-orders"
title: "Run Pairwise Judge Prompts in Both Orders"
category: "debugging-llm-apps"
tags:
  - evaluation
  - llm
difficulty: "beginner"
impact: "high"
time_to_implement: "30 minutes"
phase: evaluation
effort: hours
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - pairwise-evals
  - llm-judges
  - model-comparisons
gotchas:
  - "Doubling the calls doubles judge cost and latency; budget for two judgments per pair and cache only final resolved outcomes"
  - "A judge that returns inconsistent winners becomes a tie, so an eval can look like no difference when the real effect is position bias; report the consistency rate too"
  - "The prompt must be symmetric; any wording that mentions 'first' or 'second' or varies examples by order invalidates the comparison"
source_url: https://arxiv.org/abs/2306.05685
related_tips:
  - give-the-judge-blind-response-labels-without-model-names
  - run-independent-judge-trials-and-report-the-flip-rate
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Checked MT-Bench judge paper (arXiv:2306.05685) Table 2 on 2026-12-26: position bias; swap order and count inconsistency as a tie. Independent ACL 2025 survey Judging the Judges (https://aclanthology.org/2025.ijcnlp-long.18/) confirms position bias. No judge run."
---

## What & Why

Pairwise judges tend to prefer whichever response appears first. In the MT-Bench study, GPT-4 gave consistent verdicts under order swap in 65.0% of cases with the default prompt, and judges such as Claude-v1 were consistent in 23.8%. A single-order comparison can therefore reflect layout rather than quality. Running every pair as both A/B and B/A and treating disagreement as a tie removes the first-position advantage and exposes how stable the judge is.

## Before / After

**Before:**

```python
verdict = judge(question, response_a=answer_1, response_b=answer_2)
# "A" wins even if answer_2 would win when placed first
```

**After:**

```python
def ordered_verdict(question, first, second):
    v1 = judge(question, response_a=first, response_b=second)   # A=first
    v2 = judge(question, response_a=second, response_b=first)   # A=second
    # map second verdict back to the first response
    if v1 == "A" and v2 == "B":
        return "first_wins"
    if v1 == "B" and v2 == "A":
        return "second_wins"
    if v1 == "tie" and v2 == "tie":
        return "tie"
    return "inconsistent_tie"
```

## Implementation

Generate both orderings for each pair. Map each verdict back to the underlying response IDs before comparing, so "A" in the swapped call maps to the second response. Count a pair as a win only when both orders agree on the same winner; count opposite winners and judge errors as ties, and label them separately in logs. Report the first-position win rate and the order-consistency percentage alongside the final score. Use the same rubric, examples, and formatting in both calls, with no order-specific wording. Keep blinded labels on top of the swap.

## Gotchas

- A judge can return `tie` in one order and a winner in the other; decide in advance whether that counts as a tie or an inconsistency and keep the categories separate.
- Parsing free-text outputs can turn an unparseable verdict into a false tie; validate the label set.
- When comparing many models, swapping all pairs doubles cost; sample or prioritize close pairs.
- Position bias can vary by judge, so re-check consistency after changing judge model or prompt version.

## When NOT to Apply

- The rubric is pointwise scoring of one response with explicit criteria, where there is no A/B order to swap.
- The cost of doubling judge calls exceeds the value for a low-stakes internal ranking.
- The question is about order-sensitive behavior, such as first-turn greeting quality, where order is part of the treatment.

## Verification

Re-run 20 pairs in both orders and compute order consistency and first-position win share. Check that swaps use identical formatting. Inject a pair with a known quality gap and confirm it survives both orders, while a near-tie exposes inconsistent verdicts. Confirm the aggregation maps "A" in the swapped call back to the correct response before scoring.
