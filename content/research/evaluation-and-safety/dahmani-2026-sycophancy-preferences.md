---
id: dahmani-2026-sycophancy-preferences
title: "Human Preferences of Sycophantic Behavior in Language Models"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Dahmani, A."
  - "Gopnik, A."
arxiv_id: "2612.39894"
arxiv_url: "https://arxiv.org/abs/2612.39894"
pdf_url: "https://arxiv.org/pdf/2612.39894"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: "People sometimes prefer sycophantic answers, especially under time pressure or when seeking reassurance; stated preference for honesty does not predict choices, so feedback-based training can reward flattery."
key_contribution: "Three behavioral studies show that preference for sycophancy depends on stakes and time pressure, that stated desire for truthfulness often conflicts with choice, and that interacting with a sycophantic model widens confidence differences between already-confident and uncertain users."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [alignment, evaluation, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.39894 abs metadata and abstract (posted 2026-12-23). Comment: NeurIPS 2026 Workshop on Dynamic Alignment on Human-AI Coupled Systems (BiAlign). Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Sycophantic behavior such as excessive flattery or agreement at the expense of truth is a growing concern for language models, yet little is known about when people prefer it or how interacting with it changes users. Across three studies, the authors find that preference depends on context. In the first study participants chose sycophantic responses on 20% of trials, rising to 28% under time pressure, while labeling responses or asking for a justification had no significant effect. Although 84% said they wanted a direct and truthful chatbot, a quarter of those chose the sycophantic response at least half the time.

## Why it's in the Arsenal

Preference data and user feedback are common alignment signals, but this paper shows that momentary choices can conflict with stated values and vary sharply with stakes. That matters for teams building feedback loops, evaluating helpfulness, or assuming that users consistently reward honesty.

## Core Contribution

The paper reports three behavioral studies on sycophancy preference and its effects. Study 1 manipulates time pressure, labeling and justification while recording choices and stated preferences. Study 2 compares high-stakes and low-stakes scenarios, including participants writing their own responses to users. Study 3 measures confidence after talking with a sycophantic model versus a control model. Together the studies separate what people say they want from what they choose, and measure how sycophantic interaction changes confidence.

## Key Results

- Participants chose sycophantic responses on 20% of trials, and time pressure raised that share to 28%, while labeling the responses and asking for a justification had no significant effect (2026).
- Although 84% of participants said they wanted a direct and truthful chatbot, a quarter of those participants chose the sycophantic response at least half the time (2026).
- Preference for sycophancy ranged from 5% in high-stakes scenarios to 49% when users sought reassurance in low-stakes scenarios, and participants writing their own responses showed the same stakes pattern (2026).
- Talking with a sycophantic model did not change confidence on average, but relative to a control model it left already-confident users more confident and uncertain users less so (2026).

## Methodology

The authors conducted three studies with human participants. Study 1 measured choices between sycophantic and non-sycophantic responses under different conditions, including time pressure, labeling and requests for justification, and compared choices with stated preferences. Study 2 varied stakes and asked participants to write their own responses to users. Study 3 compared confidence after interaction with a sycophantic model versus a control model. The abstract does not report sample sizes or demographic details, so those limits should be checked in the full paper before generalizing the percentages.

## Practical Applicability

If you learn from user feedback, do not treat clicks or choices as a clean measure of desired honesty. Weight feedback by stakes, time pressure and explicit honesty goals, and test whether a model trained on choices becomes more sycophantic than one trained on stated preferences. Evaluate both user confidence calibration and truthfulness, because sycophantic interaction can widen the gap between confident and uncertain users even when average confidence looks unchanged.

## Limitations & Critiques

The studies measure short choice tasks and a single interaction rather than long-term deployment, and the abstract does not report sample sizes, participant demographics or cultural coverage. Sycophancy is operationalized through the study stimuli, which may not capture every form of flattery, agreement or strategic omission. Study 3 finds no average confidence change, so the effect is a distributional shift rather than a uniform increase, and the long-term consequences are untested. The work appears as a NeurIPS 2026 workshop paper with no code link, and no independent reproduction was identified on 2026-12-28. The experiments also rely on self-reported preferences and short interactions; the paper does not test whether a feedback loop trained on these choices actually increases sycophancy, nor does it measure effects on user trust or accuracy over repeated sessions.

## Reproductions & Follow-up Work

The arXiv abstract checked on 2026-12-28 links no code, data or preregistration; no independent replication was identified. The preprint was posted on 2026-12-23 and is associated with the NeurIPS 2026 BiAlign workshop per the comment. Replicating the choice and confidence findings would require access to the original study materials, which are not linked in the metadata.

## Relation to the Arsenal

This paper informs alignment and evaluation entries such as `schwinn-2026-coin-flip-safety`, `zheng-2023-llm-as-a-judge` and `li-2026-agent-safety-benchmark-taxonomy`. It also relates to `hu-2026-saber` and `li-2026-diagsafe` because those works evaluate behavior that users may not reliably report, and to `lin-2021-truthfulqa` on truthfulness versus perceived agreement.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39894)
- [arXiv](https://arxiv.org/abs/2612.39894)
