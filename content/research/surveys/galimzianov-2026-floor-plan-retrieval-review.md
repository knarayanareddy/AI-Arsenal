---
id: "galimzianov-2026-floor-plan-retrieval-review"
title: "From Structural Distances to Metric Learning: A Conceptual Review of Architectural Floor Plan Retrieval Methods"
phase: "surveys"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Galimzianov, D."
  - "Austern, G."
arxiv_id: "2612.22387"
arxiv_url: "https://arxiv.org/abs/2612.22387"
pdf_url: "https://arxiv.org/pdf/2612.22387"
code_url: null
venue_url: null
practical_applicability: "low"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "This review groups 15 floor-plan retrieval studies into structural distances, engineered similarity, reconstruction learning, and metric learning, and finds learned models are usually supervised by geometric measures rather than human architectural judgement."
key_contribution: "Reviews 15 floor-plan retrieval studies published since 2021, defines four methodological groups and their evaluation practices, and argues that retrieval systems should be grounded in human similarity judgements with shared ranking benchmarks."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - retrieval
  - vision
  - evaluation
  - research
  - new-arrival
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.22387 abs page (HTTP 200); posted 2026-12-14; accepted at CAADRIA 2027 per comment (pre-camera-ready). Abstract-level review; no code URL listed and no independent reproduction identified."
---

## Overview

Floor plan similarity matters for architecture because finding relevant precedents can inform design, comparison and adaptation. Unlike text retrieval, architectural similarity is hard to define: plans may resemble one another in shape, spatial organization, function or other design qualities. This conceptual review looks at how recent floor plan retrieval methods represent, learn and evaluate those notions of similarity. It covers 15 studies published since 2021, groups them into four methodological families and argues that evaluation should move closer to human judgement.

## Why it's in the Arsenal

- It provides a compact map of a specialised visual retrieval field where geometric similarity and human architectural relevance can diverge.
- It shows how evaluation choices in retrieval research encode a definition of similarity, a problem that also appears in multimodal and visual document retrieval.
- It makes a methodological argument for ranking-based benchmarks grounded in human assessment rather than predefined geometric proxies.

## Core Contribution

The review examines 15 floor plan retrieval studies published since 2021 and distinguishes four methodological groups: structural distances, engineered similarity, reconstruction-based learning and metric learning. For each group it examines how similarity is represented and learned, and how retrieval quality is assessed. The authors find that although recent methods learn similarity functions from data, they are commonly supervised by predefined geometric measures rather than by architectural judgement. They therefore argue that future systems should be grounded more directly in human assessments of architectural similarity and evaluated through shared, ranking-based benchmarks.

## Key Results

This conceptual review reports no new experiments; its result is a synthesis of 15 studies. It classifies the literature into four groups: structural distances, engineered similarity, reconstruction-based learning and metric learning (2026). It finds that learned floor-plan similarity functions are typically supervised by predefined geometric measures instead of human architectural judgement (2026). It also reports that evaluation practices vary across studies and calls for shared, ranking-based benchmarks grounded in human similarity assessments (2026).

## Methodology

The authors review 15 studies from 2021 onward and group them by method for representing and learning floor plan similarity: structural distance measures, engineered similarity features, reconstruction-based learning and metric learning. For each group they examine the evaluation dataset, baseline comparisons and ranking metrics used to report results. From that comparison they identify a gap between geometric supervision and architectural judgement. The paper is a pre-camera-ready version accepted at CAADRIA 2027, with 10 pages and four figures; the abstract does not describe a formal systematic-search protocol.

## Practical Applicability

If you are building search or recommendation over architectural floor plans, do not assume that a geometric distance or reconstruction loss matches what architects consider a useful precedent. Use this review to pick a similarity representation, then collect pairwise human judgements and a shared ranking benchmark before optimising a model. Report ranking metrics such as recall and precision at multiple depths, and treat any learned similarity score as a hypothesis about architectural relevance that needs validation on your own practice.

## Limitations & Critiques

The review covers 15 studies in a narrow domain, and its abstract does not state a systematic search strategy or inclusion criteria. It is a conceptual review rather than a meta-analysis and reports no new dataset, metric or benchmark. The finding that learned models rely on geometric supervision may reflect the studies selected and the limited availability of human-judgement datasets. The paper is a pre-camera-ready version accepted at CAADRIA 2027, and no code or data artifact is linked on the arXiv record. No independent replication was identified by 2026-12-28, and conclusions may not transfer to general image or document retrieval.

## Reproductions & Follow-up Work

There is no experimental artifact to reproduce and no independent reproduction was identified by 2026-12-28. The most useful follow-up would publish a floor-plan retrieval benchmark with human similarity judgements and a fixed ranking protocol, then re-evaluate the four method groups on it. That would test whether metric learning still outperforms engineered geometric similarity once the target is architectural judgement rather than a proxy measure.

## Relation to the Arsenal

This review belongs with multimodal and visual retrieval surveys such as `chaurasia-2026-visual-document-retrieval-survey`, which also examines how visual similarity is represented and evaluated. It connects to the evaluation-methodology concern in `li-2026-rank-r1-reproducibility`: a ranking metric is only meaningful when the target judgement and test protocol are well defined. It is a narrow-domain reference for teams working on visual search, precedent retrieval or design-support tools.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.22387)
- [arXiv](https://arxiv.org/abs/2612.22387) — record and abstract checked 2026-12-28
