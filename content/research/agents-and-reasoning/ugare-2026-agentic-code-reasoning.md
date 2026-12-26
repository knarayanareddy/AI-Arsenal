---
id: ugare-2026-agentic-code-reasoning
title: "Agentic Code Reasoning"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Ugare, S."
  - "Chandra, S."
arxiv_id: "2603.01896"
arxiv_url: "https://arxiv.org/abs/2603.01896"
pdf_url: "https://arxiv.org/pdf/2603.01896"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "Semi-formal reasoning asks a coding agent to state premises, trace execution paths, and derive conclusions as a checkable certificate, raising patch-equivalence accuracy from 78% to 88% on curated examples and to 93% on real agent patches."
key_contribution: "It introduces semi-formal reasoning for execution-free code analysis and evaluates it on patch equivalence, fault localization, and code question answering, showing that structured certificates improve all three and can approach the reliability needed for execution-free RL rewards."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - code-gen
  - evaluation
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2603.01896 (title, authors and abstract checked via arXiv API). Independent: Hugging Face Papers (https://huggingface.co/papers/2603.01896) confirms paper record; abstract-level review, no reproduction attempted."
---

## Overview

Agentic Code Reasoning studies whether coding agents can inspect a codebase and reason about its semantics without running it. The paper proposes semi-formal reasoning: a structured prompt that makes the agent state explicit premises, trace execution paths, and derive a formal conclusion, in contrast with unstructured chain-of-thought that can skip cases or make unsupported claims. The authors test this on patch equivalence verification, fault localization, and code question answering, where an execution-free certificate can be useful for review and reward modeling.

## Why it's in the Arsenal

- It gives coding-agent builders a concrete alternative to execution-only checks when running code is costly, unsafe, or unavailable, such as RL reward models or static review pipelines.
- The evaluation includes both curated examples and real agent-generated patches, which matters because synthetic patch pairs may be easier than real diffs.
- It connects prompt structure to measurable accuracy gains across three different code-understanding tasks, rather than reporting a single benchmark.

## Core Contribution

The paper's core idea is to make agent reasoning checkable by construction. In semi-formal reasoning, the agent builds premises about the code, traces relevant execution paths, and reaches a conclusion that is supported by those steps, so the output functions as a certificate rather than a free-form explanation. The authors position this as a middle ground between informal chain-of-thought and full formal verification: it does not require a proof assistant, but it constrains the model to expose the case analysis and dependencies behind a verdict. The paper evaluates that structure on patch equivalence, fault localization, and code question answering, arguing that improved semantic reasoning can support execution-free RL rewards and code review.

## Key Results

- For patch equivalence, semi-formal reasoning improved accuracy from 78% to 88% on curated examples and reached 93% on real-world agent-generated patches (2026).
- For code question answering on RubberDuckBench, semi-formal reasoning achieved 87% accuracy (2026).
- For fault localization on Defects4J, semi-formal reasoning improved Top-5 accuracy by 5 percentage points over standard reasoning (2026).
- The authors describe the real-patch result as approaching the reliability needed for execution-free reinforcement-learning reward signals; this is their interpretation, not an established production guarantee.

## Methodology

The method is a prompting and output-structure intervention. Instead of answering directly with informal reasoning, the agent is asked to write explicit premises about the relevant code and inputs, trace the execution paths that matter for the question, and derive a formal conclusion from those traces. For patch equivalence, the agent compares the behavior of two patches under those premises; for fault localization, it traces suspicious paths and produces a ranked set; for code question answering, it reasons from source semantics to an answer. The paper reports results against standard reasoning baselines on curated and real patches, RubberDuckBench, and Defects4J. The abstract does not specify the underlying models, sampling budgets, or prompt examples, so the mechanism is reproducible only after reading the full paper for those choices.

## Practical Applicability

If you use a coding agent to review patches without executing them, this paper means you should ask for a structured certificate: premises, execution paths, and a conclusion that can be checked line by line, instead of accepting a free-form opinion about whether two patches are equivalent. That structure is especially useful in RL pipelines or pre-commit review where running every patch is too expensive or unsafe. Keep runtime tests as the final gate for high-stakes merges; semi-formal reasoning reduces avoidable reasoning errors but does not prove semantic equivalence.

## Limitations & Critiques

The abstract does not identify the base models, reasoning budgets, or dataset construction details, so the size of the gain may depend on the backbone and on how familiar the prompt format is to it. Semi-formal reasoning is still generated by a language model: an explicit premise or execution trace can be wrong, and a fluent certificate is not a machine-checked proof. Patch equivalence is tested on curated examples and agent-generated patches, but the paper does not report precision/recall on benign edits or adversarial mutations from the abstract. Execution-free results on RubberDuckBench and Defects4J may not transfer to multi-language repositories or to tasks where runtime side effects define correctness. No code repository or independent reproduction was identified as of 2026-12-26.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. The paper is a 2026 preprint; no follow-up work was listed in the arXiv API record. It relates to code-generation and agentic repair research in the catalog, but those entries use execution-based harnesses rather than a semi-formal certificate.

## Relation to the Arsenal

This entry belongs in `agents-and-reasoning` with code-focused agents and reasoning work, and it also relates to evaluation entries that measure coding agents. It pairs with `yang-2024-swe-agent` in this catalog as a contrasting execution-free analysis method, and with coding-agent projects in the projects vertical. No official implementation was verified, so no project entry is linked.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2603.01896)
- [arXiv](https://arxiv.org/abs/2603.01896) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2603.01896)
