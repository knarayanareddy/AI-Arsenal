---
id: tang-2026-ovhead-reranking
title: "Looking Is Not Using: Training-Free LLM Reranking via OV-Circuit Attribution"
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - "Tang, Y."
  - "Yang, Y."
arxiv_id: "2612.34997"
arxiv_url: https://arxiv.org/abs/2612.34997
pdf_url: https://arxiv.org/pdf/2612.34997
code_url: https://github.com/yixuantt/OVHead
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: "OVHead reranks passages by measuring their contribution through an LLM's output-value circuit after a brief answer, rather than by query-key attention, and beats training-free baselines on BEIR and BRIGHT-Pro."
key_contribution: "Introduces a training-free reranking signal based on output-value circuit attribution: it derives an answer direction from hidden states with and without passages and scores passages by positive OV projections of selected attention heads."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - retrieval
  - reasoning
  - efficiency
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: arXiv:2612.34997 abs page (posted 2026-12-21) and code URL HTTP 200. Hugging Face Daily Papers 2026-12-23: 2 upvotes. Abstract-level check; no hands-on run."
---

## Overview

Training-free LLM rerankers often score passages from query-key attention, assuming that passages receiving more attention are more relevant. The authors argue that attention shows where the model looks, while the information used to form an answer passes through the output-value circuit. OVHead measures how much each passage contributes to the model's answer through that circuit. It prompts a frozen LLM to generate a brief answer, derives an answer direction from hidden states with and without the passages, and scores passages using positive OV projections of selected attention heads. The evaluation covers three open-weight models on BEIR and BRIGHT-Pro.

## Why it's in the Arsenal

- It offers a different training-free reranking signal for teams that cannot fine-tune or host a supervised reranker.
- The distinction between where attention lands and which passage affects the answer is a useful diagnostic for prompt-based reranking failures.
- It evaluates both single-turn reranking and multi-round agentic search, where evidence selection changes across turns.

## Core Contribution

OVHead contributes a training-free passage scorer built on output-value circuit attribution. For a query, a frozen LLM generates a brief answer. The method compares hidden states with and without candidate passages to obtain an answer direction, then scores each passage by the positive OV projections of selected attention heads. This replaces query-key attention weights with a measure of contribution to the answer representation. The score is used to rerank candidates in a single turn and to support multi-round agentic search without training a reranker.

## Key Results

- Across three open-weight LLMs on BEIR and BRIGHT-Pro, OVHead consistently outperformed training-free baselines in single-turn reranking and multi-round agentic search, according to the paper (2026).
- The paper also reports that OVHead surpassed strong supervised rerankers on dense-retrieval candidates, without specifying a single aggregate score in the abstract (2026).
- The mechanism relies on selected attention heads and an answer direction computed from hidden-state differences, so scoring requires access to the model's internal OV projections rather than only black-box text output (2026).

## Methodology

The method first prompts a frozen LLM to produce a concise answer for the query, then computes hidden states in conditions with and without each passage. The difference defines an answer direction. For selected attention heads, OVHead projects passage representations through the output-value circuit onto that direction and keeps positive contributions as the passage score. Candidate passages are ranked by this score. The experiments evaluate three open-weight models on BEIR and BRIGHT-Pro, compare against training-free rerankers, and run both single-turn reranking and multi-round agentic search; a comparison against supervised rerankers uses dense-retrieval candidate sets.

## Practical Applicability

If you run an open-weight LLM and need a reranker without training data, test OVHead against your current query-key attention or cross-encoder baseline. It is most practical when you can inspect attention heads and run the model with and without candidate passages; closed API models that expose only text output cannot use the method directly. Evaluate it on both single-turn retrieval and multi-turn search, because the paper's claim includes agentic search where query context shifts.

## Limitations & Critiques

The abstract reports consistent improvements but no numeric scores, confidence intervals or per-benchmark tables, so effect size and variance must be checked in the paper before adoption. The method requires internal access to attention heads and hidden states, which excludes most hosted model APIs and adds inference passes for passage scoring. The authors evaluate three open-weight models and two benchmark families; generalisation to other model families or latency budgets is not shown here. Code is available and returned HTTP 200, but it was not run for this entry, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28; the linked OVHead repository is the author's implementation. Follow-up work should report latency and memory overhead per query, compare OVHead with supervised rerankers at matched candidate depth, and test whether selected heads transfer across layers and model families. A black-box approximation would widen applicability if it preserves the attribution signal.

## Relation to the Arsenal

OVHead belongs with reranking work such as Rank-R1 and Magic-Reranking-style candidate selection. It complements training-based rerankers by offering a no-training alternative, and it connects to interpretability research on attention versus output circuits. Teams comparing rerankers should pair it with a reproducibility-style evaluation that controls shuffle order and candidate pool size.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.34997)
- [arXiv](https://arxiv.org/abs/2612.34997)
- [Official Code](https://github.com/yixuantt/OVHead)
- [Hugging Face Papers](https://huggingface.co/papers/2612.34997)
