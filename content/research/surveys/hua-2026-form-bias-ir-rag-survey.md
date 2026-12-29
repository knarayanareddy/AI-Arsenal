---
id: "hua-2026-form-bias-ir-rag-survey"
title: "Form Bias in Information Retrieval and RAG: Preferences, Mechanisms, Mitigations, and Challenges"
phase: "surveys"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Hua, P."
arxiv_id: "2612.24877"
arxiv_url: "https://arxiv.org/abs/2612.24877"
pdf_url: "https://arxiv.org/pdf/2612.24877"
code_url: "https://github.com/sarendis56/Awesome-Form-Bias-IR-RAG"
venue_url: null
practical_applicability: "high"
reproduction_status: "no-code"
result_status: "current"
has_code: true
tldr: "Form bias makes retrievers favour model-written, short, early-placed, or literal-overlap passages; this survey organizes evidence across corpora and pipeline stages and maps mitigations to their intervention points."
key_contribution: "Organizes IR and RAG form-bias research by manipulated signal, responding pipeline stage, and outcome; shows exposure, ranking quality, citations, and answer accuracy can diverge; and maintains a public paper list with mitigations."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - retrieval
  - rag
  - evaluation
  - research
  - new-arrival
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.24877 abs page (HTTP 200); posted 2026-12-15; accepted at AAAI 2027 FrontierIR workshop per comment. Abstract-level review. Paper-list repo linked from record returned HTTP 200; no independent reproduction."
---

## Overview

Retrievers decide which documents reach users and language models, and a growing body of work shows that they also respond to how documents are written or presented. This survey calls that tendency form bias: preferences for model-generated text over human text, short passages over long ones, evidence placed early, literal term overlap and particular surface formats. These preferences can shape what a generator cites, which human content stays visible in the corpus and what an evaluation concludes. The survey organizes scattered evidence by the manipulated signal, the pipeline stage that responds and the outcome used to measure bias.

## Why it's in the Arsenal

- It names a retrieval failure mode that is easy to miss when evaluation only checks answer accuracy or a single aggregate relevance score.
- It connects retrieval choices to corpus composition: if generated pages crowd out human content, later retrievers train and retrieve on a changed source mix.
- It maps mitigations to the stage where they intervene, which helps engineers decide whether to fix a bias in indexing, ranking, prompting, data curation or evaluation.

## Core Contribution

The survey defines form bias and organizes the literature around three axes: the manipulated writing or presentation signal, the pipeline stage that responds, and the outcome used to establish bias. It reviews evidence for preferences toward model-generated text, shorter passages, early-positioned evidence, literal term overlap and specific formats across multiple model families. It compares competing causal accounts and shows that exposure, ranking quality, citations and answer accuracy can diverge. Mitigations are grouped by intervention point, and the paper closes with open problems including retrievers retrained on polluted corpora, multi-step retrieval agents and adaptive content producers.

## Key Results

As a literature survey, the paper introduces no new controlled experiments; its results are synthesis claims. It reports that retrievers prefer model-generated text, short passages, early-placed evidence, literal overlap and particular surface formats across the reviewed studies (2026). It shows that exposure, ranking quality, citation behaviour and answer accuracy can move in different directions, so a single metric can hide form bias (2026). It also argues that language-model rewriting changes provenance, length, style and fluency at once, making signal attribution difficult (2026).

## Methodology

The survey groups empirical studies by the signal they manipulate, the stage of the search or RAG pipeline that responds and the outcome used to measure the effect. It reviews evidence for each preference across model families, compares competing causal explanations for the observed effects, and organizes mitigations according to where they intervene. The accompanying public repository maintains a paper list. The abstract does not describe a formal systematic-search protocol, inclusion criteria or a quantitative meta-analysis.

## Practical Applicability

If you run a RAG or search pipeline, audit form bias directly: test model-written versus human-written documents, short versus long passages, early versus late evidence and lexical versus semantic matches while holding topic relevance as constant as possible. Evaluate retrieval exposure, citation rate, answer accuracy and human-content visibility separately, because the survey shows these can diverge. Choose mitigations by stage: data provenance and deduplication, ranking calibration, prompt instructions and evaluation design may each address only part of the problem.

## Limitations & Critiques

This is a single-author survey with no new experiments, and the abstract reports no formal systematic review protocol or meta-analysis. Much of the underlying evidence comes from studies with different corpora, model families and metrics, so the size of each bias and its causal explanation remain uncertain. The survey itself notes that rewriting a document changes provenance, length, style and fluency together, which complicates attribution. The normative question of what a fair retriever should prefer is left open. The linked repository is a paper list rather than runnable code, and no independent reproduction of the survey's framing was identified by 2026-12-28.

## Reproductions & Follow-up Work

There is no experimental result to reproduce; the associated GitHub paper list was live on 2026-12-28. Follow-up work should run a shared factorial benchmark that varies one presentation signal at a time across generators, retrievers and rerankers, and report exposure, citation and accuracy together. Such a benchmark would test whether the survey's divergence claim holds across domains and would let practitioners compare mitigations on common data.

## Relation to the Arsenal

This survey belongs beside `li-2026-rank-r1-reproducibility`, which shows how order and benchmark choices change reranker conclusions, and `switzer-2026-llm-wiki-vs-raw-documents`, which traces failures across compiled and raw RAG sources. It also connects to `butt-2026-hidden-cost-rag-own-answer`, where a prompt-level defence changes how retrieved passages affect answers. Teams tuning RAG retrieval should treat form bias as a confounder in their evaluation design, not only as a ranking metric.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.24877)
- [arXiv](https://arxiv.org/abs/2612.24877) — record and abstract checked 2026-12-28
- [Public paper list](https://github.com/sarendis56/Awesome-Form-Bias-IR-RAG) — linked from the arXiv record, HTTP 200 on 2026-12-28
