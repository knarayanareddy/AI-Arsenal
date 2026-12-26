---
id: wen-2026-rlvr-correct-reasoning
title: 'Reinforcement Learning with Verifiable Rewards Implicitly Incentivizes Correct Reasoning in Base LLMs'
phase: training-and-alignment
venue: iclr
year: 2026
authors:
  - 'Wen, X.'
  - 'Liu, Z.'
  - 'Zheng, S.'
  - 'Ye, S.'
  - 'et al.'
arxiv_id: '2506.14245'
arxiv_url: https://arxiv.org/abs/2506.14245
pdf_url: https://arxiv.org/pdf/2506.14245
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'A 2026 study finds RLVR extends the reasoning boundary of base LLMs on math and coding, proposes CoT-Pass@K to score intermediate reasoning, and gives a framework for why answer-only rewards still incentivize correct reasoning.'
key_contribution: 'Revisits Pass@K to show RLVR expands reasoning boundaries, introduces CoT-Pass@K to account for final answers and intermediate steps, and presents a theoretical incentive framework plus training-dynamics analysis for answer-only verifiable rewards.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - training
  - reasoning
  - rlhf
  - evaluation
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2506.14245 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W4415311663 (430 citations; ICLR 2026). Abstract/metadata check; no reproduction.'
---

## Overview

Reinforcement learning with verifiable rewards (RLVR) became prominent with GRPO-trained reasoning models, but whether it genuinely improves reasoning or only sampling efficiency is debated. This paper revisits Pass@K experiments and reports that RLVR extends the reasoning boundary on both mathematical and coding tasks. It introduces CoT-Pass@K to include intermediate reasoning steps in success measurement, and presents a theoretical account of why answer-only rewards can still incentivize correct reasoning.

## Why it's in the Arsenal

- It offers a more careful evaluation of RLVR than single-sample accuracy, using Pass@K across many samples to test whether the model's reasoning ceiling moves.
- CoT-Pass@K separates lucky final answers from correct intermediate reasoning, which matters when designing reward and evaluation protocols.
- The theoretical incentive framework and training-dynamics analysis help teams reason about when answer-only verifiable rewards will improve reasoning quality.

## Core Contribution

The paper contributes measurement and theory. It revisits Pass@K on base language models as a way to distinguish genuine capability expansion from improved sampling, and finds that RLVR extends the boundary on math and coding benchmarks. It then defines CoT-Pass@K, a metric that credits a solution only when the final answer and intermediate reasoning steps both succeed. Finally, it provides a theoretical explanation of how answer-correctness rewards can incentivize correct reasoning, supported by analysis of training dynamics and evaluations of reasoning scores.

## Key Results

- Pass@K experiments on math and coding benchmarks show that RLVR can extend the reasoning boundary of base language models, rather than only increasing sampling efficiency for existing solutions (2026).
- The paper introduces CoT-Pass@K, which measures reasoning success using both the final answer and intermediate reasoning steps, and reports substantial reasoning-quality score improvements through extensive evaluations (2026).
- A theoretical framework in the paper explains how RLVR can encourage correct reasoning even when rewards depend only on final-answer correctness, with training-dynamics analysis showing reasoning incentives emerge early (2026).

## Methodology

The authors evaluate RLVR-trained models with Pass@K over repeated samples, comparing pre- and post-RLVR distributions to see whether previously unreachable correct solutions appear. They extend evaluation with CoT-Pass@K, which requires the chain-of-thought steps and final answer to be valid. To explain the mechanism, they model the optimization incentive behind answer-only rewards and analyze when correct reasoning is easier to reach than guessing. Training dynamics are inspected across checkpoints, with reasoning-quality evaluations on math and coding tasks.

## Practical Applicability

If you evaluate RLVR or reasoning training, report Pass@K and step-aware success rather than single greedy accuracy; a model can appear better only because it samples a correct solution more often. When designing rewards, consider whether answer-only rewards leave room for lucky guesses, and add process checks or CoT-based evaluation where reasoning quality matters. Track reasoning quality early in training, since the paper reports reasoning incentives emerging before final metrics plateau.

## Limitations & Critiques

The abstract reports directional findings and a new metric without numeric scores, model sizes, training sets or compute, so effect sizes are not verifiable here. The theoretical framework rests on assumptions about policy optimization and verifier reliability; it does not cover reward hacking when a verifier accepts wrong answers. Evaluation concentrates on math and coding, and the paper's comments note an update with more experiments, so results may depend on version. CoT-Pass@K itself needs a reliable step checker, which can be costly or noisy. No code repository was linked on the arXiv page checked on 2026-12-26, and no independent reproduction was identified; the ICLR 2026 venue comes from OpenAlex.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page listed no code or dataset repository, so reproducing the analysis requires implementing Pass@K and CoT-Pass@K evaluation from the paper. Follow-up work may challenge or qualify these results in other domains; no such findings are claimed here.

## Relation to the Arsenal

This paper pairs with GRPO and DeepSeek-R1-style RLVR work, GDPO on multi-reward training, and evaluation benchmarks for reasoning. It is relevant when justifying reasoning training or selecting metrics for verifiable-reward pipelines.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2506.14245)
- [arXiv](https://arxiv.org/abs/2506.14245)
