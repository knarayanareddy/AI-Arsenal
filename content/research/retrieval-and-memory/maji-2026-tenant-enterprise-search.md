---
id: "maji-2026-tenant-enterprise-search"
title: "TENANT: Tenant-specific Evolution of Nomenclature for Accurate Network Triggering in Agentic Enterprise Search"
phase: "retrieval-and-memory"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Maji, S."
arxiv_id: "2612.39876"
arxiv_url: "https://arxiv.org/abs/2612.39876"
pdf_url: "https://arxiv.org/pdf/2612.39876"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "TENANT learns tenant-specific enterprise search metadata from clustering and dissatisfaction feedback, ranking descriptors with UCB1 under a 300-token budget; two four-week A/B tests report higher CTR and lower dissatisfaction."
key_contribution: "Proposes TENANT, a self-evolving metadata framework for enterprise search that combines diversity-preserving clustering, a dissatisfaction-driven feedback loop, and a UCB1 descriptor ranking rule under a 300-token connector budget; reports a four-week A/B test."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - retrieval
  - agents
  - orchestration
  - evaluation
  - new-arrival
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.39876 abs page (HTTP 200); posted 2026-12-23; accepted at EACL 2027 Industry Track per comment. Abstract-level review; no code URL listed and no independent reproduction identified."
---

## Overview

Enterprise search and agentic connectors often rely on metadata that an administrator defines once. That static metadata misses tenant-specific terms, aliases and vernacular, but privacy rules can prevent hand-tuning a model for every tenant. TENANT is a self-evolving metadata framework that bootstraps tenant vocabulary with diversity-preserving clustering, then updates it from dissatisfaction feedback. Descriptors are ranked with a UCB1-style rule that shares click feedback across each routed profile while staying inside a 300-token budget per connector.

## Why it's in the Arsenal

- It addresses the vocabulary gap between global enterprise search metadata and tenant-specific language without per-tenant manual model tuning.
- It treats the metadata sent to a connector as a budgeted resource, enforcing a 300-token cap rather than appending every learned descriptor.
- It reports both offline macro-F1 and two sequential four-week user-randomized A/B tests, which is stronger evidence than a single offline ranking result.

## Core Contribution

TENANT targets enterprise search intent detection in which admin-defined metadata fails to capture tenant-specific aliases and privacy constraints block manual per-tenant tuning. It combines three mechanisms: diversity-preserving clustering for semantic bootstrapping, a dissatisfaction-driven feedback loop that learns organizational vernacular, and a UCB1-based ranking rule that shares click feedback across descriptors in each routed profile. The ranked descriptors are constrained to 300 tokens per connector. The paper evaluates this framework offline against a production baseline and in two sequential four-week, user-randomized A/B tests across five tenants.

## Key Results

- Offline, TENANT improved macro-F1 by 21.54% over the production baseline (2026).
- In the second four-week A/B test, updating tenant profiles rather than keeping the initial LLM extraction fixed increased click-through rate by 23.8% and reduced dissatisfaction by 34.4% (2026).
- Compounding the two phases yields estimated changes of +58.7% in click-through rate and -50.5% in dissatisfaction relative to production; the authors note this is not a direct comparison with the original baseline (2026).
- The evaluation covered five tenants across two sequential four-week tests and kept each connector's metadata within a 300-token budget (2026).

## Methodology

TENANT first bootstraps semantic descriptors through diversity-preserving clustering, then updates tenant profiles using a dissatisfaction-driven feedback loop that treats user complaints or failed interactions as signals. A UCB1-based ranker shares click feedback across descriptors within each routed profile and enforces a 300-token budget per connector. The offline evaluation compares macro-F1 with a production baseline. The online evaluation runs two sequential four-week A/B tests across five tenants, comparing fixed initial LLM extraction with profile updating.

## Practical Applicability

If your agentic enterprise search connector has a token budget and tenants use different names for the same things, consider learning descriptors from tenant feedback instead of maintaining one global ontology. Cap the metadata budget explicitly, and track both click-through and dissatisfaction so that a local relevance gain is not just a popularity effect. Because two sequential A/B tests produced a compounded estimate, plan a clean randomized holdout before claiming the full improvement in your own deployment.

## Limitations & Critiques

The evidence comes from one enterprise deployment with five tenants, so results may not extend to very small tenants or domains with little click feedback. The A/B tests are sequential, and the abstract reports a compounded estimate rather than a single direct comparison with the original production baseline. TENANT relies on click and dissatisfaction signals; cold-start tenants and privacy-preserving settings with limited feedback are not addressed in the abstract. No code, prompt set or tenant simulation is released, and no independent reproduction was identified by 2026-12-28. The paper does not report latency, the exact LLM extraction prompt or how feedback is scrubbed for privacy.

## Reproductions & Follow-up Work

The arXiv page lists no repository and no third-party replication was found by 2026-12-28. Follow-up work should publish a synthetic multi-tenant benchmark, report cold-start performance and privacy-preserving aggregation, and compare TENANT with static metadata and retrieval-only routing. A direct randomized test against the original baseline would also clarify how much of the compounded +58.7% click-through gain came from each phase.

## Relation to the Arsenal

TENANT connects to `noh-2026-graphrag-dual-index`, which also asks how to improve retrieval inside an existing search stack without adding a new store, and to `momtaz-2026-mutation-testing-rag`, which shows that evaluation design determines which pipeline failures become visible. It is also relevant to `switzer-2026-llm-wiki-vs-raw-documents`, where metadata and compiled representations change retrieval cost and accuracy.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.39876)
- [arXiv](https://arxiv.org/abs/2612.39876) — record and abstract checked 2026-12-28
