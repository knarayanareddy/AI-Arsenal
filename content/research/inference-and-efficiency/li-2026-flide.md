---
id: li-2026-flide
title: 'Flide: Accelerating Decision Inference with Exact State Forking'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Li, B.
  - Song, J.
  - Fei, H.
  - Hsu, W.
  - et al.
arxiv_id: '2610.42148'
arxiv_url: https://arxiv.org/abs/2610.42148
pdf_url: https://arxiv.org/pdf/2610.42148
code_url: https://github.com/OmniJev/flide
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: An exact inference engine for decision models that flattens request trees into one token stream using ForkAttention over GPU-resident metadata, answering queries up to 9.5x faster than vLLM and SGLang while staying closest to a float32 reference.
key_contribution: Decouples a decision request's logical tree structure from physical execution in a single flattened stream, with ForkAttention navigating dependencies across standard attention and recurrent Gated DeltaNet layers while preserving exact isolated-forward semantics.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - inference
  - efficiency
  - agents
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Decision models such as Jev provide lightweight categorical reasoning for fast System One execution in LLM agent systems. Generation-oriented inference engines serve these workloads poorly, either recomputing shared prefixes or distorting output probabilities. Flide is an exact inference engine that decouples the logical tree structure of a decision request from its physical execution in a single flattened token stream.

## Why it's in the Arsenal

- It targets a real serving bottleneck in decision-tree style LLM reasoning, where many branches share prefixes and generation engines waste work or lose exactness.
- The guarantee that every branch matches an isolated forward pass in exact arithmetic is important for applications where small probability distortions change the selected action.

## Core Contribution

Flide introduces ForkAttention, which navigates request dependencies using GPU-resident indices across both standard attention and recurrent Gated DeltaNet layers. This guarantees in exact arithmetic that every query branch evaluates identically to an isolated forward pass. Representing branch topologies directly in GPU-resident metadata lets the engine handle diverse request mixtures with a compact set of pre-recorded execution graphs, and long agent histories can resume from checkpoints saved in earlier passes.

## Key Results

- Evaluations on public hybrid and decision models show Flide answering queries up to 9.5 times faster than vLLM and SGLang.
- Flide stayed closest to a float32 reference in total variation distance among the compared engines.
- It preserves exact arithmetic equivalence per branch while supporting expanding agent histories through checkpoint resumption and compact pre-recorded execution graphs.

## Methodology

The engine flattens a logical decision tree into one physical token stream and encodes branch dependencies in GPU-resident metadata. ForkAttention uses those indices in standard attention and recurrent Gated DeltaNet layers so each branch computes the same result as an isolated forward pass. Evaluation compares throughput against vLLM and SGLang on public hybrid and decision models and measures probability deviation from a float32 reference in total variation distance.

## Practical Applicability

If your agent uses decision models with branching categorical reasoning, Flide is a specialised serving option: it keeps exact branch semantics while avoiding repeated prefix work. Check kernel and model support first, because Gated DeltaNet and hybrid attention layers require custom handling; benchmark both latency and probability fidelity on your model rather than assuming the headline speedup applies unchanged.

## Limitations & Critiques

The abstract evaluates public hybrid and decision models, not general text generation, and reports relative speedups without workload details or tail-latency numbers. Exactness is in exact arithmetic; hardware floating-point and kernel implementation can still introduce small differences, and the method requires engine modifications. The arXiv metadata does not list a code link, but the project page links the official GitHub repository (OmniJev/flide) and package releases; the repository was reachable on 2026-12-25. No independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The project page at flide.org links the official GitHub repository (OmniJev/flide), PyPI package and documentation; the repository was reachable on 2026-12-25.

## Relation to the Arsenal

Flide belongs in inference-and-efficiency and connects to agent-system work on decision models and System One execution. It complements general serving engines by addressing a branch-heavy workload they were not designed for.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.42148)
- [arXiv](https://arxiv.org/abs/2610.42148) — abstract and submission history checked 2026-12-25.
- [Project Page](https://flide.org/)
- [Code](https://github.com/OmniJev/flide) — official repository linked from the project page; reachable 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2610.42148)
