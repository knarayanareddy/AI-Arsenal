---
id: li-2026-ride
title: 'The Teacher Is a Direction, Not a Destination: Extrapolating RL-Induced Representation Residuals in On-Policy Distillation'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - Li, H.
  - Chen, M.
  - Ren, W.
  - Li, D.
  - et al.
arxiv_id: '2609.36484'
arxiv_url: https://arxiv.org/abs/2609.36484
pdf_url: https://arxiv.org/pdf/2609.36484
code_url: https://github.com/xixixixixxxx/RIDE
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: RIDE extrapolates the RL-induced hidden-state residual between a teacher and its pre-RL checkpoint instead of extrapolating output logits; it approaches or exceeds the RL teacher across four base/teacher pairs and avoids output-space extrapolation failures.
key_contribution: Moves on-policy distillation beyond output-space reward extrapolation by regressing student hidden states toward targets displaced beyond the teacher along the teacher-versus-pre-RL residual at every layer and token position.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - distillation
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

On-policy distillation (OPD) trains a student to match a teacher's next-token distributions on the student's own trajectories, and generalised variants try to make the student surpass the teacher by extrapolating an implicit reward in output space. RIDE observes two problems with that route: the language-model head attenuates hidden-state changes anisotropically, and sampled-token log-probability ratios inject noise that extrapolation amplifies. It instead extrapolates the direction in which RL moved the teacher away from its pre-RL checkpoint.

## Why it's in the Arsenal

- It offers a concrete alternative for teams trying to distil an RL-improved teacher into a smaller or cheaper student without repeating RL on the student.
- The representation-space formulation explains why output-space extrapolation can degrade the student when the teacher is close to its base model.

## Core Contribution

RIDE (RL-Induced Direction Extrapolation) measures the residual between an RL-trained teacher and its pre-RL checkpoint at every layer and token position. It then regresses the student's hidden states toward targets displaced beyond the teacher along that residual. Conditioned on a sampled trajectory, the authors show this regression is equivalent to maximizing a linear directional reward defined by the residual under a quadratic penalty centred at the teacher, which bounds how far the student moves while making the direction of movement explicit.

## Key Results

- Across four base/RL-teacher pairs spanning different scales, architectures and pre-training lineages, RIDE approached or exceeded the RL-trained teacher on every pair, and the paper reports it as the only method whose mean does so.
- RIDE consistently outperformed output-space extrapolation, which the authors found degrades the student whenever the teacher is close to its base checkpoint.
- The regression objective is shown to be equivalent to maximizing a linear directional reward under a quadratic penalty centred at the teacher.

## Methodology

For each teacher, the method computes the hidden-state residual between the RL checkpoint and its pre-RL base at every layer and token. On student trajectories, RIDE regresses the student's hidden states toward targets extrapolated beyond the teacher along that residual, with a quadratic penalty limiting deviation. The approach is compared with output-space extrapolation and against the RL teacher on four base/teacher pairs; the derivation connects the regression to a directional reward.

## Practical Applicability

If you have an RL-trained teacher and its pre-RL base checkpoint, RIDE is a method for distilling that improvement into a student while explicitly controlling movement away from the teacher. It requires access to hidden states and the pre-RL checkpoint, so it fits teams that control both models; evaluate on the student's deployment tasks and check that the extrapolation strength does not trade away general capabilities.

## Limitations & Critiques

The abstract reports four base/RL-teacher pairs and relative comparisons but not benchmark names, absolute scores or the extrapolation hyperparameters. Access to the teacher's pre-RL checkpoint and per-layer hidden states may be unavailable for API models. No independent reproduction was identified as of 2026-12-25; the GitHub repository URL returned HTTP 200 on that date, but its contents were not exercised here.

## Reproductions & Follow-up Work

The arXiv record links a project page and the GitHub repository RIDE, which was reachable on 2026-12-25. No third-party reproduction was identified as of that date.

## Relation to the Arsenal

RIDE sits in training-and-alignment with ECOS and the OPD generalization-limitation paper, together covering stability, generalization and extrapolation direction in distillation. It is also relevant to teams comparing reinforcement learning against distillation for post-training.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2609.36484)
- [arXiv](https://arxiv.org/abs/2609.36484) — abstract and submission history checked 2026-12-25.
- [Official Code](https://github.com/xixixixixxxx/RIDE) — linked from the arXiv record; repository reachable on 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2609.36484)
