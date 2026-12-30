---
id: "puri-2026-agent-filesystems-survey"
title: "Filesystems for AI Agents: A Survey of Architectural Patterns and Open Design Questions"
phase: "surveys"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Puri, R."
arxiv_id: "2612.31379"
arxiv_url: "https://arxiv.org/abs/2612.31379"
pdf_url: "https://arxiv.org/pdf/2612.31379"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "This survey compares 17 agent filesystem systems and 3 prototypes across six storage families, finding six recurring patterns such as copy-on-write at every layer and remote authority, plus eight open questions led by missing workload data."
key_contribution: "Surveys 17 deployed systems and three research prototypes for agent filesystems, classifies them into six families by the layer between file operations and stable storage, and names eight open storage questions including atomicity, provenance, and workload characterization."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - memory
  - data
  - research
  - new-arrival
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.31379 abs page (HTTP 200); posted 2026-12-18. Abstract-level review; no code URL listed and no independent reproduction identified. Survey covers 17 systems and 3 prototypes; systems were not individually tested."
---

## Overview

LLM agents increasingly keep working state in files: plans, notes, intermediate outputs and memory that must outlast a session. This survey argues that the resulting storage designs deserve a storage-systems analysis because the caller is different from a traditional application: it is a model, it may be unreliable, it runs in short-lived sandboxes and it operates at large scale. The paper surveys 17 such systems and three research prototypes, groups them into six families and compares them on substrate, interface, isolation, consistency, history and where the authoritative copy lives.

## Why it's in the Arsenal

- It treats agent memory that lives in files as a storage problem, not only a retrieval or prompt problem, and identifies the design choices that follow.
- It maps concrete systems into six families, giving engineers a vocabulary for comparing sandbox filesystems, database-backed stores and managed sync services.
- It lists eight open questions, including crash consistency, provenance and workload characterization, that are useful when writing requirements or evaluating a vendor.

## Core Contribution

The survey groups 17 systems and three research prototypes by what stands between an agent's file operation and stable storage. It compares them on six dimensions: substrate, interface, isolation, consistency, history and the location of the authoritative copy. From this comparison it extracts six patterns: copy-on-write rebuilt at every layer; control operations moved into the namespace; history retained where a conventional system would roll back; working copies kept local while authority stays remote; the writer denied the right to commit; and reclamation or conflict repair delegated to a model. It concludes with eight open design questions around atomicity, crash consistency, provenance, copy-on-write granularity, cache coherence, concurrency, state mobility and workload characterization.

## Key Results

The survey examines 17 systems and three prototypes and classifies them into six storage families (2026). It reports six recurring architectural patterns, including copy-on-write at every layer and a split between local working copies and remote authority (2026). It identifies eight unresolved questions, covering atomicity, crash consistency, provenance, cache coherence, concurrency, state mobility and workload characterization (2026). The author argues that the missing published mix of agent file operations is the most pressing gap, because several other questions depend on knowing that workload (2026).

## Methodology

The study is a storage-systems survey rather than an experimental benchmark. It selects 17 deployed systems and three research prototypes and groups them by the layer between an agent file operation and stable storage. The comparison uses six axes: substrate, interface, isolation, consistency, history and authoritative-copy location. Patterns are extracted across the six families, and open questions are derived from gaps in the reviewed designs. The paper is 13 pages with one figure and two tables; the abstract does not state a search protocol or selection criteria for the surveyed systems.

## Practical Applicability

If you are building an agent that keeps plans, notes or long-term memory in files, treat the workspace as a storage system: decide which copy is authoritative, what isolation each sandbox gets, how history is retained and who is allowed to commit changes. If multiple agents share a workspace, prefer namespaces, copy-on-write layers or branch-like isolation over a single mutable directory. Instrument the file operations your agent issues and record crashes, stale reads and merge conflicts, because this survey identifies workload characterization as the missing input for better designs.

## Limitations & Critiques

The survey covers 17 systems and three prototypes, a fast-moving sample that may exclude proprietary or newly released filesystems. It is single-authored, and the abstract describes no systematic search protocol or inclusion criteria; no system was tested in this review. The six families are an organizing model rather than a validated taxonomy with measured tradeoffs. The paper focuses on file-based working state and does not evaluate retrieval quality or compare vector memory with filesystem memory. No code or benchmark accompanies the survey, no independent replication was identified as of 2026-12-28, and workload results are explicitly called unpublished.

## Reproductions & Follow-up Work

The survey has no code or empirical artifact to reproduce, and no independent replication was found by 2026-12-28. Its clearest follow-up is to publish real or synthetic traces of agent file operations and use them to compare crash consistency, cache coherence and conflict rates across the six families. That workload dataset would let researchers test the architecture patterns instead of only describing them.

## Relation to the Arsenal

This survey connects storage architecture to memory systems discussed in `chen-2026-handymem` and to the broader agent-memory surveys already in the catalog. It also relates to `switzer-2026-llm-wiki-vs-raw-documents`, which compares compiled knowledge files with raw documents, and to `evals-in-production`-style guidance about keeping versioned artifacts outside model sessions. It is a useful reference when an agent's "memory" is files in a sandbox rather than a vector database.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.31379)
- [arXiv](https://arxiv.org/abs/2612.31379) — record and abstract checked 2026-12-28
