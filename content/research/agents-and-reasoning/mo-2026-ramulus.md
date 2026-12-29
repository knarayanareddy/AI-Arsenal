---
id: "mo-2026-ramulus"
title: "Ramulus: A Multi-Agent System for Sustained Research, from First Idea to Closure"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Mo, G."
  - "Cheng, K."
  - "Ding, H."
arxiv_id: "2612.41435"
arxiv_url: "https://arxiv.org/abs/2612.41435"
pdf_url: "https://arxiv.org/pdf/2612.41435"
code_url: "https://github.com/MoGuanlin/ramulux"
venue_url: null
practical_applicability: "medium"
reproduction_status: "code-available"
result_status: "current"
has_code: true
tldr: "Ramulus keeps a long research line in a program-maintained tree of claims so successive agents can continue prior work; its agents proved the exact planar Delaunay stretch factor that was open for nearly four decades."
key_contribution: "A multi-agent architecture that stores research state as a claim tree outside any single LLM session, then reuses that tree across campaigns and agents so partial results survive judgment decay and session boundaries."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "reasoning", "orchestration", "graphs", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.41435 abs page (HTTP 200) and arXiv API; posted 2026-12-24. Code and proofs linked in arXiv comment; repo redirects to MoGuanlin/ramulux (HTTP 200). Claim-tree design and theorem result are author-reported; independent verification not established. Abstract-level review; no reproduction attempted."
---

## Overview

Ramulus is a multi-agent system for work that spans many agent sessions. Its central design choice is to keep each research line in a tree of claims maintained by an ordinary program, rather than in a model context window. Agents read from and add to that tree as campaigns proceed. The paper reports that the system determined the worst-case stretch factor of planar Delaunay triangulations, a question described as open for nearly four decades, and also used the same machinery to generate and close a new research question.

## Why it's in the Arsenal

- It treats long-horizon persistence as an external state problem: the claim tree lives in a program, so a fresh agent inherits structured partial results instead of a truncated transcript.
- The reported task is a hard mathematical problem with proofs checked by the authors and numerical steps verified with interval arithmetic, which gives the architecture a concrete stress case.
- It connects multi-agent orchestration with durable research state, a combination that is underrepresented next to benchmark-solving agent papers.

## Core Contribution

The paper contributes both the claim-tree architecture and an end-to-end demonstration of sustained research. Claims become the durable unit of work: campaigns attach evidence and derivations to nodes, and later agents can reopen those nodes without replaying the original conversation. Ramulus also has a question-generation mode that starts from a paragraph, proposes research questions, and estimates impact, novelty, and feasibility after a first attempt. The architectural claim is that persistent program state, not a single long-lived agent, is what lets work continue from idea through closure.

## Key Results

For planar Delaunay triangulations, the paper starts from prior bounds of 1.5932 below and 1.5949 above and reports proving the exact value 1.5934986... in two ways. The first proof used two campaigns: one found the value and lower-bound constructions, and the next proved it from those claims. The second works directly on triangulations without the disk-chain approach used since 2011. The authors state that they checked both proofs and verified numerical steps with interval arithmetic. A separate campaign produced a study certifying, query by query, what a dense retrieval index cannot retrieve.

## Methodology

Ramulus represents a research line as a tree whose nodes are claims, managed by a conventional program outside the language model. Agent sessions operate on that shared tree across campaigns instead of carrying the whole history forward. The question-starting path turns a short topic description into candidate questions, runs a first attempt, and then scores impact, novelty, and feasibility. On the proof tasks, the system produced candidate claims and constructions that later campaigns consumed; the authors checked the resulting proofs and used interval arithmetic for numerical steps. The abstract does not expose the internal agent roles, scheduling policy, or token budget.

## Practical Applicability

If you are building agents for long investigations, this paper argues for keeping the durable artifact outside the model: a typed claim/evidence graph that agents can resume, rather than a long conversation summary. The practical move is to define what counts as a claim, what evidence attaches to it, and how a new campaign is allowed to supersede an old claim. The reported theorem-proving result does not mean the system is a general research autopilot; teams should pilot it on a bounded technical question with named human reviewers.

## Limitations & Critiques

The evidence is a small number of research campaigns, including one long-standing theorem and one retrieval study, and the paper does not report a broad evaluation across domains. The proof result relies on author checking plus interval arithmetic, so independent mathematical review is still required. The abstract does not describe token cost, wall-clock effort, agent failure rates, or how the claim tree prevents plausible but wrong claims from accumulating. Human judgment remains essential for choosing which claims to trust and when a line of research is closed. The code repository is available, but this review did not execute it or inspect the campaign traces. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

The arXiv comment links code and proofs at https://github.com/MoGuanlin/Ramulus, which redirects to https://github.com/MoGuanlin/ramulux (HTTP 200 on 2026-12-28). The authors report checking both proofs and numerical steps. No independent reproduction or third-party evaluation was identified as of 2026-12-28.

## Relation to the Arsenal

This paper belongs in agents-and-reasoning beside long-horizon agent systems and work on external memory and orchestration. It is closest in spirit to RSI-Galaxy (iterative harness improvement) and to memory-centric agent papers such as Lambda Meta Genesis, but its unit of persistence is a claim tree rather than a skill library or a rollout buffer.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.41435)
- [arXiv](https://arxiv.org/abs/2612.41435) — record and abstract checked 2026-12-28
- [Official code](https://github.com/MoGuanlin/ramulux) — linked from the arXiv record and checked 2026-12-28
