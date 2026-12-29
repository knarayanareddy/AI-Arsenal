---
id: "selvam-2026-good-hunch"
title: "A Good Hunch: Search Agents Write Part of the Answer Before They See a Result"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Selvam, S."
  - "Ghosh, A."
arxiv_id: "2612.40000"
arxiv_url: "https://arxiv.org/abs/2612.40000"
pdf_url: "https://arxiv.org/pdf/2612.40000"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "Search agents often put a plausible gold-answer number into their first query before seeing results, and search usually returns it; how broadly a number appears across results is a better evidence signal than whether it appears at all."
key_contribution: "Shows that search-agent answers can originate as pre-search hunches, quantifies how first queries and retrieved result frequency relate to the gold number in 1,499 sessions, and argues for separating retrieved evidence from pre-existing candidate answers in evaluation."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "reasoning", "evaluation", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40000 abs page (HTTP 200) and arXiv API; posted 2026-12-23. Observational analysis of 1,499 recorded sessions across four language models; no code URL. Abstract-level review; no reproduction attempted."
---

## Overview

Search agents are expected to retrieve facts they do not know, but this paper shows that they often bring a candidate answer to the search. Across 1,499 recorded sessions of four language models answering everyday questions, the first queries — written before any result — contain a number from the gold answer in 34% to 61% of sessions, compared with a 5% to 10% chance rate. The search results then hand that number back whether or not it is correct. The authors use the frequency with which a number appears across pages as a more informative evidence signal and argue that evaluation should distinguish retrieval from pre-existing hunches.

## Why it's in the Arsenal

- It exposes a confound in search-agent evaluation: a correct final number may have been proposed before retrieval and merely echoed by results.
- The finding is quantitative across four models and 1,499 sessions, and it holds across five result-presentation forms from page text to summaries.
- It gives a practical alternative signal — how widely a number appears across shown pages — for judging whether retrieval is providing real corroboration.

## Core Contribution

The paper's contribution is to separate pre-search hunches from retrieved evidence in agent behavior. It analyzes first queries before any result, checks whether a number from the gold answer appears in those queries, and then tracks whether search returns that number. It shows that mere presence in results is a weak signal because most proposed numbers come back regardless of correctness. Instead, the paper measures how broadly a number appears across the pages shown. That distribution is more diagnostic: a number on more than half the pages is much more likely to be in the gold answer than one appearing on a quarter or fewer. The paper uses this to argue for new evaluation controls on search agents.

## Key Results

In 1,499 recorded sessions, first queries contain a gold-answer number in 34% to 61% of sessions depending on the model, versus 5% to 10% by chance. Of the agents' numbers that are in the gold answer, 99% appear in the first results; of those not in the gold answer, 92% still appear. This pattern holds in all five forms in which agents saw results, from page text to summaries. A number appearing on more than half of the shown pages is in the gold answer 88% of the time, while one appearing on a quarter or fewer is in the gold answer 51% of the time. Nine in ten gold numbers that agents bring reach the final answer, and for the two costliest models they make up 46% of the gold numbers stated.

## Methodology

The study analyzes 1,499 recorded sessions from four language models on everyday questions. It inspects the first query before any search result, checks for overlap with the gold answer's number, and records whether search results contain that number across five result presenters. It then measures the fraction of shown pages that contain a candidate number and compares that frequency with whether the number is in the gold answer. The final-answer analysis tracks how many gold numbers introduced by the agent survive to the response. The abstract does not name the dataset, the four models, or the exact question count, and it does not test interventions.

## Practical Applicability

For search-agent evaluation, log the first query and separate numbers the agent introduced itself from numbers that appear in retrieved pages. Do not treat "the number came back in search results" as evidence that retrieval found the answer, because this study shows it usually comes back either way. Instead, count how many independent result pages contain the number and inspect source diversity. Build a metric for hunch accuracy and retrieval corroboration separately, and test whether a model that states a number before searching is overconfident in the final answer. This is especially important when comparing search tools or prompting strategies.

## Limitations & Critiques

The study is observational: it records what agents wrote and what results contained, but it does not intervene to show whether suppressing pre-search hunches would improve final accuracy. The four models, the dataset of everyday questions, and the five result presenters are not named in the abstract, so the exact rates may not transfer. The first-query hunch rate of 34% to 61% is large, but the analysis does not separate parametric knowledge from prompt phrasing or chain-of-thought leakage. The frequency signal is calibrated only on the observed sessions and may depend on the number of pages shown. No code URL is linked, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

The 1,499-session search logs and analysis code are not published through the arXiv page. No independent rerun of the hunch-rate analysis was identified as of 2026-12-28.

## Relation to the Arsenal

This paper belongs with search-agent evaluation and reasoning work in agents-and-reasoning. It is relevant to the evaluation tips about distinguishing retrieval from generation, and it complements Token Budget Memory Retrieval, which examines which conversational evidence fits a token budget, by asking whether an answer originated from evidence at all.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40000)
- [arXiv](https://arxiv.org/abs/2612.40000) — record and abstract checked 2026-12-28
