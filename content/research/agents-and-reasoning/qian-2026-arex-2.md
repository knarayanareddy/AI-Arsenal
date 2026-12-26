---
id: qian-2026-arex-2
title: 'AREX-2: Advancing Self-Improving Agents through Long-Horizon Reflective Tasks'
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - Qian, H.
  - Li, C.
  - Luo, K.
  - Wei, W.
  - et al.
arxiv_id: '2609.38288'
arxiv_url: https://arxiv.org/abs/2609.38288
pdf_url: https://arxiv.org/pdf/2609.38288
code_url: https://github.com/VectorSpaceLab/AREX
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: Synthesizes long-horizon reflective trajectories from ML and algorithmic programming tasks; a Qwen3.8-27B agent reached 81.8 on MLE-bench Lite and 70.7 on Frontier-CS and transferred to deep research benchmarks.
key_contribution: Defines self-improvement as reflection plus long-horizon execution, shows both can be learned from verifiable programming domains, and reports transfer to ML engineering, competitive programming and deep research with released code and models.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - training
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

AREX-2 studies test-time self-improvement: the ability to start from a candidate solution and iteratively refine it over many rounds. The authors split that capability into reflection, which should produce a better next solution, and long-horizon execution, which should keep the improvement loop useful after the first few rounds. They hypothesize that both are domain-agnostic and train on machine-learning and algorithmic programming tasks where verifiers provide clean feedback.

## Why it's in the Arsenal

- It tests whether long-horizon reflective behavior learned in verifiable coding domains transfers to open-ended deep research, which is a central question for self-improving agent systems.
- The released training code and models make it a useful reference point for teams building iterative agents with verifiable intermediate rewards.

## Core Contribution

The paper's contribution is a training recipe and an empirical argument that long-horizon reflection is a transferable skill. It synthesizes improvement trajectories where a model can attempt, reflect and revise across many rounds, then trains an agent built on Qwen3.8-27B. Evaluation covers both the verifiable source domains and transfer settings, with results reported as a function of the number of improvement rounds rather than only a single fixed budget.

## Key Results

- The trained agent reached 81.8 on MLE-bench Lite and 70.7 on Frontier-CS.
- It transferred to deep research with 84.0 on BrowseComp, 52.6 on HLE, 92.2 on GAIA and 93.8 on DeepSearchQA.
- Performance kept improving as the budget of reflective rounds grew, which supports the paper's claim that the learned behavior is long-horizon rather than a one-step fix.

## Methodology

The authors synthesize long-horizon trajectories in two domains with verifiable feedback: machine-learning engineering tasks and algorithmic programming problems. Training uses those trajectories to teach the agent to reflect and keep iterating. Evaluation runs the resulting Qwen3.8-27B-based agent on MLE-bench Lite and Frontier-CS, then tests the same agent on deep research tasks including BrowseComp, HLE, GAIA and DeepSearchQA across increasing round budgets.

## Practical Applicability

If you are building an agent that revises code, experiments or research plans, this paper supports adding explicit reflection rounds with a verification signal instead of one-shot generation. Budget for several iterations and measure whether later rounds still improve outcomes; the results also suggest that training on cheap verifiable tasks may prepare a model for noisier research workflows.

## Limitations & Critiques

The abstract reports headline scores but not the demos, budgets, tool access or judge setup used for the deep-research transfers, which limits direct comparison with other agents. The source domains both have programmatic verifiers, so domains without reliable checks may not supply the same learning signal. No independent reproduction was identified as of 2026-12-25; the GitHub repository URL returned HTTP 200 on that date, but its contents were not exercised here.

## Reproductions & Follow-up Work

The authors state that training code is available at the GitHub repository linked from the arXiv record and that models are in a Hugging Face collection. No third-party reproduction was identified as of 2026-12-25.

## Relation to the Arsenal

AREX-2 sits beside agent-learning and training entries in `agents-and-reasoning/` and `training-and-alignment/`, and complements the Agent Error Dataset's diagnosis-focused approach by training longer iterative refinement. It also informs deep-research agent design where scoring is noisy.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2609.38288)
- [arXiv](https://arxiv.org/abs/2609.38288) — abstract and submission history checked 2026-12-25.
- [Official Code](https://github.com/VectorSpaceLab/AREX) — linked from the arXiv record; repository reachable on 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2609.38288)
