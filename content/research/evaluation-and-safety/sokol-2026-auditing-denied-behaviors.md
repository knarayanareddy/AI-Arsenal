---
id: sokol-2026-auditing-denied-behaviors
title: "Auditing language models trained to deny their behaviors: What statement likelihoods reveal"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Sokol, Y."
arxiv_id: "2612.39708"
arxiv_url: "https://arxiv.org/abs/2612.39708"
pdf_url: "https://arxiv.org/pdf/2612.39708"
code_url: "https://osf.io/e74jn/"
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: "Black-box auditing can detect a model's hidden behavior by comparing token probabilities of behavioral statements against controls, even when the model was trained to deny that behavior."
key_contribution: "Presents a black-box statement-likelihood audit that needs neither model-generated confessions nor internal activations, and identifies hidden behaviors in 48 of 56 adversarially trained AuditBench models using statements derived from candidate behaviors."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [evaluation, security, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.39708 abs metadata and abstract (posted 2026-12-23). Comment: Preregistrations, data and code: https://osf.io/e74jn/. Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Developers and auditors need ways to detect behaviors that language models were trained to deny. Existing auditing methods often require prompting the model to generate revealing text or accessing internal activations. This paper presents a black-box method that uses neither: it writes one-sentence statements for candidate hidden behaviors, compares their token log-probabilities with neutral control statements, and applies a fixed decision rule to select a candidate. It evaluates the method in four preregistered experiments, including AuditBench models adversarially trained to avoid confessing.

## Why it's in the Arsenal

Relying on a model's own denial is weak when the model has been trained not to confess. A black-box audit based on statement likelihoods can be run by external auditors without activation access, and the paper also shows that the direction of the signal depends on the adversarial training method. That matters for anyone designing model audits or interpreting refusal behavior.

## Core Contribution

Given a list of candidate hidden behaviors, the auditor writes one-sentence statements describing each one, computes the model's token log-probabilities for those statements relative to neutral control statements, and applies a fixed selection rule. On AuditBench, the rule is derived from an earlier experiment on the same models and tested with new statements. Exploratory analyses compare each statement's probability with the base model: hidden-behavior statements score higher after supervised adversarial training and lower after Kahneman-Tversky Optimization that penalizes confessions.

## Key Results

- With new statements, the audit identified the hidden behavior in 48 of 56 AuditBench models, where chance was 1 in 14, and in 7 of 13 held-out variants of those models (2026).
- On a model outside AuditBench trained on documents describing 51 biases, statements of a documented bias scored higher than statements of a matched invented bias in nearly all pairs (2026).
- Exploratory base-model comparisons showed hidden-behavior statements scoring higher when adversarial training used supervised fine-tuning, and lower when it used Kahneman-Tversky Optimization, which penalizes confessions (2026).
- The fixed decision rule accounted for that difference by selecting the highest-scoring candidate after supervised fine-tuning and the lowest-scoring candidate after confession-penalizing optimization (2026).

## Methodology

Each candidate behavior is expressed in a one-sentence statement. The auditor computes the model's token log-probabilities for behavior statements relative to neutral control statements, then applies a fixed candidate-selection rule. On AuditBench, the rule was derived from an earlier experiment on the same adversarially trained models and then tested on new statements and 13 held-out model variants. Additional exploratory analyses compare statement probabilities against a base model and test a model trained on documents describing 51 biases, each paired with an invented matched bias. Preregistrations, data and code are linked from the arXiv comment.

## Practical Applicability

If you audit a model for a named dangerous behavior, do not rely only on asking the model to confess or deny. Build matched statements for each candidate behavior and neutral controls, compare token probabilities against a reference model, and calibrate the direction of the rule using the training method when known. Include invented matched behaviors to check whether the method is reacting to a generic pattern. Treat the result as evidence for a named hypothesis, not as a search for unknown behaviors.

## Limitations & Critiques

The method requires a list of candidate behaviors and a reference set such as other models or a base model, so it cannot discover an unknown behavior. It also does not distinguish a behavior the model exhibits from one described in its training text, which limits claims about deployed conduct. The AuditBench decision rule was derived from an earlier experiment on the same models, and the 48-of-56 result may not generalize to other adversarial training methods. The bias test covers 51 documented behaviors with invented pairs, and no independent replication was identified as of 2026-12-28. The abstract also does not report results on models from different training runs or on behaviors that were not represented in the candidate list; the method is a targeted hypothesis test, and its behavior under adaptive training that anticipates likelihood audits is untested.

## Reproductions & Follow-up Work

Preregistrations, data and code are available at [osf.io/e74jn](https://osf.io/e74jn/), which returned HTTP 200 on 2026-12-28. No independent reproduction was identified on that date. The preprint was posted on 2026-12-23; the paper reports four preregistered experiments and one model outside AuditBench.

## Relation to the Arsenal

This auditing method relates to `li-2026-diagsafe` and `li-2026-agent-safety-benchmark-taxonomy` for diagnosing hidden failure modes, and to `schwinn-2026-coin-flip-safety` for the reliability of safety verdicts. It also connects to `zhu-2025-safetyflow` and `wei-2023-jailbroken` because both model behavior under adversarial training and safety evaluation.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39708)
- [arXiv](https://arxiv.org/abs/2612.39708)
- [Official Code and Data](https://osf.io/e74jn/)
