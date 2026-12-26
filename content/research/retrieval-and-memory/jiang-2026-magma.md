---
id: jiang-2026-magma
title: 'MAGMA: A Multi-Graph based Agentic Memory Architecture for AI Agents'
phase: retrieval-and-memory
venue: acl
year: 2026
authors:
  - 'Jiang, D.'
  - 'Li, Y.'
  - 'Li, G.'
  - 'Li, B.'
arxiv_id: '2601.03236'
arxiv_url: https://arxiv.org/abs/2601.03236
pdf_url: https://arxiv.org/pdf/2601.03236
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'MAGMA stores each agent memory item across separate semantic, temporal, causal and entity graphs and uses policy-guided traversal instead of flat similarity search, reporting gains on LoCoMo and LongMemEval.'
key_contribution: 'Represents agent memory in multiple orthogonal graphs (semantic, temporal, causal, entity) and makes retrieval a query-adaptive traversal over those views, decoupling memory representation from retrieval policy to improve interpretability and long-horizon reasoning.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - memory
  - agents
  - rag
  - graphs
  - retrieval
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2601.03236 abs/HTML, ACL 2026 record. Independent: OpenAlex https://openalex.org/W7166853577 (97 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

MAGMA argues that a single semantic-similarity index mixes temporal order, causal links and entity relationships into one opaque store, making it hard to align retrieved evidence with what a query actually asks. The paper proposes a memory architecture that stores each memory item across four orthogonal graphs: semantic, temporal, causal and entity. Retrieval becomes policy-guided traversal over those relational views, so an agent can choose which dimensions matter for a query and trace why evidence was selected.

## Why it's in the Arsenal

- It offers a concrete alternative to flat vector memory for agents that need temporal precedence, causal dependencies or entity tracking rather than vocabulary similarity alone.
- Decoupling memory representation from retrieval policy makes retrieval paths inspectable, which helps debugging long-horizon agent failures.
- It evaluates on LoCoMo and LongMemEval, the two common long-term memory benchmarks, so results are positioned against other memory systems.

## Core Contribution

The paper's design separates how memory is represented from how it is retrieved. Each item is linked through semantic, temporal, causal and entity graphs instead of being flattened into a single embedding store. At query time a policy selects and traverses the relevant relational views, constructing structured context from joined evidence. The authors present this as transparent reasoning paths and fine-grained control over what the agent recalls.

## Key Results

- MAGMA represents every memory item across orthogonal semantic, temporal, causal and entity graphs, rather than using monolithic semantic similarity over one store (2026).
- Retrieval is formulated as policy-guided traversal over those relational views, enabling query-adaptive selection and structured context construction with traceable paths (2026).
- According to the paper, MAGMA consistently outperforms state-of-the-art agentic memory systems on LoCoMo and LongMemEval for long-horizon reasoning tasks; the abstract does not report the margin (2026).

## Methodology

The memory store maintains several graph indexes over the same items, each expressing a different relation type. A query-facing policy chooses how to move across these views, and traversal collects memory items that satisfy the query's intent while preserving order or causal dependency where relevant. The retrieved set is assembled into structured context for the LLM. The evaluation uses two established agent-memory benchmarks covering long conversations and long-horizon reasoning, comparing MAGMA with other memory-agent systems.

## Practical Applicability

If agent memory retrieval fails on questions about what happened before what, why an action followed an event, or which entity a fact belongs to, consider query-specific graph traversal rather than increasing top-k from a vector index. Even a lighter version that keeps temporal and entity edges separate from semantic edges can improve traceability. Instrument the traversal paths in production so you can see which relation produced the evidence; otherwise a multi-graph store adds complexity without an audit trail.

## Limitations & Critiques

Only the abstract was checked, so this entry does not verify absolute scores, the exact baseline list, graph construction cost, memory footprint or how errors propagate when graph edges are wrong. LoCoMo and LongMemEval are conversational benchmarks; MAGMA's advantage for tool-use traces, code repositories or very large enterprise stores is untested here. Building and maintaining four graph indexes can be costly, and no code repository was linked on the arXiv page. No independent reproduction was identified as of 2026-12-26.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv abstract page listed no code repository, so graph schemas and traversal policies need to be recovered from the full paper or author follow-ups. Later memory papers could compare policy-guided traversal with simpler metadata filtering; no such comparison is claimed here.

## Relation to the Arsenal

MAGMA extends ideas from MemGPT, MemGPT-style paging, GraphRAG, RAPTOR and recent memory agents such as RepeatMem and MemT-1.0. Use it with the MemoryAgentBench evaluation to test whether graph structure actually improves the competencies a deployment needs.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2601.03236)
- [arXiv](https://arxiv.org/abs/2601.03236)
