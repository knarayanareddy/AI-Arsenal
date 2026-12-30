---
id: "li-2026-rsi-galaxy"
title: "RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Li, Y."
  - "Liu, M."
  - "Jiang, K."
  - "Fan, Y."
  - "et al."
arxiv_id: "2612.41368"
arxiv_url: "https://arxiv.org/abs/2612.41368"
pdf_url: "https://arxiv.org/pdf/2612.41368"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "RSI-Galaxy evolves five harness modules over MCP tool tasks, scales task and harness coverage, and distills passing traces into one agent; it reports gains on MCPMark, AutomationBench, and SkillsBench."
key_contribution: "A three-stage recursive self-improvement loop for agent harnesses: bounded per-task evolution of prompt, plan, tool, memory, and compact modules; large-scale MCP task and harness generation; and train-time harness distillation into model weights."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "tool-use", "orchestration", "training", "mcp", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.41368 abs page (HTTP 200) and arXiv API; posted 2026-12-24. Abstract states 1,000+ MCP services, 10,000+ tasks, and gains on three named benchmarks; no code URL on abs page. Reported results are author-run. Abstract-level review; no reproduction attempted."
---

## Overview

RSI-Galaxy treats the harness around a language model as the object to improve. The paper argues that long-horizon tool use depends on prompts, planning, tools, memory, and context compaction, and proposes a recursive self-improvement pipeline with three stages: evolve a harness per task, scale the space of MCP tasks and harness variants, and internalize good passing traces into a single model. The evaluation reports per-benchmark gains, coverage improvements during data collection, and results after supervised fine-tuning of Qwen3.6-27B.

## Why it's in the Arsenal

- It separates invariant agent-loop mechanics from tunable harness modules, giving a concrete decomposition for teams that iterate on agent scaffolds rather than only on prompts.
- It builds on real MCP services and reports results on three named tool-use benchmarks, which makes the claim more specific than a generic self-improvement framework.
- The distillation stage addresses a common deployment problem: evolved harnesses are expensive at inference time, so absorbing successful traces into weights can reduce runtime scaffolding.

## Core Contribution

The core idea is a bounded loop that improves selected harness modules while keeping the main loop fixed. Five modules are exposed: Prompt, Plan, Tool, Memory, and Compact. Each task runs a Generate, Analyze, and Evolve cycle with a bounded budget. The second stage aggregates more than 1,000 open-source Model Context Protocol services into the RSI-Task Galaxy (10,000+ tasks) and grows a combinatorially diverse RSI-Harness Galaxy. The third stage, Internalize, trains a general agent by supervised fine-tuning on diverse, high-efficiency passing traces, including hard cases that static retries do not reach.

## Key Results

With DeepSeek-V4.1-Flash-1017, adding plug-and-play harness evolution on top of ReAct raises AutomationBench by 6.33 percentage points, MCPMark Verified by 5.51 points, and SkillsBench by 4.79 points; Codex shows an average gain of 4.48 points, concentrated on non-Easy tasks. During collection, bounded evolution lifts training-pool coverage from 52.4% at h0 to 79.5% across h1-h5 (+27.1 points), compared with 47.8% for static harness pass@4, and reaches 65.4% on hard cases with 0/4 static passes. Median turns fall from 40 to 24 (1.67x) and SFT length drops from 155.9k to 126.6k. After internalization into Qwen3.6-27B, the paper reports MCPMark 79.53 vs 73.23, AutomationBench 52.33 vs 47.17, and SkillsBench 62.92 vs 49.26.

## Methodology

The pipeline starts from a fixed main loop that is held constant while five harness modules are selectively activated and revised. Per-task evolution uses a bounded Generate-Analyze-Evolve loop to propose changes and evaluate them against task outcomes. Scaling collects open-source MCP services, constructs verifiable tasks, and enumerates diverse harness configurations. The internalization stage selects passing, efficient trajectories, including hard cases, and converts them into supervised fine-tuning data for a general model. The abstract does not specify the optimizer, rollout budgets, or how the RSI-Task Galaxy verifies each task, so those details need the paper before any reproduction.

## Practical Applicability

For a team operating tool-using agents, the useful pattern is to freeze the main loop and expose a small set of harness modules with explicit generated edits, then keep only changes that improve verified task outcomes. Passing traces can become training data if you already run a fine-tuning loop, but the paper's benchmark gains should not be assumed to transfer to a private tool catalogue. Start with a held-out set of real MCP calls, track turn counts and token length alongside success, and treat synthetic task coverage as a data-generation aid rather than a replacement for production logs.

## Limitations & Critiques

The paper reports no code URL on its arXiv page, so the framework cannot be rerun from the record without author contact. The benchmark suite is tied to MCP tool use and includes synthetically aggregated tasks from 1,000+ MCP services; performance on proprietary, stateful, or high-stakes tools is not shown. The Qwen3.6-27B results depend on supervised fine-tuning on traces collected by the same evolutionary pipeline, which raises questions about selection bias, contamination, and how much gain comes from the extra data versus the harness method. Several benchmark names are abbreviated in the abstract, and no confidence intervals or variance across runs are reported there. Compute and token costs for evolution and distillation are not stated. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No official code repository was linked from the arXiv abs page checked on 2026-12-28. The paper is a December 2026 preprint; no independent reproduction or third-party evaluation was identified as of that date.

## Relation to the Arsenal

RSI-Galaxy sits beside The Harness and agent-workflow optimization papers in this catalog: The Harness fixes a code-first decision stack, while RSI-Galaxy evolves harness modules and distills passing traces. It also connects to MCP tool-use benchmarks such as MCPMark and to agent-memory work, but it is a training and orchestration study rather than a deployable product.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.41368)
- [arXiv](https://arxiv.org/abs/2612.41368) — record and abstract checked 2026-12-28
