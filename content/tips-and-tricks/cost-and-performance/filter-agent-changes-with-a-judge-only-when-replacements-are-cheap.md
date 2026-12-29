---
id: "filter-agent-changes-with-a-judge-only-when-replacements-are-cheap"
title: "Filter Agent Changes With a Judge Only When Replacements Are Cheap"
category: "cost-reduction"
tags:
  - agents
  - evaluation
  - planning
  - efficiency
difficulty: "intermediate"
impact: "medium"
time_to_implement: "3 hours"
phase: cost-and-performance
effort: hours
estimated_time: "~3 hours"
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - coding-agents
  - experimentation-loops
  - judge-triage
gotchas:
  - "Judges show a later-change bias, favoring proposals that build on previously accepted changes even when an earlier change was better."
  - "Ranking a fixed batch of five candidates can add judge cost without reducing time per successful improvement when replacements are expensive."
  - "A judge that sees only an idea, not an implementation plan or diff, may be no better than the agent's own reviewer."
source_url: https://arxiv.org/abs/2612.21234
related_tips: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Read arXiv:2612.21234 (PreMortem, posted 2026-12-13) on 2026-12-28: abs page and abstract checked. Judge accuracy and timing results are author-reported; no hands-on run."
---
## What & Why

Autonomous coding agents spend compute executing proposed changes, and most proposals do not improve the target metric. PreMortem (arXiv:2612.21234, posted 2026-12-13) tested twelve LLM judges on 448 agent-proposed changes across 62 tasks. Pointwise judges given plans performed above chance (within-task AUROC 0.602–0.728), and pairwise accuracy with diffs reached 0.753. But ranking five candidates or diffs did not reduce time per successful improvement, and pointwise filtering helped only when replacement ideas were cheap to generate. The practical rule is narrow: use pointwise judge filtering to skip expensive execution only when another candidate is cheap.

## Before / After

**Before:**

```text
Generate five candidate changes -> ask a judge to rank them -> execute the top one.
```

**After:**

```text
Generate a cheap replacement pool -> pointwise judge screens each plan/diff against measured task history
-> execute only positive candidates -> track time per successful improvement.
```

## Implementation

Pass the judge the improvement idea, implementation plan, or diff, plus measured results from earlier attempts on the same task. Ask for a pointwise verdict and a short reason. Only wire this gate where generating a replacement is cheaper than executing the rejected change. Cap judge calls per task, log the verdict and its inputs, and keep an execute-all control arm on a sample of tasks. Avoid judge ensembles, web search, or higher reasoning effort unless your own measurements show a gain; the paper found no statistically significant improvement from those additions.

## Gotchas

- Judges prefer later proposals that build on accepted changes; include measured history and keep the original proposal in the candidate pool.
- If execution is cheap or replacement generation is expensive, ranking adds overhead without reducing time per success.
- A judge reading only an idea can miss implementation flaws; give it the plan or diff when available.

## When NOT to Apply

- One-off, high-value changes where a replacement is expensive and the change is worth executing directly.
- Experiments whose failure is itself the measurement; a judge filter can bias the sample.

## Verification

Compare judge-filtered runs with execute-all on time per successful improvement, success rate, and judge cost. Segment results by replacement cost and check whether later proposals win more often than their measured outcomes justify.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
