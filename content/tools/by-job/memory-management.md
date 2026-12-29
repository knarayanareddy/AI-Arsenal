---
id: "memory-management"
title: "Memory Management Tools"
entry_type: "guide"
section: "tools"
description: "Curated tools for memory management workflows in AI engineering"
tags:
  - llm
  - data
related_entries: []
added_date: "2026-06-13"
last_reviewed: "2026-12-27"
added_by: "maintainer"
status: "active"
---

## Overview

This guide compares tools for the `memory-management` job. Use it as a routing page, then open the linked canonical project or tool entry for full details.

## Why It's in the Arsenal

An agent that forgets is a support ticket, and one that recalls the wrong fact is worse than one that recalls nothing. Grouping by this job keeps the retrieval trade-offs, the eviction problem and the deletion requirement in one place, because all three are production requirements rather than refinements.

## Key Features

- Every option is framed as a retrieval system, because that is where its failure modes come from: stale entries, irrelevant recall, unbounded growth.
- Eviction and deletion are listed as requirements, not refinements.
- In-context window management is distinguished from external memory, since they trade off differently.

## Architecture / How It Works

The shortlist is derived from the memory and agent-framework facets on each tool entry. The comparison axis is where state lives and who evicts it, because an unbounded memory store is a production incident rather than a tuning decision.

## Getting Started

```bash
# Pick one tool from the shortlist and validate it with a small proof of concept.
```

## Tool Shortlist

### Mem0 — 🔄

> **TL;DR:** Mem0 is a candidate for `memory-management` workflows. Full details: [Mem0](../orchestration/mem0.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Mem0](../orchestration/mem0.md)
**Alternatives:** Zep, Letta, Redis

### Zep — 🔄

> **TL;DR:** Zep is a candidate for `memory-management` workflows. Full details: [Zep](../orchestration/zep.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Zep](../orchestration/zep.md)
**Alternatives:** Mem0, Letta, Redis

### Letta — 🔄

> **TL;DR:** Letta is a candidate for `memory-management` workflows. Full details: [Letta](../orchestration/letta.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Letta](../orchestration/letta.md)
**Alternatives:** Mem0, Zep, Redis

### Redis — 🔄

> **TL;DR:** Redis is a candidate for `memory-management` workflows. Full details: [Redis](../orchestration/redis-memory.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Redis](../orchestration/redis-memory.md)
**Alternatives:** Mem0, Zep, Letta


<!-- AUTO-GENERATED MATCHING TOOLS BELOW — do not edit -->
This table is exhaustive for tools tagged with job = memory-management.

| Tool | Phase | Cost model | Free tier | Self-hostable | Open source | Stack | Verdict |
|---|---|---|---|---|---|---|---|
| [Codebase Memory MCP](../dx-and-tooling/codebase-memory-mcp.md) | dx and tooling | open-source | Yes | Yes | Yes | cpp | use-with-caution |
| [Graphify](../dx-and-tooling/graphify.md) | dx and tooling | open-source | Yes | Yes | Yes | python | watching |
| [Honcho](../orchestration/honcho.md) | orchestration | freemium | Yes | Yes | Yes | python, typescript | solid-choice |
| [Letta](../orchestration/letta.md) | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Mem0](../orchestration/mem0.md) | orchestration | freemium | Yes | Yes | Yes | python, typescript | recommended |
| [Memori](../orchestration/memori.md) | orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [Memoriq](../orchestration/memoriq.md) | orchestration | open-source | Yes | Yes | Yes | typescript | watching |
| [Mixedbread](../data-ingestion/mixedbread.md) | data ingestion | usage-based | Yes | No | No | python, typescript | solid-choice |
| [NeptuneMemory](../orchestration/neptunememory.md) | orchestration | open-source | No | Yes | Yes | python | solid-choice |
| [OpenNöe](../orchestration/opennoe.md) | orchestration | freemium | Yes | No | No | polyglot | watching |
| [Redis](../orchestration/redis-memory.md) | orchestration | self-hostable | Yes | Yes | Yes | polyglot | recommended |
| [Screenpipe](../data-ingestion/screenpipe.md) | data ingestion | open-source | Yes | Yes | Yes | rust | solid-choice |
| [TencentDB Agent Memory](../dx-and-tooling/tencentdb-agent-memory.md) | dx and tooling | open-source | Yes | Yes | Yes | typescript | watching |
| [Zep](../orchestration/zep.md) | orchestration | usage-based | Yes | Yes | Yes | python, typescript | recommended |
<!-- AUTO-GENERATED MATCHING TOOLS ABOVE — do not edit -->

## Use Cases

1. **Scenario**: your agent loses context across a long task and you need to decide between truncation, summarisation and external memory.
2. **Scenario**: you are adding memory to an agent and need to know which failure modes retrieval introduces.
3. **Scenario**: you are deciding what an agent should remember across sessions and what it must not, given your data retention constraints.

## Strengths

- Frames every option as a retrieval system with retrieval's failure modes, which is the framing that actually predicts bugs.
- Covers the eviction and deletion problem, which is a production requirement and not an optional extra.
- Distinguishes in-context window management from external memory, because they trade off differently.

## Limitations / When NOT to Use

- Memory is a retrieval system, so it inherits retrieval's failure modes: stale entries, irrelevant recall and unbounded growth.
- More memory is not better; an agent that recalls the wrong fact is harder to debug than one that recalls nothing.
- Every option here needs an eviction policy and a deletion path, and neither is automatic.

## Integration Patterns

- Link a memory tool here from any agent entry that claims multi-turn or cross-session continuity.
- When a build example implements memory, link the entry here so its retention and deletion behaviour is documented in one place.

## Resources

- [Mem0](../orchestration/mem0.md)
- [Zep](../orchestration/zep.md)
- [Letta](../orchestration/letta.md)
- [Redis](../orchestration/redis-memory.md)

## Buzz & Reception

This page is maintained as a curated shortlist, not a popularity ranking.

---
*Last reviewed: 2026-06-13 by @maintainer*
