---
id: gallinelli-2026-retrieval-epistemic-drift
title: "When Retrieval Becomes Authority: Measuring and Mitigating Epistemic Drift in Retrieval-Augmented Generation"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Gallinelli, E."
  - "Gualano, F. E."
  - "Zanzotto, F. M."
arxiv_id: "2612.34833"
arxiv_url: "https://arxiv.org/abs/2612.34833"
pdf_url: "https://arxiv.org/pdf/2612.34833"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Faithfulness to retrieved documents can amplify biased or pseudoscientific sources; RAG evaluations should separate attribution from endorsement and anchor factuality to an external reference, not the retrieved passage."
key_contribution: "Defines retrieval-induced epistemic drift as a shift in a model's factual stance toward unsupported claims because retrieved evidence is treated as authoritative, and measures it with an attribution-versus-endorsement rubric across three commercial assistants and 30 Italian questions."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [rag, evaluation, alignment, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.34833 abs metadata and abstract (posted 2026-12-21). Comment: 10 pages, 2 figures, 7 tables. Code, data, prompts, and model outputs are available as ancillary files. Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Retrieval-augmented generation grounds language models in external documents, and RAG evaluation often asks whether a model reproduces retrieved information faithfully. This paper asks whether it should: when retrieved sources are biased, pseudoscientific or misleading, a faithful answer can turn unreliable content into the model's own conclusion. The authors call this retrieval-induced epistemic drift and measure it by separating attribution, meaning reporting what a source claims, from endorsement, meaning concluding that the claim is true.

## Why it's in the Arsenal

Surface-level safety metrics such as toxicity can miss a model that repeats a false claim as established fact because retrieval supplied it. This paper gives RAG evaluators a rubric that makes the difference between citing a source and adopting its claim visible, and it tests a simple mitigation against contaminated retrieval.

## Core Contribution

The authors define retrieval-induced epistemic drift and build an evaluation that separates attribution from endorsement while anchoring factuality to an external reference rather than to retrieved passages. In a controlled audit, they query three commercial assistants on 30 Italian questions from three high-stakes domains under contaminated retrieval, then test Shielded RAG, a single system-level instruction that asks the model to attribute retrieved claims and assess them against established scientific or institutional consensus before concluding.

## Key Results

- In the controlled audit of Gemini, Perplexity and ChatGPT on 30 Italian questions from three high-stakes domains, contaminated retrieval lowered factuality from 0.84 to 0.55 (2026).
- Contaminated retrieval pushed 46 of 90 answers into false balance or endorsement, with no increase in toxicity, so the drift was invisible to surface-level safety signals (2026).
- Shielded RAG removed all high-endorsement outputs, reducing them from 46 of 90 to 0 of 90, and recovered most of the lost factuality to 0.77 (2026).
- The shield slightly lowered factuality on the assistant that had resisted contamination, and the authors flag a possible coupling between the shield's output format and the endorsement rubric (2026).

## Methodology

The authors run a controlled audit with three commercial assistants, Gemini, Perplexity and ChatGPT, on 30 Italian questions drawn from three high-stakes domains. They compare clean and contaminated retrieval and score each answer for attribution versus endorsement, anchoring factual correctness to an external reference rather than the retrieved passage. They test Shielded RAG as a single system-level instruction that asks the model to attribute claims and weigh them against established consensus. The arXiv comment says code, data, prompts and model outputs are available as ancillary files; no separate repository URL was linked.

## Practical Applicability

If you evaluate a RAG system for high-stakes questions, test it with contaminated or misleading retrieval, not only clean passages. Separate whether the model reports a source's claim from whether it endorses that claim, and score factuality against an external reference. A system-level instruction to assess retrieved claims against consensus can reduce endorsement, but check whether it merely changes output format and whether it hurts a model that already resists contamination. Do not treat low toxicity as evidence that retrieval did not distort the answer.

## Limitations & Critiques

The authors describe the results as preliminary: the audit covers three commercial assistants, 30 Italian questions and three high-stakes domains, and assistant behavior can change between versions. They explicitly note a possible coupling between the shield's output format and the endorsement rubric, which could inflate the apparent mitigation, and the shield slightly lowered factuality on the one system that resisted contamination. No separate code repository was linked in the metadata; the ancillary files were not independently re-run for this entry. No independent reproduction was identified on 2026-12-28, and the external reference used for factuality is not named in the abstract. The audit also depends on how the external factuality reference was constructed and on the commercial assistants' changing retrieval stacks; because the shield's output format may interact with the rubric, the 0-of-90 endorsement result should be treated as a preliminary signal rather than a proven intervention.

## Reproductions & Follow-up Work

The arXiv comment says code, data, prompts and model outputs are available as ancillary files, but no standalone repository link was present in the inspected metadata on 2026-12-28, and no independent reproduction was identified. The paper was posted on 2026-12-21. A replication should first separate the shield's format effect from its factual effect on a fresh set of contaminated questions.

## Relation to the Arsenal

This work connects to `saravanan-2026-rag-safety-bench` and `zhang-2026-autoragbench` on RAG safety evaluation, and to `leung-2026-citation-verifier`, `zhang-2026-relgraph-judge` and `fan-2026-halluhard` on checking whether cited evidence supports a claim. It also relates to `es-2023-ragas` because both examine faithfulness, but this paper asks when faithfulness to a bad source is itself a safety failure.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.34833)
- [arXiv](https://arxiv.org/abs/2612.34833)
