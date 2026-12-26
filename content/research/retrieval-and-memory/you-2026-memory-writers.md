---
id: you-2026-memory-writers
title: 'Learning What to Remember: Dedicated Memory Writers for Long-Term AI Agents'
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - You, H.
  - Liu, J.
  - Li, H.
  - Zhu, Y.
  - et al.
arxiv_id: '2612.37536'
arxiv_url: https://arxiv.org/abs/2612.37536
pdf_url: https://arxiv.org/pdf/2612.37536
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Trains dedicated memory-writer models on Qwen3.5-9B with a unified five-field protocol; an Efficient Writer cut serialized memory tokens by 52.1% versus Quality Writer while offline QA fell 3.13 points.
key_contribution: Shows that memory writing benefits from dedicated trained models rather than prompts alone, and introduces an SFT plus two-phase RL recipe with an answer-quality-plus-length reward that produces Quality and Efficient writers, plus an evaluation framework and private benchmark.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - memory
  - llm
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Long-term memory systems rely on memory writers to extract and organise important information from interaction history, but a general-purpose LLM guided only by prompts struggles to control completeness, structural consistency and output cost at the same time. Learning What to Remember presents MemoraX-Text-Writer-1.0 (MemoraX W1), a family of dedicated memory-writing models built on Qwen3.5-9B. It also contributes EvalFramework, an end-to-end evaluation framework, and MemoraX-MemBench, a private benchmark.

## Why it's in the Arsenal

- It treats the memory writer as its own trainable component rather than a prompt wrapped around a general model, which is a useful separation for agent-memory architecture.
- The Quality versus Efficient writer comparison makes the cost-quality trade-off explicit through serialized token counts and offline QA, giving teams a template for evaluating memory writers.

## Core Contribution

The authors define a unified five-field protocol so writers produce structured, traceable memories, and build a content-driven multi-route data pipeline for two-stage training. Supervised fine-tuning first yields an SFT model, then two sequential RL phases use the same reward combining downstream answer quality with an output-length penalty. The first phase emphasises answer quality to produce Quality Writer; the second starts from Quality Writer and emphasises length control to produce Efficient Writer.

## Key Results

- On three internal monitoring sets, Efficient Writer reduced the total number of serialized memory tokens across valid outputs by 52.1% relative to Quality Writer, while mean offline QA decreased by 3.13 points.
- During evaluation the answer model and judge were held fixed; across the private benchmark and eight public benchmarks, the highest score in each setting was achieved by a MemorySystem instance using either Quality Writer or Efficient Writer.
- Offline quality-efficiency experiments found that directional preference optimisation followed by dual-teacher offline distillation lets a single dense model switch between Quality and Efficient modes through a system prompt.

## Methodology

The data pipeline generates supervision for a unified five-field memory protocol. Training runs supervised fine-tuning followed by two RL phases with a shared reward that blends downstream answer quality and output-length control. Evaluation fixes the answer model and judge and tests MemorySystem instances on the private MemoraX-MemBench and eight public benchmarks; the paper also reports token counts and offline QA for the two writer variants.

## Practical Applicability

If your agent-memory pipeline uses an LLM prompt to write memories, this paper suggests measuring serialized memory tokens and downstream QA separately and considering a dedicated writer model. The Quality/Efficient split maps to a deployment choice: use the quality-biased writer when answer accuracy dominates, and the length-biased writer when memory storage or context cost matters more, accepting the reported QA trade-off.

## Limitations & Critiques

The private benchmark and three internal monitoring sets are not public, so the strongest evidence is hard to audit, and the abstract does not give absolute QA scores. The 52.1% token reduction comes with a 3.13-point QA drop, so it is a trade-off rather than a strict improvement. No code or dataset link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists a project page but no code repository in its metadata; replicating the result requires the five-field protocol and training/evaluation data described in the full report.

## Relation to the Arsenal

This retrieval-and-memory entry complements MemPilot and MemRSI on memory curation and management, and MemT-1.0 on internalised memory. It focuses specifically on the writer component that turns interaction history into structured memory records.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.37536)
- [arXiv](https://arxiv.org/abs/2612.37536) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.37536)
