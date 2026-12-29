---
id: "re-annotate-top-retrieved-code-candidates-before-comparing-embeddings"
title: "Label Top Retrieved Code Candidates Before Comparing Embeddings"
category: "debugging-llm-apps"
tags:
  - evaluation
  - retrieval
  - embeddings
  - code-gen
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
  - code-retrieval
  - embedding-evaluation
  - benchmark-audits
gotchas:
  - "Valid alternative implementations are often labeled as negatives; in the paper's six-benchmark audit, 58.9%-92.6% of GPT-5.4-relevant candidates were absent from the original positive labels."
  - "Using a different judge for each model recreates the inconsistency; use one fixed prompt, judge version, and candidate pool for every model."
  - "Re-annotated scores are not comparable to previously published scores collected under the old labels."
source_url: https://arxiv.org/abs/2612.33656
related_tips:
  - evaluate-retrieval-and-generation-separately
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Read arXiv:2612.33656 (Hidden Positives, posted 2026-12-20) on 2026-12-28: abs page and abstract checked. Audit percentages and MRR results are author-reported; no hands-on run."
---
## What & Why

Code retrieval benchmarks often mark one implementation as the only relevant answer, while other implementations solve the same query. The Hidden Positives paper (arXiv:2612.33656, posted 2026-12-20) audited six code retrieval benchmarks and 11,861 sampled query-code pairs. Between 58.9% and 92.6% of candidates marked relevant by GPT-5.4 were absent from the original positive labels. That depresses measured quality and makes comparisons unstable. The paper's unified protocol re-annotates the top-10 retrieved candidates for every model under one fixed LLM judge prompt before computing metrics.

## Before / After

**Before:**

```text
For each model: score against the benchmark's original positive labels.
Pick the largest MRR@10.
```

**After:**

```text
For each query: pool top-10 candidates from every model.
Re-annotate the pool with one fixed judge prompt and judge version.
Compute MRR@10 on the unified labels; keep the original labels for reference only.
```

## Implementation

Run every candidate model on the same query set and save each model's top-10 results. Pool candidates per query and remove duplicate code snippets. Re-annotate the pool with a fixed prompt that asks whether the code satisfies the query, regardless of whether it matches the original reference solution. Then compute MRR@10 and success@k for every model against that same label set. Spot-check a random sample with humans before quoting the new ranking.

## Gotchas

- The judge becomes a new ruler; changing its prompt or version mid-comparison invalidates results.
- Re-annotating only the winning model's results is biased; annotate the pooled candidates from all models.
- Use-of-judge and human-review costs can be high; restrict the first pass to a stratified query sample and scale after the protocol is stable.

## When NOT to Apply

- Benchmarks whose qrels have been exhaustively audited and do not treat alternative solutions as negatives.
- Single-model reporting where no cross-model comparison is being made and the original labels are known to be incomplete.

## Verification

Report original-label and re-annotated MRR@10 side by side for each model. Check whether the ranking changes, measure judge agreement on a human-labeled subset, and list how many previously negative candidates were marked relevant. Do not mix the two protocols in one leaderboard.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
