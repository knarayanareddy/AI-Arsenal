---
id: lmarena
title: "LMArena (Chatbot Arena)"
entry_type: benchmark
category: evaluation-methods
modality: [text, vision]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Human preference for model responses through anonymous pairwise battles, aggregated into Elo-style rankings across text, vision, search, document, coding, and media arenas."
metrics:
  - name: "arena rating"
    direction: higher
    notes: "Bradley-Terry or Elo-style score from pairwise human votes, with confidence intervals"
  - name: "style-controlled rating"
    direction: higher
    notes: "Adjusted rating that reduces the effect of response length and markdown style"
protocol:
  dataset: "Crowdsourced pairwise comparison data collected on the Arena platform, with prompts from real users and multiple arena subsets"
  dataset_url: "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset"
  evaluation_setup: "Users submit prompts and vote between two anonymized model responses; the platform aggregates votes into arena ratings and publishes historical leaderboard snapshots. Different arenas cover text, vision, search, document, webdev, and media generation."
  version: "Live leaderboards as of 2026; arenas, model sets, and ranking methods change continuously (see the leaderboard changelog)"
leaderboards:
  - name: "Arena leaderboard"
    url: "https://arena.ai/leaderboard"
    last_checked: '2026-12-25'
known_issues:
  - "The 2025 Leaderboard Illusion research documented private testing, selective disclosure, and unequal battle sampling that can bias provider scores"
  - "Votes come from self-selected users and prompts, so preferences may not match a specific product's users"
  - "Response length, formatting, and style influence preference; style-controlled views reduce but do not remove the effect"
  - "Arenas, model sets, and ranking methods change over time (Elo to Bradley-Terry in 2024, style control default in 2025, frequency reweighting, CLT confidence intervals, and Agent Arena IPS scores in 2026); compare rows from the same period and arena, and check whether a model had private variants"
recommended_usage:
  - "Use LMArena as a broad human-preference signal for general chat quality, not as the only model-selection metric"
  - "Report the arena subset, date, style-control setting, and confidence intervals"
  - "Pair with task-specific benchmarks such as SWE-bench or HealthBench for the actual workload"
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [arena-hard, alpacaeval, mixeval, wildbench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: arena.ai leaderboard methodology, lmarena-ai/leaderboard-dataset, and independent analysis The Leaderboard Illusion (https://arxiv.org/abs/2504.20879). Arena subsets, style control and ranking changes confirmed; no hands-on run; methodology evolves."
tags: [evaluation, llm, benchmark]
---

## Overview

LMArena, formerly Chatbot Arena, ranks language models by human preference. Users submit a prompt, see two anonymized responses, and vote for the better one; the platform aggregates those pairwise votes into Elo-style ratings.

The platform now runs multiple arenas, including text, vision, search, document, web development, and media generation. It also publishes historical leaderboard snapshots as a Hugging Face dataset, making trend analysis possible even though the live board changes continuously.

## What it Measures (and what it doesn’t)

Measures aggregate human preference on real user prompts and revealed-style comparisons across arenas.

Does not measure factual accuracy, safety, instruction-following precision, latency, or cost. It also does not control who submits prompts or how providers test and release models, which is why the leaderboard is a popularity and preference signal rather than an objective capability test.

## Dataset & Protocol

- **Dataset:** historical leaderboard snapshots and pairwise vote data across arena subsets.
- **Dataset URL:** https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset
- **Evaluation setup:** collect anonymous pairwise human votes on prompts, fit an arena rating model, and publish leaderboard snapshots. Style-controlled views adjust for response length and formatting.
- **Version:** live platform in 2026; arena sets, model rosters, and ranking methods change continuously (see the leaderboard changelog).

## Metrics

- **arena rating:** Elo/Bradley-Terry-style preference score with confidence intervals.
- **style-controlled rating:** adjusted score that reduces style and length effects.
- **arena breakdown:** text, vision, search, document, webdev, and media leaderboards.

## How to Run

There is no local benchmark harness for the live arena. Use the public leaderboard for a snapshot and the Hugging Face dataset for historical analysis or custom weighting.

```python
from datasets import load_dataset
# Example: load the latest text style-controlled snapshot.
ds = load_dataset("lmarena-ai/leaderboard-dataset", "text_style_control", split="latest")
```

## Known Issues, Leakage & Gaming Risks

- Providers can test private model variants before release and choose which score to publish, as documented in The Leaderboard Illusion.
- Battle sampling is unequal across providers and models; this can skew ratings even with a large vote count.
- Crowd preferences may reward verbosity, confidence, and formatting rather than correctness.
- Public leaderboard snapshots can be cited long after the arena composition changed; version and date are essential.
- Ranking methods change over time, including Elo to Bradley-Terry in 2024, style control as the default in 2025, frequency reweighting, CLT confidence intervals, and Agent Arena IPS scores in 2026; cite the board date and check the changelog.

## How to Interpret Scores

Read the arena subset and date first. Prefer style-controlled views when comparing models whose outputs differ strongly in length. Check confidence intervals; overlapping intervals mean the rank difference is not established. Treat LMArena as one input to a broader evaluation, not proof of task competence.

## Recommended Usage

Use LMArena to gauge general user preference and to discover models worth testing on your workload. Pair it with task-specific evaluations such as SWE-bench Pro, HealthBench, or IFBench. For a reproducible regression test, build a private prompt set rather than relying on the live arena.

## Related Benchmarks

- [Arena-Hard-Auto](../evaluation-methods/arena-hard.md) — automated arena-style evaluation
- [AlpacaEval 2.0](../evaluation-methods/alpacaeval.md) — automated pairwise preference benchmark
- [MixEval](../evaluation-methods/mixeval.md) — benchmark mixture designed to correlate with arena preference
- [WildBench](../evaluation-methods/wildbench.md) — real-world user query evaluation

## Relation to the Arsenal

LMArena is the human-preference leaderboard in the catalog. It complements evaluation projects, LLM-judge tips, and guidance on preference bias and style control.

## Resources

- [Arena leaderboard](https://arena.ai/leaderboard)
- [Leaderboard dataset (Hugging Face)](https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset)
- [Arena Leaderboard Dataset blog post](https://arena.ai/blog/arena-leaderboard-dataset)
- [The Leaderboard Illusion paper (NeurIPS 2025)](https://proceedings.neurips.cc/paper_files/paper/2025/file/70a93f260a51123b3c0e33ecd1b4de97-Paper-Datasets_and_Benchmarks_Track.pdf)
- [The Leaderboard Illusion (arXiv:2504.20879)](https://arxiv.org/abs/2504.20879)
- [Leaderboard changelog](https://arena.ai/blog/leaderboard-changelog/)
