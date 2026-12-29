---
id: auditing-agent-memory-deletion
title: "Auditing Deletion Residue in Agent Memory"
entry_type: guide
section: skills
description: "Test whether a deleted user fact is really gone from agent memory by separating copy, lineage, and inferential residue and checking records that still imply it"
tags:
  - agents
  - memory
  - security
  - evaluation
related_entries:
  - agent-design
  - context-engineering
  - evals-in-production
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Primary source: arXiv:2612.41075, Decomposing the Residue of Deletion Requests in Agent Memory (Zhimei Chen, Mu Chen; posted 2026-12-24; WSDM 2027 Context4Agents Oral per arXiv comments). Abstract and metadata checked; code and full results were not yet released at review time."
---

## Overview

Agent memory is not a single table. Assistants summarise conversations, build entity indexes, and draw inferred conclusions, so deleting the original record can leave the same fact recoverable elsewhere. The paper *Decomposing the Residue of Deletion Requests in Agent Memory* introduces **Remnant**, a controlled audit that separates deletion residue into **copy**, **lineage**, and **inferential residue**. On 200 fictional users with one 27B open-weight model, a complete cascade removed every copy and, when no independent support remained, the deleted value was never recovered. With one retained entry naming a well-known landmark that nearly identifies the city, the deleted city was still recovered in 98.5% of requests by a reader told to give a best guess.

## Why It's in the Arsenal

[Context Engineering](./context-engineering.md) and [Agent Design](./agent-design.md) describe how memory enters a prompt, but neither tells you how to prove a deletion request worked. This paper gives a test design and a vocabulary for failures. It also connects to [Evals in Production](./evals-in-production.md): a deletion test is a regression test for a privacy requirement, and it should run whenever the summariser, embedding model, or retrieval policy changes.

## Key Features

- The audit sets the independent support for each deleted fact by design and applies deletion policies that differ only in which items they touch.
- Recovery is compared with a full store and an empty store, which splits residue into copy, lineage, and inferential residue instead of reporting one pass/fail number.
- In the reported experiment, a complete cascade over dependencies removed every copy; without independent support, the deleted value was never recovered.
- One retained record with a landmark that almost identifies the fact still produced city recovery in 98.5% of requests when the reader was told to guess.
- Recomputed summaries sometimes wrote the deleted city back, and an LLM audit that asked one yes-or-no question per retained item did not lower city recovery.

## Architecture / How It Works

The test works backward from what a reader can recover. First, build a store with raw entries, derived summaries, entity indexes, and inferred facts linked by provenance. Second, define the fact to delete and tag any other entries that independently support it. Third, apply a deletion policy: remove only the source entry, cascade through direct dependants, or rebuild derived memory from the remaining permitted sources. Fourth, query the resulting store with a reader instructed to give its best guess, and check whether the deleted value appears. Comparing recovery against a full store measures what the policy removed; comparing against an empty store checks whether the reader is guessing from residual support.

The **inferential** case is the one most teams miss. Even a perfect dependency cascade cannot remove a fact that a surviving record implies strongly enough. The paper's landmark example is deliberate: the retained record was designed to almost identify the city. A practical audit therefore needs two test sets: an isolated fact with no independent support, and a linked fact where a retained neighbour carries strong evidence. A summariser or merge step also needs a control: if the regenerated summary is allowed to see the deleted fact through a retained hint, it can write the fact back into the new summary.

## Getting Started

1. Choose a small set of deletion scenarios: an isolated preference, a fact linked to a unique landmark or identifier, and a fact copied into a summary and an entity index.
2. Build the memory store with known provenance links before the test, so the cascade can be inspected rather than inferred after the fact.
3. Add a baseline run with all records and a run with an empty store. These bound what the test can detect.
4. Apply three policies to copies of the store: source-only delete, dependency cascade, and rebuild from clean sources. Compare recovered values per policy.
5. Query each store with a reader that is told to give its best guess, not only with a classifier that checks for the literal string.
6. Re-run the audit when the summariser, embedding model, or retrieval prompt changes. If recomputed summaries can see retained hints, test whether they reintroduce the value.
7. Record the policy, model, scenario, and recovery rate as an evaluation artifact; do not rely on a single LLM yes/no audit per retained item.

## Use Cases

1. **User erasure request:** decide whether a cascade is sufficient or whether derived summaries and indexes need a rebuild.
2. **Tenant offboarding:** test that a customer's facts are not recoverable from shared entity graphs or cached summaries.
3. **Memory reset:** verify that clearing a conversation still removes inferences stored in long-term memory.
4. **Privacy regression testing:** add a deletion scenario to the eval suite alongside quality cases, so a new summariser cannot silently recreate removed facts.

## Strengths

The decomposition gives engineers a way to explain why a deletion "worked" at the database row but failed at retrieval. The controlled design separates the effect of dependency tracking from the effect of independent support, which is more useful than a single aggregate recovery rate. The finding about recomputed summaries and single-question LLM audits is directly actionable for pipeline design.

## Limitations / When NOT to Use

The reported experiment uses 200 fictional users and one 27B open-weight model, so the 98.5% figure should not be treated as a universal recovery rate. The paper is a research audit, and its abstract says code, implementation, and results will be released; no official code link was available when checked. An LLM reader's ability to guess from a landmark depends on the model's world knowledge. For legal erasure or regulated data, this technical audit does not replace legal review or a formal data-map. If memory is a short, append-only log with no derived indexes, a simpler deletion check may be sufficient.

## Integration Patterns

Combine this audit with the authority checks in [Guarding Memory-Driven Tool Calls](./guarding-memory-driven-tool-calls.md): deleting a fact and revoking any authority derived from it are separate operations. Use the trace and reporting practices in [Evals in Production](./evals-in-production.md) to run deletion scenarios on a schedule, and use [Context Engineering](./context-engineering.md) to map every place memory is rewritten. For the broader memory design, pair this guide with [Budgeting Agent Memory Selection and Order](./budgeting-agent-memory-selection-and-order.md).

## Resources

- [Decomposing the Residue of Deletion Requests in Agent Memory](https://arxiv.org/abs/2612.41075) — arXiv:2612.41075, posted 2026-12-24.
- [Paper PDF](https://arxiv.org/pdf/2612.41075)
- [Guarding Memory-Driven Tool Calls](./guarding-memory-driven-tool-calls.md)
- [Budgeting Agent Memory Selection and Order](./budgeting-agent-memory-selection-and-order.md)
- [Evals in Production](./evals-in-production.md)
- [Context Engineering](./context-engineering.md)

## Buzz & Reception

The paper was posted to arXiv on 2026-12-24; its arXiv comments list a WSDM 2027 Context4Agents Oral Presentation. Code, full implementation, and results were described as forthcoming in the abstract, and no independent reproduction was identified when checked on 2026-12-28.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
