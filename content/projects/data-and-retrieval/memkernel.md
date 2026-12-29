---
id: memkernel
name: MemKernel
version_tracked: "v1.2.1"
artifact_type: library
category: rag
subcategory: advanced-rag
description: "Fixed-byte C++ memory kernel for LLM agents that replaces growing chat history with a bounded semantic store"
github_url: "https://github.com/flufy3d/MemKernel"
license: MIT
primary_language: C++
org_or_maintainer: "flufy3d"
tags: [agents, memory, local, retrieval, embeddings, stateful]
maturity: beta
cost_model: open-source
github_stars: 341
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://github.com/flufy3d/MemKernel#readme"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [general-purpose, language]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Fixed-size in-process memory kernel that pages facts into a bounded store instead of replaying the whole conversation"
best_for:
  - "You need per-turn input tokens bounded for a long-running agent while still preserving exact decisions, paths and user rules."
  - "Your stack is C++, Python or an OpenAI-compatible client and you want local memory with a strict separation between user rules and untrusted tool output."
avoid_if:
  - "You want a multi-user hosted memory service or a managed vector database with large corpus recall."
  - "You cannot run local embedding and reranking models; those models are separate from the 128 KB store and need their own memory and compute."
upstream_dependencies: []
downstream_consumers: []
alternatives: [basic-memory, hindsight, supermemory, claude-mem]
integrates_with: [vllm]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: GitHub README/LICENSE/CHANGELOG, releases v1.0.0 (2026-12-20), v1.2.0 and v1.2.1 (2026-12-23), ungh metadata (341 stars; created 2026-12-17; pushed 2026-12-28). MIT/C++. Benchmarks are author-run; no independent reproduction; no run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

MemKernel is a fixed-byte semantic memory kernel for long-running LLM agents, written in C++ by the maintainer behind flufy3d. Instead of sending a growing chat history on every turn, it extracts memories into a bounded store whose default size is 128 KB and can be configured from 32 KB to 4 MB. The kernel uses a five-zone layout, atomic transaction snapshots and a trust ring that separates user instructions from model and tool output. It shipped v1.0.0 on 2026-12-20 and v1.2.1 on 2026-12-23, with prebuilt Python wheels for Windows, Linux and macOS.

## Why it's in the Arsenal

Long-context models still accumulate stale decisions, lose exact identifiers during repeated compaction and allow untrusted tool output to mix with user rules. MemKernel treats memory as an operating-system problem rather than a longer prompt: fixed capacity, explicit eviction, provenance and trust tiers. Its author-reported LongMemEval-S result gives the same 73 correct answers on a 100-question sample while reducing average input tokens from about 108K to 1.6K. Those numbers need independent replication, but the bounded-memory design is a distinct alternative to vector-first memory layers.

## Architecture

The C++ core stores memories in five fixed zones verified by eight invariants, with atomic snapshot and rollback. Its Ring-0 retrieval pipeline combines incremental Log-Det coarse retrieval, query-conditioned entity diffusion, BM25 and a facility-location gate, then uses a leave-one-out leverage signal for eviction. Calendar-anchored provenance preserves resolved relative dates, while the `U > T > A` trust ring prevents tool output from overwriting user rules. Embedding and reranking models run in separate llama.cpp processes, and the package exposes a Python extension through nanobind, a C11 ABI and prebuilt wheels. `memkernel serve` plus the DeepSeek Harness plugin provide a local per-project memory service.

## Ecosystem Position

MemKernel overlaps with [Basic Memory](./basic-memory.md), [Hindsight](./hindsight.md), [Supermemory](./supermemory.md) and [claude-mem](./claude-mem.md), but it is a low-level in-process kernel rather than a knowledge-base UI or hosted service. Compared with Basic Memory, it replaces the unbounded Markdown store with a fixed byte budget and ranked paging; compared with vector-first memory APIs, it enforces capacity and trust boundaries inside the process. It is narrower than a database such as [LatticeDB](./latticedb.md) because it does not offer general graph queries or multi-user storage. It complements local inference runtimes such as vLLM and llama.cpp.

## Getting Started

Prebuilt v1.2.1 wheels require Python 3.12; the README lists Windows x64, Linux x86-64, Linux ARM64 and Apple silicon builds. After installing the matching wheel, run the layout and audit checks:

```bash
pip install https://github.com/flufy3d/MemKernel/releases/download/v1.2.1/memkernel-1.2.1-cp312-cp312-linux_x86_64.whl
memkernel layout --kb 32 128 512 1024
memkernel audit
```

For CUDA acceleration or a C/C++/Rust embedding, use the matching SDK archive from the release page or follow the source build, which pins a llama.cpp fork. The README also documents `memkernel serve` and the DeepSeek Harness plugin. Budget for the embedding and reranking models separately: the project reports roughly 1.71 GB of VRAM for both.

## Key Use Cases

1. **Long-running coding agents**: keep project rules, file paths and prior decisions available across sessions without replaying the full chat transcript.
2. **Voice and realtime assistants**: keep memory inside the local process beside speech models; the author's EchoBridge project reports a small first-audio latency change after adding it.
3. **Offline agents with strict trust boundaries**: let user instructions outrank model and tool memory so untrusted content cannot silently replace a rule.

## Strengths

- A strict byte budget bounds memory and per-turn input tokens regardless of session length.
- The C++ core has no database or PyTorch dependency and ships prebuilt wheels for CPU, CUDA and Metal targets.
- The trust ring, atomic transactions and physical invariants make memory safety and authority boundaries explicit.
- The repository includes benchmark harnesses, a C API and DeepSeek Harness integration.

## Limitations

The benchmark numbers are the author's own runs: the 100-question full-context comparison used DeepSeek V4.1 Flash and a sample, while the 500-question LongMemEval-S score of 67.8% has no full-context baseline. On 19 SWE-Bench-CL tasks MemKernel solved 12, the same as no memory, so the reported gain there is token reduction rather than accuracy. The 128 KB budget excludes the embedding and reranker models, and memory writes add background model calls. The project is a single-maintainer, fast-moving v1.2.1 release with no independent reproduction identified as of 2026-12-28.

## Relation to the Arsenal

MemKernel belongs in the data-and-retrieval phase beside [Basic Memory](./basic-memory.md), [Hindsight](./hindsight.md), [Supermemory](./supermemory.md), [claude-mem](./claude-mem.md) and [LatticeDB](./latticedb.md). Choose it when a fixed memory budget and in-process C++ integration matter more than large-corpus recall or team storage. For a multi-user memory service or a plain Markdown workflow, use one of the alternatives. The benchmark harness is also a useful reference for evaluating memory systems under equal token budgets.

## Resources

- [GitHub repository](https://github.com/flufy3d/MemKernel)
- [Release v1.2.1](https://github.com/flufy3d/MemKernel/releases/tag/v1.2.1)
- [Change log](https://github.com/flufy3d/MemKernel/blob/main/CHANGELOG.md)
- [DeepSeek Harness integration notes](https://github.com/flufy3d/MemKernel/blob/main/docs/dsh.md)
- [MIT license](https://github.com/flufy3d/MemKernel/blob/main/LICENSE)
