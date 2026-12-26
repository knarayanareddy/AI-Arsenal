---
id: bi-2026-parameters-vs-context
title: 'Parameters vs. Context: Fine-Grained Control of Knowledge Reliance in Language Models'
phase: retrieval-and-memory
venue: iclr
year: 2026
authors:
  - 'Bi, B.'
  - 'Liu, S.'
  - 'Wang, Y.'
  - 'Xu, Y.'
  - 'et al.'
arxiv_id: '2503.15888'
arxiv_url: https://arxiv.org/abs/2503.15888
pdf_url: https://arxiv.org/pdf/2503.15888
code_url: https://github.com/byronBBL/CK-PLUG
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'CK-PLUG uses entropy shifts after context insertion to detect knowledge conflicts and one tuning parameter to control whether a model relies on parametric memory or retrieved context.'
key_contribution: 'Defines a Confidence Gain metric from token-probability entropy shifts and uses it to adjust negative-gain tokens in a plug-and-play decoder-time method, giving fine-grained control over parametric versus contextual knowledge without retraining.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - llm
  - retrieval
  - evaluation
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2503.15888 abs/HTML, ICLR 2026 record, code https://github.com/byronBBL/CK-PLUG. Independent: OpenAlex https://openalex.org/W4415287470 (73 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

When retrieved context disagrees with what an LLM already knows, the model has to choose between its parameters and the passage. Existing RAG systems rarely control that choice. CK-PLUG measures how inserting context shifts token-level probability distributions, using an entropy-based Confidence Gain to flag conflicts, then adjusts the probabilities of tokens with negative gain through a single inference-time parameter. The paper reports a wide controllable range of memory-recall behaviour and gains on general RAG tasks.

## Why it's in the Arsenal

- It turns a vague instruction like "trust the context" into a measurable, per-token intervention that can be tuned at inference time without retraining.
- The confidence-gain signal exposes when retrieved context is hurting the model, useful for debugging RAG failures caused by stale or wrong evidence.
- It works as a plug-in on the decoding path, so teams can test reliance control before investing in fine-tuning or prompting changes.

## Core Contribution

The paper contributes a knowledge-consistency metric and a decoding control. Confidence Gain compares token probability distributions with and without the retrieved context; negative gain identifies positions where the context conflicts with the model's internal knowledge. CK-PLUG then rescales or adjusts the probability distribution at those tokens using a single parameter, giving a continuous knob between preferring parameters and preferring context. The authors also show an adaptive setting based on confidence in internal versus external knowledge.

## Key Results

- CK-PLUG defines Confidence Gain as an entropy shift in token probability distributions after context insertion, using it to detect conflicts between parametric knowledge and retrieved context (2026).
- On Llama3-8B in counterfactual RAG scenarios, the method can adjust memory recall of the RAG response across a wide range of 9.9% to 71.9%, compared with a 42.1% baseline, as reported in the paper (2026).
- The paper reports that CK-PLUG preserves generation fluency and knowledge accuracy while adaptive control based on confidence in both knowledge sources yields consistent gains across general RAG tasks (2026).

## Methodology

For each generation step, the method compares the next-token distribution with context present against a reference distribution without that context, computing Confidence Gain from the resulting entropy shift. Tokens with negative gain — where the context pulls probability mass away from the model's preferred answer — are adjusted using a single tuning coefficient. Varying that coefficient moves the model along the parametric-versus-contextual reliance spectrum. The adaptive variant estimates confidence in internal and external knowledge and selects the trade-off per request or token; experiments evaluate counterfactual RAG and general RAG tasks on Llama3-8B.

## Practical Applicability

Use CK-PLUG as a controllable fallback when your RAG system shows stale-memory or hallucinated-context conflicts: measure confidence gain on a validation set and choose a reliance setting per use case. For high-stakes freshness, lean toward context when it conflicts with parameters; for cases where retrieval is noisy, lean back toward the model. Because the method needs token probability distributions, check whether your provider exposes logprobs or logits before planning a hosted deployment; otherwise apply it only to self-hosted or open-weight models.

## Limitations & Critiques

The wide memory-recall range on Llama3-8B is a controllability result, not evidence that higher memory recall is always desirable; choosing the operating point remains a task decision. The abstract does not report general RAG gains as numbers, nor does it cover larger models, multilingual settings or long contexts in detail. Entropy shifts require reliable token probability access, and the single tuning parameter still needs per-use-case calibration. No independent reproduction was identified as of 2026-12-26; the repository was reachable but not run, and the ICLR 2026 venue comes from OpenAlex.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page links the CK-PLUG repository, which resolved on 2026-12-26; implementation and evaluations were not exercised for this entry. Follow-up work may compare logit-based conflict control with prompting or fine-tuning; no such results are claimed here.

## Relation to the Arsenal

CK-PLUG connects RAG reliability to hallucination and faithfulness work, and to inference-time decoding controls. Use it beside CRAG and RAGTruth-style evaluation entries when diagnosing whether a failure comes from retrieval quality, conflicting parameters or the generator ignoring evidence.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2503.15888)
- [arXiv](https://arxiv.org/abs/2503.15888)
- [Official Code](https://github.com/byronBBL/CK-PLUG)
