---
id: jiang-2026-agentic-memory-anatomy
title: "Anatomy of Agentic Memory: Taxonomy and Empirical Analysis of Evaluation and System Limitations"
phase: surveys
venue: arxiv-preprint
year: 2026
authors:
  - "Jiang, D."
  - "Li, Y."
  - "Wei, S."
  - "Yang, J."
  - "et al."
arxiv_id: "2602.19320"
arxiv_url: "https://arxiv.org/abs/2602.19320"
pdf_url: "https://arxiv.org/pdf/2602.19320"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: "This survey critiques agentic memory evaluation and systems, linking four memory structures to benchmark saturation, judge sensitivity, backbone-dependent accuracy, and latency/throughput overhead."
key_contribution: "It introduces a taxonomy of agentic memory systems based on four memory structures and empirically analyses how evaluation validity, backbone choice, and memory-maintenance cost limit current systems."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - memory
  - evaluation
  - research
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2602.19320 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W7131394947 (49 citations); Hugging Face Papers (https://huggingface.co/papers/2602.19320). Abstract/metadata check; no reproduction.'
---

## Overview

Anatomy of Agentic Memory examines why agentic memory systems often underperform their theoretical promise. Rather than proposing another memory architecture, it introduces a taxonomy based on four memory structures and then analyses evaluation and system limitations: benchmarks are often underscaled, metrics are misaligned with semantic utility, performance varies across backbone models, and system costs are frequently ignored. The paper is a survey with an empirical-analysis component, aimed at researchers and engineers who need to evaluate memory claims rather than only compare architectures.

## Why it's in the Arsenal

- It names concrete validity threats in memory evaluation: benchmark saturation, metric validity, judge sensitivity, and backbone dependence.
- It brings system-level concerns into memory comparison, including the latency and throughput overhead of maintaining memory.
- It links memory structure to observed limitations, which is more useful for diagnosis than a list of architectures.

## Core Contribution

The survey contributes a concise taxonomy of agentic memory systems based on four memory structures. It then connects each structure to empirical pain points that limit current systems. The first is benchmark saturation: existing tests can be too small or easy to separate memory designs. The second is metric validity and judge sensitivity: scores may not track semantic utility, and LLM judges can vary. The third is backbone-dependent accuracy: the same memory method can perform differently depending on the underlying model. The fourth is system overhead: maintaining memory adds latency and reduces throughput, costs that are often omitted from accuracy-focused comparisons. By tying these limitations back to memory structures, the paper explains why reported gains may not translate into reliable deployed systems.

## Key Results

- The survey proposes a taxonomy of agentic memory systems based on four memory structures and uses it to organize its empirical analysis (2026).
- It identifies benchmark saturation, metric validity, judge sensitivity, backbone-dependent accuracy, and memory-maintenance latency and throughput as key limitations of current memory systems (2026), according to the abstract.
- The paper reports no single new benchmark score; its contribution is the structured analysis of evaluation and system limitations across existing work.

## Methodology

The authors first review agentic memory systems and group them by four memory structures. They then analyse evaluation practices and system costs, focusing on whether benchmarks are large enough to avoid saturation, whether metrics track semantic utility rather than superficial overlap, how sensitive results are to judge choice, how backbone model choice changes accuracy, and what latency and throughput costs memory maintenance adds. By connecting each memory structure to these observed limitations, the survey builds an argument about why the field's empirical foundations are fragile. The abstract does not list the four structures, the benchmarks analysed, or the measurement setup; those details require the full paper.

## Practical Applicability

If you are comparing agent-memory systems or buying a memory layer, this paper means you should ask for more than an accuracy table. Check the benchmark size and saturation risk, whether the metric rewards semantic usefulness rather than surface match, which judge produced the scores, and whether the result holds across multiple backbone models. Measure memory-maintenance latency and throughput on your own workload, because read time alone understates the cost of a system that continuously writes and consolidates memories.

## Limitations & Critiques

The abstract does not name the four memory structures, the benchmarks used for the empirical analysis, or the magnitude of judge sensitivity and backbone variance, so the critique cannot be audited from the record alone. A survey's conclusions depend on which systems and papers were selected; the abstract does not state inclusion criteria or a cutoff date, and memory research moves quickly. The focus on limitations is valuable but does not establish a positive design recipe for reliable memory evaluation. No code repository or independent reproduction was identified as of 2026-12-26, and no third-party critique was identified in the arXiv record.

## Reproductions & Follow-up Work

No empirical result is reproduced because this is a survey with an analysis component; no companion code or benchmark release was identified in the arXiv record. The entry `du-2026-agent-memory-survey` complements it with a broader mechanism and application taxonomy, while this paper focuses on evaluation and system limitations.

## Relation to the Arsenal

This entry belongs in `surveys` and connects to memory research in `agents-and-reasoning` and `retrieval-and-memory`, including `du-2026-agent-memory-survey`, `karamchandani-2026-forged-reasoning-memory`, and `mouseli-2026-computation-not-memory`. It is a critical reference for evaluating memory products and projects in the catalog.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2602.19320)
- [arXiv](https://arxiv.org/abs/2602.19320) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2602.19320)
