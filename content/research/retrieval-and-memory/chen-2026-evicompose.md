---
id: "chen-2026-evicompose"
title: "EviCompose: Budget-Constrained Evidence Composition for Weak-Signal Risk Discovery over Long-Span, Cross-Session Histories"
phase: "retrieval-and-memory"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Chen, X."
  - "Zhou, Z."
  - "Zhang, W."
  - "Chen, J."
  - "et al."
arxiv_id: "2612.38643"
arxiv_url: "https://arxiv.org/abs/2612.38643"
pdf_url: "https://arxiv.org/pdf/2612.38643"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "EviCompose treats long-span, cross-session risk discovery as budget-constrained evidence composition: learnable evidence queries aggregate sparse segments into latent components, giving the highest AUPRC with the least tokens in a 23,697-requester dataset."
key_contribution: "Formulates long-horizon evidence gathering as budget-constrained selection of evidence anchors and local context, and proposes EviCompose, an informativeness-aware learner that aggregates related segments across sessions into latent evidence components."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - retrieval
  - rag
  - memory
  - evaluation
  - new-arrival
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.38643 abs page (HTTP 200); posted 2026-12-23. Abstract-level review; no code URL listed and no independent reproduction identified. Dataset is a real-world public-service corpus with 23,697 requesters; results author-reported."
---

## Overview

Public-service platforms receive long histories of interactions in which evidence of risk is extremely faint and scattered across sessions. Keeping all relevant segments overflows the token budget, yet keeping too little context makes a weak signal impossible to interpret. EviCompose formulates this as budget-constrained evidence composition: decide which segments to keep as evidence anchors and how much surrounding context each needs. The framework uses learnable evidence queries to aggregate related segments across a long-span history into latent evidence components, and evaluates AUPRC and token usage on a real-world dataset of 23,697 requesters.

## Why it's in the Arsenal

- It addresses weak-signal discovery across very long histories rather than single-session question answering, where top-k retrieval is a poor fit.
- It treats the evidence budget as an explicit optimization target and reports token usage beside AUPRC, which matters for public-service teams without large model budgets.
- It names the sparsity of the problem directly: only 0.27% of 745,488 source segments in the dataset were confirmed risk evidence.

## Core Contribution

The paper defines long-span, cross-session context construction as a budget-constrained evidence composition problem with two coupled decisions: which segments become evidence anchors and how much local context to preserve around each. It proposes EviCompose, an informativeness-aware framework that uses learnable evidence queries to aggregate related segments from a long history into latent evidence components. This lets distant, individually benign cues be represented together under a token budget. The framework is evaluated against state-of-the-art selection and compression methods on a real-world risk-discovery dataset.

## Key Results

- The real-world public-service dataset contains 23,697 requesters and 745,488 source segments, of which only 0.27% are confirmed risk evidence (2026).
- EviCompose achieved the highest AUPRC among the compared selection and compression approaches while using the least token usage (2026).
- The authors report that the method handles long-span, cross-session histories where a requester may return only after months, and where risk appears only when cues from distant sessions are read with their local context (2026).
- The evaluation compares EviCompose with existing evidence-selection and compression baselines on this dataset; the abstract does not give absolute AUPRC values (2026).

## Methodology

EviCompose treats context construction as two coupled choices: selecting evidence anchors from a long history and allocating local context around each anchor. Learnable evidence queries aggregate related segments across sessions into latent evidence components, rather than scoring each chunk independently. The method is evaluated on a real-world public-service dataset of 23,697 requesters and 745,488 source segments, with AUPRC and token usage compared against state-of-the-art selection and compression approaches. The abstract does not specify the underlying encoder, model size or training objective beyond learnable evidence queries.

## Practical Applicability

If you are screening long histories for rare, cross-session risks under a tight context budget, do not rely on top-k chunk retrieval alone. Separate evidence-anchor selection from local-context allocation, and test a learned aggregation layer that can combine cues from distant sessions into a compact component. Report AUPRC and token cost together, choose the operating point against false-positive review capacity, and keep human review for confirmed outcomes because the positive rate in this dataset was 0.27%.

## Limitations & Critiques

The evaluation uses one real-world public-service dataset from a single organization, so the 0.27% positive rate and session structure may not transfer to other risk domains. The abstract reports that EviCompose has the highest AUPRC with the least token usage but omits the actual AUPRC values, confidence intervals, baseline names and ablation results. The framework depends on learnable evidence queries, yet the abstract does not state how much labelled risk data or compute is required to train them. No code or dataset release is listed on the arXiv record, no independent reproduction was identified by 2026-12-28, and latency and privacy safeguards were not assessed in this review.

## Reproductions & Follow-up Work

The arXiv page lists no code or data release, and no independent replication was found by 2026-12-28. A follow-up should publish a de-identified benchmark or synthetic generator, report AUPRC at several recall levels and token budgets, and compare EviCompose with simple sparse-attention or RAG baselines. It should also report false-positive review cost and measure how performance changes when sessions span years rather than months.

## Relation to the Arsenal

EviCompose connects to `chen-2026-handymem`, which also treats memory construction as a cost-sensitive retrieval problem, and to `sun-2026-adamem`, which learns which memories to place in a limited prompt. It is also relevant to `vinodh-2026-e-longrag`, where post-retrieval filtering cuts prompt length while preserving evidence. Together these papers show that deciding what reaches the model is becoming as important as how memories are stored.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.38643)
- [arXiv](https://arxiv.org/abs/2612.38643) — record and abstract checked 2026-12-28
