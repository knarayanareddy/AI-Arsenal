---
id: fan-2026-halluhard
title: "HalluHard: A Hard Multi-Turn Hallucination Benchmark"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Fan, D."
  - "Delsad, S."
  - "Flammarion, N."
  - "Andriushchenko, M."
arxiv_id: "2602.01031"
arxiv_url: "https://arxiv.org/abs/2602.01031"
pdf_url: "https://arxiv.org/pdf/2602.01031"
code_url: "https://github.com/epfml/halluhard"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "HalluHard tests multi-turn hallucination with 950 seed questions in law, research, medicine and coding; even the strongest web-search configuration, Opus-4.5, still hallucinates on about 30% of claims."
key_contribution: "A multi-turn open-ended hallucination benchmark with citation-based groundedness and an evidence-retrieving judge pipeline that checks whether cited sources support each factual assertion, plus evidence that hallucinations accumulate across turns."
superseded_by: null
builds_on: []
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
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2602.01031 (abstract, conclusion) and the HalluHard repository (HTTP 200) on 2026-12-26. Abstract and HTML checked; no hands-on run. Independent: OpenAlex record https://openalex.org/W7127292177 lists 26 citations; title matched."
---

## Overview

HalluHard is a multi-turn hallucination benchmark with 950 seed questions across four high-stakes domains: legal cases, research questions, medical guidelines and coding. It requires inline citations for factual assertions and uses a judge pipeline that retrieves evidence over the web, including full-text sources and PDFs, to check whether the cited material supports the generated content. The benchmark is designed for open-ended dialogue, where early errors can cascade over turns.

## Why it's in the Arsenal

- Multi-turn dialogue worsens hallucination as context grows and early errors propagate. HalluHard measures groundedness across a conversation rather than on isolated one-shot questions.
- It does not stop at citation format: the judging pipeline fetches and parses cited sources to check whether the cited material actually supports the factual assertion.
- It reports that even the strongest configuration, Opus-4.5 with web search, still hallucinates on about 30% of claims in these high-stakes domains, giving evaluation teams a demanding benchmark rather than a saturated one.

## Core Contribution

The paper contributes a hard multi-turn hallucination benchmark and an automated judging pipeline for open-ended answers. The benchmark has 950 seed questions spanning legal, research, medical and coding domains. Groundedness is operationalized by requiring inline citations for factual assertions. To judge those citations reliably, the authors build a pipeline that extracts claims, plans evidence retrieval, uses web search, fetches and filters sources, parses full-text documents including PDFs, and produces structured reference-grounding and content-grounding verdicts with a fallback for difficult cases. The benchmark and judge are then used to evaluate a diverse set of frontier proprietary and open-weight models, yielding evidence about how model capacity, turn position, reasoning and knowledge type relate to hallucination.

## Key Results

- HalluHard contains 950 seed questions spanning four high-stakes domains: legal cases, research questions, medical guidelines and coding.
- In the 2026 evaluation, hallucinations remained substantial across frontier proprietary and open-weight models even with web search; the strongest configuration, Opus-4.5 with web search, still hallucinated on approximately 30% of claims.
- Content-grounding errors persisted at high rates, and hallucination behavior varied with model capacity, turn position, effective reasoning and the type of knowledge required.
- The conclusion reports that more capable models tend to hallucinate less, that hallucination can increase across turns due to error propagation, and that effective thinking reduces hallucinations but additional reasoning effort does not necessarily yield further gains.

## Methodology

Each item starts from a seed question in one of four domains and runs as a multi-turn interaction. Models are asked to support factual assertions with inline citations. The judging pipeline extracts claims, plans evidence retrieval, searches the web, fetches and filters candidate sources, parses full-text content including PDFs, and judges whether the cited material supports the generated assertion. It produces separate reference-grounding and content-grounding verdicts and has a fallback for hard cases. The authors evaluate a diverse set of frontier and open-weight models, some with web search, and analyze hallucination by model capacity, turn position, reasoning mode and knowledge type. The code is released in the HalluHard repository.

## Practical Applicability

If you deploy a high-stakes assistant in law, medicine, research or coding, do not treat inline citations as proof of groundedness. Check whether the cited source actually supports the claim, ideally with an evidence-retrieving verifier, and evaluate multi-turn conversations because hallucination can grow as context accumulates. Do not assume more reasoning effort always reduces fabrication: effective thinking helped in this study, but extra effort beyond that did not necessarily improve factuality. For niche-fact questions, prefer retrieval and explicit uncertainty over confident recall, and test the strongest web-search configuration on your own domain before relying on it.

## Limitations & Critiques

The benchmark covers four high-stakes domains with 950 seed questions, so its hallucination rates are specific to those domains and question set. The judging pipeline depends on web search and source parsing; retrieval failures or inaccessible full text can create judge errors that are separate from model hallucination. The conclusion reports that niche facts remain intrinsically difficult because new niche facts continually emerge, while detailed citation-heavy claims are more tractable with stronger verification. As a reviewer note, an approximately 30% hallucination rate for the strongest configuration is a 2026 snapshot and will change as models and web-search tools are updated. The judging pipeline also needs live web access, so offline evaluation or closed corpora require a different evidence-retrieval setup. No independent reproduction was identified as of 2026-12-26; the linked code repository returned HTTP 200.

## Reproductions & Follow-up Work

The official code is at [epfml/halluhard](https://github.com/epfml/halluhard) and returned HTTP 200 on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-02-01.

## Relation to the Arsenal

HalluHard extends factuality evaluation into multi-turn dialogue with citation grounding. It relates to TruthfulQA and RAGAS for factuality and groundedness, to `zhang-2026-relgraph-judge` for claim and relation verification, and to `leung-2026-citation-verifier` for source attribution. It is also relevant to RAGTruth and to any RAG or research-agent evaluation that requires evidence-backed answers rather than citation-shaped text.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2602.01031)
- [arXiv](https://arxiv.org/abs/2602.01031)
- [Official Code](https://github.com/epfml/halluhard)
