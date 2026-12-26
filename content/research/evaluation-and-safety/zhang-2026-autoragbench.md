---
id: zhang-2026-autoragbench
title: 'AutoRAGBench: A Benchmark for LLM Agents Automating RAG System Development'
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - Zhang, H.
  - Pan, Y.
  - Zhong, Z.
  - Wang, C.
  - et al.
arxiv_id: '2611.25582'
arxiv_url: https://arxiv.org/abs/2611.25582
pdf_url: https://arxiv.org/pdf/2611.25582
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: Benchmarks LLM agents building RAG systems from scratch in an open code space across nine tasks; GPT-6.1 Sol with Codex CLI scored 56.1 average versus 44.4 for a composite Human-SOTA baseline.
key_contribution: Introduces an open-ended RAG-development benchmark with nine tasks, a six-hour single-GPU budget and no starter code or prescribed strategy, and evaluates both resulting system quality and the agent's development trajectory.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - evaluation
  - benchmark
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

RAG systems require substantial engineering and iterative experimentation because good design choices vary by task and domain. AutoRAGBench asks how well LLM agents can autonomously build RAG systems from scratch and improve them through iteration. It contains nine RAG system development tasks in which agents receive no starter code or prescribed strategy and work under a six-hour budget on a single H800 GPU, analysing data, implementing pipelines and refining designs from experimental feedback.

## Why it's in the Arsenal

- It evaluates the development process, not only a fixed RAG pipeline, which matters as agents are used to automate AI engineering work.
- The open-code-space setup and fixed hardware/time budget give a reproducible target for comparing agent scaffolds on system-building tasks.

## Core Contribution

The benchmark defines nine RAG development tasks and evaluates both the effectiveness of the resulting systems and the agent's development trajectory. Unlike benchmarks with fixed starter pipelines, agents must choose strategies and implement them from scratch. The paper evaluates nine agent configurations and compares them against a composite Human-SOTA baseline, then tests whether starting from a human-designed system changes outcomes.

## Key Results

- GPT-6.1 Sol with Codex CLI achieved the highest average score of 56.1, compared with 44.4 for the composite Human-SOTA baseline in the 2026 evaluation.
- When starting from a human-designed system on each of seven tasks, GPT-6.1 Sol with Codex CLI improved the score by 16.6 points on average.
- Nine agent configurations were evaluated on nine tasks under a six-hour budget on one H800 GPU, with analysis covering both resulting systems and development trajectories.

## Methodology

Each task gives an agent a corpus or task description and asks it to build a RAG system from scratch in an open code space. Agents run for up to six hours on one H800 GPU, implement pipelines and iterate using experimental feedback. Evaluation scores the resulting systems and analyses trajectories; the comparison includes a composite Human-SOTA baseline and a variant starting from human-designed systems on seven tasks.

## Practical Applicability

If you use coding agents to prototype RAG systems, AutoRAGBench is a closer proxy for that work than a static QA benchmark: it measures whether the agent can choose, implement and debug a pipeline under compute and time limits. Try the evaluation before trusting an agent to choose RAG architecture automatically, and note that starting from a human design produced large gains, so human scaffolding remains valuable.

## Limitations & Critiques

The abstract reports average scores but not per-task results, variance across runs or how the composite Human-SOTA baseline was constructed. A six-hour single-GPU budget is a specific operating point, and agent performance may change with more time, tools or different hardware. No code or dataset link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code repository; check the paper for task data and evaluation harness availability before attempting to reproduce the scores.

## Relation to the Arsenal

This evaluation entry connects to RAG system design and agent-evaluation work. It complements RAG-Safety-Bench, which tests safety effects of retrieval rather than the agent's ability to build the pipeline, and the AutoRAG-style systems in data-and-retrieval project entries.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2611.25582)
- [arXiv](https://arxiv.org/abs/2611.25582) — abstract and submission history checked 2026-12-25.
- [alphaXiv](https://www.alphaxiv.org/abs/2611.25582) — third-party paper page; reachable 2026-12-25.
