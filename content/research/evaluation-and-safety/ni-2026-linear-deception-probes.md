---
id: ni-2026-linear-deception-probes
title: "What Do Linear Deception Probes Actually Detect?"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Ni, B."
  - "Tran, N. N."
  - "Rossi, R. A."
  - "Dernoncourt, F."
  - "et al."
arxiv_id: "2612.36358"
arxiv_url: "https://arxiv.org/abs/2612.36358"
pdf_url: "https://arxiv.org/pdf/2612.36358"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Common linear deception probes mostly detect an instruction-induced persona or role-play state; probes trained on matched true/false continuations are less sensitive to framing and better track deceptive content."
key_contribution: "Shows that a widely used representation-engineering construction for deception probes is confounded by instruction-induced persona state, and introduces a matched-difference construction that contrasts true and false continuations while holding instruction framing fixed."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [evaluation, security, reasoning, alignment]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.36358 abs metadata and abstract (posted 2026-12-22). Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Linear probes trained on language-model activations can detect strategic deception across settings, but their performance varies across tasks and layers. This paper asks what a widely used representation-engineering construction actually captures. Controlled interventions show that the probe is more sensitive to instruction framing than to output truthfulness, and benign role-playing instructions account for much of the instruction-induced shift. The authors introduce a matched-difference construction that contrasts true and false continuations while holding framing fixed.

## Why it's in the Arsenal

Deception probes are attractive safety monitors because they are cheap and label-free at inference time. If a probe mainly detects whether the model is role-playing or following an instruction, it can raise alarms on benign prompts and miss actual deceptive content. This paper gives a concrete confound and a counterfactual training fix.

## Core Contribution

The authors inspect the training pairs behind a common deception-probe construction: they contrast honest and deceptive instructions while holding the assistant continuation fixed and truthful. Controlled interventions show that probe scores respond strongly to instruction framing and to benign role-play. Their matched-difference construction instead contrasts true and false continuations while holding instruction framing fixed. Across 12 models from four families, the new probe shows reduced framing sensitivity and stronger content discrimination on previously unseen instructions, improving mean AUROC on four of five Liars' Bench tasks.

## Key Results

- A widely used representation-engineering deception probe is substantially more sensitive to instruction framing than to output truthfulness under controlled interventions (2026).
- Benign role-playing instructions account for much of the instruction-induced shift, indicating that the learned signal is not specific to deception (2026).
- A matched-difference probe trained on true-versus-false continuations with fixed framing shows reduced framing sensitivity and stronger content discrimination on unseen instructions across 12 models from four families (2026).
- The new construction improves mean AUROC on four of five Liars' Bench tasks compared with the standard probe (2026).

## Methodology

The paper analyzes linear probes trained on language-model activations. It first examines the standard construction that contrasts honest and deceptive instructions while keeping the assistant continuation fixed and truthful, then runs controlled interventions that vary instruction framing, role-play and output truthfulness. The matched-difference construction changes the training pairs to contrast true and false continuations while holding instruction framing fixed. The authors evaluate both constructions on 12 models from four families and across five Liars' Bench tasks using AUROC, including unseen instruction settings.

## Practical Applicability

If you use activation probes as deception monitors, test whether the score rises on benign role-play or instruction changes alone. Do not label a high probe score as proof of lying without a behavioral or factual check. Prefer probes trained on matched true/false continuations with fixed framing, validate them on unseen instructions, and recalibrate when the system prompt or persona changes.

## Limitations & Critiques

Linear probes require access to model activations and must be retrained when the model or layer changes, so the result may not transfer to closed API models. The study covers 12 models from four families and five Liars' Bench tasks; the abstract does not give numeric AUROC values or confidence intervals, so the practical margin over the standard probe is not fully quantified here. The matched-difference construction needs labeled true and false continuations, which may be expensive to build for open-ended tasks. The authors do not release a code link, and no independent reproduction was identified on 2026-12-28. The probe results also depend on layer selection and activation extraction, which the abstract does not detail; without a public implementation, teams would need to reproduce the matched-difference training pairs and retune the probe for their own model family before relying on it as a safety monitor.

## Reproductions & Follow-up Work

No code or artifact release appears in the arXiv abstract checked on 2026-12-28, and no independent replication was identified. The paper was posted on 2026-12-22. A follow-up would retrain both probes on a new domain and report AUROC by task and by instruction-framing condition.

## Relation to the Arsenal

This work is relevant to `chen-2026-cats-trajectory-scoring` and `li-2026-diagsafe` for activation-level diagnostics, and to `schwinn-2026-coin-flip-safety` for judge reliability under distribution shift. It also connects to `zhu-2025-safetyflow` and `yang-2026-agentboundary` because probes are often proposed as runtime safety monitors.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.36358)
- [arXiv](https://arxiv.org/abs/2612.36358)
