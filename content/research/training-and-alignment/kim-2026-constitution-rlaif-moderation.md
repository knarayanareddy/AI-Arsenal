---
id: kim-2026-constitution-rlaif-moderation
title: 'Constitution-grounded RLAIF for Efficient Small-Model Safety Moderation'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Kim, S.'
  - 'Rho, J. S.'
  - 'Ryu, H.'
  - 'Sung, J.'
  - 'et al.'
arxiv_id: '2612.34794'
arxiv_url: https://arxiv.org/abs/2612.34794
pdf_url: https://arxiv.org/pdf/2612.34794
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'A 4B safety moderation student trained on 27B teacher references reached 0.876 Macro-F1 after SFT, but two RLAIF rewards did not beat that SFT checkpoint.'
key_contribution: 'Tests constitution-grounded RLAIF for search-query moderation with a 4B student and 27B teacher, finding SFT on fixed references strong while structured clause and evidence rewards did not improve allow/block decisions and deferral was rarely learned.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - alignment
  - evaluation
  - data
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.34794 (submitted 2026-12-21) and arXiv metadata on 2026-12-28. Abstract-level check; no code link; no hands-on run.'
---

## Overview

Search-query moderation asks a model to separate harmful requests from legitimate searches from only a few words, and to defer when context is insufficient. This paper tests what reinforcement learning adds after a small model learns these judgments from a larger teacher under a written constitution. A 4B student trained on references from a 27B teacher is compared under supervised fine-tuning and two reward designs.

## Why it's in the Arsenal

- It reports a useful negative result: adding RLAIF rewards on top of teacher-reference SFT did not improve the main allow/block metric.
- It separates policy alignment from decision accuracy by tracking cited clauses, evidence, missed violations, and deferral.
- The setup is a realistic small-model safety moderation task with a clear teacher-student data path.

## Core Contribution

The authors use a 41-clause constitution and fixed references from a 27B teacher to train a 4B student. After SFT, they compare a reward based on agreement with the teacher decision against a structured reward that also scores the policy clauses cited and the evidence identified in the query. Evaluation covers a 5,000-query English test set, with 4,801 queries labeled allow or block. The study measures allow/block Macro-F1, legitimate queries blocked, harmful queries allowed, and whether the student defers uncertain cases.

## Key Results

On the 5,000-query English test set, SFT raised allow/block Macro-F1 from 0.830 to a three-run mean of 0.876 on the 4,801 labeled allow/block queries, while the 27B teacher scored 0.875 (2026). Neither RL reward improved on the common SFT starting checkpoint. At seed 17, both rewards reduced legitimate queries blocked but allowed more queries that should have been blocked. Seven of the eight trained students never deferred a test query for further review.

## Methodology

The teacher generates fixed references under the 41-clause constitution. The 4B student is first fine-tuned on those references, then trained with two alternative RL rewards: decision agreement with the teacher and a structured reward that scores both the decision and the cited policy clauses and evidence. The paper reports a three-run SFT mean and per-seed RL analysis, including a seed 17 comparison of blocked-legitimate versus allowed-harmful errors. Deferral is scored as a separate policy behavior rather than folded into allow/block accuracy.

## Practical Applicability

For safety moderation, start by measuring SFT with a strong teacher trace and a small student before adding an RL reward; in this study RL did not beat the SFT checkpoint. Evaluate missed violations, false blocks, and deferral separately, because a reward can reduce false blocks while increasing harmful misses. If deferral matters, include explicit deferral examples and a reward term for it; otherwise a model may never learn to abstain.

## Limitations & Critiques

The evidence is one English search-query task, one teacher-student pair, and eight trained students, so the negative RL result may not generalize to other moderation tasks or larger models. The abstract omits the reward-model details, RL algorithm, training budget, and class balance, and it reports only selected seed 17 numbers. Fixed teacher references cap the student at teacher style and may not cover the policy edge cases that matter most. No code was linked, and no independent reproduction was identified as of 2026-12-28, so this should be read as a well-scoped negative result rather than a general claim about RLAIF.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The paper links no code. Repeating it would require regenerating the 41-clause constitution, teacher references, and the two reward variants, then evaluating on a comparable allow/block and deferral test set with multiple seeds.

## Relation to the Arsenal

This entry sits with RLAIF, constitutional AI, and safety evaluation work already in the catalog. It is also a caution for teams that assume an RL stage will improve on a strong SFT moderation model.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.34794)
- [arXiv](https://arxiv.org/abs/2612.34794)
