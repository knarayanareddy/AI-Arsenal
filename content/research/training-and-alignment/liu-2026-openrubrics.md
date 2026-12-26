---
id: liu-2026-openrubrics
title: 'OpenRubrics: Towards Scalable Synthetic Rubric Generation for Reward Modeling and LLM Alignment'
phase: training-and-alignment
venue: acl
year: 2026
authors:
  - 'Liu, T.'
  - 'Xu, R.'
  - 'Yu, T.'
  - 'Hong, I.'
  - 'et al.'
arxiv_id: '2510.07743'
arxiv_url: https://arxiv.org/abs/2510.07743
pdf_url: https://arxiv.org/pdf/2510.07743
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'OpenRubrics builds large-scale prompt-rubric pairs with Contrastive Rubric Generation, deriving hard rules and principles from preferred-rejected pairs; its Rubric-RM beats size-matched baselines by 8.4% and improves policy models.'
key_contribution: 'Introduces OpenRubrics, a large collection of prompt-rubric pairs, and Contrastive Rubric Generation (CRG), which creates explicit rules and implicit principles by contrasting preference pairs and filters noisy rubrics by label consistency.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rlhf
  - alignment
  - training
  - llm
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2510.07743 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W4415318414 (178 citations; ACL 2026). Abstract/metadata check; no reproduction.'
---

## Overview

Rubric-based reward modelling represents response quality as structured criteria instead of a single scalar, but producing reliable rubrics at scale is difficult. OpenRubrics contributes a large collection of prompt-rubric pairs for training rubric generators and rubric-based reward models. Its Contrastive Rubric Generation method contrasts preferred and rejected responses to derive both hard rules and implicit principles, then filters inconsistent rubrics; the resulting Rubric-RM is evaluated on reward-model benchmarks and as a reward signal for policy training.

## Why it's in the Arsenal

- It gives reward-model builders a method to generate explicit, multi-dimensional rubrics rather than opaque scalar preferences.
- Contrasting preferred and rejected responses is a concrete way to surface constraints and qualities that a single positive example would not reveal.
- The paper reports transfer to policy models on instruction following and biomedical tasks, connecting reward-model gains to alignment outcomes.

## Core Contribution

OpenRubrics consists of data and a generation procedure. Contrastive Rubric Generation takes preferred-rejected response pairs and extracts hard rules that the rejected answer violates alongside principles that describe the preferred answer's implicit qualities. A consistency filter removes rubrics that disagree with the preference label. The resulting prompt-rubric collection trains rubric generators and Rubric-RM, a reward model that scores answers against structured rubrics, which is then used to align policy models.

## Key Results

- OpenRubrics provides a large-scale collection of (prompt, rubric) pairs and introduces Contrastive Rubric Generation, which derives hard rules and principles from preferred versus rejected responses (2026).
- Filtering noisy rubrics by preserving preference-label consistency is part of the pipeline; the rubric-based reward model Rubric-RM surpasses strong size-matched baselines by 8.4% across multiple reward-modeling benchmarks (2026).
- The reported gains transfer to policy models on instruction-following and biomedical benchmarks, showing the reward model's usefulness beyond reward-model evaluation (2026).

## Methodology

For each prompt with a preferred and a rejected response, CRG prompts a model to contrast the two and write explicit rules (constraints the rejected response breaks) and principles (qualities the preferred response exhibits). Rubrics that contradict the known preference label are filtered out. The cleaned prompt-rubric pairs train a rubric generator and a rubric-based reward model, Rubric-RM, which evaluates candidate responses criterion by criterion. Experiments compare Rubric-RM with size-matched reward models on several benchmarks and test policy alignment using the reward model.

## Practical Applicability

If you need a reward model for judging responses that must satisfy explicit constraints plus qualitative dimensions, generating rubrics from contrastive preference pairs is a tractable alternative to scalar preference labels. Keep the label-consistency filter — rubrics that contradict a known winner inject noise. Validate Rubric-RM on your domain before using it as a policy reward, because rubric scores can be gamed by answers that satisfy wording while missing intent. Rubric evaluation also adds inference cost per candidate; batch or cache evaluations where possible.

## Limitations & Critiques

The abstract reports an 8.4% margin over size-matched baselines but does not specify whether it is absolute or relative, nor does it name the reward-model benchmarks or list absolute scores. Rubric generation and rubric-based scoring depend on a capable LLM judge, adding cost and potential judge bias; the abstract does not quantify either. Transfer to policy models is limited to instruction-following and biomedical tasks in the summary, and rubric quality on open-ended creative work is unverified. No code or dataset link was listed on the arXiv page checked on 2026-12-26, and no independent reproduction was identified; the ACL 2026 venue comes from OpenAlex.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv comments mention an updated OpenRubrics dataset, reward models and results, but no repository link was present on the abstract page, so release access must be checked elsewhere. Follow-up work may test rubric rewards for agent trajectories or safety constraints; no such results are recorded here.

## Relation to the Arsenal

OpenRubrics sits beside reward-model work such as Skywork-Reward-V2 and RLHF/DPO entries. It connects to evaluation practice for rubric-based grading and to alignment pipelines that need interpretable reward signals.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2510.07743)
- [arXiv](https://arxiv.org/abs/2510.07743)
