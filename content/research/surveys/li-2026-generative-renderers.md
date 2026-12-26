---
id: li-2026-generative-renderers
title: 'Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond'
phase: surveys
venue: arxiv-preprint
year: 2026
authors:
  - Li, X.
  - Zhang, L.
  - Sun, T.
  - Luo, S.
  - et al.
arxiv_id: '2612.02428'
arxiv_url: https://arxiv.org/abs/2612.02428
pdf_url: https://arxiv.org/pdf/2612.02428
code_url: https://github.com/GenRender-Hub/Awesome-Generative-Renderers
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: true
tldr: Surveys video models as generative renderers that fill in visual detail around external specifications; synthesises over 340 works and compares 72 systems across a four-tier ladder from text prompts to externally constructed structure and streaming state.
key_contribution: Frames video generation as moving from open-ended content invention toward faithful conditional rendering, introduces a specification ladder for external inputs and analyses interfaces, proxy interpretation, training, streaming, adherence evaluation and when end-to-end generation might return.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - multimodal
  - vision
  - research
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Computer graphics separates building a scene from rendering it to pixels, while early text-to-video models folded both into one generator. Video Models as Generative Renderers argues that recent systems are separating them again: content and motion are increasingly specified upstream through prompts, reference images or clips, or spatial proxies from artists, programs, game engines and simulators, leaving the video model to preserve the specification and fill in visual detail. The survey calls video models used this way generative renderers.

## Why it's in the Arsenal

- It gives a clear taxonomy for a growing class of video systems that condition on structure rather than generating a scene from text alone.
- The specification ladder and comparison of 72 systems help engineers choose an interface and understand where persistent state, real-time streaming and proxy fidelity matter.

## Core Contribution

The survey organises external inputs along a specification ladder: tier 0 text prompts; tier 1 subject references; tier 2 combinations of images, clips, audio and timed text; and tier 3 externally constructed structure, supplied either as a fixed clip before generation (3a) or streamed from an evolving state (3b). Synthesising over 340 works and comparing 72 representative systems across tiers 1-3, the authors examine why the shift is happening now, why generative completion of coarse proxies remains attractive where rasterisation requires finished 3D assets, and what separates 2026 systems from 2023 pipelines, including persistent programmatic state, native clay references and real-time streaming.

## Key Results

- The survey synthesises more than 340 works and compares 72 representative systems across specification tiers 1-3, according to the 2026 report.
- It identifies persistent programmatic state, native clay references in commercial models and real-time streaming as developments separating 2026 systems from 2023 pipelines.
- It reviews interfaces, proxy interpretation, training, streaming, adherence evaluation and the conditions under which the scene-building versus rendering split would fold back toward end-to-end generation.

## Methodology

The authors define generative renderers and the specification ladder, then review and compare video-generation systems by input tier and system capability. The analysis covers why external specification is becoming more common (physics, memory and iteration cost), generative completion of coarse proxies, training and streaming approaches, and evaluation of how well outputs adhere to specifications.

## Practical Applicability

If you are building video or interactive-media generation pipelines, this survey helps you decide where to put control: in prompts, references, or explicit proxies and state. Teams with artists, game engines or simulators may get more faithful results from a conditional renderer than from an end-to-end text-to-video model, especially when iteration cost and physics matter. Use its adherence-evaluation discussion to define metrics before selecting a model.

## Limitations & Critiques

This is a literature survey; performance claims come from reviewed systems rather than new controlled experiments. The abstract does not report comparative benchmark scores or a systematic inclusion protocol, so coverage and tier assignments may be debatable. The linked GitHub repository is an awesome-list companion rather than a reference implementation; no independent reproduction applies.

## Reproductions & Follow-up Work

The survey's companion paper list is linked at github.com/GenRender-Hub/Awesome-Generative-Renderers, which was reachable on 2026-12-25. No independent reproduction applies to a survey; follow-up work is best sought among the primary systems it compares.

## Relation to the Arsenal

This survey sits with multimodal and vision material in the catalog. It complements spatial-intelligence and video-generation project entries by giving a framework for systems that combine programmatic structure with generative rendering.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.02428)
- [arXiv](https://arxiv.org/abs/2612.02428) — abstract and submission history checked 2026-12-25.
- [Companion Paper List](https://github.com/GenRender-Hub/Awesome-Generative-Renderers) — linked from the arXiv record; repository reachable on 2026-12-25. This is an awesome-list companion, not implementation code.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.02428)
