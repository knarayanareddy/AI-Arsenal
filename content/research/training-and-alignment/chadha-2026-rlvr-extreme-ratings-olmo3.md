---
id: chadha-2026-rlvr-extreme-ratings-olmo3
title: 'A Checkpoint Study, Beyond the Reward: How RLVR Drives Extreme Ratings and Longer Reasoning in Olmo 3'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Chadha, S.'
arxiv_id: '2612.33300'
arxiv_url: https://arxiv.org/abs/2612.33300
pdf_url: https://arxiv.org/pdf/2612.33300
code_url: null
venue_url: null
practical_applicability: low
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'A checkpoint study of Olmo 3 7B Think finds RLVR pushes rating answers to scale endpoints and lengthens open-ended reasoning, even when average scores barely move.'
key_contribution: 'Documents systematic side effects of an RLVR stage on open-ended self-report items: extreme 1-5 ratings, 600-800 additional reasoning tokens, and stronger instruction following, with checkpoint and ablation evidence that response style shifts late in RL.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - evaluation
  - alignment
  - reasoning
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.33300 (submitted 2026-12-20) and arXiv metadata on 2026-12-28. Abstract-level single-model study; no code link; no hands-on run.'
---

## Overview

Reinforcement learning with verifiable rewards is usually judged on math and coding accuracy, while its effect on open-ended prompts is less clear. This checkpoint study compares Olmo 3 7B Think after a mixed RL stage, using verifiable rewards plus an LM-judge reward, against its DPO parent. It asks whether safety and personality scales measure a shift in self-concept or a change in response style, and whether RLVR changes how long the model reasons when there is no fixed answer.

## Why it's in the Arsenal

- It shows why average Likert scores can hide a large change in how a model uses rating endpoints.
- It separates response-style extremity from reasoning length using prefix swaps and a backtracking-direction ablation.
- It is a useful evaluation checklist for teams that ship RLVR-trained models into open-ended chat or self-report workloads.

## Core Contribution

The study analyzes 48 self-report items with 1-to-5 rating scales and replicates on IPIP-NEO-120. RLVR selects the scale endpoints nearly twice as often as DPO, 40% versus 22%, while mean scores move only -0.14. The shift appears on third-person items and grows late in RL training, which the author argues indicates a rating response style rather than a change in self-concept. RLVR also reasons 600 to 800 tokens longer on questions without fixed answers; prefix swaps show the continuing model, not the preceding text, sets this length. Ablating a backtracking direction cuts about two-thirds of the reasoning without removing the extremity shift. At full budget, RLVR gains strongly on instruction following but little on maths, whereas Olmo 3 7B Instruct gains more capability with neither side effect.

## Key Results

RLVR endpoints rise from 22% under DPO to 40% under RLVR, a +0.18 change with interval [+0.13, +0.23] (2026). Mean rating changes only -0.14. The pattern replicates on IPIP-NEO-120 and on third-person rating items (+0.16), and grows late in RL. On questions without fixed answers, RLVR reasons 600 to 800 tokens longer. Instruction-following gains at full budget are +11 and +16 points, with little math gain; the abstract compares these effects with the Instruct model.

## Methodology

The author compares checkpoints of Olmo 3 7B Think after RLVR with its DPO parent on 48 self-report items and IPIP-NEO-120, including third-person phrasing. Prefix swaps test whether the generated text or the continuing model determines answer length. Extremity is tracked across reasoning steps, and an ablation removes a backtracking direction to test whether shorter reasoning erases the shift. Instruction-following and math evaluations compare the RLVR choice with the Instruct variant at full thinking budget.

## Practical Applicability

If you deploy an RLVR-trained reasoning model for open-ended questions, track rating-endpoint usage, response length, and instruction-following separately from average scores. Do not read a Likert average as direct evidence about personality or self-concept; inspect the distribution and test third-person phrasing. The backtracking ablation is a useful diagnostic, but it should not be turned into a production intervention without validating quality and safety on your own tasks.

## Limitations & Critiques

The study covers one 7B model family and one author, so its effect sizes may not transfer to other architectures, RL recipes, or scale. Self-report items are a narrow and stylised behavioral probe, and 1-to-5 ratings can be sensitive to prompt wording. The abstract does not report sample sizes for the replication sets, judge reliability, or full evaluation details, and the LM-judge reward is not decomposed. No code was linked and no independent reproduction was identified as of 2026-12-28; treat the causal ablations as single-study evidence rather than settled mechanism.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28 and the arXiv page did not list code. Repeating the study requires access to the relevant Olmo 3 checkpoints, the self-report and IPIP-NEO-120 protocols, and a reimplementation of the prefix-swap and backtracking ablations.

## Relation to the Arsenal

This paper adds an evaluation caution to the RLVR entries in the Arsenal. It connects alignment evaluation work with reasoning-training research by showing that verifiable-reward training can alter open-ended response style and length.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.33300)
- [arXiv](https://arxiv.org/abs/2612.33300)
