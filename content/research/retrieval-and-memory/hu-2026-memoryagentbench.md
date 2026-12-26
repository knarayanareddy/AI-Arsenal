---
id: hu-2026-memoryagentbench
title: 'Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions'
phase: retrieval-and-memory
venue: iclr
year: 2026
authors:
  - 'Hu, Y.'
  - 'Wang, Y.'
  - 'McAuley, J.'
arxiv_id: '2507.05257'
arxiv_url: https://arxiv.org/abs/2507.05257
pdf_url: https://arxiv.org/pdf/2507.05257
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'MemoryAgentBench turns long-context datasets into incremental multi-turn tasks covering retrieval, test-time learning, long-range understanding and selective forgetting; evaluated memory agents do not master all four.'
key_contribution: 'Defines four measurable memory competencies for LLM agents and builds an incremental multi-turn benchmark from adapted and newly constructed datasets, covering context, RAG, external-memory and tool-based agents.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - agents
  - memory
  - evaluation
  - retrieval
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2507.05257 abs/HTML, ICLR 2026 record. Independent: OpenAlex https://openalex.org/W4415971869 (490 citations); Hugging Face Papers (https://huggingface.co/papers/2507.05257). Abstract-level review; no hands-on run."
---

## Overview

MemoryAgentBench targets the memory layer of LLM agents: how a system stores, updates, and retrieves information accumulated across many turns. The authors identify four competencies — accurate retrieval, test-time learning, long-range understanding, and selective forgetting — and rebuild long-context datasets plus new ones as incremental multi-turn interactions. Their evaluation spans context-based systems, RAG pipelines, external-memory modules and tool-integrated agents; no evaluated design covers all four competencies well.

## Why it's in the Arsenal

- It gives agent-memory builders a single evaluation target that separates recall from learning, long-range synthesis and forgetting, instead of treating memory as one retrieval score.
- Most memory benchmarks use a static long context; this one simulates information arriving turn by turn, which is how production assistants and long-running agents actually accumulate state.
- It helps teams choose between a plain context window, RAG, and a dedicated memory module by exposing which competency each design misses.

## Core Contribution

The paper contributes a competency framework and a benchmark constructed for interaction, not only context length. It adapts existing long-context datasets and adds new datasets into a multi-turn format where the agent must retain, update and forget facts over time. The evaluation compares several memory-agent families on those shared competencies, making failures comparable across very different architectures.

## Key Results

- In the 2026 benchmark study, no evaluated memory-agent design mastered accurate retrieval, test-time learning, long-range understanding and selective forgetting together; context-based, RAG, external-memory and tool-integrated systems each showed gaps.
- MemoryAgentBench reformulates existing long-context datasets and newly built datasets into incremental multi-turn interactions so that memory is tested as state accumulated over turns rather than a single static prompt (2026).
- The benchmark evaluates a diverse set of memory-agent architectures on the same four competencies, providing a common testbed for comparing memory quality across designs (2026).

## Methodology

Starting from memory and cognitive-science theory, the authors define the four competencies and select or curate datasets for each. They convert long-context examples into a sequence of turns that delivers information incrementally, then query the agent after relevant updates or distractors. Evaluation covers simple context-stuffing and RAG systems as well as agents with external memory stores and tool calls; each system is run across the competency suites and compared on whether it retains, updates and forgets correctly.

## Practical Applicability

If you are building an agent memory layer, run a subset of MemoryAgentBench before choosing a storage design; a system that scores well on static long-context QA can still fail test-time learning or selective forgetting. Use the four competencies as separate acceptance criteria: retrieval accuracy, ability to absorb new facts mid-session, reasoning over distant history, and deletion or supersession of stale facts. For production, add your own domain data in the same multi-turn shape because the benchmark's datasets do not mirror every workload.

## Limitations & Critiques

This entry checked only the arXiv abstract, so it does not record the individual dataset names, context budgets, model list, or per-competency scores. The benchmark is assembled by the authors from adapted and new datasets, which makes coverage choices and contamination controls important to inspect in the full paper. Multi-turn evaluation also multiplies inference cost, and no independent reproduction was identified as of 2026-12-26. The result that no system masters all four competencies is a broad summary; the size of each gap must come from the full tables.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv abstract page checked on that date listed no code repository, so benchmark artifacts and harness availability still need verification. Follow-up work may refine the four-competency split or add newer memory architectures; this entry does not claim such results.

## Relation to the Arsenal

This is the evaluation counterpart to memory systems already cataloged, including MemGPT, RAPTOR, Self-RAG, GraphRAG, LLM-Wiki and the recent memory agents such as MemT-1.0 and Mem-RSI. Use it beside the retrieval-and-memory entries for architecture ideas and the evaluation benchmarks for scoring protocol design.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2507.05257)
- [arXiv](https://arxiv.org/abs/2507.05257)
