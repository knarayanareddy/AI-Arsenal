---
id: ivanova-2026-hidden-positives
title: 'Hidden Positives: Why Code Retrieval Benchmarks Underestimate Model Quality'
phase: retrieval-and-memory
venue: neurips
year: 2026
authors:
  - Ivanova, M.
  - Kadulin, V.
  - Babaev, D.
arxiv_id: '2612.33656'
arxiv_url: https://arxiv.org/abs/2612.33656
pdf_url: https://arxiv.org/pdf/2612.33656
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: A six-benchmark audit of 11,861 query-code pairs finds 58.9-92.6% of candidates judged relevant are missing from original positive labels; under a unified LLM-judged protocol, a fine-tuned 7B model beats the strongest baseline by 4.6 points.
key_contribution: Exposes false negatives in code-retrieval benchmarks and introduces a unified LLM-judged evaluation protocol plus MegaCode, a 193M-pair semantically curated dataset for training code-search embeddings.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - retrieval
  - embeddings
  - code-gen
  - evaluation
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Text-code embeddings support code search, completion and other code-intelligence systems, but Hidden Positives argues that progress is limited by a benchmark problem: code retrieval benchmarks routinely mark valid alternative implementations as negatives. In an audit of six benchmarks and 11,861 sampled query-code pairs, the authors find that many candidates considered relevant by GPT-5.4 are absent from the original positive labels. That inconsistency makes cross-model comparisons unstable and depresses measured performance.

## Why it's in the Arsenal

- If you evaluate or train code-search embeddings, this is a direct warning that benchmark negatives can be false, which distorts both model rankings and training data.
- The paper offers a concrete fix on both sides: a unified LLM-judged evaluation protocol and a large curated training dataset.

## Core Contribution

The paper's evaluation contribution is a unified protocol in which a single LLM judge re-annotates the top-10 retrieved candidates for every model under a fixed prompt, replacing heterogeneous annotation protocols with one semantic standard. For training, the authors use a smaller LLM-supervised reranker to construct MegaCode, a dataset of 193M positive (text, code) pairs, roughly an order of magnitude larger than prior curated corpora, and train embedding models at four scales (0.5B-7B) with contrastive learning.

## Key Results

- In the six-benchmark audit of 11,861 sampled query-code pairs, between 58.9% and 92.6% of candidates marked relevant by GPT-5.4 were absent from the original positive labels.
- Under the unified LLM-judged protocol, the fine-tuned 0.5B model achieved a higher average MRR@10 than evaluated prior open code-retrieval embeddings with up to 8B parameters.
- The fine-tuned 7B model outperformed the strongest baseline by 4.6 points, and MegaCode provides 193M positive text-code pairs for training.

## Methodology

The authors audit six code-retrieval benchmarks by sampling query-code pairs and asking GPT-5.4 to judge candidates absent from the original labels. They adopt a single LLM judge to re-annotate top-10 candidates for every model under a fixed prompt. Using a smaller LLM-supervised reranker, they build MegaCode and train contrastive embedding models at 0.5B-7B scales, then evaluate under the unified protocol.

## Practical Applicability

If you build code-search embeddings, re-judge a sample of your evaluation negatives before trusting model rankings; false negatives can make a better model look worse and can pollute contrastive training. A fixed judge prompt applied equally to all models makes comparisons fairer, but it also becomes part of the benchmark definition, so version and report the judge model and prompt. Consider auditing your training data for alternative valid implementations too.

## Limitations & Critiques

LLM judges are not ground truth; replacing human labels with GPT-5.4 judgments may introduce its own biases, and the paper's headline comparisons are under that judge's protocol. The audit samples 11,861 pairs from six benchmarks rather than exhaustively relabelling every dataset. No code or dataset link was listed in the arXiv metadata checked on 2026-12-25, so availability of MegaCode should be verified separately; no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code or dataset repository in its metadata; reproducing the audit or training on MegaCode requires the judge prompt and dataset release details from the paper.

## Relation to the Arsenal

This retrieval-and-memory entry also matters for evaluation practice and code-intelligence tools. It pairs with embedding-model work such as WeMM-Embedding-Omni and with evaluation entries on benchmark validity and annotation quality.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.33656)
- [arXiv](https://arxiv.org/abs/2612.33656) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.33656)
