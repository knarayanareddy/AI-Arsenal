---
id: fan-2026-focalrl
title: 'Focal Credit Assignment for Ultra Long-Horizon Agentic Reinforcement Learning'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Fan, S.'
  - 'Tang, Z.'
  - 'Huang, S.'
  - 'Ma, M.'
  - 'et al.'
arxiv_id: '2612.37570'
arxiv_url: https://arxiv.org/abs/2612.37570
pdf_url: https://arxiv.org/pdf/2612.37570
code_url: https://github.com/microsoft/FocalRL
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'FocalRL locates consequential errors in failed agent trajectories, restores state to sample local continuations, and adds rubric-scored local groups to outcome-scored trajectory groups for long-horizon RL.'
key_contribution: 'Introduces FocalRL, a local action-repair method for long-horizon agentic RL that combines rubric-scored bounded continuations from identified error states with outcome-scored full-trajectory GRPO groups.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - rlhf
  - agents
  - reasoning
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.37570 (submitted 2026-12-22), arXiv metadata and https://github.com/microsoft/FocalRL on 2026-12-28. Abstract-level check; code link live, not run.'
---

## Overview

Long-horizon agentic RL faces a credit-assignment problem: GRPO gives the same trajectory-level advantage to every action even though actions contribute differently to success. The authors identify two sources of mismatch, history value shifts and downstream stochasticity, and find that sharp value changes concentrate in a small fraction of actions. FocalRL repairs actions locally by locating consequential errors in failed trajectories, restoring the state before each error, and sampling bounded continuations scored against repair rubrics.

## Why it's in the Arsenal

- It adds action-level supervision to long-horizon agent RL without replacing full-trajectory outcome rewards.
- The local repair approach targets a small set of consequential actions instead of forcing uniform credit across every token.
- The paper reports same-rollout-budget gains on agentic search and coding benchmarks and releases code.

## Core Contribution

FocalRL first uses an LLM-based locator to identify consequential errors in failed trajectories and generate rubrics describing the desired corrections. For each identified error, it restores the interaction state before that action and samples bounded local continuations, which are evaluated against the repair rubrics. Those rubric-scored local groups are combined with outcome-scored full-trajectory groups for policy optimization. This provides targeted supervision that reduces history value offsets and dampens the effect of downstream stochasticity for ultra-long-horizon trajectories.

## Key Results

Under the same rollout budget, FocalRL outperforms GRPO and most related methods on agentic search and coding benchmarks including BrowseComp, GAIA, and SWE-bench Verified (2026). A deep research agent built on Qwen3.5-9B reaches 57.9% accuracy on BrowseComp, which the authors report as state of the art among sub-10B models. The arXiv comment states acceptance at ICLR 2027. The abstract gives no other numeric scores or budget details.

## Methodology

A policy-gradient analysis shows why a trajectory-level advantage differs from ideal action-specific credit. FocalRL then locates consequential errors in failed trajectories with an LLM locator, derives a per-error rubric, and returns to the stored interaction state before each error. It samples a bounded set of local continuations from that state, scores them with the rubric, and adds these local groups to standard full-trajectory outcome groups for policy optimization. The authors evaluate on agentic search and coding benchmarks and compare at matched rollout budgets.

## Practical Applicability

If your long-horizon agent RL has sparse final rewards and most actions are irrelevant to a failure, consider restoring state around a few consequential errors and supervising local repairs. FocalRL only works where interaction states can be snapshotted and replayed safely; real-world irreversible actions still need simulation or sandboxing. The official code repository is available, so start there and verify rubric quality and locator accuracy on your own failed trajectories.

## Limitations & Critiques

The abstract gives one headline result and benchmark names but omits baseline scores, model sizes for most comparisons, rollout counts, and training cost. State restoration may be impossible in production environments with external side effects, so the method depends on replayable sandboxes. An LLM locator and generated rubrics can misidentify root causes or reward superficial fixes; the abstract does not quantify locator agreement or rubric bias. No independent reproduction was identified as of 2026-12-28; the code repository was live on that date but was not run.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The official repository https://github.com/microsoft/FocalRL returned HTTP 200 on 2026-12-28, but this check did not execute training or validate the reported 57.9% BrowseComp result.

## Relation to the Arsenal

FocalRL sits beside GRPO, credit-assignment, and agentic RL entries in the Arsenal. It is a concrete example of combining local process supervision with trajectory-level outcome rewards, related to progress-reward and on-policy distillation methods.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.37570)
- [arXiv](https://arxiv.org/abs/2612.37570)
- [Official Code](https://github.com/microsoft/FocalRL)
