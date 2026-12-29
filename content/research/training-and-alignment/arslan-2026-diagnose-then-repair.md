---
id: arslan-2026-diagnose-then-repair
title: 'One Label to Identify, Not to Supervise: Escaping Majority Lock-in in Label-Free Self-Improvement'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Arslan, P.-P.'
arxiv_id: '2612.37014'
arxiv_url: https://arxiv.org/abs/2612.37014
pdf_url: https://arxiv.org/pdf/2612.37014
code_url: https://osf.io/6bnz5
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'A single label can identify which candidate procedure is correct and then supply the reward for every problem, escaping systematic majority lock-in that label-free self-training cannot repair.'
key_contribution: 'Proves model-only rewards cannot correct systematic majority errors in general and introduces Diagnose-Then-Repair, which spends one label to identify a procedure and uses that procedure as the reward signal across all problems.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - alignment
  - reasoning
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.37014 (submitted 2026-12-22), OSF data-and-code node https://osf.io/6bnz5, and arXiv metadata on 2026-12-28. Abstract-level check; no code run.'
---

## Overview

Label-free self-improvement rewards a language model for agreeing with its own majority answer. That works only when the majority is right: on tasks with a systematic mistake, the reward reinforces the error. This paper proves the limitation for any reward computed from the model alone, then proposes Diagnose-Then-Repair (DTR), which spends a single label to identify the correct candidate procedure rather than to supervise one example. Once identified, the chosen procedure supplies ground-truth answers for every problem in the task family.

## Why it's in the Arsenal

- It gives a precise explanation of when majority-vote self-training fails, using a simple systematic-error example rather than a vague warning about model collapse.
- The method changes the role of labels from per-example supervision to procedure identification, which is a different data-efficiency trade-off for teams with limited ground truth.
- The pre-registered evaluation reports both successes and conditions where the approach did not help, making the claim easier to judge than a benchmark leaderboard.

## Core Contribution

The paper first argues that no reward computed only from the model can correct systematic majority errors in general. It then defines Diagnose-Then-Repair: enumerate candidate procedures, including procedures the model writes itself, use one label to identify which procedure is correct, and reward each problem with that procedure's answer. The identification step is evaluated across model-task cells in a pre-registered study, with comparisons against using the same label as direct supervision, shifted majority votes, pure RLVR, and CoVerRL. The core mechanism is procedure identification under an assume-procedure space, not a new reinforcement-learning loss.

## Key Results

In the pre-registered 2026 study, the authors report that the majority vote stayed wrong in all 14 model-task cells where a nameable procedure explains the wrong majority, while Diagnose-Then-Repair escaped the wrong majority in all 14 cells and exceeded 0.97 accuracy. Using the same label as supervision did not escape, with or without the vote. A vote shifted by the offset revealed by the label matched DTR for constant-shift errors but not when the error depended on the problem. With procedures written by the model, DTR escaped in 6 of 7 cells whose errors other authors had reported, whereas pure RLVR on exactly the problems DTR labelled escaped in none. Without any label, DTR also outperformed CoVerRL on this setup.

## Methodology

The task family has synthetic problems with a known true answer and a known wrong procedure that can explain the model's systematic error. DTR maintains a space of candidate procedures, uses one labelled example to identify which procedure is correct, then assigns rewards from that procedure to every problem. The protocol was pre-registered, and the public OSF node includes the frozen code, protocol, pilot journal, and number checks. The study covers 12 instruction models from 8 families at 1.7B to 14B parameters and uses GRPO with LoRA on the synthetic tasks. The abstract does not give the individual model names or the full task list.

## Practical Applicability

If your self-training loop relies on majority voting or self-consistency rewards, first test for a systematic wrong majority with a small labelled probe. When candidate procedures can be enumerated, spend a few labels to identify the right procedure and use it as the reward source for the remaining unlabelled data; do not assume that turning those same labels into supervised examples will do the same job. This is especially relevant for synthetic task families with verifiable procedures. For open-ended domains where no candidate procedure can be checked, DTR does not provide an escape route.

## Limitations & Critiques

The evidence is a pre-registered study on synthetic tasks with known truth and known wrong procedures, not a broad language-model benchmark; transfer to real-world reasoning and open-ended generation is untested. The method needs a space of candidate procedures and at least one reliable label to identify the correct one, and the claims depend on that identification succeeding. The model coverage is 12 instruction models at 1.7B to 14B parameters using GRPO with LoRA, so larger-scale or full-parameter behaviour is not observed. The paper is a single-author preprint, and no third-party replication was identified as of 2026-12-28. The OSF deposit makes code available, but this entry was written from the abstract and node description without running it.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The authors provide the frozen protocol, code, pilot journal, and number checks at the OSF node, which makes a replication feasible. Follow-up work should test DTR on tasks where candidate procedures are harder to enumerate, with noisy labels, and across more model families and training regimes.

## Relation to the Arsenal

DTR sits beside RLVR and self-training work in the training shelf, including papers that use majority voting or model-generated rewards. It complements DPO and RLHF entries by focusing on the reward source rather than the preference loss, and it is a useful warning for agent-training pipelines that generate their own supervision.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.37014)
- [arXiv](https://arxiv.org/abs/2612.37014)
- [OSF data and code](https://osf.io/6bnz5)
