---
id: li-2026-agent-safety-benchmark-taxonomy
title: "Taxonomy and Consistency Analysis of Safety Benchmarks for AI Agents"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Li, M. Q."
  - "Fung, B. C. M."
  - "Li, B."
  - "Ismail, H."
  - "et al."
arxiv_id: "2605.16282"
arxiv_url: "https://arxiv.org/abs/2605.16282"
pdf_url: "https://arxiv.org/pdf/2605.16282"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "A systematic review of 40 agent-safety benchmarks finds inconsistent threat models and no ranking concordance (Kendall's W = 0.10, p = 0.94); it proposes a six-axis taxonomy and minimum reporting standards."
key_contribution: "Catalogs 40 behavioral agent-safety benchmarks plus five adjacent artifacts, codes their methodology across six axes, and provides cross-benchmark evidence that benchmark choice can produce contradictory safety rankings."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - agents
  - guardrails
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2605.16282 (abstract, conclusions, broader impact) on 2026-12-26. Full HTML checked; no public code repository for the metadata and codings was linked in the arXiv record. Independent: OpenAlex record https://openalex.org/W7161719727 lists 24 citations; title matched."
---

## Overview

Agent-safety benchmarks have proliferated since late 2023, but they use different threat models, metrics and environments. This paper treats those benchmarks as evaluation instruments and audits them systematically. It catalogs 40 behavioral agent-safety benchmarks plus five adjacent evaluator, defense and dataset artifacts, codes their methodology across six axes and tests whether different benchmarks rank the same models consistently.

## Why it's in the Arsenal

- It is a map of the agent-safety benchmark landscape rather than another single benchmark, useful when choosing which evaluation to run or interpreting a result.
- The consistency check is a direct warning: across 12 models and four benchmarks, the paper reports no evidence of ranking concordance (Kendall's W = 0.10, p = 0.94).
- The six-axis taxonomy and proposed minimum reporting standards give benchmark authors and reviewers concrete gaps to close, especially robustness and longitudinal safety evaluation.

## Core Contribution

The paper's first contribution is a structured catalog of 40 behavioral agent-safety benchmarks from 2023 to 2026, plus five adjacent artifacts, with a six-axis taxonomy of benchmark methodology. The authors use that taxonomy to compare threat models, environments, scoring rules and coverage across the corpus. The second contribution is an empirical consistency test: they run multiple models across four benchmarks and compute Kendall's W to see whether the rankings agree. The third is a gap analysis with recommendations for future benchmarks, including robustness testing under equivalent paraphrases, longitudinal evaluation over many sessions, capability-controlled safety reporting and non-adversarial memory evaluation. Together these pieces shift the question from "which benchmark is best?" to "what does this benchmark's methodology let us conclude?"

## Key Results

- The review catalogs 40 behavioral agent-safety benchmarks (2023-2026) and five adjacent evaluator, defense or dataset artifacts.
- A cross-benchmark consistency check over 12 models and four benchmarks finds no evidence of ranking concordance: Kendall's W = 0.10 with p = 0.94.
- Methodological concentration is high: 34 of 40 benchmarks are sandboxed, 26 of 40 grant only constrained tools, 28 of 40 use rule-based scoring, 16 of 40 evaluate action-level failures and 24 of 40 are safety-only.
- The coverage matrix shows broad risk coverage but limited methodological convergence. Robustness has zero primary coverage, and the field disproportionately tests externally imposed rather than agent-internal risks.

## Methodology

The authors collect agent-safety benchmarks and code each one against a six-axis taxonomy of evaluation methodology they propose. They build a coverage matrix across risk categories and compare the threat models, environment fidelity, scoring rules and coverage of the 40 behavioral benchmarks. To test whether benchmark choice changes conclusions, they evaluate 12 models on four benchmarks and compute Kendall's W with 95% confidence intervals; the reported concordance is near zero. They then use the taxonomy and coverage gaps to derive recommendations for future benchmark design. The work is a survey and meta-analysis; it does not introduce a new safety benchmark or defense.

## Practical Applicability

If you select an agent-safety benchmark for a release decision, report which risk categories, environment fidelity and scoring rules it covers, and do not treat its ranking as interchangeable with another benchmark's ranking. Run at least two benchmarks when comparing models; the paper finds that benchmark choice can produce contradictory safety conclusions. When building an internal benchmark, report safety at a matched benign-utility level so that over-refusal does not look like safety, and add perturbation-based robustness checks rather than testing only one fixed task set. Use the taxonomy as a design checklist for threat models and metrics before collecting data.

## Limitations & Critiques

As a survey, the findings depend on the benchmark sample and on the authors' coding decisions, and the review stops at the 2023-2026 corpus it assembled. The cross-benchmark consistency test covers 12 models and four benchmarks, so the near-zero concordance is evidence about those instruments rather than a universal law for every agent-safety benchmark. The coverage counts measure whether a category is represented, not how deep any benchmark's evaluation of that category is. The paper does not introduce a new primary benchmark or defense, and no public code repository for its metadata and codings was linked in the arXiv HTML checked on 2026-12-26. No independent reproduction was identified on that date.

## Reproductions & Follow-up Work

The arXiv HTML checked on 2026-12-26 states that structured metadata, taxonomy codings, risk annotations and experimental artifacts are released, but it did not link a public code or data repository. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-04-11.

## Relation to the Arsenal

This survey provides the landscape context for newer agent-safety benchmarks in the catalog, including `chen-2026-redagentbench`, `li-2026-atbench`, `tian-2026-safeclawbench`, `li-2026-mt-agentrisk-toolshield` and `yang-2026-agentboundary`. It is also a meta-level companion to benchmark entries such as AgentDojo, AgentHarm, InjecAgent, AgentBench and SABER, and to the taxonomy-based evaluation recommendations in `bhat-2026-tool-calling-validity-audit`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2605.16282)
- [arXiv](https://arxiv.org/abs/2605.16282)
