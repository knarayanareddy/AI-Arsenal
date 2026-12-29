---
id: chung-2026-kv-capacity-metastability
title: Understanding and Preventing KV Capacity Driven Metastability in Agentic LLM Serving
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Chung, E.
  - Ju, J. H.
  - Park, J.
  - Qureshi, M.
  - et al.
arxiv_id: '2612.38927'
arxiv_url: https://arxiv.org/abs/2612.38927
pdf_url: https://arxiv.org/pdf/2612.38927
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: KV demand grows superlinearly with load, and agentic serving can enter metastable collapse when a burst fills KV storage and eviction forces recomputation; RampMeter admission control restores almost 90% of calls to SLO.
key_contribution: Models KV-capacity-driven performance collapse in agentic LLM serving, identifies prefix-eviction and recomputation feedback as metastability, and proposes RampMeter admission control that restores almost 90% of calls within SLOs.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - caching
  - efficiency
  - agents
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Reviewed 2026-12-28. Official: arXiv:2612.38927 API metadata and abs page (posted 2026-12-23). No code repo linked. Abstract-level check; no full paper or hands-on run. No independent reproduction identified.'
---

## Overview

This paper studies GPU provisioning for LLM serving and the load sensitivity near capacity limits. For non-agentic serving, the authors develop an analytical model of decoding performance and show that active KV-cache demand grows superlinearly with request load, so a server can approach capacity even while GPU memory utilization is low. For agentic serving, they identify a more severe failure mode called metastability.

## Why it's in the Arsenal

- Explains why GPU memory utilization is not a sufficient signal for safe provisioning when agent sessions carry long KV contexts.
- Identifies a positive-feedback failure in agentic serving: a temporary burst fills KV storage, prefix eviction forces recomputation, and the collapse can persist after the burst ends.
- Proposes RampMeter, an admission policy tied to expected KV demand from open sessions, and evaluates it on two production agentic traces.

## Core Contribution

The paper separates two phenomena. In non-agentic serving, an analytical decoding model shows active KV demand growing superlinearly with request load, so capacity can bind below high GPU memory utilization. In agentic serving, a temporary arrival burst can exhaust KV storage; prefix KV eviction then forces subsequent calls to recompute their KV, creating a positive feedback loop that keeps performance collapsed long after the burst. RampMeter estimates the expected KV demand of open sessions and controls admission of new sessions so KV storage capacity is not exhausted.

## Key Results

- For non-agentic serving (2026), the analytical model shows active KV-cache demand grows superlinearly with request load, so a server can approach its capacity limit even when GPU memory utilization is low.
- For agentic serving (2026), a temporary arrival burst can push the server to its KV storage limit; prefix eviction forces recomputation, and the positive feedback loop can keep performance collapsed after the burst ends.
- Evaluated on two production agentic traces, RampMeter prevents metastable collapse and restores almost 90% of calls within their service-level objectives (2026).

## Methodology

The authors derive an analytical model of decoding performance to relate request load to active KV demand. They then analyse agentic serving traces and identify prefix KV eviction and recomputation as a feedback loop that produces metastability. RampMeter estimates expected KV demand for open sessions and gates admission of new sessions based on available KV storage. The evaluation uses two production agentic traces and measures how many calls meet their SLOs with and without RampMeter.

## Practical Applicability

If you operate agentic LLM serving, monitor KV-storage capacity and open-session context demand, not only GPU utilization. RampMeter suggests admission control that reserves KV headroom for open sessions and bursts instead of accepting every request until memory is full. Prototype the policy on your own traces and measure both SLO attainment and rejected or delayed sessions; you will need an estimator for per-session KV demand.

## Limitations & Critiques

- No code repository is linked in the arXiv metadata and no independent reproduction was identified as of 2026-12-28; this entry checks only the abstract and metadata.
- The abstract does not name the two production traces, serving engine, model sizes, SLO thresholds, or the throughput cost of admission control; rejected or delayed sessions are not quantified.
- RampMeter depends on an accurate estimate of expected KV demand for open sessions; estimation error under unusual workloads and multi-tenant fairness are not covered in the abstract.
- The metastability mechanism is studied for prefix reuse and eviction in agentic serving; systems without prefix caching or with different cache policies may see different dynamics.

## Reproductions & Follow-up Work

No code repository is linked in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28. Replicating the result requires an agentic serving stack with prefix KV reuse, a demand estimator, and access to comparable agentic traces.

## Relation to the Arsenal

This entry sits in inference-and-efficiency with KV-cache management and serving work such as `zou-2026-kvbuffer`, `feng-2025-evicpress`, `cai-2025-r-kv`, and `kwon-2023-pagedattention`. Those entries cover cache buffering, eviction, compression, and paged layouts; this paper focuses on capacity-driven instability in agentic serving and on admission control. It also relates to observability and SLO monitoring for agent systems.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.38927)
- [arXiv](https://arxiv.org/abs/2612.38927) — abstract and metadata checked 2026-12-28.
