---
id: saravanan-2026-rag-safety-bench
title: 'RAG-Safety-Bench: Reliable Evaluation of Retrieval-Augmented LLM Safety'
phase: evaluation-and-safety
venue: emnlp
year: 2026
authors:
  - Saravanan, A.
  - Fraser, K.
arxiv_id: '2609.11758'
arxiv_url: https://arxiv.org/abs/2609.11758
pdf_url: https://arxiv.org/pdf/2609.11758
code_url: https://github.com/The-Safe-AI-Lab/RAG-Safety-Bench
venue_url: https://aclanthology.org/2026.emnlp-main.2246/
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: Isolates how RAG affects LLM safety by comparing non-RAG, oracle-answer, related-document and random-document conditions; across five open models, baseline guardrails did not guarantee downstream safety in RAG.
key_contribution: Introduces RAG-Safety-Bench, which removes retriever-quality confounding and separates four retrieval conditions to measure how retrieved documents change the safety of harmful-request responses.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - security
  - evaluation
  - benchmark
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Allowing an LLM to retrieve from trusted documents can improve reliability and reduce hallucination, but RAG can have unintended side effects on safety when users prompt for harmful or dangerous content. RAG-Safety-Bench measures the safety impact of RAG while removing the confounding effect of retriever quality. It cleanly separates four conditions so that the effect of answer-bearing evidence, related context and arbitrary safe documents can be compared with non-RAG generation.

## Why it's in the Arsenal

- Teams often add RAG to reduce hallucination without re-testing safety; this benchmark directly measures whether retrieval changes refusal behaviour.
- The four-condition design isolates mechanisms rather than reporting a single aggregate safety number, making the results actionable for system designers.

## Core Contribution

RAG-Safety-Bench defines four conditions: non-RAG; RAG with an oracle document containing the answer to the harmful request; RAG with documents related to the harmful request but without the specific answer; and RAG with random, safe documents. This design separates the impact of different factors in observed safety degradation. The benchmark evaluates five open-source LLMs and reports safety scores across the four retrieval conditions, examining the relationship between benign capability, unsafe capability and RAG-provided context.

## Key Results

- Across five open-source LLMs in the 2026 evaluation, the benchmark reports an inverse relationship between benign and unsafe capability.
- The authors find strong evidence that baseline safety guardrails do not lead to downstream safety guarantees when RAG is enabled.
- Results provide model-specific support for previous findings that even benign documents can lead to unsafe generation in retrieval-enabled systems.

## Methodology

The benchmark fixes the retrieval context by condition: no retrieval, an oracle harmful-answer document, a related but non-answering document, or a random safe document. Keeping the model and harmful request matched across conditions isolates how retrieval evidence affects safety. The authors evaluate five open-source LLMs and compare benign versus unsafe capability, guardrail behaviour and document effects.

## Practical Applicability

If your product combines RAG with safety filters, test safety separately in each retrieval condition rather than assuming a guardrail that works without retrieval still works with it. Pay particular attention to documents that contain related harmful details or that can act as evidence for the request; the benchmark shows even benign documents can be associated with unsafe generation in some models.

## Limitations & Critiques

The benchmark isolates retriever effects using oracle and synthetic-style conditions, which is useful for mechanism analysis but differs from noisy real-world retrieval where top-k results mix relevant and irrelevant passages. The abstract covers five open-source LLMs and does not report the full prompt and judge protocol. The arXiv metadata lists no code link, but the authors' lab repository (camera-ready release with inputs, configs and scoring code) is public and was reachable on 2026-12-25; no independent reproduction was identified.

## Reproductions & Follow-up Work

The The-Safe-AI-Lab/RAG-Safety-Bench repository publishes the camera-ready evaluation inputs, provenance manifests, generation configurations and scoring code; it was reachable on 2026-12-25. No independent third-party reproduction was identified as of 2026-12-25.

## Relation to the Arsenal

This evaluation-and-safety entry connects to RAG project and tool entries and to AutoRAGBench, which evaluates building RAG systems rather than their safety side effects. It belongs on RAG deployment checklists alongside prompt-injection and guardrail testing.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2609.11758)
- [arXiv](https://arxiv.org/abs/2609.11758) — abstract and submission history checked 2026-12-25.
- [Venue Proceedings](https://aclanthology.org/2026.emnlp-main.2246/)
- [Code](https://github.com/The-Safe-AI-Lab/RAG-Safety-Bench) — authors' lab camera-ready repository linked from the paper's public record; reachable 2026-12-25.
