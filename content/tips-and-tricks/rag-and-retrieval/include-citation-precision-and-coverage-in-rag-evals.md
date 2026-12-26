---
id: include-citation-precision-and-coverage-in-rag-evals
title: Report Citation Precision and Coverage in RAG Evals
category: debugging-llm-apps
tags:
  - rag
  - evaluation
  - retrieval
  - llm
difficulty: intermediate
impact: high
time_to_implement: 4 hours
phase: rag-and-retrieval
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - rag-evals
  - grounded-answers
gotchas:
  - A citation can point to the right document but the wrong passage, so check support at the passage level
  - An answer with many citations can look well supported while one claim lacks support; score coverage per claim
  - Splitting an answer into claims is itself error-prone; review the splitter on a sample before trusting counts
source_url: https://builder.aws.com/content/3NKuQoD6Ur4v3PrtU6O8wMrlY5S/beyond-retrieval-evaluating-and-improving-rag-answer-quality-with-amazon-bedrock
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A grounded answer should cite evidence that actually supports it and cite enough evidence for its claims. AWS Builder's December 2026 guide to evaluating RAG answer quality lists citation precision and citation coverage next to correctness, faithfulness, and abstention. Citation precision asks whether cited passages support the claims attached to them; citation coverage asks whether the answer's claims are adequately supported by citations.

## Before / After

**Before:** The eval checks answer correctness and a faithfulness score against all retrieved context. An answer inserts an unsupported recommendation with a plausible link to the right policy document and passes because some context supports other sentences.

**After:** The evaluator splits the answer into claims, maps each claim to its cited passage or passages, and reports precision and coverage. The unsupported recommendation lowers citation precision, and a claim with no citation lowers coverage.

## Implementation

Ask the model to return claims or sentence-level citation markers. For each claim, check whether the cited passage entails it using code for exact quotes and a calibrated judge for paraphrase. Compute precision as supported citations divided by all citations, and coverage as supported claims divided by all factual claims. Add abstention cases where the answer should say evidence is missing. Review twenty samples by hand to calibrate the judge.

## Gotchas

- A correct document with the wrong section is still a citation error; evaluate at passage granularity.
- Over-citing every sentence hides weak support; precision catches that.
- A judge can accept a plausible but unsupported claim; compare with human labels.

## When NOT to Apply

- The product does not show citations; start with faithfulness against retrieved context and add citations before this metric.
- Answers are purely creative with no factual claims to cite.

## Verification

Inject an answer with one unsupported claim attached to a real citation and confirm precision drops. Remove a citation from a supported claim and confirm coverage drops. Compare judge results with human labels on a sample.
Source: https://builder.aws.com/content/3NKuQoD6Ur4v3PrtU6O8wMrlY5S/beyond-retrieval-evaluating-and-improving-rag-answer-quality-with-amazon-bedrock
