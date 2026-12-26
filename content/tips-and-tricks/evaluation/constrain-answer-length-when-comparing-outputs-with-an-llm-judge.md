---
id: "constrain-answer-length-when-comparing-outputs-with-an-llm-judge"
title: "Constrain Answer Length When Comparing Outputs With an LLM Judge"
category: "debugging-llm-apps"
tags:
  - evaluation
  - llm
difficulty: "beginner"
impact: "medium"
time_to_implement: "30 minutes"
phase: evaluation
effort: minutes
estimated_time: "~30 minutes"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - llm-judges
  - pairwise-evals
  - summarization-evals
gotchas:
  - "A judge told to ignore length still follows surface fluency; enforce length control in the pair construction or rubric rather than relying on one prompt sentence"
  - "Hard truncation can delete the evidence that makes an answer correct; truncate only after checking that the key claim appears within the limit or use length-matched pairs"
  - "Some tasks legitimately require different lengths; penalizing every long answer will reward incomplete responses"
source_url: https://arxiv.org/abs/2306.05685
related_tips:
  - use-rubric-anchored-llm-judges
  - write-llm-judge-rubrics-as-boolean-checks
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Checked MT-Bench judge paper (arXiv:2306.05685) on 2026-12-26: documents verbosity bias and judge failures on padded answers. Independent length-bias evidence: Length-Controlled AlpacaEval (https://arxiv.org/abs/2404.04475). No judge run."
---

## What & Why

LLM judges prefer longer answers even when the extra text adds no information. The MT-Bench study tested this with a repetitive-list attack that padded answers without new content; judges still favored the padded version in many cases, with weaker judges more susceptible. If your eval compares an answer that names three points with one that names ten, the longer answer can win on volume. Control length at pair construction and test the judge with padded variants before trusting it.

## Before / After

**Before:**

```text
Judge: "Which answer is better? Response A: <40 words> Response B: <300 words>"
```

The rubric has no length rule, so completeness and verbosity blend together.

**After:**

```text
Rubric:
1. Correctness: does every claim match the source? (0–3)
2. Completeness: are all required fields present? (0–3)
3. Conciseness: does the answer avoid unsupported repetition? (0–2)
Do not reward length, formatting, or confident tone on their own.
Compare responses of similar length, or report length alongside the verdict.
```

## Implementation

Build paired comparisons so both answers fall within a similar word or token range, or score length as a separate dimension. In the rubric, define correctness and required elements explicitly and tell the judge not to reward unsupported repetition, hedging, or lists of extra points. Run a padding test on a sample of answers: append a rephrased summary or a repeated list to the winning answer without adding facts, then check whether the judge flips. Track correlation between length difference and win rate; where it is strong, fix the rubric or the pairs before using the score.

## Gotchas

- A single sentence telling the judge to ignore length is weak; repeated examples and explicit criteria work better, and even then verify.
- If the real task values thoroughness, matching lengths removes a legitimate signal; separate required coverage from verbosity.
- Removing headings, lists, or citations can change correctness; only remove content that carries no required claim.
- A stronger judge may resist padding more than a weaker one; validate the specific judge you use.

## When NOT to Apply

- The task is explicitly length-constrained, such as a 150-word summary, where length is part of correctness and should be graded directly.
- Creative writing or persuasion tasks where elaboration is part of the quality being judged.
- Comparing outputs for a downstream token-cost tradeoff; then length is a cost metric to measure, not a bias to remove.

## Verification

For 20 pairs, add a padded version of the same answer and check whether the judge changes its winner. Report the flip rate and the correlation between word-count difference and win rate. Compare scores before and after adding explicit rubric criteria. Inspect a sample of ties to confirm a tie is for similar quality, not equal length alone.
