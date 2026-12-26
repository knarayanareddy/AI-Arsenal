---
id: zhou-2026-wemm-embedding-omni
title: 'WeMM-Embedding-Omni: Pushing the Embedding Frontier Across Modalities, Tasks, and Scales'
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - Zhou, J.
  - Mei, K.
  - Li, L.
  - Wang, T.
  - et al.
arxiv_id: '2612.15097'
arxiv_url: https://arxiv.org/abs/2612.15097
pdf_url: https://arxiv.org/pdf/2612.15097
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Omnimodal embedding family from 0.9B to 35B-A3B covering text, images, documents, audio and video; the 35B-A3B model reaches 65.4 on MMEB-v3 and the family leads audio and audio-visual video benchmarks.
key_contribution: Trains a single bi-encoder family across interleaved text, image, document, audio and audio-visual video inputs through omnimodal alignment, multi-teacher distillation and joint closed-set decision training, with flexible output dimensions.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - embeddings
  - multimodal
  - retrieval
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

WeMM-Embedding-Omni is a family of universal omnimodal embedding models spanning 0.9B to 35B-A3B parameters with flexible output dimensions. It supports text, images, visual documents, standalone audio and native audio-visual videos as well as arbitrarily interleaved inputs. The report positions it as an advance across modalities, tasks and scales, trained through a three-stage pipeline aimed at a single embedding space for retrieval and related tasks.

## Why it's in the Arsenal

- It covers a combination that most embedding families split across separate models: text, images, documents, audio and audio-visual video in one family with multiple size options.
- The scale range from 0.9B to 35B-A3B and flexible output dimensions matter to teams that need to trade embedding quality against memory and storage.

## Core Contribution

The family is trained in three stages combining large-scale omnimodal alignment and curated multi-teacher distillation with joint training that incorporates closed-set decision tasks into the same bi-encoder model. By encoding native audio-visual video and interleaved inputs rather than only single-modality inputs, the authors aim to remove the need for separate audio and visual embedders in retrieval pipelines.

## Key Results

- The 35B-A3B model reached 65.4 on MMEB-v3, and the authors report that even the 0.9B model exceeded most larger baselines.
- The family outperformed existing baselines by nearly 10 points on the MAEB audio and MVEB audio-visual video benchmarks; joint audio-visual encoding consistently improved over visual-only representations.
- The report says the family leads omnimodal models on MIEB-lite and MTEB retrieval, shows generalisation in an initial closed-set decision-making exploration, and delivers substantial gains over strong baselines on in-house WeChat tasks.

## Methodology

All variants are trained through a three-stage pipeline: large-scale omnimodal alignment, curated multi-teacher distillation, and joint training that includes closed-set decision tasks in the same bi-encoder model. Models span 0.9B to 35B-A3B and use flexible output dimensions. Public evaluations include MMEB-v3, MAEB, MVEB, MIEB-lite and MTEB retrieval, with additional in-house WeChat tasks.

## Practical Applicability

If you need retrieval over mixed media, an omnimodal embedding family can replace separate text, image and audio encoders with one index and one similarity space. Start with the smaller variants and measure your own retrieval tasks: MMEB-v3 and MTEB scores do not guarantee gains on a domain corpus, and flexible output dimensions let you shrink storage after checking the recall trade-off.

## Limitations & Critiques

The report is by the model family's developers, and several results are on in-house WeChat tasks that cannot be independently checked. The abstract reports leading benchmark numbers without per-task details or confidence intervals, and closed-set decision-making is described as an initial exploration. Although the authors state that weights and code are released, the arXiv metadata checked on 2026-12-25 contained no release URL; no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code or model URL in its metadata; look for the linked release information in the report before planning to evaluate or fine-tune the family.

## Relation to the Arsenal

This retrieval-and-memory entry connects to embedding-model and RAG work, and to multimodal architecture entries such as the Platonic representation work. It is relevant when a RAG system must index text, documents, audio and video in one embedding space.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.15097)
- [arXiv](https://arxiv.org/abs/2612.15097) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.15097)
