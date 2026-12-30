---
id: swazinna-2026-answer-instability
title: "Accuracy Is Stable, Answers Are Not: Characterizing and Harnessing LLM Answer (In)stability"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Swazinna, L."
  - "Kirsten, E."
  - "Nogueira, B. D."
  - "Fischer, A."
  - "et al."
arxiv_id: "2612.39664"
arxiv_url: "https://arxiv.org/abs/2612.39664"
pdf_url: "https://arxiv.org/pdf/2612.39664"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Benchmark accuracy stays nearly flat across temperatures from 0 to 1 while answer inconsistency rises by 48 percentage points on average; accuracy alone hides non-deterministic model behavior."
key_contribution: "Characterizes LLM answer instability across six models, five benchmarks and a temperature/top-p grid, shows accuracy and stability disconnect, and builds a pre-generation predictor that supports selective self-consistency with 27% lower wall-clock time."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [evaluation, inference, llm, benchmark]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.39664 abs metadata and abstract (posted 2026-12-23). Comment: 27 pages, 13 figures, 22 tables (including appendix). Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Large language models are commonly evaluated with a single accuracy score, yet under non-greedy decoding a model can return different answers to the same question even when the prompt and decoding configuration stay fixed. This paper samples repeated generations across six models, five benchmarks and a grid of temperature and top-p values. It finds a sharp disconnect between accuracy and stability: within the commonly used temperature range from 0 to 1, benchmark accuracy stays nearly flat while the fraction of prompts with inconsistent answers rises by an average of 48 percentage points.

## Why it's in the Arsenal

A single accuracy number can hide that a model is unstable at the decoding settings used in production. This paper shows instability is large, structured and predictable before generation, and it turns that predictor into a selective self-consistency policy. It matters for evaluation reporting and for teams paying for repeated sampling.

## Core Contribution

The authors measure answer instability by sampling repeated generations across six models, five benchmarks and a grid of temperature and top-p values. They analyze where inconsistent answers concentrate and find they are associated with early divergence and consequential branching decisions. They then train a predictor from pre-generation features, without ground-truth correctness annotation, and use it to trigger selective self-consistency. The policy aims to keep accuracy competitive with existing adaptive sampling methods while reducing wall-clock time.

## Key Results

- Across six models and five benchmarks, within temperature 0 to 1 benchmark accuracy stays nearly flat while the fraction of prompts with inconsistent answers rises by an average of 48 percentage points (2026).
- Instability concentrates on lower-accuracy prompts, persists across temperatures, and is associated with early divergence and consequential branching decisions (2026).
- Future instability can be predicted from pre-generation features alone without requiring ground-truth correctness annotations for training (2026).
- A selective self-consistency policy using those predictions achieves accuracy competitive with existing adaptive sampling methods while reducing wall-clock time by 27% on average (2026).

## Methodology

The study samples repeated generations from six language models on five benchmarks over a grid of temperature and top-p values. It compares benchmark accuracy with the fraction of prompts that receive inconsistent answers across samples, and analyzes the relationship between instability, prompt accuracy and early token divergence. It then trains a predictor on pre-generation features without correctness labels, and uses its output to decide when to run self-consistency sampling. Accuracy and wall-clock time are compared with existing adaptive sampling baselines.

## Practical Applicability

Report answer stability alongside accuracy, especially when you deploy non-greedy decoding. Measure the fraction of prompts with inconsistent answers across temperatures, and use a pre-generation instability predictor to decide where extra sampling is worth the cost. Treat the 48-point instability rise and 27% time saving as results from the tested models and benchmarks, and re-measure them on your own prompt distribution before setting a policy.

## Limitations & Critiques

The evaluation covers six models and five benchmarks over the tested temperature and top-p grid; behavior may differ on long-form generation, tool use or multilingual tasks. The abstract does not list the models, benchmarks, predictor features or baseline adaptive-sampling methods, so the reported wall-clock saving cannot be independently audited from the metadata alone. Selective self-consistency reduces average cost but may still add latency on flagged prompts, and the predictor can be wrong on distribution shift. No code link was provided, and no independent reproduction was identified on 2026-12-28. The study also does not test whether the pre-generation predictor remains calibrated when prompts shift to new domains or when the decoding stack changes; selective self-consistency can still increase latency on flagged prompts even when average wall-clock time falls, so tail-latency behaviour needs separate measurement.

## Reproductions & Follow-up Work

No code or data link appears in the arXiv abstract checked on 2026-12-28, and no independent replication was identified. The preprint was posted on 2026-12-23. A follow-up could release the repeated-sampling traces and test whether the instability predictor transfers to code and agent tasks.

## Relation to the Arsenal

This paper relates to `schwinn-2026-coin-flip-safety` and `dev-2026-judge-reliability-harness` on evaluation reliability, and to `zheng-2023-llm-as-a-judge` on scoring. It also connects to `huang-2026-regression-accumulation` and `qin-2026-benchleaking` because accuracy and benchmark hygiene are incomplete without stability reporting.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39664)
- [arXiv](https://arxiv.org/abs/2612.39664)
