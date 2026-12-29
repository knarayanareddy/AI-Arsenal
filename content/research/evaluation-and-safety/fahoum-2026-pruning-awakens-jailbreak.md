---
id: fahoum-2026-pruning-awakens-jailbreak
title: "Pruning Awakens the Jailbreak: Training-Free Pruning-Activated Backdoors in Safety-Aligned Language Models"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Fahoum, Z."
  - "Ali, A."
  - "Wolf, L."
  - "Sharif, M."
arxiv_id: "2612.38785"
arxiv_url: "https://arxiv.org/abs/2612.38785"
pdf_url: "https://arxiv.org/pdf/2612.38785"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: "A supply-chain attack can hide a jailbreak in open-weight model weights using only closed-form edits; the model looks safe until a user applies standard pruning, which activates harmful compliance."
key_contribution: "Introduces PAJ, a training-free pruning-activated jailbreak that places a dormant exploit on pruning-resistant weights and a cancelling repair on pruning-sensitive weights, showing standard pruning can sharply raise attack success while preserving benchmark accuracy."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [security, quantization, alignment, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.38785 abs metadata and abstract (posted 2026-12-23). Comment: Main Conference EACL 2027. Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

This paper introduces PAJ (Pruning Awakens the Jailbreak), a supply-chain attack that embeds a dormant vulnerability into an open-weight language model through closed-form weight edits rather than fine-tuning. The released model keeps attack success low on standard safety benchmarks, close to the unmodified model, but applying ordinary pruning activates the hidden exploit and makes the model comply with harmful requests. The authors test four models and three pruning algorithms and report that language-model accuracy benchmarks stay close to the unmodified baseline.

## Why it's in the Arsenal

Safety evaluations often run on the full-precision, unpruned release, while users later prune or compress the model for their hardware. PAJ shows that safety measured before pruning may not predict safety after pruning, which changes how open-weight releases and model-supply chains should be evaluated.

## Core Contribution

PAJ exploits the linear geometry of refusal in weight space. It places an injection on weights that resist pruning and a cancelling repair on weights that pruning is likely to remove; both are computed in closed form from cached activations. Before pruning, the repair suppresses the injection; after pruning removes the repair, the exploit activates and harmful-request compliance rises. The embedding procedure requires neither fine-tuning nor a GPU, according to the abstract.

## Key Results

- Across four models and three pruning algorithms, attack success rate increases sharply after pruning while MMLU, HellaSwag and ARC remain close to the unmodified baseline (2026).
- Before pruning, the backdoored model keeps attack success low on standard safety benchmarks, close to the unmodified model, so a pre-deployment check can miss the latent vulnerability (2026).
- Embedding the vulnerability through PAJ uses only closed-form weight edits and is cheap enough to be done without a GPU (2026).
- The paper frames PAJ as a supply-chain threat to open-weight releases rather than a request-level jailbreak that works on an unmodified model (2026).

## Methodology

The authors identify weights that are resistant to pruning and weights that pruning is likely to alter, using cached activations. They compute a closed-form injection placed on pruning-resistant weights and a cancelling repair placed on pruning-sensitive weights. They then evaluate attack success on standard safety prompts before and after pruning across four models and three pruning algorithms, and measure remaining capability on MMLU, HellaSwag and ARC. No training loop or GPU is needed for the weight edit per the abstract.

## Practical Applicability

If you ship or consume open-weight models, run safety red-teaming after the exact pruning or compression pipeline you will deploy, not only on the base release. Log model provenance and inspect weight differences when providers release fine-tuned or edited variants. Pruning pipelines should re-run safety evaluations and retain an unpruned reference for comparison. Do not assume that a model that passes a safety benchmark before pruning will behave the same after standard compression.

## Limitations & Critiques

The abstract does not name the four models, the three pruning algorithms or the absolute attack-success rates, so the effect size cannot be audited from the metadata alone. The attack models an open-weight supply-chain adversary that can distribute modified weights; it does not evaluate defenses such as weight-signing, backdoor scanners or post-pruning alignment repair. The accuracy benchmarks checked in the abstract are MMLU, HellaSwag and ARC, not a complete capability suite, and the work appears as an EACL 2027 accepted paper per comment without a proceedings link. No public code was linked, and no independent reproduction was identified on 2026-12-28.

## Reproductions & Follow-up Work

No implementation or independent replication was identified in the arXiv record on 2026-12-28. The paper was posted on 2026-12-23 and is marked as accepted to EACL 2027 main conference in the arXiv comment. A concrete follow-up would test whether post-pruning safety evaluations detect PAJ across other pruning methods and whether weight-difference audits flag the dormant repair.

## Relation to the Arsenal

This threat connects to `mohammadmirzaei-2026-osguard` and `li-2026-adr-agentic-security` on model and agent supply-chain security, and to `zou-2025-ai-agent-red-teaming` for red-team framing. It also complements `schwinn-2026-coin-flip-safety` because both papers examine how safety verdicts can change when the evaluation condition changes, here from unpruned to pruned weights.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.38785)
- [arXiv](https://arxiv.org/abs/2612.38785)
