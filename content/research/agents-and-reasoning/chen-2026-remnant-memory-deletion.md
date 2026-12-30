---
id: "chen-2026-remnant-memory-deletion"
title: "Decomposing the Residue of Deletion Requests in Agent Memory"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Chen, Z."
  - "Chen, M."
arxiv_id: "2612.41075"
arxiv_url: "https://arxiv.org/abs/2612.41075"
pdf_url: "https://arxiv.org/pdf/2612.41075"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "Remnant audits how much of a deleted fact survives in agent memory after dependency cascades; with one retained landmark entry, a reader still recovered the deleted city in 98.5% of requests."
key_contribution: "A controlled audit that varies independent support for a deleted fact and splits memory residue into copy, lineage, and inferential residue, showing that dependency tracking alone does not guarantee deletion."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "memory", "security", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.41075 abs page (HTTP 200) and arXiv API; posted 2026-12-24. WSDM 2027 Context4Agents Oral Presentation. Code and results are promised but not linked on the abs page. Evaluation uses 200 fictional users and one 27B open-weight model. Abstract-level review; no reproduction attempted."
---

## Overview

As LLM assistants keep long-term memory, they rewrite entries into summaries, entity indexes, and inferred conclusions. A user deletion request is only fully honored if the deleted fact cannot still be recovered from what remains. Remnant is a controlled audit of that residue. It varies how much independent support exists for each deleted fact and compares stores after different deletion policies. The study uses 200 fictional users and one 27B open-weight model, and it reports that dependency cascades remove copies but not all inferential or lineage residue.

## Why it's in the Arsenal

- Deletion and privacy compliance are usually discussed as a storage operation; this paper shows that inference from retained facts is a separate failure mode that a cascade does not fix.
- It introduces a controlled way to vary independent support, which lets the audit distinguish copy residue from lineage residue and inferential residue rather than reporting one blended leakage rate.
- The result is directly useful to teams building memory layers or agent products that promise users control over stored facts.

## Core Contribution

The paper contributes an audit design and a decomposition of deletion residue. Instead of using a fixed memory store where support for the deleted fact is determined by the data, Remnant sets the independent support by design and applies deletion policies that differ only in which items they touch. Comparing recovery against a full store and an empty store splits the remaining residue into copy, lineage, and inferential categories. This turns deletion into a measurable property of a memory pipeline: a complete cascade may eliminate copies while leaving enough retained evidence for a reader to reconstruct the deleted value.

## Key Results

Across 200 fictional users and one 27B open-weight model, a complete policy cascade removes every copy of the deleted entry. When no independent support remains, the deleted value is never recovered. However, when a single retained entry names a well-known landmark that almost identifies the city by design, a reader instructed to make its best guess still recovers the deleted city in 98.5% of requests. Recomputed summaries sometimes write the city back, and an LLM audit that asks one yes-or-no question per retained item does not lower city recovery. The paper reports these findings as evidence that deletion semantics must address inference, not only dependency tracking.

## Methodology

Remnant uses fictional user histories and controls the independent support for a deleted fact by construction. It applies deletion policies that differ only in which memory items they remove, then compares recovery with the full store and the empty store. Recovery is tested with a reader asked for its best guess, with recomputed summaries, and with an LLM auditor that asks one yes-or-no question per retained item. The abstract does not specify the memory architecture, the 27B model, or the number of requests per condition. The full implementation, audit code, and results are described as forthcoming rather than linked on the arXiv page.

## Practical Applicability

For anyone designing deletion in agent memory, the lesson is to test inferential recovery, not only whether deleted rows are gone. A realistic audit should keep a retained support set, ask a reader to reconstruct the fact, and check whether regenerated summaries reintroduce it. A yes-or-no per-item classifier is not sufficient evidence of deletion, according to this study. Product teams should also define the deletion scope explicitly: whether a request removes only the literal entry or also derived summaries and inferential links. The paper does not provide a turnkey deletion algorithm, so this is guidance for audit design first.

## Limitations & Critiques

The audit uses fictional users, one 27B open-weight model, and a city-recovery scenario built around a well-known landmark, so the 98.5% figure describes a deliberately strong reconstruction setup rather than a universal leakage rate. The paper promises code, full implementation, and results but no repository was linked from the arXiv abs page checked on 2026-12-28. The abstract does not report variance across requests, alternative reader prompts, or other memory architectures. It also does not evaluate a production memory system or compare its recomputed summaries against commercial assistants. The distinction between copy, lineage, and inferential residue is useful, but the audit does not yet show how to eliminate the latter two without broad deletion. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

The authors say code and full results will be released, but no repository URL appeared on the paper page. No independent replication of the 200-user deletion audit was identified as of 2026-12-28.

## Relation to the Arsenal

Remnant belongs beside agent-memory and security entries in agents-and-reasoning. SkillWeave learns facts and skills from feedback, Lambda Meta Genesis manages executable memory across scopes, and Memory Is Not Permission asks how memory-derived content can influence tool calls. Remnant adds the deletion side: once memory exists, what does it take to make a fact unrecoverable?

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.41075)
- [arXiv](https://arxiv.org/abs/2612.41075) — record and abstract checked 2026-12-28
