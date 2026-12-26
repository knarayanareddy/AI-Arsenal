---
id: venus-team-2026-skill-venus
title: 'Skill-Venus: Towards Agent-Oriented Skill Search'
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - Venus Team
  - Dai, S.
  - Qu, C.
  - Tang, M.
  - et al.
arxiv_id: '2611.38132'
arxiv_url: https://arxiv.org/abs/2611.38132
pdf_url: https://arxiv.org/pdf/2611.38132
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Lets an agent search for skills on demand during execution via a meta-skill; trained on about 100K executable tasks, it improved average end-to-end task scores by 6.3% and cut skill-search calls by 26.4% across three agent models.
key_contribution: Frames skill retrieval as an iterative on-demand agent action instead of one-shot lookup from the initial request, and builds a skill-grounded synthesis pipeline plus a masked contrastive objective for training a skill searcher.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - retrieval
  - tool-use
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Skill repositories are becoming an extension mechanism for LLM agents, but most retrieval pipelines index skills against the opening user request and ignore how needs change during execution. Skill-Venus gives the agent a skill-search meta-skill it can invoke repeatedly: formulate a query for the current step, inspect candidate skills, load a useful one, and search again when the situation changes. The work couples that interaction pattern with a trained searcher rather than relying only on prompting.

## Why it's in the Arsenal

- It targets a practical bottleneck in skill-based agents: finding the right operational knowledge at the moment it is needed, not just choosing a tool from the initial prompt.
- The training recipe connects task execution data to retrieval supervision, which is useful for teams building private skill libraries or agent marketplaces.

## Core Contribution

Skill-Venus changes the retrieval problem from a single query over the user request to a sequence of agent-initiated searches whose supervision comes from what actually helped during execution. The authors synthesize nearly 100K executable tasks, collect agent trajectories, extract the queries agents asked, and score skills by relevance, adoption and utility. A masked contrastive objective trains the search model on those signals, with separate offline skill-search and end-to-end execution benchmarks used for evaluation.

## Key Results

- Across three agent models, Skill-Venus raised average end-to-end task scores by 6.3% while reducing skill-search calls by 26.4%.
- Offline skill-search experiments showed improvement over the corresponding base models, and the end-to-end evaluation measured both task score and the number of search calls.
- The supervision pipeline produces nearly 100K executable tasks from a skill-grounded synthesis process, providing enough trajectories to train a dedicated searcher.

## Methodology

The framework defines a skill-search meta-skill that the agent calls during a task. A synthesis pipeline generates executable tasks grounded in available skills, agents attempt them, and trajectories yield search queries plus labels for whether a retrieved skill was relevant, adopted, and useful to progress. The searcher is trained with a masked contrastive objective; evaluation covers offline retrieval and full task execution with the searcher inside the agent loop.

## Practical Applicability

If your agent has access to many skills, consider exposing search as a repeatable action rather than stuffing a fixed shortlist into the prompt. Instrument when the agent searches, what it asks for, and whether the returned skill is adopted; those logs are also the raw material for training or tuning a better searcher. The reported reduction in search calls matters when each search adds latency or cost.

## Limitations & Critiques

The abstract reports relative gains across three agent models but does not list absolute scores, task domains or the size of the skill library, so the transfer to a small private library is unproven. Training depends on synthesizing executable tasks and collecting successful trajectories, which is costly for domains without easy execution checks. No code or dataset link appeared in the arXiv metadata checked on 2026-12-25, and no independent reproduction was found.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record for this version provides no code link, so replication would require reconstructing the task synthesis pipeline and skill-relevance labels from the paper.

## Relation to the Arsenal

This entry belongs with the retrieval-and-memory and agents-and-reasoning material on tool and skill selection. It complements harness-level work such as Mid-Harness by improving what the agent can discover, rather than how a selected action is verified.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2611.38132)
- [arXiv](https://arxiv.org/abs/2611.38132) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2611.38132)
