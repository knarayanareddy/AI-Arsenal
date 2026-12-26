---
id: lai-2026-rft-forgetting
title: 'Reinforcement Fine-Tuning Naturally Mitigates Forgetting in Continual Post-Training'
phase: training-and-alignment
venue: icml
year: 2026
authors:
  - 'Lai, S.'
  - 'Zhao, H.'
  - 'Feng, R.'
  - 'Ma, C.'
  - 'et al.'
arxiv_id: '2507.05386'
arxiv_url: https://arxiv.org/abs/2507.05386
pdf_url: https://arxiv.org/pdf/2507.05386
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'A comparison of supervised and reinforcement fine-tuning on Qwen2.5-VL-7B-Instruct finds continual SFT causes catastrophic forgetting while RFT preserves prior multimodal tasks and general benchmarks.'
key_contribution: 'Compares SFT and reinforcement fine-tuning for continual post-training on multimodal tasks, shows RFT naturally preserves prior and general knowledge without relying mainly on KL penalties or chain-of-thought, and proposes rollout-based instance filtering (RIF-RFT).'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - training
  - fine-tuning
  - multimodal
  - alignment
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2507.05386 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W4416059951 (72 citations; ICML 2026); Hugging Face Papers (https://huggingface.co/papers/2507.05386). Abstract/metadata check; no reproduction.'
---

## Overview

Continual post-training updates a foundation model on a sequence of downstream tasks, and prior work often relies on data replay, model expansion or parameter regularization to limit forgetting. This paper asks whether the learning paradigm itself matters. Comparing supervised fine-tuning (SFT) with reinforcement fine-tuning (RFT) on Qwen2.5-VL-7B-Instruct across multiple multimodal tasks, the authors find that sequential SFT causes catastrophic forgetting while RFT preserves previously learned tasks and general capabilities.

## Why it's in the Arsenal

- It gives an evidence-based reason to prefer RFT over plain SFT when updating a model repeatedly, independent of replay or regularization add-ons.
- The finding that stability is not mainly due to KL penalties or chain-of-thought is useful when configuring an RFT pipeline.
- The proposed RIF-RFT instance filter is a practical efficiency tweak for rollout-heavy reinforcement fine-tuning.

## Core Contribution

The core result is a paradigm comparison for continual post-training. The authors track how SFT and RFT affect retention of earlier downstream tasks and general knowledge when a model learns multiple tasks in sequence. They then analyze learning dynamics and attribute RFT's stability mainly to a selective update mechanism rather than explicit KL regularization or chain-of-thought. Building on that, they propose rollout-based instance filtering (RIF-RFT), which concentrates training on learnable samples to reduce RFT cost.

## Key Results

- On sequential multimodal tasks with Qwen2.5-VL-7B-Instruct, SFT showed catastrophic forgetting of earlier tasks, while RFT preserved prior knowledge and achieved performance comparable to multi-task training in the reported experiments (2026).
- RFT protected and in some cases enhanced general knowledge on standard benchmarks, whereas SFT severely degraded general model capabilities in the study (2026).
- The analysis indicates RFT's stability is not primarily due to KL penalties or chain-of-thought reasoning; the paper attributes it to selective updates and introduces rollout-based instance filtering (RIF-RFT) to improve efficiency (2026).

## Methodology

The experiments continually train Qwen2.5-VL-7B-Instruct across multiple multimodal tasks, evaluating both previously learned tasks and general benchmarks after updates. SFT and RFT runs are compared under the same sequential setting. The authors analyze training dynamics to isolate the cause of RFT's retention, testing whether KL penalties or chain-of-thought explain it, and examine which samples receive updates. RIF-RFT uses rollout outcomes to filter instances, aiming to focus gradient updates on learnable examples and reduce the cost of collecting rollouts that contribute little.

## Practical Applicability

If you update a multimodal or general model on a sequence of tasks, evaluate RFT as a lower-forgetting alternative to SFT rather than adding replay buffers immediately. Keep a general-capability benchmark in the loop, because the paper reports SFT degrading general benchmarks sharply. Use rollout-based filtering to avoid spending compute on examples the policy already solves or cannot learn; measure retained-task accuracy after each update, and check whether an explicit KL term changes the outcome in your setup.

## Limitations & Critiques

The study centres on one 7B multimodal base model and a particular set of multimodal tasks, so forgetting behaviour for text-only or much larger models is not established here. The abstract reports relative outcomes without benchmark names, scores, reward design or compute, and the RIF-RFT filtering threshold is not described in detail. RFT requires a reward function for each new task, which can be more expensive to build than supervised labels; the abstract does not compare that setup cost against SFT. No code link appeared on the arXiv page checked on 2026-12-26, and no independent reproduction was identified; the ICML 2026 venue comes from OpenAlex.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page listed no code repository, so reproducing the comparison requires implementing the multimodal RFT setup and RIF-RFT filtering from the paper. Follow-up work may test the same paradigm comparison on text reasoning or agentic tasks; no such results are claimed here.

## Relation to the Arsenal

This paper pairs with SDFT on continual learning from demonstrations, with LoRA subspace geometry on forgetting in parameter-efficient tuning, and with RLVR entries on reinforcement fine-tuning. It informs post-training pipelines that must add tasks without regressing existing capabilities.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2507.05386)
- [arXiv](https://arxiv.org/abs/2507.05386)
