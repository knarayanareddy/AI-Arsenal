---
id: "rao-2026-data-centric-llm-lifecycle-survey"
title: "A Data-Centric Perspective on the Lifecycle of Large Language Models"
phase: "surveys"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Rao, J."
  - "Liu, X."
  - "Yan, H."
  - "Shen, J."
  - "et al."
arxiv_id: "2612.34128"
arxiv_url: "https://arxiv.org/abs/2612.34128"
pdf_url: "https://arxiv.org/pdf/2612.34128"
code_url: "https://github.com/raojay7/Awesome-LLMs-Data-AI"
venue_url: null
practical_applicability: "high"
reproduction_status: "no-code"
result_status: "current"
has_code: true
tldr: "This survey frames data decisions across the LLM lifecycle as three tiers—substrates, creation/selection, ingestion—and separates training-time sampling from query-time retrieval with source-linked decision matrices."
key_contribution: "Proposes a three-tier data-centric framework (Data Substrates, Data Creation and Selection, Data Ingestion Strategies) spanning pretraining to inference-time retrieval, and synthesizes four shifts including model-conditional data utility and data optimization extending into adaptive retrieval."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - data
  - training
  - retrieval
  - evaluation
  - research
  - new-arrival
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.34128 abs page (HTTP 200); posted 2026-12-21; accepted to ACM TIST per comment. Abstract-level review. Accompanying repository returned HTTP 200; no experiments were reproduced."
---

## Overview

Data decisions shape every stage of LLM development, from pretraining corpora to the external context retrieved at inference. This survey organizes data-centric research around three operational questions: what data resources or environments are available, how examples are created or selected, and how the model consumes them. Those questions form a three-tier framework of Data Substrates, Data Creation and Selection, and Data Ingestion Strategies. The authors apply it across pretraining, post-training, reasoning, safety and agentic systems, and provide source-linked decision matrices.

## Why it's in the Arsenal

- It separates training-time data sampling from query-time retrieval, a boundary that is often blurred when teams discuss "data quality" in LLM systems.
- It covers the whole lifecycle, so retrieval and inference-time candidate selection sit beside pretraining data and synthetic-data generation rather than in isolation.
- It provides source-linked decision matrices for applicability, trade-offs and failure modes, which makes the survey usable as a design reference rather than only a reading list.

## Core Contribution

The survey's central contribution is a three-tier framework for data decisions across the LLM lifecycle: Data Substrates, Data Creation and Selection, and Data Ingestion Strategies. It applies this framework across pretraining, post-training, reasoning, safety and agentic systems, and clarifies boundary distinctions such as subset selection versus training-time sampling and dataset construction versus query-time retrieval. It identifies four recurring shifts: data utility is becoming model-conditional rather than static; automated synthesis moves human expertise from instance annotation to task specification and verification; agentic workflows expand data substrates to executable environments; and data optimization now extends beyond parameter training into adaptive retrieval and candidate selection.

## Key Results

This is a survey and reports no new experimental scores; its results are synthesis and decision matrices across the reviewed literature. It identifies four shifts in data-centric LLM work: model-conditional data utility, automated synthesis that relocates human effort to verification, executable environments as agentic substrates, and data optimization extending into inference-time retrieval and candidate selection (2026). It also distinguishes training-time sampling from query-time retrieval and presents source-linked matrices of applicability conditions, trade-offs and failure modes for each tier (2026).

## Methodology

The authors synthesize data-centric LLM research by asking three operational questions about available data resources or environments, how examples are created or selected, and how the model consumes them. These questions define three tiers that are then traced through pretraining, post-training, reasoning, safety and agentic systems. The paper reports 44 pages, six figures and source-linked decision matrices; it was accepted to ACM Transactions on Intelligent Systems and Technology. The abstract does not detail a systematic search protocol or paper-inclusion criteria, and the linked repository is an accompanying resource list rather than the survey's experimental code.

## Practical Applicability

If you are designing a training or retrieval pipeline, use the three-tier framework to locate the decision you are making: which substrate you draw from, how you create or select examples, and how the model ingests them at training or query time. Separate training-time sampling from query-time retrieval in evaluation and documentation. When adopting synthetic data or agentic environments, budget for task specification and verification, because the survey reports that human effort moves to those steps rather than disappearing.

## Limitations & Critiques

The survey spans pretraining, post-training, reasoning, safety and agentic systems, so coverage of any single tier may be broad rather than deep. It reports no new controlled comparisons, and the source-linked decision matrices summarize literature rather than validated effect sizes. The abstract does not state a systematic-review protocol, search date range or inclusion criteria, which limits reproducibility of the paper selection. The linked repository is an awesome-style resource list, not code for reproducing the synthesis. No independent reproduction or third-party critique was identified by 2026-12-28, and the entry is based on the abstract and metadata rather than the full 44-page report.

## Reproductions & Follow-up Work

The survey has no experiments to reproduce; its repository at https://github.com/raojay7/Awesome-LLMs-Data-AI returned HTTP 200 on 2026-12-28. A useful follow-up would turn the decision matrices into a shared benchmark that compares data-selection and retrieval interventions under matched compute and token budgets. That would test whether the four reported shifts hold across model sizes and whether query-time retrieval can substitute for training-time data selection in specific settings.

## Relation to the Arsenal

This survey connects to `switzer-2026-llm-wiki-vs-raw-documents`, which compares raw and compiled data sources in RAG, and to `chaurasia-2026-visual-document-retrieval-survey`, which covers visual document data for retrieval. It also relates to `puri-2026-agent-filesystems-survey` on agent working-state storage and to `noh-2026-graphrag-dual-index` on query-time index structure. Use it as a map when a data decision crosses training and inference boundaries.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.34128)
- [arXiv](https://arxiv.org/abs/2612.34128) — record and abstract checked 2026-12-28
- [Accompanying repository](https://github.com/raojay7/Awesome-LLMs-Data-AI) — linked from the arXiv record, HTTP 200 on 2026-12-28
