---
id: liu-2026-skywork-reward-v2
title: 'Skywork-Reward-V2: Scaling Preference Data Curation via Human-AI Synergy'
phase: training-and-alignment
venue: iclr
year: 2026
authors:
  - 'Liu, C. Y.'
  - 'Zeng, L.'
  - 'Xiao, Y.'
  - 'He, J.'
  - 'et al.'
arxiv_id: '2507.01352'
arxiv_url: https://arxiv.org/abs/2507.01352
pdf_url: https://arxiv.org/pdf/2507.01352
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Skywork-Reward-V2 trains eight 0.6B–8B reward models on a 26M-pair subset of the 40M-pair SynPref-40M dataset built with a human-AI curation pipeline, reporting state-of-the-art results across seven reward-model benchmarks.'
key_contribution: 'Builds SynPref-40M, a 40-million-pair preference dataset curated by a two-stage human-AI pipeline, and releases eight Skywork-Reward-V2 models (0.6B–8B) trained on a 26M-pair subset with improved preference, correctness, safety and bias resistance.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rlhf
  - alignment
  - training
  - llm
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2507.01352 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W4416896320 (303 citations; ICLR 2026). Abstract/metadata check; no reproduction.'
---

## Overview

Reward models are central to RLHF, but the authors argue that open reward models underperform on preference benchmarks because their training data is narrow, synthetically labeled or weakly quality-controlled. They introduce SynPref-40M, a 40-million-pair preference dataset built through a two-stage human-AI curation pipeline, and train the Skywork-Reward-V2 family from 0.6B to 8B parameters on a curated 26-million-pair subset. The paper reports gains across preference alignment, correctness, safety, style-bias resistance and best-of-N scaling.

## Why it's in the Arsenal

- It treats preference-data curation, not just model scale, as the lever for reward-model quality and documents a concrete human-AI pipeline.
- The eight-model family spans 0.6B to 8B parameters, giving teams deployment options from small local reward models to larger rerankers.
- The paper evaluates reward models across several capabilities rather than one preference benchmark, including safety and resistance to stylistic bias.

## Core Contribution

The paper contributes a dataset and a reward-model suite. SynPref-40M is assembled with humans providing verified annotations while LLMs perform automatic curation under human guidance, aiming to combine annotation quality with scale. Skywork-Reward-V2 trains eight reward models on a 26-million-pair subset of that data. Ablations indicate that the gains come from both data scale and the curation process, not from scale alone.

## Key Results

- SynPref-40M contains 40 million preference pairs collected through a two-stage human-AI curation pipeline; Skywork-Reward-V2 models are trained on a curated subset of 26 million pairs (2026).
- The suite includes eight reward models ranging from 0.6B to 8B parameters, designed for human-preference alignment, objective correctness, safety, resistance to stylistic biases and best-of-N scaling (2026).
- The paper reports state-of-the-art performance across seven major reward-model benchmarks, with the models outperforming generative reward models and showing strong downstream performance; ablations attribute gains to both scale and high-quality curation (2026).

## Methodology

The curation pipeline combines human verification with LLM-based automatic labelling: humans annotate a seed portion with quality checks, and models scale that judgment to the broader pool under human guidance. Training uses a 26-million-pair subset of SynPref-40M to produce reward models at several sizes from 0.6B to 8B parameters. Evaluation covers seven reward-model benchmarks plus downstream uses such as best-of-N reranking, objective correctness, safety and stylistic-bias resistance, with ablations separating the effect of data quantity from curation quality.

## Practical Applicability

If your RLHF or best-of-N pipeline depends on an open reward model, treat preference-data curation as part of the model: clean and verify a seed set, then scale labels under human guidance rather than training on raw synthetic pairs. Start with a smaller Skywork-Reward-V2 variant for filtering and reranking, and validate on your own preference distribution because reward-model benchmarks can diverge from domain preferences. Check safety and style-bias behaviour explicitly, since reward models can learn verbosity or formatting shortcuts that inflate benchmark scores.

## Limitations & Critiques

The abstract reports state-of-the-art results across seven benchmarks without naming them or giving numeric margins, and it does not say whether SynPref-40M is publicly released. Preference benchmarks are vulnerable to style bias and contamination, so the reported resistance should be checked on held-out, date-separated data. The human-AI curation pipeline is costly and its agreement and error rates are not quantified in the abstract. No code or dataset link appeared on the arXiv page checked on 2026-12-26, and no independent reproduction was identified. Downstream policy training is reported as strong but not detailed in the abstract.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page listed no code or dataset repository, so obtaining SynPref-40M and the model weights requires checking the project's release channels outside this entry. Follow-up work may examine how human-AI curation scales to newer preference domains; no such results are recorded here.

## Relation to the Arsenal

Skywork-Reward-V2 joins reward-model and RLHF entries such as OpenRubrics, RLHF, DPO and reward-hacking analysis. It is relevant when choosing an open reward model or designing preference-data collection for alignment.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2507.01352)
- [arXiv](https://arxiv.org/abs/2507.01352)
