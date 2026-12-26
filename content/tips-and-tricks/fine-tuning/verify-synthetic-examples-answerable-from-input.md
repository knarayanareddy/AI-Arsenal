---
id: verify-synthetic-examples-answerable-from-input
title: Verify Each Synthetic Example Is Answerable From Model-Visible Input
category: production-gotchas
tags:
  - fine-tuning
  - training
  - data
  - evaluation
difficulty: intermediate
impact: high
time_to_implement: 4 hours
phase: fine-tuning
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - synthetic-data
  - instruction-tuning
gotchas:
  - A plausible rationale is not evidence; check the answer against the authorized source and the task rule
  - Generated answers may rely on a previous conversation turn or privileged background text that the deployed model will not receive
  - Another paraphrase of an easy, common case can dilute the dataset without teaching a new decision
source_url: https://nodus-compute.ai/blog/audit-synthetic-fine-tuning-data/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A synthetic example can have a correct-looking answer that the deployed model has no way to produce. Nodus's November 2026 guide to auditing synthetic fine-tuning data proposes three acceptance tests: the target answer must be defensible from authorized evidence, it must be producible from the information the deployed model will receive, and it must teach a decision the dataset needs.

## Before / After

**Before:** A synthetic support example asks for a refund and answers with an amount that came from a database record absent from the prompt. The model learns to invent amounts that look plausible from the question alone.

**After:** The task prompt includes the order record the deployed model would see, and the target answer follows from that record and the policy. If the needed record is absent, the example is rewritten to include it or rejected.

## Implementation

For each accepted synthetic row, try to answer it using only the prompt and context the deployed model will receive. Check dates, quantities, qualifications, and exceptions against the authorized source. Check whether a similar example is already common in the trusted dataset; prefer examples that teach a new edge case. Record the source and reviewer for each accepted row. Use a second reviewer for high-stakes domains.

## Gotchas

- A plausible explanation can hide a wrong fact; verify against the source directly.
- Multi-turn examples need the full context that the deployed model will have at that turn.
- A large synthetic set can be mostly redundant; count coverage of new decisions, not only row count.

## When NOT to Apply

- Pre-training corpora where the goal is to store facts in model weights are a different problem; this check targets supervised examples with an input context.
- The deployed model receives the full source corpus at inference, so an answer is answerable from that context; still verify the source.

## Verification

Sample 20 accepted synthetic rows and have a reviewer answer each from the model-visible input alone. Flag any row that needs extra context or has an unsupported fact. Test the trained model on held-out real examples that require the same decisions.
Source: https://nodus-compute.ai/blog/audit-synthetic-fine-tuning-data/
