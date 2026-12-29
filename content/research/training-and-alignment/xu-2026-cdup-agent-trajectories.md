---
id: xu-2026-cdup-agent-trajectories
title: 'Environment-Free Learning from Agent Trajectories with Bottleneck Upsampling'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Xu, S.'
  - 'Zhu, X.'
  - 'Chen, W.'
  - 'Wei, Z.'
  - 'et al.'
arxiv_id: '2612.38896'
arxiv_url: https://arxiv.org/abs/2612.38896
pdf_url: https://arxiv.org/pdf/2612.38896
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'CDUP finds the task stage few trajectories reach, upsamples steps from that bottleneck onward, and improves environment-free context distillation on WebShop and ScienceWorld.'
key_contribution: 'Identifies the bottleneck stage in agent trajectories as a cause of weak context-distillation gains and proposes CDUP, which segments trajectories into stages, locates the bottleneck, and upsamples later steps without environment access.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - distillation
  - agents
  - data
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.38896 (submitted 2026-12-23) and arXiv metadata on 2026-12-28. arXiv comment says ICLR 2027 conference paper; venue not verified in proceedings. Abstract-level check; no code link; no hands-on run.'
---

## Overview

Deployed language agents leave behind trajectories, but reproducing their environments for RL is often impossible because the environment is proprietary, involves real users, or is expensive to replay. Environment-free learning tries to improve an agent from logged trajectories alone. Context distillation and on-policy context distillation relabel steps using a teacher conditioned on summarized experience, yet this paper finds gains are limited when the deployed agent rarely reaches later task stages. CDUP targets that bottleneck by upsampling those stages.

## Why it's in the Arsenal

- It offers a way to use logged agent trajectories when environment rollouts or RL are unavailable.
- The diagnosis is practical: check which task stage few episodes reach before tuning the distillation objective.
- Stage-aware upsampling improves both context distillation and on-policy context distillation without extra environment interaction.

## Core Contribution

CDUP starts from an LM agent that segments logged trajectories into task stages. It locates the bottleneck as the first stage that only a small share of episodes reaches, then upsamples the steps from that bottleneck onward at a fixed ratio. This gives training more examples from under-represented late stages, where a weak deployed policy rarely produces data. The method is environment-free and can be combined with context distillation, on-policy context distillation, or an external expert teacher.

## Key Results

On WebShop, CDUP improves success over context distillation by 16.4 percentage points with Llama-3.2-3B and by 3.1 points with Qwen2.5-3B (2026). On ScienceWorld the reported gains over context distillation are 16.9 and 9.9 percentage points for the same two models. Bottleneck upsampling also raises WebShop success when combined with on-policy context distillation and with an external expert teacher. The abstract does not report training compute or absolute success rates.

## Methodology

A language-model agent first divides each logged trajectory into task stages. The method counts how many episodes reach each stage and treats the earliest low-coverage stage as the bottleneck. Steps from that stage onward are upsampled at a fixed ratio, then used for context distillation: a teacher conditioned on summarized trajectory experience re-scores or relabels actions. The authors evaluate on WebShop and ScienceWorld with Llama-3.2-3B and Qwen2.5-3B, comparing against context distillation, on-policy context distillation, and an external expert teacher.

## Practical Applicability

If you have a log of real agent trajectories but cannot rebuild the environment, inspect stage coverage before choosing a training objective. Implement stage segmentation and count episodes reaching each stage; upsample the bottleneck region and check whether success on late-stage tasks improves. This is most useful for workflows with clear stage structure, such as shopping, booking, and scientific simulation, where the logs are skewed toward early steps.

## Limitations & Critiques

The method depends on reliable stage segmentation; an LM segmenter can mislabel transitions in open-ended tasks, which would misplace the bottleneck. The reported gains cover two simulated benchmarks and two 3B-class models, so transfer to real tools or larger models is unconfirmed. Upsampling changes the data distribution and may overfit late-stage patterns if those trajectories are noisy. The abstract does not state the upsampling ratio, stage counts, or compute, and no code was linked. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28, and no code repository was linked. A reproduction needs the WebShop and ScienceWorld environments, stage labels or a segmenter, and training logs with enough late-stage coverage to test upsampling ratios.

## Relation to the Arsenal

CDUP connects environment-free learning, context distillation, and agent trajectory data in the Arsenal. It is relevant to teams that mine logged production agent runs when RL environments cannot be reconstructed.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.38896)
- [arXiv](https://arxiv.org/abs/2612.38896)
