---
id: wang-2026-artrl
title: 'ArtRL: Adaptively Rewriting Tasks Online for Agentic RL'
phase: training-and-alignment
venue: arxiv-preprint
year: 2026
authors:
  - Wang, Y.
  - Li, Z.
  - Zhao, F.
  - Zhu, J.
  - et al.
arxiv_id: '2612.21970'
arxiv_url: https://arxiv.org/abs/2612.21970
pdf_url: https://arxiv.org/pdf/2612.21970
code_url: https://github.com/facebookresearch/ArtRL
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'Rewrites each training task online when it gives no signal: ArtRL lifts Qwen3.5-9B from 22.2% to 40.2% on Terminal-Bench 2.1 with 1,235 seed tasks, more than doubling fixed-task RL''s 31.0%.'
key_contribution: 'Turns agentic RL training data into a dynamic loop: a coding agent rewrites instructions, environments, reference solutions and verifiers, using trace-guided rewriting, two-level task memory, blind decoupled verification and asynchronous refresh.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - training
  - reasoning
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Agentic reinforcement learning on long-horizon tasks plateaus because fixed tasks become either trivially solved or permanently out of reach as the policy improves. ArtRL makes every training task adapt its difficulty online: when a task gives no learning signal, a coding agent reads the rollouts and rewrites the task's instruction, environment, reference solution and verifier. The paper reports results with RL alone, without supervised fine-tuning, starting from 1,235 seed tasks.

## Why it's in the Arsenal

- It addresses the curriculum bottleneck in agentic RL with an executable online mechanism rather than manually curating task sets.
- The four design choices (trace-guided rewriting, task memory, blind verifier writing and asynchronous refresh) are concrete and reusable, and the gains are measured against fixed-task RL and larger static training sets.

## Core Contribution

ArtRL introduces adaptive online task rewriting. Trace-guided rewriting adds scaffolding where attempts get stuck and real domain requirements where all attempts pass; two-level task memory spanning each task's history and its results on other tasks calibrates difficulty; decoupled verification uses a second agent to write the verifier blind to the reference solution, so it checks what is asked rather than how; and asynchronous task refresh runs alongside RL without adding wall-clock time. The authors frame this as a step toward recursive self-improvement.

## Key Results

- With RL alone on 1,235 seed tasks, ArtRL lifted Qwen3.5-9B from 22.2% to 40.2% on Terminal-Bench 2.1, more than doubling fixed-task RL's 31.0% and exceeding the gain of Tmax-9B trained on 15K tasks (26.5%).
- On 35B-A3B and 122B-A10B, it raised scores from 31.7% and 42.9% to 46.1% and 56.0%, while fixed-task RL stalled at 39.6% and 50.8%.
- Gains transferred to held-out coding, enterprise and other benchmarks and unseen harnesses, with the least reward hacking on a reward-hacking benchmark, according to the abstract.

## Methodology

When a task yields no learning signal, a coding agent reads the policy's rollouts and rewrites the task instruction, environment, reference solution and verifier. Rewriting is guided by traces, calibrated by two-level task memory, and checked by a second agent that writes the verifier blind to the reference solution. Refresh runs asynchronously alongside RL. Evaluation covers Terminal-Bench 2.1 and held-out benchmarks at 9B, 35B-A3B and 122B-A10B scales, plus a reward-hacking benchmark and unseen harnesses.

## Practical Applicability

If your agentic RL run has saturated its task set, ArtRL suggests making tasks mutable: rewrite tasks the policy solves too easily or never solves, and write verifiers independently of reference solutions to reduce grading loopholes. Budget engineering for task rewriting and validation, but note that asynchronous refresh is designed to add zero wall-clock time. Start from a small seed set and measure held-out transfer, not just training-set reward.

## Limitations & Critiques

The headline results use Terminal-Bench 2.1 and specific model scales; the abstract does not report compute cost, rewrite acceptance rates or how many rewrites fail verification. Online task rewriting can drift toward easier or narrower tasks if the difficulty calibration is imperfect, and the blind verifier agent is itself a model that can make mistakes. No independent reproduction was identified as of 2026-12-25; the GitHub repository returned HTTP 200 on that date.

## Reproductions & Follow-up Work

Code is linked from the arXiv record at facebookresearch/ArtRL, which was reachable on 2026-12-25. No third-party reproduction was identified as of that date.

## Relation to the Arsenal

ArtRL sits in training-and-alignment and agents-and-reasoning as an agentic-RL data-loop method. It complements task-adaptation ideas such as Recursive Task Evolution and self-improvement work like AREX-2, while offering an explicit reward-hacking comparison.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.21970)
- [arXiv](https://arxiv.org/abs/2612.21970) — abstract and submission history checked 2026-12-25.
- [Official Code](https://github.com/facebookresearch/ArtRL) — linked from the arXiv record; repository reachable on 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.21970)
