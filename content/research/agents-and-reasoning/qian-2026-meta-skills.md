---
id: qian-2026-meta-skills
title: Learning Meta-Skills for Agent Harness Design in Test-Time AI4AI
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - Qian, C.
  - Zhu, K.
  - Li, B.
  - Wang, Z.
  - et al.
arxiv_id: '2609.38143'
arxiv_url: https://arxiv.org/abs/2609.38143
pdf_url: https://arxiv.org/pdf/2609.38143
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: A Builder learns meta-skills that specify when and what support to give a fixed Target agent; across Harness-Bench and NewtonBench, full-bank meta-skills added 8.95 points over no-skill construction and 12.02 over giving the raw bank to the Target.
key_contribution: Recasts test-time AI-for-AI as learning reusable principles for constructing an execution environment for another model, with both model weights frozen, instead of letting the Target run unaided.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - training
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Agent performance depends on both model capability and the environment in which the model acts. Learning Meta-Skills for Agent Harness Design studies test-time AI-for-AI: a Builder model constructs better execution environments, or harnesses, for a Target model while both sets of weights stay fixed. The aim is to make the Builder's experience reusable as principles that specify when support is needed and what resources to provide.

## Why it's in the Arsenal

- It shifts harness engineering from hand-written prompts to learned meta-skills that transfer across unseen tasks, which is relevant to agent-system design without retraining the target model.
- The comparison against directly giving the same skill bank to the Target isolates the value of construction guidance from the value of the skills themselves.

## Core Contribution

The paper introduces Meta-Skill, a compact set of principles learned by a Builder from a Target's execution feedback on a development set. After learning, the Builder uses a frozen skill bank to construct harnesses for unseen tasks. The key claim is that translating experience into executable support is more effective than delivering the same resources directly to the Target, and that the same model can play both roles.

## Key Results

- Across Harness-Bench and NewtonBench, full-bank meta-skills improved macro-average performance by 8.95 percentage points over no-skill construction.
- The same full-bank meta-skills improved performance by 12.02 points over direct delivery of the same bank to the Target.
- Gains were also observed when the same model served as Builder and Target, which the authors present as a path toward system-level self-improvement through environment construction.

## Methodology

The Builder observes the Target's execution feedback on a development set and learns Meta-Skill principles about when support is needed and which resources to provide. At test time both models' weights are fixed: the Builder uses the frozen skill bank and learned principles to construct a harness for an unseen task, and the Target then runs in that harness. Evaluation compares full-bank meta-skills against no-skill construction and direct skill-bank delivery on Harness-Bench and NewtonBench.

## Practical Applicability

If you are building an agent harness by hand, this paper suggests capturing why a resource is added, not just which resource to add, so the guidance can transfer to new tasks. The result is most relevant when the target model is fixed or expensive to fine-tune and the environment can be programmatically assembled; test whether a Builder model produces a better environment than handing the same resources directly to the worker.

## Limitations & Critiques

Harness-Bench and NewtonBench are two evaluation settings, and the abstract does not detail how large the skill bank is, how much development feedback the Builder consumes, or the cost of constructing a harness at test time. The claim that one model can play both roles is supported by gains, but the abstract does not rule out self-preference artifacts. No code link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code repository, so replication requires re-implementing the Builder/Target loop and the skill bank from the paper.

## Relation to the Arsenal

This entry is part of agents-and-reasoning work on harnesses and self-improving agents. It sits alongside SearchEvo (harness evolution) and Skill-Venus (on-demand skill search), but focuses on learned guidance for constructing an environment rather than selecting skills or editing harness layers.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2609.38143)
- [arXiv](https://arxiv.org/abs/2609.38143) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2609.38143)
