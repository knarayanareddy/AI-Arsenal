---
id: dezoort-2026-incidence-transformers
title: 'Incidence Transformers: Scalable Hypergraph Attention for Relational Reasoning'
phase: architectures
venue: arxiv-preprint
year: 2026
authors:
  - DeZoort, G.
  - Frankenthal, A.
  - Hanin, B.
arxiv_id: '2612.32442'
arxiv_url: https://arxiv.org/abs/2612.32442
pdf_url: https://arxiv.org/pdf/2612.32442
code_url: null
venue_url: null
practical_applicability: low
reproduction_status: no-code
result_status: current
has_code: false
tldr: Incidence transformers treat hyperedges as tokens updated beside entities, with structure-masked attention and a CoupledP parameterization; they reach 69.8-70.0% full-event efficiency on HyPER with one transferred learning rate.
key_contribution: Represents arbitrary-order hypergraph relationships as hyperedge tokens in a coupled, structure-masked attention mechanism, and derives CoupledP so one learning rate transfers from 12M to 177M parameters.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - attention
  - transformers
  - research
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.32442 API metadata and abs page (posted 2026-12-19). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

Incidence transformers target scientific problems with hierarchical or multi-way relationships. Standard Transformers learn relational structure only implicitly. The paper models relationships of any order as hyperedge tokens that are updated on equal footing with the entities they connect. Attention is coupled across token orders and masked to the input hypergraph.

## Why it's in the Arsenal

- Adds an explicit hypergraph inductive bias to attention instead of forcing relational structure through feature tokens alone.
- Derives a parameterization that lets one learning rate transfer across model sizes from 12 million to 177 million parameters, reducing tuning cost.
- Reports a concrete scientific result on the HyPER full-event reconstruction benchmark, although applicability to general LLM workloads is limited.

## Core Contribution

The architecture represents a hypergraph by interleaving entity tokens and hyperedge tokens, then couples attention across token orders while masking it to the incidence structure of the input. The authors derive CoupledP, a parameterization under which a single learning rate tuned on a small model remains optimal for every loss term as the model grows from 12 million to 177 million parameters. With no retuning, incidence transformers reach 69.8% full-event efficiency on HyPER; training on up to four times the data retains learning-rate transfer and raises that to 70.0%.

## Key Results

- With no retuning (2026), incidence transformers achieve 69.8% full-event efficiency on the HyPER benchmark for reconstructing all-hadronic ttbar decays at the Large Hadron Collider.
- Training on up to four times HyPER's data retains learning-rate transfer, removes overfitting, and raises the efficiency to 70.0% (2026).

## Methodology

The input is a hypergraph with entities and hyperedges; hyperedge tokens are added and updated alongside entity tokens. Attention is coupled across token orders and masked according to hypergraph incidence, so tokens exchange information only through existing relationships. CoupledP reparameterizes the model so one learning-rate choice remains optimal as width or depth grows. Experiments scale from 12M to 177M parameters on HyPER, compare full-event efficiency, and repeat training with up to four times the data.

## Practical Applicability

If you work with hypergraph-structured scientific data, incidence transformers are a relevant architecture to compare with graph neural networks and standard Transformers. For ordinary language, agent, or serving workloads, the paper offers little direct guidance: the contribution is a domain-specific relational architecture and a parameterization trick. Consider the learning-rate-transfer idea separately from the HyPER-specific result.

## Limitations & Critiques

- The empirical result is one particle-physics benchmark (HyPER); transfer to other hypergraph tasks, general language modeling, or production inference is not shown in the abstract.
- Scaling experiments stop at 177 million parameters, far below modern language models, so it is unclear whether CoupledP's learning-rate transfer holds at much larger sizes.
- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28; this entry checks only the abstract and metadata.
- The four-times-data run raises efficiency only from 69.8% to 70.0% and its extra compute is not quantified in the abstract; latency, memory, and serving costs are not reported.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replicating the result requires the HyPER dataset, the incidence-attention implementation, and the CoupledP parameterization to test learning-rate transfer.

## Relation to the Arsenal

This entry sits in architectures as a domain-specific attention variant rather than a general long-context efficiency method. It is distinct from sparse and linear-attention papers such as `yuan-2025-native-sparse-attention` and `ackermann-2026-hadamard-linear-attention`, and it builds conceptually on standard attention from `vaswani-2017-attention`. It has no close equivalent among the catalog's MoE or serving entries.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.32442)
- [arXiv](https://arxiv.org/abs/2612.32442) — abstract and metadata checked 2026-12-28.
