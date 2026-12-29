---
id: sarantinos-2026-marlin-recurrent-kv-memory
title: 'Marlin: Recurrent KV Memory for Looped Language Models'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - Sarantinos, K.
  - Sarantinos, G.
arxiv_id: '2612.39723'
arxiv_url: https://arxiv.org/abs/2612.39723
pdf_url: https://arxiv.org/pdf/2612.39723
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Marlin adds parameter-free recurrent KV memory to looped LMs: projecting hidden states onto the embedding manifold and writing virtual KV slots lifts unseen two-hop accuracy from 0% to 95.5-99.6% after brief fine-tuning.'
key_contribution: Identifies why looped LMs fail two-hop queries without chain-of-thought and adds a parameter-free mechanism that projects hidden states back to the embedding manifold and stores them in virtual prefix KV slots.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - caching
  - reasoning
  - inference
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.39723 API metadata and abs page (posted 2026-12-23). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

Looped language models reuse shared Transformer blocks per token but, according to this paper, achieve 0.0% accuracy on unseen zero-leakage two-hop queries without chain-of-thought. The authors trace the failure to hidden states that leave the input embedding manifold and to in-place updates that lack KV memory slots separating intermediate state from the prompt. Marlin adds a recurrent KV memory mechanism for looped decoding.

## Why it's in the Arsenal

- Provides a mechanistic explanation and a lightweight fix for a concrete reasoning failure in looped language models.
- Uses a parameter-free mechanism with virtual KV slots and reports large gains across four open-weight looped models after brief fine-tuning.
- Reports much faster short-prompt decoding than a fixed 24-token chain-of-thought and documents specific limits on standard reasoning benchmarks.

## Core Contribution

Marlin has two phases. First, it projects hidden states onto the input embedding manifold through differentiable soft decoding so that states exiting a loop resemble input embeddings. Second, it writes those states into virtual prefix KV slots after the start token, giving later loops a place to read intermediate results without updating the prompt in place. Ablations show both parts are necessary: raw hidden states in the same prefix slots give zero accuracy, and retrofitting in-place DiscoLoop during brief fine-tuning reaches only 1.7-3.7%.

## Key Results

- Across four open-weight looped models (2026), brief Marlin fine-tuning raises unseen two-hop accuracy to 95.5-99.6% with 96-100% causal swap flips; single-slot Marlin reaches 85.2% on Ouro without bridge supervision.
- Overwriting one fixed register on Markovian chains maintains 100% zero-shot accuracy up to 100 hops after short-chain training; on unseen Wikipedia relations it raises conditioned composability to 83.0% (2026).
- On short prompts on an H100, four-slot decoding runs 6.3-7.0x faster than fixed 24-token chain-of-thought (2026).

## Methodology

Marlin is parameter-free. It applies differentiable soft decoding to project loop-exit hidden states onto the input embedding manifold, then writes the projected states into virtual prefix KV slots placed after the start token. Later loops attend to these slots to resolve a second hop without explicit chain-of-thought. The paper evaluates four open-weight looped models, runs ablations that remove either phase, tests Markovian chains up to 100 hops, checks causal swap sensitivity, and measures short-prompt decoding speed on an H100 against 24-token chain-of-thought.

## Practical Applicability

If you work with looped language models on multi-hop or relational queries, Marlin is a candidate to compare with chain-of-thought prompting and with standard fine-tuning. It requires brief task fine-tuning and access to the model's hidden states and KV layout, so it is not an inference-only switch. Check the paper's reported weak spots before committing: GSM8K, CRUXEval, and some relational splits remain limited.

## Limitations & Critiques

- Marlin requires brief fine-tuning and model-level access to inject virtual prefix KV slots; the abstract does not show a training-free or serving-engine-only path.
- The authors report documented limits on GSM8K, CRUXEval, low-data Greek, sparse SOCRATES coverage, and unmasked Wikipedia swaps, so the method does not solve general reasoning.
- The 6.3-7.0x speedup is measured on short prompts on an H100 against fixed 24-token chain-of-thought; long prompts and batched serving are not covered by that number.
- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28. The evaluation is abstract-level here, not a full audit of all tables or baselines.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replicating Marlin requires the four looped-model checkpoints, a differentiable soft decoder, and a way to insert and read virtual prefix KV slots during decoding.

## Relation to the Arsenal

Marlin belongs in architectures with the catalog's looped-transformer work, including `feng-2026-recurloop-transformer`, `tian-2026-looptitan`, and `lu-2026-loopmax`. It also connects to `li-2026-looped-kv-cache-reuse`, which studies how looped models read and write KV caches, and to KV-cache entries in inference-and-efficiency such as `kwon-2023-pagedattention`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39723)
- [arXiv](https://arxiv.org/abs/2612.39723) — abstract and metadata checked 2026-12-28.
