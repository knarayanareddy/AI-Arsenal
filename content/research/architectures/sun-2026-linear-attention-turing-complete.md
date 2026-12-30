---
id: sun-2026-linear-attention-turing-complete
title: 'Linear-Attention Transformers Are Turing Complete: A Machine-Checked Proof in Lean 4'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Sun, S.
arxiv_id: '2612.39772'
arxiv_url: https://arxiv.org/abs/2612.39772
pdf_url: https://arxiv.org/pdf/2612.39772
code_url: https://github.com/sauceeeeage/linearTransformer_turingCompleteness
venue_url: null
practical_applicability: theoretical
reproduction_status: code-available
result_status: current
has_code: true
tldr: A Lean 4 proof shows single-layer linear-attention transformers can simulate any partial recursive function with exact rational arithmetic; fixed precision reduces them to regular languages.
key_contribution: Machine-checks Turing completeness for vanilla, normalized, and delta-rule linear attention under exact arithmetic, and identifies precision growth, O(log t) or O(t) bits, as the resource separating expressive power from finite-state behavior.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - research
  - transformers
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.39772 API metadata and abs page (posted 2026-12-22). Official code repo HTTP 200. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

This paper asks what linear-attention transformers can compute when softmax is replaced by a dot product and the past is stored in a fixed-size state matrix. It proves in Lean 4 that a single-layer linear-attention transformer can simulate any partial recursive function under exact rational arithmetic and greedy chain-of-thought decoding. The result holds for vanilla linear attention, normalized linear attention, and the delta rule.

## Why it's in the Arsenal

- Gives a formal expressivity result for linear attention, which recent production models use in many layers, rather than relying on informal analogies to recurrent networks.
- Shows that fixed precision changes the picture: the same models accept only regular languages, so precision is an explicit resource for state capacity.
- Includes a machine-checked Lean 4 formalization and compares the construction with deployed linear-attention models, making the assumptions inspectable.

## Core Contribution

For every partial recursive function f, the paper constructs one fixed single-layer linear-attention transformer that, given the prompt bos a^n and greedy chain-of-thought over exact rational numbers, halts exactly when f(n) is defined and outputs f(n) in unary. The proof simulates counter machines one token per step: the last token carries the machine's label and the attention state holds counters. A Lean proof of Minsky's theorem links counter machines to partial recursive functions. The construction works for vanilla, normalized, and delta-rule linear attention, and halting is undecidable for all three. With fixed precision the same models accept only regular languages; the construction needs O(log t) bits after t tokens for vanilla and normalized attention and O(t) bits for the delta rule.

## Key Results

- The paper proves in Lean 4 that vanilla linear attention, normalized linear attention, and delta-rule linear attention are Turing complete with exact rational arithmetic (2026).
- Fixed-precision versions accept only regular languages; the constructions need O(log t) bits after t tokens for vanilla and normalized attention and O(t) bits for the delta rule (2026).

## Methodology

The proof reduces counter-machine computation to greedy decoding in a single-layer linear-attention Transformer. The last input token encodes the machine label, while the fixed-size attention state encodes counters; each generated token updates the simulation. The authors formalize the construction in Lean 4, connect it to partial recursive functions through a machine-checked proof of Minsky's theorem, and compare the model components with deployed linear-attention models. They also prove the fixed-precision collapse to regular languages and state the bit-growth requirements.

## Practical Applicability

If you are choosing linear-attention or hybrid layers for long-context models, this paper means you should treat state precision as an explicit capacity budget instead of assuming a fixed-state layer is computationally weak in every regime. It is a theoretical result: exact rational arithmetic and unbounded decoding steps are idealizations, so the engineering question becomes how many bits your state carries at the context lengths and tasks you care about. Use it to frame precision ablations, not as a serving recipe.

## Limitations & Critiques

- The Turing-completeness result relies on exact rational arithmetic, unbounded time and steps, and a single-layer construction that is proved rather than trained; real accelerators use fixed precision.
- The result covers vanilla, normalized, and delta-rule linear attention, not every deployed variant such as gated, decayed, or hybrid attention with softmax layers.
- The delta rule needs O(t) bits after t tokens, which may be impractical at long contexts; the paper treats unbounded precision as an idealization of competence, not a deployment claim.
- No empirical language-modeling results are reported in the abstract, and no independent third-party checking of the Lean proof was identified as of 2026-12-28 beyond the linked repository. This entry checks abstract and metadata, not the proof scripts.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The Lean 4 repository at https://github.com/sauceeeeage/linearTransformer_turingCompleteness returned HTTP 200 on 2026-12-28. Replication would mean rebuilding the Lean formalization and checking the theorem statements in a fresh environment.

## Relation to the Arsenal

This entry belongs in architectures with other linear-attention papers such as `ackermann-2026-hadamard-linear-attention`, `guo-2025-log-linear-attention`, and `jolicoeur-martineau-2026-sliding-window-beats-linear-attention`. Those entries study attention mechanisms and their empirical tradeoffs; this work provides a machine-checked expressivity boundary. It also connects to foundational transformer theory such as `vaswani-2017-attention` and to state-space work such as `gu-2023-mamba`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39772)
- [arXiv](https://arxiv.org/abs/2612.39772) — abstract and metadata checked 2026-12-28.
- [Official Code](https://github.com/sauceeeeage/linearTransformer_turingCompleteness) — repository checked 2026-12-28.
