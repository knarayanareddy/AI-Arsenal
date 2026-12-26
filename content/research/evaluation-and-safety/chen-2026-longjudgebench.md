---
id: chen-2026-longjudgebench
title: "Benchmarking LLM-as-a-Judge for Long-Form Output Evaluation"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Chen, J."
  - "Dong, Y."
  - "Li, H."
  - "Su, W."
  - "et al."
arxiv_id: "2606.01629"
arxiv_url: "https://arxiv.org/abs/2606.01629"
pdf_url: "https://arxiv.org/pdf/2606.01629"
code_url: "https://github.com/cjj826/LongJudgeBench"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "LongJudgeBench evaluates LLM judges on long-form outputs across real-world scenarios and protocols; judges remain unstable across scenarios, and rubrics or references help but are not always sufficient."
key_contribution: "Provides a meta-evaluation benchmark for LLM judges on long-form outputs, covering document-level quality criteria and multiple judging protocols, and shows a persistent reliability gap that short-form benchmarks did not measure."
superseded_by: null
builds_on:
  - zheng-2023-llm-as-a-judge
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - llm
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2606.01629 (abstract, conclusion, limitations) and the LongJudgeBench repository (HTTP 200) on 2026-12-26. Abstract and HTML checked; no hands-on run or independent reproduction. Independent: OpenAlex record https://openalex.org/W7163151432 lists 15 citations; title matched."
---

## Overview

LongJudgeBench is a benchmark for testing whether LLM judges can reliably evaluate long-form outputs. Unlike short-answer judging, long-form evaluation asks a judge to assess organization, coverage, depth, cross-section consistency and scenario-specific criteria across a whole document. The paper evaluates a range of judges and judging protocols and reports that current judges remain unstable across scenarios.

## Why it's in the Arsenal

- Long-form generation is now a common LLM output, but meta-evaluation of judges has focused mostly on short answers. LongJudgeBench targets that gap with document-level criteria and real-world scenarios.
- It tests whether two common supports, rubrics and references, actually make judges reliable. The answer is that they help but are not always sufficient, which is a useful warning for evaluation pipelines that rely on them.
- The authors release code for the benchmark, so an evaluation team can inspect the tasks and protocols and add a judge to the meta-evaluation.

## Core Contribution

The paper contributes a meta-evaluation benchmark that scores judges on long-form outputs across diverse real-world scenarios and multiple judging protocols. Its task design goes beyond output length: items require document-level judgments about organization, task-relevant coverage and depth, cross-section consistency and quality criteria that vary by scenario. The contribution is both a dataset and an empirical audit. By running a broad set of LLM judges over the same long-form items, the authors show that agreement is not stable across scenarios and that providing a rubric or reference changes judging behavior but does not close the reliability gap. The benchmark gives future judge research a common testbed with longer outputs and document-level criteria.

## Key Results

- The paper reports a substantial reliability gap for current LLM judges on long-form outputs: judge behavior remains unstable across scenarios.
- Rubrics and references were helpful in some settings, but they were not always sufficient to make judging reliable.
- The evaluation spans a broad range of LLM judges, multiple base models and several judging settings, rather than only one judge prompt.
- The authors frame the benchmark as a way to support work on more robust, context-aware and human-aligned long-form evaluation.

## Methodology

Each task presents a long-form output and asks a judge to evaluate it under a defined long-form judging protocol. The judge must consider document-level properties rather than a single answer span, including overall organization, coverage and depth relative to the task, consistency across sections and scenario-specific quality criteria. The authors run multiple LLM judges, varying the base model and judging setup, and compare their judgments across scenarios and protocols. The code is released so that a judge configuration, prompt or rubric can be added to the same evaluation and compared with existing judges.

## Practical Applicability

If you use an LLM judge to score long-form content such as reports, design documents or multi-section answers, do not assume that a rubric or a reference example makes the judge reliable. Test the judge across scenarios like the ones you will grade, and check whether its verdicts shift when the rubric or reference changes. Apply LongJudgeBench as a predeployment audit for a judge model or prompt, and keep a human-reviewed sample for the specific domain and document type you evaluate. For short-answer evaluation, use it as a complement to short-form judge benchmarks rather than as a replacement.

## Limitations & Critiques

The authors acknowledge two main limits. First, LongJudgeBench covers several representative long-form scenarios but cannot fully capture the diversity of real-world long-form generation tasks; they plan to add more domains, task types and application settings. Second, the experiments cover several representative judges and judging settings, but more advanced judge designs such as retrieval-augmented judging, multi-agent judging and calibration-based methods remain unexplored. As a reviewer note, the benchmark scores judges rather than the quality of the underlying long-form outputs, so it is not a task benchmark for generation. No independent reproduction was identified as of 2026-12-26; the linked code repository returned HTTP 200.

## Reproductions & Follow-up Work

The official code is at [cjj826/LongJudgeBench](https://github.com/cjj826/LongJudgeBench) and returned HTTP 200 on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-06-01 and revised 2026-08-28.

## Relation to the Arsenal

LongJudgeBench builds on `zheng-2023-llm-as-a-judge`, which established LLM-as-a-judge and its biases on shorter outputs. It complements `dev-2026-judge-reliability-harness`, `kc-2026-babeljudge` and `verma-2026-agentjudgebench`, which cover perturbation reliability, multilingual bias and tool-calling judges respectively. It is relevant beside long-context evaluation work such as LongBench-v2 and RAGTruth, and beside benchmarks whose outputs are long reports rather than single answers.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2606.01629)
- [arXiv](https://arxiv.org/abs/2606.01629)
- [Official Code](https://github.com/cjj826/LongJudgeBench)
