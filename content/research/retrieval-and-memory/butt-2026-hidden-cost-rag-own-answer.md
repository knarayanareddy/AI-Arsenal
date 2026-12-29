---
id: "butt-2026-hidden-cost-rag-own-answer"
title: "The Hidden Cost of Telling a Retrieval-Augmented Model Its Own Answer"
phase: "retrieval-and-memory"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Butt, T. A."
  - "Iqbal, M."
arxiv_id: "2612.39682"
arxiv_url: "https://arxiv.org/abs/2612.39682"
pdf_url: "https://arxiv.org/pdf/2612.39682"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "Closed-book answer prompting rescues RAG from poisoned passages on questions a model knows, but lowers clean-passage accuracy on unknown questions; evaluate the two groups separately."
key_contribution: "Separates closed-book answer defence effects on known versus unknown questions across ten open-weight models, showing large gains under poisoned passages and up to 0.16 accuracy loss on correct passages for unknown questions."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - retrieval
  - security
  - evaluation
  - new-arrival
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.39682 abs page (HTTP 200); posted 2026-12-23. Abstract-level review; no code listed and no independent reproduction identified. Reported deltas are author results; no hands-on run."
---

## Overview

A retrieval-augmented model can be steered to a wrong answer by poisoned documents. One minimal defence puts the model's own closed-book answer into the prompt alongside retrieved passages, so the model can resist a passage that contradicts what it already knows. This paper shows the defence is not free: it helps on questions the model knows, but on questions the model does not know, its own wrong answer can pull it away from correct retrieved evidence. The authors argue that averaging over all questions hides that split.

## Why it's in the Arsenal

- It evaluates a popular prompt-level defence against poisoned retrieval by splitting known and unknown questions, which is the comparison most defence reports omit.
- It quantifies both the benefit and the harm across ten open-weight models from 1B to 70B parameters rather than relying on one model family.
- It turns the break-even question into something measurable on the deployed model instead of a fixed rule about when to show a closed-book answer.

## Core Contribution

The paper isolates the two-sided effect of prompting a retrieval-augmented model with its own closed-book answer. Questions are labelled known or unknown from three closed-book samples, and a minimal version of the defence is tested on ten open-weight models from 1B to 70B parameters. Under the all-poisoned condition the prompt rescues known questions; under the all-correct condition it depresses accuracy on unknown questions. The authors also compare stating the answer with a label that names its source, and measure the corruption rate at which the defence breaks even so that a practitioner can estimate whether it pays for a given model and corpus.

## Key Results

- With every retrieved passage poisoned, stating the closed-book answer raises known-question accuracy by up to 0.43 on nine of the ten models (2026).
- With every passage correct, the same prompt lowers unknown-question accuracy by up to 0.16 on seven models; the loss remains significant on four of them after a Bonferroni correction (2026).
- Averaged over all questions, the loss appears as only 0.02 to 0.11 on those seven models, which is why the authors recommend reporting known and unknown accuracy separately (2026).
- On the two models where the stated answer and the source label were both varied, the stated answer carried both the gain and the loss more strongly than the label (2026).
- A corruption-rate break-even measure computed on one question set predicted whether the defence pays on another in 161 of 177 cases, versus 149 for a fixed threshold; taken from a different model, it did no better than the threshold (2026).

## Methodology

The evaluation uses three closed-book samples to classify each question as known or unknown. It then compares accuracy under all-poisoned and all-correct passage conditions across ten open-weight models spanning 1B to 70B parameters. A minimal defence states the model's closed-book answer in the prompt, while a comparison condition supplies only a source label. The paper applies a Bonferroni correction to the unknown-question loss and measures the passage-corruption rate at which the defence breaks even. A transfer test checks whether that rate, measured on one question set or another model, predicts the outcome on a second question set.

## Practical Applicability

If you are building a RAG system that uses a closed-book self-answer as a prompt defence, report accuracy on known and unknown questions separately and calibrate the corruption break-even rate on the exact model you deploy. Do not enable the defence by default based on an average over all questions: the paper shows the average can look small while the clean-passage loss on unknown questions is significant. Pair the prompt with a source-aware fallback, and test at your expected poisoning rate rather than only at the all-poisoned extreme.

## Limitations & Critiques

The abstract reports no named QA datasets, no per-model tables and no latency or token-cost measurements; those details would be needed before adopting the break-even rule. The study tests one minimal defence form and ten open-weight models, not hosted frontier models or agentic pipelines that summarise and rewrite passages before answering. The transfer test covers two models and 177 cases, which is useful but narrow, and a corruption rate estimated from one model did not help on another. No code repository is linked on the arXiv record, no independent reproduction was identified as of 2026-12-28, and this review checked the abstract rather than the full 20-page paper.

## Reproductions & Follow-up Work

The arXiv record has no code link and no third-party replication was found by 2026-12-28. A useful replication would release the question-classification prompts, the poisoned and clean corpus construction, and the 177-case transfer split. Follow-up work should also test the defence on hosted models, combine it with consistency checks or citation-verification prompts, and measure the cost of abstaining when the model's answered confidence is low.

## Relation to the Arsenal

This paper fits alongside `noh-2026-graphrag-dual-index` and `switzer-2026-llm-wiki-vs-raw-documents` as work on how RAG pipelines turn retrieved material into answers. It also connects to `li-2026-rank-r1-reproducibility`, which shows how small benchmark choices change retrieval conclusions. Teams using RAG security tips should read this before adding a closed-book answer to a prompt as a universal anti-poisoning defence.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39682)
- [arXiv](https://arxiv.org/abs/2612.39682) — record and abstract checked 2026-12-28
