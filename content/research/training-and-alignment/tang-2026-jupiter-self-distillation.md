---
id: tang-2026-jupiter-self-distillation
title: 'Judging the Thinking Pattern Enables Self-Distillation on Hard Reasoning Tasks'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Tang, J.'
  - 'Guo, X.'
  - 'Wu, C. H.'
  - 'Wu, Z. S.'
  - 'et al.'
arxiv_id: '2612.35406'
arxiv_url: https://arxiv.org/abs/2612.35406
pdf_url: https://arxiv.org/pdf/2612.35406
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Jupiter uses a frozen base model as a judge to reward self-teacher traces that preserve the student thinking pattern, avoiding reasoning collapse on hard math problems.'
key_contribution: 'Introduces Jupiter, a judge-based way to train a self-teacher that rewards faithful reasoning patterns, shows SFT on Jupiter traces can replace on-policy self-distillation, and finds distilling back into the base mitigates distribution shift.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - distillation
  - reasoning
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.35406 (submitted 2026-12-21) and arXiv metadata on 2026-12-28. Abstract-level check; no code link; no hands-on run.'
---

## Overview

On-policy self-distillation gives a student dense token supervision from a teacher that sees privileged information, such as a reference solution. On hard chain-of-thought tasks, that privilege creates a distribution gap: the teacher reasons differently from the student, and the student can collapse instead of improving. Jupiter addresses the teacher-training step before distillation by judging whether a teacher trace reasons faithfully and matches the student own thinking pattern.

## Why it's in the Arsenal

- It targets problems where reinforcement learning with verifiable rewards rarely receives a positive sample, such as questions the model misses in 64 attempts.
- It distinguishes a collapsed on-policy self-distillation setup from a self-teacher that preserves useful student reasoning.
- The finding that SFT on trained-teacher traces can work is a cheaper default than maintaining an on-policy loop.

## Core Contribution

Jupiter trains a self-teacher using the frozen base model as a judge. The judge rewards candidate traces that reach the answer through faithful reasoning and that stay close to the thinking pattern the student already uses. The trained teacher then generates supervision for the student. The authors report that simpler on-policy self-distillation and earlier pedagogical-teacher methods collapse on long reasoning tasks, while Jupiter teacher traces improve student performance. They also test supervised fine-tuning on teacher traces and an on-policy distillation pass from that SFT student back into the original model to reduce the distribution shift SFT introduces.

## Key Results

On hard reasoning problems where GRPO receives little reward signal, including problems the model cannot solve in 64 attempts, students trained with Jupiter outperform GRPO (2026). The abstract reports that on-policy self-distillation and existing pedagogical-teacher methods cause reasoning collapse in the same setting. Supervised fine-tuning on Jupiter teacher traces becomes a strong default once the teacher is trained correctly. Distillation from the SFT student back into the original model improves out-of-distribution results and can outperform SFT alone on hard problems from an unseen domain. No benchmark names, model sizes, or numeric gains appear in the abstract.

## Methodology

The procedure has three stages. First, a frozen base model judges teacher traces for reasoning faithfulness and alignment with the student prior thinking pattern, replacing token-similarity rewards that the authors say are easy to reward-hack. Second, the judged self-teacher generates traces for training the student. Third, the student is trained by supervised fine-tuning on those traces; the paper optionally runs on-policy distillation from the SFT student back into the original model. The comparison set includes GRPO, on-policy self-distillation, and pedagogical-teacher baselines.

## Practical Applicability

If your self-distillation runs collapse on long chain-of-thought problems, test the teacher before changing the student objective. Train or filter teacher traces with a judge that checks reasoning faithfulness and fit to the student policy, then try SFT on those traces as a baseline. Reserve on-policy distillation for the final alignment pass, and evaluate on unseen domains because the reported back-distillation gain is an out-of-distribution result rather than an in-domain one.

## Limitations & Critiques

The abstract gives no numeric scores, model sizes, datasets, compute budget, or judge agreement rates, so the size of the gain over GRPO is unknown here. Jupiter depends on a judge model; judge bias toward particular reasoning styles could distort which traces survive. The evidence is concentrated on mathematical and chain-of-thought reasoning, leaving code, tool use, and agentic tasks untested. SFT on teacher traces introduces distribution shift, which the paper mitigates with another distillation pass but does not eliminate. The arXiv page had no code link, and no independent reproduction was identified, so the judge and teacher pipeline needs direct replication before adoption.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. No implementation link appeared on the arXiv page. A third party would need to reproduce the frozen-model judge, train the self-teacher, and compare SFT, on-policy self-distillation, and back-distillation on the same hard-problem split.

## Relation to the Arsenal

Jupiter fits the training-and-alignment shelf beside on-policy self-distillation and distillation entries already in the catalog. It complements RLVR work by addressing the regime where verifiable rewards are sparse and a solved reference trace is available.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.35406)
- [arXiv](https://arxiv.org/abs/2612.35406)
