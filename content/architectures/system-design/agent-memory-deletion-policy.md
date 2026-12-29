---
id: "agent-memory-deletion-policy"
title: "Agent Memory Deletion: Append-Only Log vs Dependency-Scoped Store vs Source Rebuild"
category: "system-design"
decision_type: "spectrum"
decision_summary: "Honor deletion requests when agent memory contains summaries, entity indexes, and inferred facts: choose between a tombstoned append-only log, a dependency-scoped store, or rebuilding derived memory from clean sources."
approaches:
  - name: "Append-Only Log With Tombstones"
    description: "Keep the raw event or memory record immutable, add a deletion marker, and filter marked records at retrieval time. Simple to implement and audit, but derived summaries, embeddings, and entity indexes can still encode the deleted fact."
    when_to_use:
      - "The memory store is small and retrieval reads directly from the event log."
      - "You need a cheap audit trail of what was written and when a deletion was requested."
    when_not_to_use:
      - "Summaries, entity graphs, or inferred conclusions are generated from the deleted record and served to users."
      - "A regulation or contract requires that the fact no longer be recoverable from any derived store."
    tradeoffs:
      cost: "Low: one immutable record and a tombstone flag, with no dependency graph to maintain."
      latency: "Low for writes; retrieval must filter tombstones and may need to suppress derived entries separately."
      accuracy: "Can hide the original record while leaving the same fact recoverable from a summary or lineage neighbor."
      complexity: "Low to build, but every downstream index needs its own deletion-aware filter."
      flexibility: "High: the raw log remains available for replay and debugging."
  - name: "Dependency-Scoped Store With Cascading Deletion"
    description: "Track provenance from raw memories to summaries, entities, and inferred facts; cascade a deletion through dependent records and recompute affected summaries. Removes copies more reliably but still leaves inferential residue when surviving records independently imply the fact."
    when_to_use:
      - "Memory entries are rewritten into summaries and entity indexes that users can retrieve."
      - "You can maintain a provenance graph and tolerate recomputing affected summaries."
    when_not_to_use:
      - "Surviving records independently identify the deleted fact, such as a landmark that uniquely implies a city."
      - "The store cannot track lineage across every model-generated summary and merge."
    tradeoffs:
      cost: "Medium to high: lineage storage, dependency traversal, and summary recomputation on every deletion."
      latency: "Deletion becomes a graph operation and may trigger model calls to rewrite summaries."
      accuracy: "Removes direct copies, but audit evidence shows inference from retained support can survive."
      complexity: "High: every write path must preserve dependency edges for the cascade to be complete."
      data-requirements: "Requires reliable provenance links across raw memories, entities, summaries, and merged records."
  - name: "Rebuild Derived Memory From Clean Sources"
    description: "Treat raw source records as the only durable store. After a deletion, discard derived memory and rebuild summaries, indexes, and inferences from the remaining permitted sources. This reduces hidden residue at the cost of rebuild time and temporary loss of served memory."
    when_to_use:
      - "Deletion obligations are strict and the cost of a missed inference outweighs rebuild time."
      - "Derived memory can be regenerated from records that are clearly in or out of scope."
    when_not_to_use:
      - "Memory contains user conversations or model inferences that cannot be re-derived from a clean source."
      - "The application needs continuous availability and cannot pause retrieval during a rebuild."
    tradeoffs:
      cost: "High: full or partial rebuild of embeddings, summaries, and indexes after each deletion."
      latency: "High during rebuild; reads may be stale or unavailable until the new store is ready."
      accuracy: "Strongest protection against stale copies and recomputed summaries re-inserting the fact."
      reliability: "Depends on a complete inventory of permitted sources and a reproducible embedding pipeline."
      flexibility: "Low: every derived representation must be reproducible from the source log."
key_factors:
  - "Whether memory is served from raw records or from model-written summaries and entity indexes."
  - "How much independent support remains after deletion; one surviving landmark can still imply the removed fact."
  - "The deletion service level, including legal erasure, tenant isolation, and audit evidence."
  - "Rebuild cost and availability tolerance for embeddings, summaries, and retrieval indexes."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["Deletion request for an agent memory fact"] --> Derived{"Are summaries, entities, or inferred facts served?"}
      Derived -->|"No, raw records only"| Tombstone["Append-only log with tombstones"]
      Derived -->|"Yes"| Strict{"Is inference from surviving records unacceptable?"}
      Strict -->|"Yes"| Rebuild["Rebuild derived memory from clean sources"]
      Strict -->|"No, direct copies are the main risk"| Cascade["Cascade deletion over a dependency-scoped store"]
      Rebuild --> Audit["Re-audit remaining records for independent support"]
      Cascade --> Audit
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "choose-memory-solution"
  - "choose-guardrails-strategy"
common_mistakes:
  - "Deleting the raw row while leaving a summary, embedding, or entity index that still contains the fact or a close paraphrase."
  - "Treating a dependency cascade as complete deletion without checking whether retained records independently imply the removed value."
  - "Relying on a single yes-or-no LLM audit over retained items; the Remnant audit reports that this did not lower recovery of the deleted city."
  - "Rebuilding summaries with a model that has no instruction to exclude the deleted fact, which can write the fact back into the new summary."
  - "Using a prompt rule or memory note as the deletion boundary even though derived stores are the actual retrieval surface."
tags: [agents, memory, security, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

Long-term agent memory is rarely a single table of facts. Assistants summarize conversations, merge entities, build indexes, and draw conclusions, so a user-visible deletion request can succeed at the raw record while the same fact remains recoverable from a summary or a neighbor. Three papers posted on arXiv on 2026-12-24 sharpen this decision: Remnant audits deletion residue in agent memory, Memory Is Not Permission shows that memory content can expand tool authority, and a token-budget study shows how retrieval choices determine what memory evidence is actually delivered. Together they make deletion a storage-architecture decision, not only a compliance checkbox.

## The Decision

Choose the deletion mechanism by the shape of the derived memory and the strength of the deletion promise. If retrieval reads raw records only, a tombstone in an append-only log may be enough. If summaries and entity indexes are served, the store needs dependency tracking or full rebuilds. If surviving records can independently imply the deleted fact, even a complete dependency cascade is not sufficient unless you also control independent support and recompute derived text. Deletion and authorization interact: memory that has lost provenance must not regain authority over tool arguments merely because it survived a summary or replay.

## Decision Framework

The decision tree in frontmatter starts with a factual question: are derived representations served to users or tools? A no leads to the tombstoned log, which is cheap and auditable. A yes moves to the strength of the obligation. When inference from remaining records is unacceptable, rebuild derived memory from clean sources and re-audit the result. When the main risk is direct copies, a dependency-scoped store is the narrower fit.

Apply these checks before committing:

- Inventory every representation of a memory fact: raw events, summaries, entity nodes, embeddings, cached answers, and eval snapshots.
- Test deletion with a fact that has independent support elsewhere, not only an isolated fact.
- Decide whether a model-written summary is permitted to mention the deleted entity in any form.
- Record which decisions are ALLOW, DENY, or abstain in the deletion workflow so audit evidence does not depend on a free-text log.
- Re-run the deletion audit after a summary model or embedding model changes; a new model can re-derive a fact from the same surviving inputs.

## Approach Deep-Dives

**Append-only log with tombstones.** This is the least invasive path and keeps replay possible. It is a good fit when memory is mostly raw conversation turns or event records and retrieval does not consult generated summaries. The failure mode is structural: a tombstone filters the record but not a cached summary built from it. The Remnant audit separates copy, lineage, and inferential residue, and the append-only design only addresses the first unless every downstream reader enforces the tombstone.

**Dependency-scoped store with cascading deletion.** Provenance edges let the system find summaries and entity records that consumed the deleted memory. Remnant reports that a complete policy cascade removes every copy in its controlled audit and that, when no independent support remains, the deleted value is never recovered. The same audit also reports that with one retained landmark entry, a reader still recovered the deleted city in 98.5% of requests. Dependency support is therefore necessary but not sufficient; the architecture must also reason about what surviving records imply.

**Rebuild derived memory from clean sources.** A rebuild treats raw permitted records as the source of truth and discards model-written summaries, embeddings, and indexes after a deletion. This is the strongest fit for strict erasure obligations because recomputed summaries cannot preserve a deleted copy they were never given. The costs are real: embeddings and summaries must be reproducible, rebuild time can interrupt retrieval, and any fact that existed only inside a previous model summary is lost. Keep an inventory of permitted sources before choosing this approach, and test that the rebuild does not silently re-ingest the deleted record from a backup or cache.

## Common Mistakes

- **Deleting only the source row.** Summaries, entity indexes, and caches are separate stores with their own lifecycles; a deletion job that stops at the primary table leaves the fact retrievable.
- **Assuming dependency tracking equals erasure.** Remnant's 98.5% recovery rate with one retained landmark shows that inferential residue can survive a clean cascade.
- **Using an LLM yes-or-no audit as proof.** The Remnant audit reports that asking one yes-or-no question per retained item did not lower city recovery, so audit design needs adversarial retention cases, not a single classifier check.
- **Letting a recomputed summary reintroduce the fact.** If summaries are regenerated from a store that still contains a strong hint, a helper model can write the removed value back.
- **Confusing memory deletion with authority revocation.** A remaining memory entry that once justified a tool call cannot be allowed to carry that authority forward after a deletion or summary merge; store permissions separately from memory content.

## When This Guidance Might Be Outdated

This guidance is marked evolving because memory systems are adding provenance, deletion certificates, and scoped stores quickly. New work on request-complete authorization context and scoped procedural memory may change which deletion guarantees are practical to implement without a full rebuild. The specific audit numbers come from one 27B open-weight model and fictional-user memories in a single paper, so re-test the residue patterns against your own store and models. Regulatory interpretations of erasure, including whether inferred facts count as personal data, can also shift the required boundary.

## Related Decisions

- [Choosing an Agent Memory Architecture](./choose-memory-solution.md) decides the memory layers; this page decides how deletion works across them.
- [Layering LLM Guardrails](./choose-guardrails-strategy.md) covers prompt, validator, and human gates; deletion needs its own storage contract in addition to those runtime controls.
- [Choosing an Agent Framework](../model-selection/choose-agent-framework.md) affects whether provenance hooks exist at the memory-write boundary.

## Resources

- [Decomposing the Residue of Deletion Requests in Agent Memory](https://arxiv.org/abs/2612.41075) — arXiv:2612.41075, posted 2026-12-24; Remnant audit of copy, lineage, and inferential residue.
- [Memory Is Not Permission: Guarding Tool Calls Driven by Agent Long-term Memory](https://arxiv.org/abs/2612.40629) — arXiv:2612.40629, posted 2026-12-24; authorization amplification across memory transformations.
- [What Matters Under a Token Budget? An Empirical Study of Conversational Memory Retrieval](https://arxiv.org/abs/2612.40094) — arXiv:2612.40094, posted 2026-12-24; what memory evidence reaches the model under a budget.
- [Choosing an Agent Memory Architecture](./choose-memory-solution.md)
- [Layering LLM Guardrails](./choose-guardrails-strategy.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
