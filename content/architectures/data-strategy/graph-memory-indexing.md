---
id: "graph-memory-indexing"
title: "Agent Memory Indexing: Raw Event Search vs Compiled Wiki vs Dual-Index Graph Triplets vs Executable Procedures"
category: "data-strategy"
decision_type: "spectrum"
decision_summary: "Choose how agent experience is stored and retrieved: raw turns with search, compiled wiki pages, graph triplets in a second index, or executable procedural memory."
approaches:
  - name: "Raw Event Store With Retrieval and Selection"
    description: "Store raw turns or records as they arrive, then retrieve, rerank, and select a small set for the prompt. HandyMem uses no LLM on its write path and reranks turns with a cross-encoder; AdaMem learns to select and order distinct memories."
    when_to_use:
      - "Write latency, energy, privacy, or fact freshness matter more than a clean pre-written summary."
      - "You can add retrieval and selection controls so noisy or irrelevant records do not crowd the prompt."
    when_not_to_use:
      - "The raw stream is dominated by duplicates and contradictions that you cannot filter at retrieval time."
      - "The application requires a human-readable curated memory page rather than an event log."
    tradeoffs:
      cost: "Low on writes: HandyMem avoids LLM calls on the write path and runs on Android, iPhone, and Raspberry Pi 5."
      latency: "HandyMem's new turn is searchable moments after arrival; retrieval adds a cross-encoder rerank step."
      accuracy: "AdaMem raises ALFWorld success from 53.2% to 54.6% over Memento with Qwen3-32B-Instruct by selecting and ordering distinct examples."
      complexity: "Medium: retrieval, deduplication, and selection policy must be tuned."
      reliability: "Memory can hurt: Memory in the Last Place reports that an unsuitable record can make a coding agent fail a task it would solve alone."
  - name: "Compiled LLM Wiki"
    description: "Use an LLM agent to compile cross-referenced topic pages from documents, then answer from the wiki. A 150-600 document study measured claim recall and attributed missing facts to source, compilation, retrieval, or answer stages."
    when_to_use:
      - "Queries are read-heavy and you can amortise a one-time compilation across many questions."
      - "You can attribute failures by stage and monitor compilation loss as the corpus grows."
    when_not_to_use:
      - "Documents change faster than you can recompile, or the corpus is small enough that raw retrieval is already cheap."
      - "You expect a wiki to lower total cost without measuring the superlinear compile cost."
    tradeoffs:
      cost: "One-time compilation grows superlinearly with corpus size, although wiki retrieval used about half the query tokens of raw retrieval."
      latency: "Query-time retrieval is cheaper in tokens, but compilation is a batch job before answers are available."
      accuracy: "No systematic wiki advantage across corpus sizes: only two of eight comparisons were significant and they pointed in opposite directions."
      complexity: "High: compilation, page maintenance, and per-stage attribution."
      data-requirements: "A document corpus and enough query volume to justify compiling and refreshing topic pages."
  - name: "Dual-Index Graph Triplets on a Search Engine"
    description: "Extract (subject, relation, object) triplets with an LLM and index them separately in the same text-search engine used for documents. Retrieve them through the existing BM25, dense, and reranker pipeline without adding a graph database or traversal engine."
    when_to_use:
      - "You already operate a text-search engine and want GraphRAG-style relational evidence without a new graph store."
      - "You can evaluate on a stable corpus and keep the triplet index separate from document bodies."
    when_not_to_use:
      - "You need deep multi-hop traversal or graph algorithms that a flat search index cannot express."
      - "You plan to paste triplets into document bodies; the study reports that inlining lowered retrieval below the text-only baseline."
    tradeoffs:
      cost: "Medium: extraction and a second index, but no graph database or traversal service."
      latency: "Uses the existing hybrid retrieval pipeline; triplet lookup adds another index query and rerank candidate set."
      accuracy: "On a fixed 26K-document Korean support corpus, a separate triplet index raised recall@10 by 9.1 points on a 762-query gold set; inlining the same triplets hurt retrieval."
      complexity: "Medium: extraction quality, triplet serialization, and index synchronisation must be managed."
      flexibility: "Limited to what the search engine can rank; graph traversal queries need a different store."
  - name: "Executable Procedural Memory"
    description: "Represent reusable experience as executable programs that compare decision contexts and compute return-grounded action values. Memory as Program exposes traces through a symbolic interface so memory can affect action admissibility, not only advise the model in prose."
    when_to_use:
      - "The same class of task recurs and past outcomes can be encoded into a checkable procedure or policy."
      - "You can validate the program on held-out contexts before letting it shape tool calls."
    when_not_to_use:
      - "The memory is mostly changing facts or one-off observations rather than repeatable procedures."
      - "You cannot test the program or bound the harm of a wrong action."
    tradeoffs:
      cost: "Medium: authoring and maintaining executable procedures instead of prompt snippets."
      latency: "Program execution can be fast; retrieving and interpreting the right procedure adds a lookup step."
      accuracy: "Makes memory influence explicit; a wrong program can exclude good actions or admit bad ones."
      complexity: "High: symbolic interface, context comparison, and return estimation."
      interpretability: "Higher than free-text memory because the decision rule is executable and inspectable."
      reliability: "Bounded only when the procedure is validated and has a rollback or approval path."
key_factors:
  - "Whether write-time cost, energy, or privacy rules out an LLM summary on every turn."
  - "Fact freshness and corpus size: compiled pages decay and their build cost grows with the corpus."
  - "Whether the task needs relational or multi-hop evidence that flat text search misses."
  - "Whether an existing search engine is available or a graph database would add too much operational surface."
  - "How repeatable the task is, and whether a procedure can be validated before it controls actions."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["What kind of experience should memory hold?"] --> Repeat{"Is it a repeatable procedure with checkable outcomes?"}
      Repeat -->|"Yes"| Program["Store and validate an executable procedure"]
      Repeat -->|"No"| Fresh{"Must new records be searchable immediately with low write cost?"}
      Fresh -->|"Yes"| Raw["Store raw turns and add retrieval, reranking, and selection"]
      Fresh -->|"No"| Relate{"Do queries need relational or multi-hop evidence?"}
      Relate -->|"Yes"| Triplet{"Do you already run a hybrid text-search engine?"}
      Triplet -->|"Yes"| Dual["Index triplets separately in the same search engine"]
      Triplet -->|"No"| Graph["Evaluate a graph store or skip relational retrieval"]
      Relate -->|"No"| Compile{"Is query volume high enough to amortise compilation?"}
      Compile -->|"Yes"| Wiki["Compile a wiki and attribute failures by stage"]
      Compile -->|"No"| Raw
      Raw --> Guard["Add a loss bound or last-place retry rule before using memory to guide edits"]
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "memory-retrieval-token-budget"
  - "agent-skill-storage"
  - "agent-memory-deletion-policy"
  - "choose-memory-solution"
  - "choose-retrieval-strategy"
common_mistakes:
  - "Assuming more memory always improves an agent; Memory in the Last Place reports that an unsuitable record can make an agent fail a task it would solve alone."
  - "Inlining verbalized graph triplets into document bodies; the dual-index study reports that this lowered retrieval below the text-only baseline."
  - "Compiling an LLM wiki to save query tokens without accounting for the superlinear compile cost and stage-level quality losses."
  - "Retrieving redundant examples in arbitrary order; AdaMem shows that selecting and ordering distinct memories improves task success."
  - "Letting a learned or generated procedure control tool calls without validation, a rollback path, or a bounded loss account."
  - "Mixing raw turns, compiled summaries, and derived indexes without tracking which source a recalled fact came from."
tags: [agents, memory, rag, retrieval, graphs]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

Agent memory is often discussed as one feature, but four recent lines of work describe different storage and retrieval architectures. HandyMem stores raw conversational turns with no LLM call on the write path; AdaMem learns to select and order candidate memories; a compiled-wiki study compares LLM-written topic pages with raw documents; a dual-index study stores extracted graph triplets in the same search engine as text; and Memory as Program turns accumulated experience into executable control policies. All were posted on arXiv between 2026-12-21 and 2026-12-24.

## The Decision

Choose the memory index by what must be true at write time and retrieval time. If new records must be searchable immediately on a phone or edge device, keep raw turns and make retrieval and selection good. If queries need relational evidence and you already run a search engine, index triplets separately rather than adding a graph database or pasting triplets into documents. If the same task recurs with checkable outcomes, encode the experience as a validated procedure. A compiled wiki is a read-heavy optimization, not a default cost saver: the study found no systematic claim-recall advantage and a superlinear build cost.

## Decision Framework

Start with the memory content. Facts and observations need a store that can be updated and searched; repeatable procedures need a representation that can affect action choice and be tested. Next check write constraints: HandyMem runs on Android, iPhone, and Raspberry Pi 5 without LLM calls on its write path, which matters when the memory writer shares one chip and battery with the reader. Then check retrieval quality. Memory in the Last Place shows why "more memory" is not a safe default: an unsuitable record can turn a solvable coding task into a failure. Add a loss bound, a last-place retry rule, or a selection policy such as AdaMem's pointer network before letting memory drive edits.

Read the evidence at its scope. The dual-index result comes from a fixed snapshot of a 26K-document Korean customer-support corpus and a 762-query gold set, not live traffic. The wiki study covered 150-600 EnterpriseRAG-Bench documents and 100 single-hop questions per wiki. AdaMem's ALFWorld gain is 53.2% to 54.6% over Memento with Qwen3-32B-Instruct. These mechanisms are useful starting points, not general laws.

## Approach Deep-Dives

**Raw event store with retrieval and selection.** HandyMem keeps raw turns, resolves relative dates with rules, reranks with a cross-encoder, and answers with one call to a 1.7B reader. It reports a few joules per stored session and makes a new turn searchable moments after it arrives. AdaMem adds selection and ordering: a Transformer pointer policy selects distinct candidate memories and orders them for a frozen LLM, trained with SV-GRPO on task outcomes. When raw memory is noisy, Memory in the Last Place shows a conservative alternative: let the model try without memory first, place one record in a clean context only after failures, and charge every last attempt to a prepaid loss account. In its offline test, the larger model gained a net 0.461 solved functions per failed one, while a budget of 5 held maximum net loss to 4.0 functions versus 30.8 without a budget.

**Compiled wiki.** An LLM wiki can halve query tokens, but that saving is not free: compilation cost grew superlinearly with corpus size. Claim recall showed no systematic advantage over raw documents across eight comparisons, and Qwen3-32B's compilation loss grew once inputs exceeded the 16K-token budget. Use a wiki when read volume is high, the corpus is stable, and the team tracks source, compilation, retrieval, and answer failures separately. Do not present lower query tokens as evidence of better answers.

**Dual-index graph triplets.** The GraphRAG-without-a-graph-database study asks whether (subject, relation, object) triplets can live as a second index in a standard text-search engine. Inlining verbalized triplets into document bodies lowered retrieval below the text-only baseline, while a separate triplet index raised recall@10 by 9.1 points on the 762-query gold set. The architecture is attractive because it reuses BM25, dense retrieval, and reranking without operating a graph database, but it is still hybrid retrieval over a second index, not graph traversal. Test multi-hop queries before assuming it replaces a graph store.

**Executable procedural memory.** Memory as Program argues that retrieved text remains advisory: the model may ignore it. It exposes memory traces through a symbolic interface so executable programs can compare decision contexts and compute return-grounded action values, affecting which actions are admissible. This is a strong fit for repeated workflows with verifiable outcomes, and a poor fit for fresh facts. Validate the procedure on held-out contexts and keep a rollback path; a wrong program can block good actions as easily as it blocks bad ones.

## Common Mistakes

- **Treating memory as an unconditional gain.** Unsuitable records can make a solvable task fail; bound the loss or gate retrieval.
- **Appending triplets to text.** Keep relational triplets in a separate index if you use dual-index retrieval.
- **Choosing a wiki without per-stage attribution.** Separate source, compilation, retrieval, and generation failures before blaming the index.
- **Ignoring selection and ordering.** Distinct, well-ordered memories can outperform simply retrieving the top-k similar records.
- **Letting generated procedures control tools without tests.** An executable policy needs validation and a rollback path.
- **Forgetting deletion.** A memory index that stores raw turns, summaries, triplets, and programs also needs a deletion policy across all derived stores.

## When This Guidance Might Be Outdated

This page is marked evolving because the evidence is new and corpus-specific. The dual-index result uses one Korean support corpus; the wiki study uses English enterprise documents at three sizes; HandyMem, AdaMem, and Memory in the Last Place use different models and tasks. Larger context windows, stronger small readers, or built-in memory layers in agent frameworks may change the cost balance. New work on memory deletion and authorization may add required provenance fields to every derived index. Re-run retrieval recall, task success, and write cost on your own workload before committing to one index design.

## Related Decisions

- [Conversational Memory Retrieval: Full Hybrid Ranking vs Budgeted Rerank Pool vs Procedural Store](./memory-retrieval-token-budget.md) decides how to spend the prompt token budget once memory is indexed.
- [Agent Skill Storage: Prompt Libraries vs Scoped Procedural Memory vs Weight Distillation](./agent-skill-storage.md) compares where reusable procedures live.
- [Agent Memory Deletion: Append-Only Log vs Dependency-Scoped Store vs Source Rebuild](../system-design/agent-memory-deletion-policy.md) covers deletion across raw and derived stores.
- [Choosing an Agent Memory Architecture](../system-design/choose-memory-solution.md) compares session, long-term, and semantic memory layers.
- [Dense vs Sparse vs Hybrid Retrieval](./choose-retrieval-strategy.md) covers the retrieval pipeline used by these indexes.

## Resources

- [GraphRAG Without a Graph Database: Dual-Index Triplet Retrieval on a Standard Search Engine](https://arxiv.org/abs/2612.40121) — arXiv:2612.40121, posted 2026-12-24; separate triplet index versus inlining.
- [Memory as Program: Should Agents Run Their Experience Instead of Rereading It?](https://arxiv.org/abs/2612.38570) — arXiv:2612.38570, posted 2026-12-23; executable procedural memory.
- [HandyMem: A Live Conversational Memory System for Edge Devices](https://arxiv.org/abs/2612.39825) — arXiv:2612.39825, posted 2026-12-23; raw-turn on-device memory.
- [AdaMem: Adaptive Memory Selection and Ordering for LLM Agents via Reinforcement Learning](https://arxiv.org/abs/2612.38351) — arXiv:2612.38351, posted 2026-12-23; learned selection and ordering.
- [Memory in the Last Place: Stored Records for Coding Agents with a Bounded Net Loss](https://arxiv.org/abs/2612.41406) — arXiv:2612.41406, posted 2026-12-24; last-place memory and loss budget.
- [RAG over Compiled LLM-Wikis vs. Raw Documents: Per-Stage Failure Attribution and Cost-Scaling](https://arxiv.org/abs/2612.35420) — arXiv:2612.35420, posted 2026-12-21; compiled wiki study.
- [Choosing an Agent Memory Architecture](../system-design/choose-memory-solution.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
