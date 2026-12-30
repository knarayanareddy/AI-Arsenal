---
id: "koneru-2026-token-budget-memory"
title: "What Matters Under a Token Budget? An Empirical Study of Conversational Memory Retrieval"
phase: "retrieval-and-memory"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Koneru, K."
  - "Kumar, S."
  - "Radhakrishnan, R."
arxiv_id: "2612.40094"
arxiv_url: "https://arxiv.org/abs/2612.40094"
pdf_url: "https://arxiv.org/pdf/2612.40094"
code_url: null
venue_url: null
practical_applicability: "high"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "At a 512-token memory budget, cross-encoder reranking of a hybrid top-50 pool beat full hybrid ranking by 22.6 points on LongMemEval and 11.0 on LoCoMo; zero-shot reranking matched fine-tuned reranking."
key_contribution: "Separates candidate availability, delivered evidence, realized token use, and answer accuracy in conversational memory retrieval, showing that reranking a bounded hybrid pool and sizing the pool to the budget matter more than fine-tuning in its tests."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "memory", "retrieval", "evaluation", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40094 abs page (HTTP 200) and arXiv API; posted 2026-12-24. Accepted at FrontierIR 2027 Workshop (AAAI 2027); Accenture Research preprint. No code URL. Abstract-level review; no reproduction attempted."
---

## Overview

This paper studies how to select conversational memory under a fixed history-content budget of 512 to 8192 tokens. It evaluates candidate availability, reranking, and memory representation on LongMemEval and LoCoMo. The central observation is that these are separate variables: having the right evidence in a large candidate pool does not mean it is delivered within the token budget, and spending the full budget does not mean the answer improves. The authors report prespecified experiments at 512 tokens, a post hoc pool-size check at 2048 tokens on LoCoMo, and an exploratory extension at 4096 and 8192 tokens.

## Why it's in the Arsenal

- It gives concrete, budget-aware guidance for conversational memory retrieval rather than only comparing embedding models or memory backends.
- It separates evidence coverage from delivered token use and final answer accuracy, which helps teams diagnose whether failures come from candidate generation, reranking, or packing.
- The finding that zero-shot reranking was not beaten by supervised fine-tuning in its tests is directly useful for teams deciding whether to invest in a trained reranker.

## Core Contribution

The paper contributes an empirical decomposition of the conversational-memory retrieval stack and a set of prespecified comparisons. It examines candidate availability (how large the pool is), reranking (cross-encoder versus other selectors), delivered evidence (what fits the token budget), and downstream answer accuracy. At 512 tokens, it compares reranking a hybrid top-50 pool with selecting directly from the full hybrid ranking. It also measures budget utilization on LoCoMo at 2048 tokens and tests whether expanding the pool to top-100 fixes underfilling. A post-review exploratory extension compares hybrid selection, zero-shot reranking, and fine-tuned reranking within shared pools at larger budgets.

## Key Results

At 512 tokens, cross-encoder reranking of a hybrid top-50 candidate pool improves answer accuracy over selection from the full hybrid ranking by 22.6 percentage points on LongMemEval (n=84) and 11.0 points on LoCoMo (n=200), with no established additional advantage from supervised fine-tuning over zero-shot reranking. On LoCoMo at 2048 tokens, the top-50 pool underfills the budget; post hoc expansion to top-100 improves accuracy from 60.0% to 66.0% and budget utilization from 76.7% to 99.8%. In the exploratory extension, zero-shot reranking improves annotated-evidence coverage in all four dataset-budget conditions and has positive answer-accuracy contrasts with intervals excluding zero in two; the fine-tuned system shows no observed accuracy advantage in any of the four conditions.

## Methodology

The study uses LongMemEval and LoCoMo with answer accuracy as the downstream metric, plus annotated-evidence coverage and realized token utilization in parts of the analysis. At 512 tokens it compares cross-encoder reranking of a hybrid top-50 pool against selecting from the full hybrid ranking, and checks whether supervised fine-tuning of the reranker adds value beyond zero-shot reranking. At 2048 tokens on LoCoMo it tests whether top-50 underfills and whether top-100 closes the gap. The 4096- and 8192-token comparisons are labeled post-review exploratory, with shared candidate pools and confidence intervals for accuracy contrasts. The abstract does not name the embedding model, reranker, or reader LLM.

## Practical Applicability

If you are building conversational memory, this paper suggests three practical checks. First, size the candidate pool to the token budget: a top-50 pool can underfill a 2048-token budget and leave accuracy on the table. Second, rerank a bounded hybrid pool with a cross-encoder before packing results; selecting directly from a full hybrid ranking lost 22.6 points on LongMemEval and 11.0 on LoCoMo at 512 tokens in this study. Third, do not assume a fine-tuned reranker will beat a zero-shot cross-encoder; run that comparison on your data. Track candidate recall, delivered evidence, token utilization, and answer accuracy separately.

## Limitations & Critiques

The prespecified 512-token results have small samples (n=84 on LongMemEval and n=200 on LoCoMo), and the larger-budget comparisons are explicitly exploratory, with positive accuracy contrasts excluding zero in only two of four conditions. This makes the zero-shot versus fine-tuned conclusion a null result in these tests, not proof that fine-tuning never helps. The abstract does not name the embedding model, cross-encoder, reader model, or prompt, all of which can change the size of the reranking gain. The paper studies two conversational-memory datasets and one type of hybrid retrieval; results may differ for long-document or tool-augmented memory. It reports no code or artifact URL, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No code or data release is linked for the LongMemEval and LoCoMo retrieval experiments. As of 2026-12-28, no third party had published a reproduction of these accuracy comparisons.

## Relation to the Arsenal

This paper sits beside conversational-memory and RAG evaluation work in the catalog. It complements SkillWeave and Lambda Meta Genesis, which learn or organize memory, by focusing on retrieval under a fixed token budget. It is also relevant to retrieval evaluation tips and to memory backends such as Mem0, which the paper compares in its exploratory analysis.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40094)
- [arXiv](https://arxiv.org/abs/2612.40094) — record and abstract checked 2026-12-28
