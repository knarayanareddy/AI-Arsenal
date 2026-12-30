---
id: "report-rubric-sensitivity-before-acting-on-eval-deltas"
title: "Report Rubric Sensitivity Before Acting on Eval Deltas"
category: "production-gotchas"
tags:
  - evaluation
  - fine-tuning
  - reasoning
  - training
difficulty: "intermediate"
impact: "high"
time_to_implement: "3 hours"
phase: evaluation
effort: hours
estimated_time: "~3 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - post-training-evals
  - agent-evaluation
  - llm-judges
gotchas:
  - "A small rubric relaxation can reorder checkpoints; on 213 tool-calling items, moving from L0 to L3 raised base-model hits from 127 to 168 (+32.3%) and changed the top checkpoint."
  - "Reading success from aggregate logs instead of per-call execution logs reversed which internal model ranked highest across 13 projects in the paper's audit."
  - "A short early trend can disappear over the full run: the paper reports t = +2.91 for the first 200 steps of a 340-step GRPO run but t = +0.15 over the full trajectory."
source_url: https://arxiv.org/abs/2612.16742
related_tips:
  - run-evals-multiple-times-before-trusting-deltas
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Read arXiv:2612.16742 (When the Gain Is in the Ruler, posted 2026-12-10) on 2026-12-28: abs page and abstract checked. Audit figures are author-reported; no hands-on evaluation run."
---
## What & Why

When evaluation scores decide whether to keep a checkpoint or recipe change, the measuring instrument is part of the result. The paper *When the Gain Is in the Ruler* (arXiv:2612.16742, posted 2026-12-10) audits a production multi-document audit agent and its post-training stack. It finds that scoring criteria, label attribution, observation windows, and adjudication rubrics can reverse conclusions. On a matched 396-item subset, disagreement followed criterion (39.4%) far more than sampling (13.1%) or model family (12.1%). Two LoRA adapters differing only in the supervision rubric disagreed on 74.8% of held-out items, versus 4.6% for a seed change.

## Before / After

**Before:**

```text
Evaluate checkpoints once with the current rubric.
Ship the checkpoint with the highest score.
```

**After:**

```text
Freeze model outputs. Re-score under rubric versions L0-L3 and two seeds.
Report flip rate, ranking changes, and sampling variance before selecting a checkpoint.
```

## Implementation

Freeze a set of model outputs before comparing checkpoints. Score the same outputs under at least two rubric versions and two sampling seeds. Recompute label attribution from per-call execution logs. Report the largest criterion-driven swing next to each claimed gain, and use a margin larger than that swing before changing a recipe. For subjective criteria, keep a small human-adjudicated or multi-family agreement set to calibrate the judge.

## Gotchas

- Re-scoring the same outputs isolates the instrument; regenerating outputs mixes sampling variance with rubric variance.
- A rubric change used to create training labels becomes part of the trained behavior; version it with the adapter.
- Looks-good trends over a short window can vanish over the full run; inspect the entire trajectory.

## When NOT to Apply

- Deterministic unit tests or exact-match checks with no judged criterion and no checkpoint selection.
- Exploratory analysis where you only want rough failure clusters, not a ship decision.

## Verification

Record the score for each checkpoint under each rubric variant and seed. Report the flip rate and whether the checkpoint ranking changes. Compare your chosen checkpoint margin with the measured criterion-driven swing before release.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
