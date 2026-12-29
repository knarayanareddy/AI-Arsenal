---
id: liu-2026-rlpgr
title: 'RLPgR: Reinforcement Learning from Dependency-Aware Progress Rewards'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - 'Liu, S.'
  - 'Yang, T.'
  - 'Dou, S.'
  - 'Xi, Z.'
  - 'et al.'
arxiv_id: '2612.36261'
arxiv_url: https://arxiv.org/abs/2612.36261
pdf_url: https://arxiv.org/pdf/2612.36261
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'RLPgR parses each rollout into a Progress Dependency Graph and rescales GRPO advantages at milestone nodes, keeping the outcome direction while making step updates dependency-aware.'
key_contribution: 'Introduces RLPgR, a dependency-aware rescaling of GRPO advantage using a Progress Dependency Graph with locally validatable milestone artifacts, plus an open Qwen3-8B progress annotator to amortize graph construction.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - training
  - rlhf
  - reasoning
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Fetched https://arxiv.org/abs/2612.36261 (submitted 2026-12-22) and arXiv metadata on 2026-12-28. Abstract-level check; no code link; no hands-on run.'
---

## Overview

Outcome-based reinforcement learning for reasoning usually gives a single trajectory-level reward, and GRPO broadcasts the resulting advantage uniformly to every token. This paper calls that the uniform-broadcast failure mode. RLPgR replaces uniform broadcast with a bounded rescaling based on a Progress Dependency Graph built from the rollout, so steps that unlock later milestones receive different credit while the outcome still governs the direction of the update.

## Why it's in the Arsenal

- It keeps the stability and simplicity of GRPO outcome rewards while adding step-aware credit assignment.
- It avoids dense process rewards that can drift into reward hacking, because the graph only rescales an existing group-relative advantage.
- The authors release a Qwen3-8B progress annotator to reduce the cost of building graphs at training time.

## Core Contribution

RLPgR parses each rollout into a Progress Dependency Graph. Each node groups a contiguous span of steps into a milestone-level unit with a locally validatable artifact, and directed edges connect a node to the artifacts it depends on. Using this graph, RLPgR rescales the group-relative advantage at node level by a small, bounded, sign-preserving factor. The outcome-governed rollout direction stays intact while each step update reflects its dependency role. To reduce graph-construction cost, the authors train an open Qwen3-8B progress annotator that amortizes a one-time proprietary bootstrap. The evaluation compares RLPgR against both outcome-RL and process-RL baseline methods on five math reasoning benchmarks, and the reported results are used to isolate the effect of structured credit assignment.

## Key Results

Across model families and sizes on five mathematical reasoning benchmarks, RLPgR is competitive with strong outcome-reward RL and process-reward RL baselines (2026). Three controlled studies test scaling-strength sensitivity, segment-level baselines, and PDG label perturbation; the authors use them to argue that the gain comes from structured credit assignment rather than incidental tuning. The abstract gives no numeric scores, model sizes, or benchmark names, and no code repository is linked.

## Methodology

The method starts from a standard GRPO rollout group and its verifiable outcome rewards. A graph parser segments each trajectory into milestone spans, assigns each span a locally checkable artifact, and adds dependency edges. Advantage rescaling uses a bounded factor applied per node, preserving the sign of the group-relative advantage. A progress annotator trained on an initial proprietary bootstrap predicts graph structure for new rollouts. Evaluations compare against outcome-RL and process-RL baselines on math tasks and include perturbation controls.

## Practical Applicability

If your math or reasoning RL loop uses GRPO and you want finer credit assignment without training a dense process reward model, RLPgR is a middle path. Budget effort for the progress annotator and graph parser, then run the perturbation and scaling controls on your own data before trusting the rescaling factor. Because the code is not linked, treat this as a paper-level design pattern until an implementation is available.

## Limitations & Critiques

The abstract omits numeric results, parameter sizes, benchmark identities, and annotation costs, so the claimed advantage over process-RL baselines cannot be measured from this entry. The evidence is limited to five math reasoning benchmarks, leaving code, science, tool use, and open-ended tasks untested. RLPgR inherits GRPO group requirements and adds dependence on annotator quality and graph parsing; label noise could silently distort credit. The one-time proprietary bootstrap limits full reproduction. No public code was linked, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. Without a public repository, repeating RLPgR requires recreating the progress annotator training data, building the dependency-graph parser, and reproducing the three perturbation controls against GRPO.

## Relation to the Arsenal

RLPgR sits alongside GRPO and process-reward entries in the training shelf. It is most useful for teams comparing dense process supervision with outcome-only RLVR and looking for an intermediate credit-assignment design.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.36261)
- [arXiv](https://arxiv.org/abs/2612.36261)
