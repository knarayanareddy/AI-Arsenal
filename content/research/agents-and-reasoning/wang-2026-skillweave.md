---
id: "wang-2026-skillweave"
title: "Evolving Agent Expertise from Conversational Feedback"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Wang, C."
  - "Qiao, R."
  - "Ai, Q."
  - "Yu, M."
  - "et al."
arxiv_id: "2612.41207"
arxiv_url: "https://arxiv.org/abs/2612.41207"
pdf_url: "https://arxiv.org/pdf/2612.41207"
code_url: "https://github.com/bebr2/SkillWeave"
venue_url: null
practical_applicability: "medium"
reproduction_status: "code-available"
result_status: "current"
has_code: true
tldr: "SkillWeave learns from free-form user feedback without a success oracle or parameter updates by jointly evolving a skill library, an evidence-grounded knowledge base, and each skill's applicability conditions."
key_contribution: "An unsupervised batch learning pipeline that turns weak, mixed conversational feedback into three coupled stores — missing facts, topic-level procedural skills, and when-to-apply conditions — instead of keeping only facts or only skills."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "memory", "planning", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.41207 abs page (HTTP 200) and arXiv API; posted 2026-12-24. Code linked on abs page (https://github.com/bebr2/SkillWeave, HTTP 200). Abstract names legal, academic, and open-domain feedback benchmarks but gives no numeric gains. Abstract-level review; no reproduction attempted."
---

## Overview

SkillWeave addresses a practical problem for deployed assistants: interaction logs contain user remarks that reveal what went wrong, but the signal is fragmentary, has no success label, and mixes missing facts with bad procedures or misapplied skills. Existing memory systems keep facts while skill-evolution systems keep procedures, so each captures only part of the feedback. SkillWeave instead processes feedback logs in batches and jointly updates a skill library, an evidence-grounded knowledge base, and applicability conditions for each skill. The paper reports comparisons on legal, academic, and open-domain feedback benchmarks with three backbone models.

## Why it's in the Arsenal

- It treats user feedback as a learning signal without requiring a success oracle, reward model, or parameter update, which matches how many production assistants actually receive corrections.
- The design names both sides of the problem: facts missing from the knowledge base and procedures that should or should not apply in a given context.
- The official code link makes the pipeline inspectable for teams that already store conversation logs and want to turn them into reusable skills.

## Core Contribution

The paper's contribution is a batch pipeline that keeps three stores coupled rather than choosing between facts and procedures. For each batch of feedback logs, SkillWeave first extracts missing facts, then groups logs into task topics, and finally creates or revises one skill per topic together with conditions that govern when the skill should be used. This differs from a single memory store because the learned procedure and the factual evidence behind it can be revised together, and from a pure skill library because applicability conditions are learned explicitly. The method operates on feedback logs alone, without a success oracle and without updating model parameters.

## Key Results

The authors report that SkillWeave outperforms up to eight memory and skill-evolution baselines on user-feedback benchmarks covering legal, academic, and open-domain tasks, and remains competitive on long-document tasks, across three backbone LLMs. The arXiv abstract does not report numeric scores, confidence intervals, or the names of the individual baselines, so the size of the win cannot be checked from the record alone. The comparison set is broader than a single memory baseline, which makes the claim about joint fact-and-skill evolution more specific than a generic improvement statement. Code is available at the linked repository.

## Methodology

Feedback logs arrive in batches. Within each batch, SkillWeave extracts missing facts into an evidence-grounded knowledge base and clusters logs by task topic. It then creates a new skill or revises an existing one for each topic and records the conditions under which that skill applies. Because new facts and new procedures are produced from the same batch, later retrieval can use both the procedural lesson and the evidence that motivated it. The abstract does not describe the parser, the clustering algorithm, the skill representation, or the update schedule; those implementation details are in the paper and the linked code repository. Evaluation uses three backbone LLMs on feedback benchmarks.

## Practical Applicability

If your assistant already collects free-text corrections from users, this paper suggests a batch job that extracts facts and revises topic-level procedures together, with an explicit applicability condition attached to each procedure. That is more useful than storing raw feedback or only adding facts to a vector store. Start on a narrow domain with human review of new skills and applicability rules, because a wrong condition can cause a skill to trigger in the wrong context. Measure performance on held-out conversations and audit which feedback items caused each change before letting the library grow automatically.

## Limitations & Critiques

The abstract does not give numeric results, benchmark sub-task definitions, or baseline names, so the claim of outperforming up to eight baselines cannot be quantified from the arXiv record. The pipeline depends on grouping noisy feedback into topics; a bad cluster can merge unrelated lessons or create duplicate skills, and the abstract does not report clustering error or human evaluation of learned skills. Applicability conditions are learned from feedback that may be sparse or contradictory, and the paper does not show how stale or harmful skills are removed. Three backbone LLMs and legal, academic, and open-domain benchmarks are a limited slice of agent behavior. No independent reproduction was identified as of 2026-12-28, and this review did not run the linked code.

## Reproductions & Follow-up Work

Code is linked from the arXiv abs page at https://github.com/bebr2/SkillWeave (HTTP 200 on 2026-12-28). No independent reproduction or third-party evaluation was identified as of 2026-12-28.

## Relation to the Arsenal

SkillWeave belongs with agent-memory and planning papers in this folder, especially Lambda Meta Genesis and Remnant. Lambda Meta Genesis focuses on executable skill scopes and retention decisions; SkillWeave focuses on mining mixed conversational feedback into facts, skills, and applicability conditions. Remnant looks at the deletion side of memory, which becomes relevant once a learned skill or fact must be removed.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.41207)
- [arXiv](https://arxiv.org/abs/2612.41207) — record and abstract checked 2026-12-28
- [Official code](https://github.com/bebr2/SkillWeave) — linked from the arXiv record and checked 2026-12-28
