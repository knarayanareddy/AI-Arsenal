---
id: zhu-2026-agent-error-dataset
title: 'Agent Error Dataset: Scaling 50,000 Error--Diagnosis Pairs for Failure Analysis and Error-Aware Post-Training'
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - Zhu, K.
  - Ye, X.
  - Li, Y.
  - Qian, C.
  - et al.
arxiv_id: '2609.40111'
arxiv_url: https://arxiv.org/abs/2609.40111
pdf_url: https://arxiv.org/pdf/2609.40111
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: Releases 50,228 error-diagnosis pairs from 9,961 tasks across 33 environments; first-proposal corrections raised verifier pass rates from 18.4% to 51.1%, and diagnosis fine-tuning improved exact-step agreement with teacher labels from 47.2% to 63.6%.
key_contribution: Builds a large cross-environment dataset of failed agent rollouts with diagnoses and verified corrections, and a five-stage pipeline that turns natural failures into separate diagnosis and actor-recovery training views.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - training
  - evaluation
  - data
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

When an agent rollout fails, its final reward discards most of the useful signal: the observations, actions and environment responses still contain evidence about which decision should change. The Agent Error Dataset (AED) collects 50,228 error-diagnosis pairs from 9,961 source tasks across 33 environments, 19 harness families and 23 policy models, retaining source traces and execution metadata so failures can be analysed across settings without rerunning the original rollout.

## Why it's in the Arsenal

- Failure analysis and error-aware post-training are common bottlenecks for agent teams; AED provides a shared dataset shape and a pipeline for turning failed rollouts into supervision.
- The paper reports both replay-verified correction gains and diagnosis-training gains, separating two uses that are often conflated.

## Core Contribution

AED contributes both a dataset and a construction method. The five-stage Agentic Error-to-Training (AET) pipeline collects natural failures, generates diagnoses and proposed corrections, checks them against recorded evidence, compares corrections with original-action retries when replay is possible, and builds separate training views for diagnosis and actor recovery. The dataset spans many harness families and policy models so the same failure can be studied across contexts.

## Key Results

- Across 3,062 matched replay pairs, first-proposal corrections raised verifier pass rates from 18.4% to 51.1%, a gain of 32.7 percentage points.
- Using a separately frozen diagnosis release, full-diagnosis fine-tuning on 1,656 source tasks raised Qwen3-8B's exact-step agreement with internal teacher labels from 47.2% to 63.6% on a 943-case holdout, compared with 54.7% for the strongest prompted reference.
- In a single-seed actor-training comparison, action-only repair training scored 6.67 percentage points higher on WebShop-lite than success-only training.

## Methodology

The AET pipeline has five stages: collect natural failures, generate diagnoses and proposed corrections, verify them against recorded evidence, compare corrections to original-action retries under matched execution settings where replay is supported, and construct training views. The paper evaluates replay correction success, diagnosis agreement on a frozen holdout, and actor-training recipes under matched conditions; it retains source traces and execution metadata for re-diagnosis.

## Practical Applicability

If you run agents in production, log full action-observation traces for failed runs and turn a sample into diagnosis-and-correction pairs with evidence checks. Separate diagnosis training from action-repair training; the paper's recipe comparisons suggest that training actors on repair actions can outperform training only on successful trajectories. Where replay is possible, verify a proposed correction before using it as a label.

## Limitations & Critiques

The dataset covers text-based agent systems and 19 harness families, so coverage of computer-use, robotics or multimodal tools is not established in the abstract. The actor-training comparison is single-seed, and the abstract does not report error bars for every headline number. No code or dataset download link appeared in the arXiv metadata checked on 2026-12-25; reproduction would depend on whether the authors release AED separately from the paper.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record for this version lists no code or dataset repository, so the availability of AED beyond the paper should be checked before planning to reuse it.

## Relation to the Arsenal

This entry sits with agent debugging and training work in agents-and-reasoning, and complements error-recovery findings from multi-turn RL. It is also a natural companion to observability playbooks that record tool inputs and outputs for failure analysis.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2609.40111)
- [arXiv](https://arxiv.org/abs/2609.40111) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2609.40111)
