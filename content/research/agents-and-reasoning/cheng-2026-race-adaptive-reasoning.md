---
id: cheng-2026-race-adaptive-reasoning
title: "When Should Agents Think? Adaptive Reasoning via Cross-Turn Estimation"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Cheng, Y."
  - "Huang, S."
  - "Song, X."
  - "Tan, J."
  - "et al."
arxiv_id: "2610.12061"
arxiv_url: "https://arxiv.org/abs/2610.12061"
pdf_url: "https://arxiv.org/pdf/2610.12061"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "RACE trains agents to skip a new reasoning step when earlier reasoning still supports the next actions, using a likelihood-based cross-turn signal to cut reasoning cost without a separate generation-based verifier."
key_contribution: "The paper proposes Likelihood-Guided Progressive Reasoning Cover Detection (LoGiC), which removes candidate reasoning turns and measures whether subsequent reference actions stay likely, then turns those removal signals into supervision for SFT and agentic RL."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - efficiency
  - training
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2610.12061 (title, authors and abstract checked via arXiv API). Independent: Hugging Face Papers (https://huggingface.co/papers/2610.12061) confirms paper record; abstract-level review, no reproduction attempted."
---

## Overview

Most agent loops generate a fresh reasoning step before every action. RACE starts from the observation that reasoning written on an earlier turn may remain sufficient for later steps, so a new deliberation pass wastes tokens when the action is already supported by existing context. The paper proposes a cross-turn estimation procedure that identifies reasoning turns whose removal does little harm to current and future reference actions, then teaches a policy to act directly when that condition holds.

## Why it's in the Arsenal

- It offers a different signal for adaptive reasoning than step-difficulty routing: instead of predicting how hard the next step is, it asks whether earlier reasoning still covers it.
- The removal procedure is designed to avoid a costly generation-based verifier at inference time, which matters for latency-sensitive agent loops.
- It is evaluated with both supervised fine-tuning and agentic reinforcement learning across four named agent benchmarks, connecting the method to actual training recipes rather than prompt-only heuristics.

## Core Contribution

The paper's technical contribution is LoGiC, a likelihood-guided procedure that progressively tests reasoning turns by removing them and checking whether the probability of subsequent reference actions drops. The authors report that the size of that likelihood decrease tracks whether later actions remain recoverable from earlier reasoning, giving an offline signal for which turns are redundant. Those signals are folded into supervised fine-tuning and agentic RL so the policy learns a joint decision: whether to emit new reasoning before an action or rely on reasoning already in context. This is different from compressing a fixed reasoning trace after generation; the model is trained to decide at each turn whether a new reasoning segment is needed.

## Key Results

- On four agent benchmarks, the 2026 RACE training approach substantially reduced reasoning cost while maintaining or improving task performance, according to the abstract.
- The abstract says the likelihood decreases after removing additional reasoning closely track whether later actions remain recoverable given earlier reasoning, which is the empirical basis for using LoGiC as a supervision signal.
- The abstract does not report numeric token savings, per-benchmark scores, or effect sizes; those figures are in the full paper tables and have not been extracted here.

## Methodology

For a recorded trajectory, LoGiC considers reasoning turns and removes them one at a time or progressively, then measures the likelihood change on the current and following reference actions. A small decrease is treated as evidence that those actions are still supported by earlier reasoning; a large decrease marks the turn as needed. The resulting removals provide turn-level supervision, which the authors use in two training settings: supervised fine-tuning on trajectories with selected reasoning omissions, and agentic reinforcement learning where the policy chooses when to reason before acting. At inference, the policy directly predicts reasoning turns or direct actions, avoiding an external verifier that would itself need a model call. The method therefore depends on access to reference trajectories and on the assumption that likelihood under the reference policy reflects actual action recoverability.

## Practical Applicability

If you are training or fine-tuning an agent that reasons before every tool call, this paper suggests a concrete way to build training labels for skipping redundant reasoning: log trajectories, remove candidate reasoning turns, and check whether the next reference actions stay likely. Use that signal to train a turn-level policy instead of hard-coding a fixed reasoning budget. In production, keep an evaluation slice that includes environment changes or new observations between turns, because reasoning that was sufficient at turn N may become stale after a tool result contradicts it.

## Limitations & Critiques

The abstract does not identify the four benchmarks, the base models, or the absolute success and cost numbers, so the claim of maintaining or improving performance cannot be sized from the record alone. The method assumes reference trajectories with recoverable next actions; in open-ended tasks with sparse or delayed feedback, a likelihood drop may be a weak proxy for real task success. Removing reasoning turns could make a policy brittle when the environment changes between turns, because earlier reasoning can become outdated after a tool result or state mutation. No code repository or independent reproduction was identified as of 2026-12-26; the paper is a preprint and the LoGiC thresholds and training details need full-paper review before adoption.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. The work sits next to other 2026 adaptive-reasoning papers in this catalog, including Ares and ALAR, but the abstracts do not report a shared benchmark comparison across those methods. Readers should treat the cost result as a single-paper claim until a reproduction or shared harness result exists.

## Relation to the Arsenal

This entry belongs in `agents-and-reasoning` with `yang-2026-ares-adaptive-reasoning` and `jung-2026-alar-latent-agentic-reasoning`, which also reduce per-turn reasoning. It relates to `mouseli-2026-computation-not-memory`, which tests when retained versus current reasoning matters under state changes. It has no verified official code entry and does not implement any existing catalog tool.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.12061)
- [arXiv](https://arxiv.org/abs/2610.12061) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2610.12061)
