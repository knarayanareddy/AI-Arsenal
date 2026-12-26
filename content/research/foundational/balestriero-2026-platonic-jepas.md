---
id: balestriero-2026-platonic-jepas
title: Proving and Improving the Platonic Representation Hypothesis with JEPAs
phase: foundational
venue: arxiv-preprint
year: 2026
authors:
  - Balestriero, R.
  - LeCun, Y.
arxiv_id: '2610.39302'
arxiv_url: https://arxiv.org/abs/2610.39302
pdf_url: https://arxiv.org/pdf/2610.39302
code_url: null
venue_url: null
practical_applicability: theoretical
reproduction_status: no-code
result_status: current
has_code: false
tldr: Turns the Platonic Representation Hypothesis into a theorem for JEPAs trained on good views of one scene, then shows next-token prediction behaves like a JEPA with bad views and is 42x less sample-efficient for alignment.
key_contribution: Proves separately trained JEPAs on any number of modalities learn the same representation up to one rotation under bounded misalignment, and validates a scaling law of alignment from 145K captions and 940M web images.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - foundational
  - llm
  - multimodal
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

The Platonic Representation Hypothesis conjectures that models trained on different modalities converge toward the same representation of the world as they scale, but without a proof it gives neither a guarantee nor a recipe. This paper turns the hypothesis into a theorem for Joint-Embedding Predictive Architectures (JEPAs). It argues that the key condition is not scale alone but whether positive pairs are two observations of one scene, which the authors call good views.

## Why it's in the Arsenal

- It gives a formal account of when separately trained models from different modalities should align, which is useful context for multimodal embedding and representation work.
- The sample-efficiency comparison between JEPA-style objectives and next-token prediction is a concrete signal for teams choosing pretraining objectives, even though the result is theoretical.

## Core Contribution

The Platonic Representation Theorem states that JEPAs trained separately on any number of modalities learn the same representation up to one rotation whenever their positive pairs are two observations of one scene and their misalignment is bounded otherwise. The paper then analyses next-token prediction as a JEPA whose positive pairs are parts of a single document, calling these bad views, and argues this explains why language models align with vision mainly through scale.

## Key Results

- The authors validate the theory from 145K captions to the texts of 940M web images and report a scaling law of alignment that predicts unseen runs within seed noise.
- Good views needed 42 times fewer training samples than next-token prediction on the same corpus to reach the same alignment, according to the abstract.
- A 109M-parameter text JEPA aligned with DINOv2 and CLIP image encoders better than every language model evaluated up to 72B parameters and better than CLIP's text encoder; one rotation turned separately trained encoders into an image captioner with CIDEr .838 on COCO, and on a pair-free benchmark the text JEPA reached 64% versus at most 56% top-5 on ImageNet-100.

## Methodology

The proof formalises JEPAs with positive pairs drawn from good views of one scene and bounded misalignment, showing that separately trained representation functions agree up to a rotation. It maps next-token prediction onto the JEPA framework with document-part positive pairs. Empirical checks train text JEPAs on captions and web-image text, measure alignment with vision encoders, fit a scaling law, and test rotation-based transfer to captioning and pair-free classification.

## Practical Applicability

This is a theoretical result rather than a drop-in training recipe, but it gives a clear hypothesis for multimodal teams: positive-pair construction can matter more than raw corpus size for cross-modal alignment. If you are designing a representation model that must align with another modality, test scene-level or view-level positive pairs against document-part pairs on your data rather than assuming scale alone will close the gap.

## Limitations & Critiques

The theorem depends on assumptions about good views and bounded misalignment that are hard to guarantee for arbitrary real-world data. The empirical demonstrations cover specific text-vision setups and a 109M text JEPA; they do not show that the alignment recipe improves downstream reasoning or replaces large language models. No code link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code repository; reproducing the proof checks and alignment scaling law would require re-creating the text-JEPA training runs and evaluation protocol.

## Relation to the Arsenal

This foundational entry informs multimodal representation and embedding work across architectures and retrieval-and-memory phases. It is a conceptual complement to embedding-model papers such as WeMM-Embedding-Omni, which focus on task and retrieval performance rather than representation alignment theory.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.39302)
- [arXiv](https://arxiv.org/abs/2610.39302) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2610.39302)
