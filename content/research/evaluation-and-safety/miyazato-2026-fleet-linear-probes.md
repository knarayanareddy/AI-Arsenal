---
id: miyazato-2026-fleet-linear-probes
title: "Detecting Hallucinations on the Fly with Ensembles of Linear Probes"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Miyazato, R."
  - "Kitada, S."
  - "Hara, S."
arxiv_id: "2612.34542"
arxiv_url: "https://arxiv.org/abs/2612.34542"
pdf_url: "https://arxiv.org/pdf/2612.34542"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: "FLEET ensembles linear probes over internal representations during generation, matching larger nonlinear hallucination detectors with under 1% average generation-time overhead and no activation storage."
key_contribution: "Introduces FLEET, an on-the-fly hallucination detector that selectively ensembles linear probes and accumulates scalar scores during generation without storing high-dimensional activations, matching larger nonlinear detectors across three benchmarks and three LLMs."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [evaluation, efficiency, inference, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.34542 abs metadata and abstract (posted 2026-12-21). Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Internal-representation detectors can identify hallucinations in large language models, but many require costly post-generation processing. This paper proposes FLEET, a method that selectively ensembles linear probes trained on diverse internal representations and applies them on the fly during generation. By exploiting the linearity of the probes, FLEET accumulates scalar scores during generation without storing high-dimensional activations, preserving the predictions of its offline counterpart.

## Why it's in the Arsenal

Post-generation hallucination detectors add latency after the user has already waited for the answer, and nonlinear classifiers can be expensive to run at every step. FLEET matters for serving teams that have access to model internals and want early, low-overhead detection without large extra memory or a second model.

## Core Contribution

FLEET trains linear probes on diverse internal representations, selects the informative probes and ensembles them for hallucination detection. Because each probe is linear, its scalar contribution can be accumulated token by token during generation instead of storing high-dimensional activations for a later pass. The authors evaluate the detector across three benchmarks and three LLMs, compare it with substantially larger nonlinear detectors, test early answer-level prediction from a small fraction of each answer, and measure overhead across batch sizes from 1 to 64.

## Key Results

- Across three benchmarks and three LLMs, FLEET achieves hallucination detection accuracy comparable to substantially larger nonlinear detectors (2026).
- FLEET enables early prediction of answer-level hallucinations using only a small fraction of each generated answer (2026).
- Across batch sizes from 1 to 64, FLEET adds less than 1% generation-time overhead on average, with negligible additional GPU memory usage (2026).
- The online accumulation preserves the predictions of its offline linear-probe counterpart while avoiding the storage of high-dimensional activations (2026).

## Methodology

The authors train linear probes on diverse internal representations produced by a language model, select an informative subset and ensemble their scalar scores. Linearity allows the ensemble score to be updated during token generation without storing full activation vectors. They evaluate detection accuracy on three benchmarks and three LLMs against larger nonlinear detectors, measure how much of the answer is needed for early prediction, and benchmark runtime overhead and GPU memory for batch sizes from 1 to 64.

## Practical Applicability

If you serve a white-box model and want hallucination warnings while tokens stream, an ensemble of linear probes can be a low-overhead addition. Use the online score to trigger a verifier, citation check or fallback rather than blocking every generation, and validate the probe on your own domain because training and calibration are benchmark-dependent. The method needs hidden states, so it does not apply to black-box APIs; keep a separate groundedness check for those.

## Limitations & Critiques

FLEET requires access to internal model representations and trains probes for the specific model or family, so it cannot be deployed on black-box APIs without adaptation. The evaluation covers three benchmarks and three LLMs, and the abstract does not report calibration error, false-positive rates or confidence intervals. Early prediction from a small answer prefix may flag some answers that later become correct, so threshold selection matters. The overhead measurements cover batch sizes 1 to 64 under the tested setup, not a production serving stack with many concurrent requests. No code link was provided, and no independent reproduction was identified on 2026-12-28.

## Reproductions & Follow-up Work

No code or artifact link appears in the arXiv abstract checked on 2026-12-28, and no independent replication was found. The paper was posted on 2026-12-21. A replication could add calibration curves and false-positive rates at early prefixes, which the abstract does not report.

## Relation to the Arsenal

This detector relates to `fan-2026-halluhard` and `zhang-2026-relgraph-judge` on hallucination and claim verification, and to `leung-2026-citation-verifier` on source-grounded checks. It also connects to `chen-2026-cats-trajectory-scoring` and `li-2026-diagsafe` on internal-state diagnostics, and to `schwinn-2026-coin-flip-safety` because probe-based safety signals need their own reliability audit.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.34542)
- [arXiv](https://arxiv.org/abs/2612.34542)
