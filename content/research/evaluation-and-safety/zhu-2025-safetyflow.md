---
id: zhu-2025-safetyflow
title: "SafetyFlow: An Agent-Flow System for Automated LLM Safety Benchmarking"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2025
authors:
  - "Zhu, X."
  - "Tian, Y."
  - "Li, C."
  - "Zhang, K."
  - "et al."
arxiv_id: "2508.15526"
arxiv_url: "https://arxiv.org/abs/2508.15526"
pdf_url: "https://arxiv.org/pdf/2508.15526"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "SafetyFlow uses seven specialised agents to build an LLM safety benchmark without human intervention, producing SafetyFlowBench with 23,446 queries in four days and evaluating 49 LLMs."
key_contribution: "Introduces an agent-flow pipeline that automates safety benchmark construction across ingestion, generation, augmentation, deduplication, filtering and dynamic evaluation, and releases a 23,446-query SafetyFlowBench."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - agents
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2508.15526 abs/HTML. Independent: OpenAlex https://openalex.org/W4416051216 (6 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

SafetyFlow is an agent-flow system for constructing LLM safety benchmarks with minimal manual curation. It orchestrates seven specialised agents to generate, augment, deduplicate and filter safety prompts, then constructs SafetyFlowBench and runs a dynamic evaluation. The paper claims the pipeline can build a 23,446-query benchmark in four days without human intervention and uses it to evaluate 49 LLMs.

## Why it's in the Arsenal

- Safety benchmark construction is labor-intensive, and the paper proposes an agentic pipeline for the whole workflow rather than only prompt generation.
- It names seven specialised roles, which makes the architecture inspectable and reusable as a design pattern for internal benchmark generation.
- SafetyFlowBench and the 49-model evaluation provide a starting point for teams that need a larger, lower-redundancy safety prompt set.

## Core Contribution

SafetyFlow is a multi-agent workflow that turns safety benchmarking into a pipeline of specialised roles. It covers ingestion of source material, categorization, generation, augmentation, deduplication, filtration and dynamic evaluation. Each agent uses tools to keep process and cost controllable, and the design is meant to incorporate human expertise as part of the automated pipeline. The output is SafetyFlowBench, a set of 23,446 queries that the authors describe as low-redundancy and strongly discriminative. The second contribution is the evaluation of 49 advanced LLMs on that dataset, plus efficiency and ablation experiments on the pipeline itself.

## Key Results

- SafetyFlow constructs SafetyFlowBench with 23,446 queries in four days without human intervention, according to the authors, using seven specialised agents.
- The paper evaluates the safety of 49 advanced LLMs on SafetyFlowBench and reports that the dataset has low redundancy and strong discriminative power.
- The authors run experiments on agent capacity, agent efficiency, safety evaluation, redundancy and ablations to support the pipeline's cost and effectiveness claims.
- The abstract frames SafetyFlow as the first agent-flow system for automated LLM safety benchmarking; that priority claim is the authors' own.

## Methodology

The pipeline is split into seven agent roles: ingestion, categorization, generation, augmentation, deduplication, filtration and dynamic evaluation. The agents call tools to gather and transform material, produce candidate safety queries, increase diversity, remove duplicates and filter low-quality items. After SafetyFlowBench is assembled, a dynamic evaluation stage tests models on the queries. The paper reports results on agent capacity and efficiency, compares evaluated models, measures redundancy and runs ablations on pipeline components. The design is a composition of language-model agents and tools rather than a new safety classifier.

## Practical Applicability

If your team needs a larger internal safety prompt set, SafetyFlow's role breakdown is a useful blueprint: separate source ingestion, categorization, augmentation, dedup and filtering, and measure redundancy before adding the set to an evaluation. Treat an automatically generated benchmark as a draft, not as ground truth. Before using SafetyFlowBench for a release decision, sample a human-verified subset for label accuracy and harmful-content handling, and test whether scores correlate with an established benchmark such as HarmBench or XSTest. The pipeline is also a reminder to measure generation cost and redundancy, not just the number of generated queries.

## Limitations & Critiques

SafetyFlowBench is generated by LLM agents, so its coverage and difficulty are bounded by the source material, the generator models and their prompts; the paper does not report a full human validation audit of all 23,446 queries in the abstract or conclusion. An automated pipeline can reproduce biases or miss emerging harms that were absent from its sources. The four-day, no-human-intervention claim is an efficiency result, not evidence that the resulting benchmark is valid for every domain. The linked GitHub repository returned HTTP 404 on 2026-12-26, so the code could not be verified from that link, and no independent reproduction was identified on that date. The paper's latest HTML revision is dated 2026, so the system may have changed since first submission.

## Reproductions & Follow-up Work

The arXiv HTML links [yangyangyang127/SafetyFlow](https://github.com/yangyangyang127/SafetyFlow), which returned HTTP 404 on 2026-12-26. No independent reproduction was identified on that date. The paper was submitted 2025-08-21 and revised in 2026; this entry uses year 2025 for the original preprint.

## Relation to the Arsenal

SafetyFlow is a benchmark-construction system rather than a benchmark entry, so it sits beside safety benchmarks such as HarmBench, JailbreakBench, StrongREJECT and XSTest. It connects to `schwinn-2026-coin-flip-safety` because automatically generated safety data still needs reliable judging, and to `li-2026-agent-safety-benchmark-taxonomy` and `bhat-2026-tool-calling-validity-audit` for the broader argument that benchmark construction and scoring must be audited. It also complements agent-orchestration catalog entries that use role-based pipelines.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2508.15526)
- [arXiv](https://arxiv.org/abs/2508.15526)
