---
id: langmem
name: LangMem
version_tracked: null
artifact_type: library
category: rag
subcategory: libraries
description: LangChain library for extracting and managing long-term agent memory and refining prompts from interactions over time
github_url: https://github.com/langchain-ai/langmem
license: MIT
primary_language: Python
org_or_maintainer: LangChain
tags:
  - agents
  - memory
  - retrieval
  - stateful
  - langchain
maturity: beta
cost_model: open-source
github_stars: 1834
github_stars_last_30d: 3
trending_score: 30
last_commit: "2026-12-14"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain:
  - general-purpose
relation_to_stack:
  - build-on-top
  - deploy-as-is
health_signals:
  - actively-maintained
  - org-backed
ecosystem_role:
  - LangChain memory library that adds hot-path memory tools, background extraction, and native LangGraph long-term storage
best_for:
  - You already build agents with LangChain or LangGraph and want memory primitives integrated with LangGraph's long-term store
  - You want an agent to record and search facts during a conversation and have a background manager consolidate knowledge
  - You need memory APIs that work with a custom storage system instead of adopting a full memory platform
avoid_if:
  - You are not using LangChain or LangGraph and want a standalone memory service; a framework-neutral memory platform is a better fit
  - You need a turnkey database and operational dashboard; LangMem is a library and leaves storage and deployment to you
  - Your tasks have no need for long-term personalization and memory calls would only add model cost and latency
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - claude-mem
  - basic-memory
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against langchain-ai/langmem README and metadata (1,831 stars; push 2026-12-14). Independent: Agent Systems review (https://agentsystems.blog/langmem-review) reports a Python-only package, latest 0.0.30 from October 2025, and measured ~230 ms search and 3-6 s background updates; no agent memory test here."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

LangMem is a LangChain library that helps agents learn and adapt across interactions. The README lists a core memory API that works with any storage system, memory-management tools an agent can call during a conversation, a background manager that extracts and consolidates knowledge, and native integration with LangGraph's long-term memory store. It supports extraction and prompt refinement as ways to personalize and maintain consistent agent behavior across sessions.

## Why it's in the Arsenal

- It gives LangGraph users memory primitives without adopting a separate memory service or copying examples from scratch.
- The split between hot-path memory tools and a background memory manager is a useful pattern for balancing latency and consolidation.
- The core memory API is designed to work with arbitrary storage, so teams can keep their existing persistence choice.

## Architecture

LangMem provides memory functions and tools that run either during an agent turn (recording or searching facts) or in a background process that extracts, consolidates, and updates knowledge from conversations. It integrates with LangGraph's long-term memory store but also exposes functional primitives that can use a custom backend. Prompt refinement is another path that updates instructions from interaction feedback. Because extraction and consolidation call models, the library adds background work and storage design decisions rather than shipping a complete memory database.

## Ecosystem Position

LangMem overlaps claude-mem, Basic Memory, and Hindsight as agent memory, but it is a library inside the LangChain/LangGraph ecosystem rather than a standalone service or plugin. Compared with a memory platform, it offers primitives and lets the team own storage; compared with a plain LangGraph checkpointer, it adds long-term semantic memory and refinement workflows. It is not a general RAG framework or a hosted product, and its value depends heavily on how well the memory extraction prompt fits the domain.

## Getting Started

Install with `pip install -U langmem`, configure a model provider, and create an agent with the documented memory tools and a LangGraph store. Store a test memory, start a new thread, and retrieve it; then add the background manager when you want automatic extraction. The README links memory types, examples, and prompt-optimization APIs; start with one memory type and inspect stored records.

## Key Use Cases

1. **Personalized assistant**: remember user preferences and history across LangGraph threads while keeping storage in the application's own database.
2. **Agent-managed memory**: give an agent tools to write important facts during a task and search them later.
3. **Conversation consolidation**: run a background manager that merges duplicate or stale knowledge into long-term memory.

## Strengths

- Native fit for LangGraph long-term memory plus storage-agnostic core APIs.
- Clear separation of hot-path tools and background consolidation.
- Organization-backed MIT library with documented examples in the LangChain ecosystem.

## Limitations

- Memory extraction and consolidation use an LLM, so they add token cost, latency, and failure modes such as storing incorrect or sensitive facts.
- The library leaves storage, indexing, and retention to the developer; there is no built-in dashboard or service-level access control, and memory quality can degrade without cleanup and evaluation.
- The project has a small star count compared with standalone memory platforms and is still evolving; no agent or extraction test was run for this entry.

## Relation to the Arsenal

LangMem belongs in the data-and-retrieval phase as LangChain's memory library. Read it when the host app already uses LangGraph and wants long-term memory primitives; compare it with standalone memory platforms when the team wants a managed backend or cross-framework plugins. It is complementary to evaluation tooling because memory extraction should be tested on real tasks.

## Resources

- [GitHub repository](https://github.com/langchain-ai/langmem)
- [LangMem documentation](https://langchain-ai.github.io/langmem/)
- [LangGraph](https://github.com/langchain-ai/langgraph)
