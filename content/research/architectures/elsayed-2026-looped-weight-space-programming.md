---
id: elsayed-2026-looped-weight-space-programming
title: 'Looped Weight-Space Programming: LLM-Written Transformers for Long Algorithmic Reasoning'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Elsayed, A.
  - Heakl, A.
  - Shaker, A.
  - Khan, F.
  - et al.
arxiv_id: '2612.41432'
arxiv_url: https://arxiv.org/abs/2612.41432
pdf_url: https://arxiv.org/pdf/2612.41432
code_url: https://github.com/mbzuai-oryx/LoopedWSP
venue_url: null
practical_applicability: low
reproduction_status: code-available
result_status: current
has_code: true
tldr: Asking an LLM to write one algorithm step into a looped transformer's weights solves 100% of Maze-Hard test mazes with a 20K-weight model where gradient descent solves 0%, and generalizes to 100,000x100,000 mazes.
key_contribution: 'Reframes algorithmic reasoning as weight-space programming: an LLM writes a single-step block whose repeated application solves the task, outperforming gradient-trained Transformers on nine benchmarks at very low token cost.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - transformers
  - reasoning
  - attention
  - research
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.41432 API metadata and abs page (posted 2026-12-24). Official code repo HTTP 200. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

Looped weight-space programming asks a language model to write an algorithm into the weights of a single Transformer block instead of producing a text trace. A looped transformer then repeats that block as many times as the input requires. On Maze-Hard, a written transformer with 20K weights solves 100% of test mazes, while gradient descent on the same architecture solves 0%.

## Why it's in the Arsenal

- Offers a contrast to standard gradient-based training: known algorithmic solutions are written directly into weights and executed by looping.
- Reports strong length generalization, including a 100,000x100,000 maze, which is hard for fixed-depth models trained on smaller grids.
- Releases code and weights, and reports token costs for nine benchmarks, making it a concrete testbed for optimization and interpretability research.

## Core Contribution

The method uses an LLM to write the weights of a single block that implements one step of an algorithm. The same block is applied repeatedly in a looped transformer, so the number of iterations adapts to input size. On Maze-Hard, the written 20K-weight transformer solves 100% of test mazes, while gradient descent on the same architecture solves 0% even with a 16x wider variant trained with more computation than the strongest baselines. Because the loop repeats a deterministic step, the written weights generalize far beyond the sizes the LLM checked, to a 100,000x100,000 maze. The recipe reaches 100% on eight more benchmarks at $1-$37 in tokens each.

## Key Results

- On Maze-Hard (2026), a written transformer with 20K weights solves 100% of test mazes, while gradient descent on the same architecture solves 0%; a 16x wider trained variant also solves 0%.
- The written weights generalize to a 100,000x100,000 maze (2026), and the same recipe reaches 100% on eight more benchmarks for $1-$37 in tokens each (2026).

## Methodology

An LLM writes a single-step algorithm into the weights of a Transformer block. The resulting block executes in a loop, repeating the written step until the input is processed. The paper compares written transformers with gradient-trained baselines on Maze-Hard, including a 16x wider model trained with more compute, and tests length generalization on much larger mazes. It repeats the recipe on eight additional benchmarks and reports the token cost of generating each written transformer.

## Practical Applicability

If you need exact algorithmic behavior on structured tasks such as mazes or state machines, weight-space programming is an alternative to prompting and gradient training to evaluate. It is not a general-purpose capability upgrade for open-ended language work, and it depends on an LLM that can write valid weights or code for such a block. Measure correctness under length extrapolation and include token cost when comparing with direct algorithms.

## Limitations & Critiques

- The result is demonstrated on algorithmic benchmarks, led by Maze-Hard; the abstract does not establish transfer to open-ended reasoning, natural language tasks, or noisy real-world inputs.
- The $1-$37 token cost per task is non-trivial and likely depends on the LLM writer and problem size; the abstract does not report failure rates, retries, or prompt sensitivity.
- The comparison is mainly against gradient descent on the same looped architecture, not against classical algorithms or other program-synthesis baselines, so the practical advantage is not fully framed.
- No independent reproduction was identified as of 2026-12-28. The official code repository returned HTTP 200, but this entry is based on abstract and metadata and does not verify the written weights or benchmark harness.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The official repository at https://github.com/mbzuai-oryx/LoopedWSP returned HTTP 200 on 2026-12-28. Replication requires the LLM writer prompt, the looped Transformer architecture, and evaluation on Maze-Hard and the eight additional benchmarks.

## Relation to the Arsenal

This entry sits in architectures alongside looped-transformer research such as `tian-2026-looptitan`, `feng-2026-recurloop-transformer`, and `lu-2026-loopmax`. Those entries study looped inference and architectures; this paper uses looping to execute LLM-written weights and tests length generalization. It also connects to reasoning and program-synthesis work, and to inference work on looped models.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.41432)
- [arXiv](https://arxiv.org/abs/2612.41432) — abstract and metadata checked 2026-12-28.
- [Official Code](https://github.com/mbzuai-oryx/LoopedWSP) — repository checked 2026-12-28.
