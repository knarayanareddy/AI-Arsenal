---
id: rizzuto-2026-judge-assurance
title: "From Judge Scores to Assurance Evidence: Correcting and Reporting LLM-as-a-Judge Metrics"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Rizzuto, M."
  - "Rabe, D."
  - "Lam, K."
  - "Lange, B."
  - "et al."
arxiv_id: "2612.25066"
arxiv_url: "https://arxiv.org/abs/2612.25066"
pdf_url: "https://arxiv.org/pdf/2612.25066"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "Uncorrected LLM-judge pass rates are biased and understate uncertainty; applying a known calibration correction to JailbreakBench moves GPT-4 attack success from 34.0% to 27.0% and widens the CI nearly sixfold."
key_contribution: "Restates a calibration correction for imperfect LLM judges, shows its effect on assurance decisions, audits seven published judge evaluations and proposes a six-element minimum reporting standard for judge-based metrics."
superseded_by: null
builds_on:
  - zheng-2023-llm-as-a-judge
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - llm
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2612.25066 (abstract, sections 6-7 and worked example) on 2026-12-26. No code repository was linked in the arXiv HTML; no hands-on run or independent reproduction checked. Independent: OpenAlex record https://openalex.org/W7252604160 lists 1 citation; title matched."
---

## Overview

Evaluations used for third-party assurance often rely on an LLM judge because human review of every output is too costly. This paper argues that the resulting pass rate is a measurement from an imperfect instrument, not a direct observation of system behavior. It restates a calibration correction that uses human-labeled calibration data to estimate the judge's per-class error rates, then shows how the correction changes a reported assurance metric and why current reports rarely contain enough information to apply it.

## Why it's in the Arsenal

- It converts judge reliability from a qualitative warning into a reporting requirement: a raw pass rate needs per-class judge error rates and the calibration counts behind them.
- The worked example shows that the correction can move a result across a deployment threshold and widen its confidence interval nearly sixfold, which matters to anyone using an LLM judge as release evidence.
- It proposes a concrete six-element reporting standard that benchmark authors and assurance reviewers can apply without new tooling.

## Core Contribution

The core contribution is a practical correction and reporting protocol for binary or pass-rate metrics produced by an imperfect LLM judge. Given human-labeled calibration data, the authors estimate the judge's false-positive and false-negative rates and use them to correct the observed pass rate and propagate uncertainty into a confidence interval. They restate this established estimator and demonstrate its effect on a deployment decision. They then examine seven published LLM-as-a-judge evaluations and find that most do not report the per-class rates needed to reproduce the correction. The proposed six-element minimum reporting standard specifies what a judge-based metric must disclose so that a reader can tell how much of the result is about the system under evaluation and how much is about the judge.

## Key Results

- In a worked example, the correction moves a result across a deployment threshold and widens the confidence interval nearly sixfold.
- A sample of seven published LLM-as-a-judge evaluations mostly lacks the per-class judge error rates needed to reproduce the correction.
- Reanalyzing JailbreakBench shows that the judge-reported 34.0% attack success rate for GPT-4 corrects to 27.0%, with a 95% confidence interval of 15.1% to 39.0%.
- The paper notes that an overall agreement rate without per-class error rates was consistent with corrected values from 22.6% to 45.6%, illustrating how much information an aggregate agreement number hides.

## Methodology

The authors treat the LLM judge as a fallible classifier with class-conditional error rates estimated on a labeled calibration set. They combine those estimates with the observed judge labels on the evaluation sample to produce a corrected rate and a confidence interval that includes uncertainty in both the judge's error rates and the sample. They then audit seven published judge-based evaluations for the fields needed to apply the estimator, and reanalyze JailbreakBench as a worked case. The reporting standard lists the six items the authors consider necessary for a judge-based metric to support assurance conclusions. The method is statistical correction and reporting analysis; it does not introduce a new model or judge.

## Practical Applicability

If you report an LLM-judge pass rate to a decision-maker, add a human-labeled calibration set for the judge and report per-class error rates, class counts, the observed pass rate, the corrected estimate and its interval. Do not present an aggregate human agreement rate as if it were a correction; the JailbreakBench example shows that one agreement number can be consistent with a wide range of corrected attack-success rates. Assurance reviewers should treat a judge-based metric without this information as insufficient evidence about system behavior, and benchmark authors should include the fields in their evaluation cards before users compare their numbers to deployment thresholds.

## Limitations & Critiques

The authors acknowledge that the method propagates statistical uncertainty from estimated judge error rates but does not address sampling bias from uneven coverage of the evaluation domain. Oversampling particular regions can distort estimates when judge accuracy or system performance varies across regions, and stratified bootstrap methods cannot fix missing coverage. As a reviewer note, the correction also assumes that the calibration set is representative of the evaluation data; a judge validated on one jailbreak style may not have the same per-class error rates on another. The analysis covers binary metrics, not ordinal or pairwise judgments, and it examines seven published evaluations rather than a complete census. No independent reproduction was identified as of 2026-12-26.

## Reproductions & Follow-up Work

No code repository was linked in the arXiv HTML checked on 2026-12-26. No independent reproduction or follow-up publication was identified on that date. The paper is an arXiv preprint submitted 2026-12-15 and is a policy and statistical-methods contribution whose worked example can be reproduced from public JailbreakBench counts if the needed calibration data are available.

## Relation to the Arsenal

This paper builds on `zheng-2023-llm-as-a-judge`, which established LLM-as-a-judge scoring and documented systematic biases. It complements `dev-2026-judge-reliability-harness` and `kc-2026-babeljudge`, which measure judge stability under perturbations, by addressing statistical bias and uncertainty in the final metric. It is also directly relevant to JailbreakBench and other safety benchmarks whose reported attack-success rates come from an LLM judge, and to the reporting gaps described in `psychias-2026-eval-discrepancies`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.25066)
- [arXiv](https://arxiv.org/abs/2612.25066)
