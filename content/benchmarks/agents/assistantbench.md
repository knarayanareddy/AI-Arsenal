---
id: assistantbench
title: "AssistantBench"
entry_type: benchmark
category: agents
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Web agents on realistic, time-consuming research tasks whose answers can be automatically checked, often requiring information from several websites."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Exact-match answer accuracy under the benchmark's automatic evaluation"
  - name: "cost"
    direction: lower
    notes: "Reported by HAL because web agents vary widely in browsing and token cost"
protocol:
  dataset: "214 realistic tasks with hidden test answers; development set includes answers, URLs, and explanations"
  dataset_url: "https://huggingface.co/datasets/AssistantBench/AssistantBench"
  evaluation_setup: "Give the agent a task that requires web research, collect its answer, and evaluate it automatically against the reference. Use the development split for iteration and the hidden test split for leaderboard submissions."
  version: "EMNLP 2024 release"
leaderboards:
  - name: "AssistantBench leaderboard (Hugging Face)"
    url: "https://huggingface.co/spaces/AssistantBench/leaderboard"
    last_checked: '2026-12-25'
  - name: "HAL AssistantBench leaderboard"
    url: "https://hal.cs.princeton.edu/assistantbench"
    last_checked: '2026-12-25'
known_issues:
  - "The web changes over time; tasks with time-dependent answers can produce different outcomes even with the same agent"
  - "The benchmark has only 214 tasks, so one or two tasks shift accuracy by visible amounts"
  - "Automatic answer matching can be brittle for answers with multiple valid formats"
  - "Browser access, search API choice, and anti-bot failures are part of the run and can dominate differences between scaffolds"
recommended_usage:
  - "Use AssistantBench to test open-web research agents on tasks that take a person several minutes, not single-fact lookups"
  - "Report accuracy with cost, search/browser tooling, and the evaluation date; use the development set for tuning"
  - "Run on the hidden test split for leaderboard comparison and keep a frozen internal web snapshot for regression tests"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [browsecomp, gaia, webarena, theagentcompany]
enrichment_status: reviewed
enrichment_notes: "Verified against the AssistantBench website, the AssistantBench Hugging Face dataset and leaderboard, the HAL leaderboard, and arXiv:2407.15711 on 2026-12-25. No hands-on run.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, agents, tool-use, research, benchmark]
---

## Overview

AssistantBench evaluates agents on realistic web tasks that take a person several minutes to complete. The 214 tasks span domains such as real-estate monitoring and local business research, and each has a closed-form answer that can be checked automatically.

It sits between single-question search benchmarks and open-ended browsing tasks: the agent must plan a search, visit multiple pages, and produce a specific answer, but the grading is still deterministic enough for leaderboard comparison.

## What it Measures (and what it doesn’t)

Measures multi-page web research, query planning, information extraction, and answer aggregation under automatic evaluation.

Does not measure open-ended report quality, browser UI skill on complex apps, or long-horizon actions with side effects. It also does not control for changing search-engine results, website changes, or anti-bot blocks.

## Dataset & Protocol

- **Dataset:** 214 tasks with a public development set and a hidden test set.
- **Dataset URL:** https://huggingface.co/datasets/AssistantBench/AssistantBench
- **Evaluation setup:** present the task to an agent with web access, collect the final answer, and compare it automatically with the reference. Submit test predictions to the Hugging Face leaderboard.
- **Version:** EMNLP 2024 release; a time-dependency subset is also available.

## Metrics

- **accuracy:** exact-match or normalized answer accuracy.
- **cost:** total inference and tool cost reported on HAL for comparable runs.

## How to Run

Load the dataset from Hugging Face and use the task format to run a web agent. The leaderboard accepts test-set predictions through its Hugging Face space.

```bash
git clone https://github.com/oriyor/assistantbench
cd assistantbench
# Follow the repository and dataset card to run a web agent and format predictions.
```

## Known Issues, Leakage & Gaming Risks

- Web drift and time-dependent tasks make the benchmark a moving target; record the evaluation date.
- Public development tasks and answers can be memorized or used for tuning; test answers remain hidden.
- Search API and browser tool quality can outweigh model quality for some tasks.
- Small task count means confidence intervals are wide; a 1–2% difference is rarely meaningful.

## How to Interpret Scores

Read accuracy with the cost column and the tool stack. A high-cost browser agent with a small accuracy lead may not be the right default for production. Check failures for whether the agent could not access the page, could not find the answer, or gave a correct answer in an unaccepted format.

## Recommended Usage

Use AssistantBench for open-web research agents before moving to more expensive, long-horizon benchmarks. Pair it with BrowseComp for harder browsing tasks and with GAIA for static multi-step assistant questions. For regression testing, keep a saved snapshot of pages because the live web is unstable.

## Related Benchmarks

- [BrowseComp](./browsecomp.md) — hard browsing questions with verified answers
- [GAIA](./gaia.md) — general assistant questions with multimodal and tool use
- [WebArena](./webarena.md) — reproducible self-hosted web tasks
- [TheAgentCompany](./theagentcompany.md) — professional tasks in a simulated company

## Relation to the Arsenal

AssistantBench is the open-web research benchmark in the catalog. It complements browser-agent tools, search APIs, and tips about source verification and answer formatting.

## Resources

- [AssistantBench website](https://assistantbench.github.io/)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/AssistantBench/AssistantBench)
- [Leaderboard (Hugging Face)](https://huggingface.co/spaces/AssistantBench/leaderboard)
- [HAL leaderboard](https://hal.cs.princeton.edu/assistantbench)
- [Paper](https://arxiv.org/abs/2407.15711)
