---
id: zhang-2026-relgraph-judge
title: "RelGraph-Judge: Verifying Inter-Claim Relations for Long-Form Factuality Evaluation"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Zhang, S."
  - "Zhao, Z."
  - "Li, B."
  - "Wong, K.-F."
arxiv_id: "2612.23642"
arxiv_url: "https://arxiv.org/abs/2612.23642"
pdf_url: "https://arxiv.org/pdf/2612.23642"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "RelGraph-Judge decomposes long-form answers into typed claim-and-relation graphs to flag relational hallucinations; it reaches 84.29% pairwise accuracy on RelPerturb and cuts search queries 27.90% with coverage-checked evidence reuse."
key_contribution: "Defines relational hallucination as an unsupported connection between individually supported facts and introduces a graph-based factuality evaluator with separate claim and relation verification plus coverage-checked evidence reuse."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - llm
  - reasoning
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2612.23642 abs/HTML. Independent: Grafy News coverage of the relational-hallucination method (https://grafy.ai/news/new-relgraph-judge-framework-targets-relational-hallucinations) and OpenAlex https://openalex.org/W7252496189 (0 citations). Abstract-level review; no hands-on run."
---

## Overview

RelGraph-Judge is a factuality evaluator for long-form LLM answers. Most factuality evaluators break an answer into atomic claims and verify each claim on its own; that catches false facts but misses an answer whose individual facts are supported while the connection between them is not. The paper defines that failure as a relational hallucination and represents a response as a typed graph of span-grounded claims and relations so that claims and expressed relations can be verified separately.

## Why it's in the Arsenal

- Long-form factuality evaluation often misses incorrect connections between true claims, such as a causal or temporal relation that the evidence does not support. RelGraph-Judge targets that class explicitly.
- It combines a richer claim representation with retrieval-cost control: a graph-guided scheduler and coverage checker reuse evidence across related units only when the evidence covers the target proposition.
- The paper reports gains on both quality and efficiency, including 84.29% pairwise accuracy on RelPerturb and a 27.90% reduction in search queries compared with independent retrieval.

## Core Contribution

The paper's central idea is to treat an answer as a typed graph of span-grounded claims and expressed relations, covering seven verifiable relation types such as causal, temporal and identity. Each relation is converted into a self-contained proposition, so the evaluator can verify claim propositions and relation propositions separately and distinguish a false fact from a false connection between facts. To control retrieval cost, a graph-guided scheduler prioritizes highly connected units and reuses evidence across related units only when a coverage checker decides the evidence is sufficient for the target proposition; otherwise it retrieves new evidence. The result is a factuality evaluator that exposes relational errors while trying to avoid retrieving independently for every unit. The paper evaluates it on four complementary factuality benchmarks and audits relation predictions on a human-annotated subset.

## Key Results

- RelGraph-Judge achieved a score MAE of 1.07 points against human F1@K' on FaStFact-Bench and 84.29% pairwise accuracy on RelPerturb.
- In the 2026 efficiency analysis, coverage-constrained evidence reuse cut search queries by 27.90% compared with retrieving independently for every unit, while the reported quality differences between reuse and independent retrieval were not statistically significant.
- The evaluation covers four factuality benchmarks under a matched backbone, includes a human-annotated audit of relation predictions on naturally generated responses, and uses a separate LongFact set for efficiency analysis.
- The evaluator distinguishes claim errors from relation errors by verifying a self-contained proposition for each relation rather than only checking each atomic claim.

## Methodology

Given a long-form answer, RelGraph-Judge extracts a typed graph whose nodes are span-grounded claims and whose edges are expressed relations. Relations span seven verifiable types, including causal, temporal and identity links. Each relation is verbalized into a proposition that can be checked on its own. The evaluator verifies claim and relation propositions against retrieved evidence separately. A graph-guided scheduler ranks units by connectivity and reuses evidence for related units only if a coverage checker finds the existing evidence sufficient; otherwise the system retrieves new evidence for that proposition. The authors evaluate under a matched backbone, audit relation predictions against human annotations, and measure retrieval efficiency on LongFact.

## Practical Applicability

If you build a factuality checker for long-form reports, product analyses or research summaries, add relation-level checks for causal, temporal and identity claims rather than only verifying each sentence in isolation. Represent claims with exact text spans so an error can be localized, and separate claim errors from relation errors in your evaluation reports. When retrieval cost matters, cache evidence across related claims but gate reuse on an explicit coverage check; do not assume that evidence supporting one claim also supports a causal link to another. Validate relation extraction and verbalization errors on a human-labeled sample before trusting aggregate factuality scores.

## Limitations & Critiques

The authors acknowledge that RelGraph-Judge relies on LLM-based graph extraction and relation verbalization, so extraction and coverage errors can affect downstream scores. Its relation inventory is fixed and its evaluation is English-focused, leaving out-of-schema, multilingual and cross-domain relations open for future work. As a reviewer note, the 1.07-point MAE is on a single benchmark against a particular human F1@K' protocol, and the reported quality difference from evidence reuse was not statistically significant, so the efficiency benefit is clearer than any quality benefit. The evaluator also requires a matched backbone for comparisons, which limits direct comparison with systems using a different model. No code repository was linked in the arXiv record checked on 2026-12-26, and no independent reproduction was identified on that date.

## Reproductions & Follow-up Work

No code repository was linked in the arXiv HTML checked on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-12-15.

## Relation to the Arsenal

RelGraph-Judge extends long-form factuality evaluation beyond claim-level checking. It relates to RAGAS and RAGTruth for groundedness, to TruthfulQA for factuality and falsehood, to `fan-2026-halluhard` for multi-turn citation-grounded hallucination, and to `leung-2026-citation-verifier` for source attribution. It also connects to retrieval-evaluation work because its coverage checker decides when evidence can be shared across claims, and to agentic factuality pipelines that need a fine-grained verifier.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.23642)
- [arXiv](https://arxiv.org/abs/2612.23642)
