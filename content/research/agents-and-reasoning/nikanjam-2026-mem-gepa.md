---
id: "nikanjam-2026-mem-gepa"
title: "MEM-GEPA: Experience-Driven Evolution of LLM-Based Agents through Mutation Memory"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Nikanjam, A."
  - "Tsai, C."
  - "Rose, B."
  - "Shahtalebi, S."
arxiv_id: "2612.40020"
arxiv_url: "https://arxiv.org/abs/2612.40020"
pdf_url: "https://arxiv.org/pdf/2612.40020"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "MEM-GEPA adds a persistent mutation experience memory to GEPA so later reflection reuses what mutations were tried and what happened; it reports best-checkpoint score 86.67% vs 82.78% for GEPA in an interactive tool-use agent."
key_contribution: "Stores each prompt mutation's parent instruction, motivating reflection, textual edit, outcome, and objective deltas, then retrieves relevant past mutations during later reflection instead of optimizing each step independently."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "memory", "planning", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40020 abs page (HTTP 200) and arXiv API; posted 2026-12-23. Accepted by ICSE's AGENT-2027. Results vary by model and task; no code URL. Abstract-level review; no reproduction attempted."
---

## Overview

MEM-GEPA extends GEPA, an optimization method that improves agent behavior by reflecting on execution and mutating instructions. The problem the authors identify is that each mutation attempt is treated as an isolated step: the system does not accumulate structured knowledge about which changes were tried, why they were proposed, and what happened. MEM-GEPA adds a persistent Mutation Experience Memory (MEM) that records parent-child mutation experiences. Relevant past experiences are retrieved during later reflection. The paper evaluates the approach on four benchmarks and on an interactive multi-step tool-using agent in NVIDIA NeMo Gym.

## Why it's in the Arsenal

- It treats agent self-improvement as an experience-accumulation problem, not just an optimization loop, which connects prompt optimization with agent memory.
- The memory schema is specific: parent instruction, reflection, resulting edit, outcome, and objective changes, so later reflections can avoid repeating failed edits.
- It reports both benchmark scores and an interactive tool-use evaluation, and it is honest that benefits vary by model and task.

## Core Contribution

MEM-GEPA contributes an experience memory for instruction mutation. Each record captures the parent instruction, the reflection that motivated a mutation, the resulting textual change, its outcome, and the observed objective changes. During later reflection, the optimizer retrieves relevant past experiences so it can build on earlier mutation attempts rather than starting fresh. In this sense, MEM-GEPA adds a persistent optimization history to GEPA: the search over prompts or agent instructions becomes incremental across rounds, with memory serving as a record of what worked, what failed, and under which parent instruction. The paper studies this on four benchmarks and an interactive tool-using agent.

## Key Results

Across four benchmarks, MEM-GEPA achieves higher test scores than GEPA in several settings of models and tasks, but the authors state that benefits vary between models and tasks. In the interactive agent experiment in NVIDIA NeMo Gym, MEM-GEPA reaches a mean validation score of 86.67%, compared with 82.78% for GEPA, at their respective best-performing rollout checkpoints across three independent runs. The abstract reports no per-benchmark numeric table, confidence intervals, or cost figures, and it does not say how many of the four benchmarks favored the method. The paper was accepted by ICSE's AGENT-2027.

## Methodology

MEM-GEPA wraps GEPA with a persistent mutation experience memory. For each proposed instruction mutation, the memory records the parent instruction, the reflection that produced it, the edit text, the outcome, and observed objective changes. During subsequent reflection, relevant experiences are retrieved and supplied to the optimizer. The evaluation covers four benchmarks plus an interactive multi-step tool-use agent in NVIDIA NeMo Gym, with three independent runs for the interactive experiment and best-performing rollout checkpoints compared. The abstract does not describe the retrieval scorer, memory capacity, or how experiences from different tasks are kept separate.

## Practical Applicability

If you run prompt or instruction optimization for agents, keep a structured log of mutations instead of only the current best prompt. MEM-GEPA's fields are a useful minimum: parent state, rationale, diff, outcome, and metric delta. Retrieving failed mutations during reflection can stop an optimizer from cycling through the same dead ends. The paper's benefit varies by task and model, so pilot it on your agent workload and compare against plain GEPA. Watch memory growth and cross-task contamination: a mutation that helped one task may mislead reflection on another unless experiences are scoped.

## Limitations & Critiques

The abstract says benefits vary by model and task and reports higher scores only in "several settings" across four unnamed benchmarks, so the generality of the gain is uncertain. The interactive agent comparison uses best-performing rollout checkpoints from three runs, which may be optimistic compared with a fixed checkpoint or mean across runs. No code URL is linked, and the abstract does not report memory size, retrieval cost, or optimization time. Persistent mutation memory could accumulate task-specific edits that do not transfer, and the paper does not describe a forgetting or scoping mechanism. Four benchmarks plus one interactive environment are a limited evaluation. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

The MEM-GEPA mutation-memory implementation was not linked from the paper page. No third-party rerun of the four-benchmark or NeMo Gym experiments was identified as of 2026-12-28.

## Relation to the Arsenal

MEM-GEPA belongs with agent self-improvement and memory papers in agents-and-reasoning, beside RSI-Galaxy, A4, and SkillWeave. RSI-Galaxy evolves harness modules over MCP tasks; A4 allocates rollout sampling by step variance; MEM-GEPA focuses on remembering mutation attempts during instruction optimization.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40020)
- [arXiv](https://arxiv.org/abs/2612.40020) — record and abstract checked 2026-12-28
