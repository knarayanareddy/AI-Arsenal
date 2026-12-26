---
id: gdpval
title: "GDPval"
entry_type: benchmark
category: general-llm
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Economically valuable occupational tasks across 44 occupations, graded by expert rubrics, with a public gold subset and an automated grading service."
metrics:
  - name: "task success rate"
    direction: higher
    notes: "Share of tasks that meet the expert rubric threshold"
  - name: "win or tie rate vs human experts"
    direction: higher
    notes: "Head-to-head comparison of model output with expert work on the same task"
protocol:
  dataset: "GDPval: 1,320 tasks across 44 occupations in the top 9 U.S. GDP sectors; 220 tasks are released as a public gold subset"
  dataset_url: "https://huggingface.co/datasets/openai/gdpval"
  evaluation_setup: "Give the model a real-work task, collect its deliverable, and grade it with an expert-written rubric or the public automated grading service. Full-set results are run by OpenAI; the gold subset is open for outside evaluation."
  version: "GDPval v1 (September 2025)"
leaderboards:
  - name: "GDPval grading service and results"
    url: "https://evals.openai.com/"
    last_checked: '2026-12-25'
known_issues:
  - "The full evaluation is one-shot; it does not capture multi-draft work, clarification, or long-horizon context building"
  - "Only the 220-task gold subset is public; the larger 1,320-task set is not independently runnable"
  - "Rubric grading introduces judge-model and expert-rubric subjectivity, especially for open-ended deliverables"
  - "OpenAI commissioned and runs the benchmark, so transparency and evaluator independence deserve scrutiny"
recommended_usage:
  - "Use GDPval to evaluate knowledge-work deliverables across occupations, especially office, legal, finance, and engineering tasks"
  - "Report the gold-subset or full-set protocol, grading method, and whether the model had tools or file access"
  - "Inspect rubric failures by occupation; aggregate scores hide large differences between task types"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [theagentcompany, healthbench, legalbench, assistantbench]
enrichment_status: reviewed
enrichment_notes: "Verified against the OpenAI GDPval publication, the openai/gdpval dataset URL, the evals.openai.com grading service, and arXiv:2510.04374 on 2026-12-25. No hands-on run; task and occupation counts come from the publication and paper."
tags: [evaluation, llm, benchmark]
---

## Overview

GDPval measures model performance on real-world economically valuable tasks from 44 occupations. The full set has 1,320 tasks from the top nine U.S. GDP sectors, with work products such as legal briefs, engineering blueprints, customer-support responses, and care plans.

A 220-task gold subset is open-sourced, and OpenAI provides a public automated grading service. The benchmark is part of a broader effort to measure whether models can produce deliverables with economic value, not only answer exam questions.

## What it Measures (and what it doesn’t)

Measures one-shot deliverable quality on professional tasks, graded against expert rubrics and compared with expert work. It also captures whether increased reasoning effort, context, or scaffolding improves outcomes.

Does not measure multi-turn client interaction, iterative revision, or integration into professional workflows. It also does not provide a fully public evaluation set or an independent leaderboard authority.

## Dataset & Protocol

- **Dataset:** 1,320 tasks across 44 occupations; 220 tasks are publicly released as the gold subset.
- **Dataset URL:** https://huggingface.co/datasets/openai/gdpval
- **Evaluation setup:** present the task, collect the deliverable, and grade it with an expert rubric or automated grader. The public service at evals.openai.com scores submissions; the full set is evaluated by OpenAI.
- **Version:** GDPval v1 (September 2025).

## Metrics

- **task success rate:** share of tasks meeting the rubric threshold.
- **expert comparison:** win or tie rate against expert-produced work when available.
- **occupation breakdown:** results by occupation and sector.

## How to Run

Use the public gold subset from Hugging Face and the grading service for a comparable evaluation. If you need the full set, contact the benchmark maintainers; outside teams cannot run all 1,320 tasks without access.

```bash
# Load the public gold subset:
# https://huggingface.co/datasets/openai/gdpval
# Submit outputs through https://evals.openai.com/ for automated grading.
```

## Known Issues, Leakage & Gaming Risks

- One-shot tasks omit clarification and revision, which are a large part of real knowledge work.
- The public subset is small relative to the full set; results may not transfer across occupations.
- Rubric and automated grading can be gamed by formatting or keyword matching.
- Provider-run evaluation of a provider-designed benchmark calls for independent replication.

## How to Interpret Scores

Read the occupation table and the grading protocol. A strong average across 44 occupations can hide weakness in a regulated or technical field. Compare only gold-subset runs with gold-subset runs, and note whether the model had browser, code, or file tools. Treat provider-reported full-set scores as claims that need corroboration.

## Recommended Usage

Use GDPval to explore model readiness for professional deliverables and to compare one-shot output quality. For long-horizon work, pair it with TheAgentCompany or AgencyBench. For domain-specific evaluation, use HealthBench for health and LegalBench for legal reasoning.

## Related Benchmarks

- [TheAgentCompany](../agents/theagentcompany.md) — long-horizon workplace tasks
- [HealthBench](../general-llm/healthbench.md) — physician-rubric health conversations
- [LegalBench](../general-llm/legalbench.md) — legal reasoning tasks
- [AssistantBench](../agents/assistantbench.md) — web research tasks

## Relation to the Arsenal

GDPval is the economic-task benchmark in the catalog. It complements knowledge-work agent projects, rubric-evaluation tips, and guidance on provider-run evaluation.

## Resources

- [GDPval publication](https://openai.com/index/gdpval)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/openai/gdpval)
- [Grading service](https://evals.openai.com/)
- [Paper](https://arxiv.org/abs/2510.04374)
