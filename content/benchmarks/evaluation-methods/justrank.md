---
id: justrank
title: JuStRank
entry_type: benchmark
category: evaluation-methods
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: 'LLM judges as system rankers: how well a judge ranking of 63 systems agrees with a human Chatbot Arena ranking after scores are aggregated, plus judge decisiveness and system-specific bias.'
metrics:
  - name: Kendall's tau ranking agreement
    direction: higher
    notes: Correlation between the system ranking produced from judge scores and the Chatbot Arena gold ranking
  - name: decisiveness
    direction: higher
    notes: Degree to which a judge separates stronger from weaker systems
  - name: system bias
    direction: lower
    notes: Estimated judge bias toward or against particular systems
protocol:
  dataset: 'JuStRank judge-score collection: 500 Arena Hard v0.1 instructions, responses from 63 systems, 48 judge realizations (10 LLMs in four prompting modes plus 8 reward models) and about 1.5 million individual judgments'
  dataset_url: https://huggingface.co/datasets/ibm-research/justrank_judge_scores
  evaluation_setup: Score every system response with a judge realization (Numeric, Likert, TokenProbs or Anchor for LLMs, or a reward model), aggregate scores into a system ranking with win-rate, mean, median or Bradley-Terry, and compare that ranking with the Chatbot Arena gold ranking using Kendall's tau. Report the realization and aggregator separately, and report decisiveness and system bias alongside agreement.
  version: JuStRank (ACL 2025); Arena Hard v0.1 snapshot from September 2024
leaderboards:
  - name: JuStRank leaderboard (Hugging Face Space)
    url: https://huggingface.co/spaces/ibm/JuStRank
    last_checked: '2026-12-26'
known_issues:
  - The gold ranking comes from Chatbot Arena human preferences and is a moving target, while the released responses are pinned to an older Arena Hard v0.1 snapshot with 63 systems.
  - 'Judge prompting mode and aggregation method change the ranking: Numeric and Likert realizations differ from Anchor and TokenProbs, and mean versus Bradley-Terry aggregation can reorder systems.'
  - A judge can agree with the human ranking while showing system bias or weak decisiveness; Kendall's tau alone does not describe judge behavior.
  - Newer systems, newer judge models and newer Arena prompts are not in the fixed release, so the benchmark needs an extension to cover them.
recommended_usage:
  - Use JuStRank when you want to know whether a judge can produce a reliable system ranking, not just whether it grades individual responses correctly.
  - Report Kendall's tau with the judge realization, aggregation method and confidence interval; include decisiveness and bias diagnostics.
  - Pair it with Arena-Hard and LMArena for the underlying human-preference setting and with JudgeBench for response-level correctness.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - lmarena
  - arena-hard
  - judgebench
  - rewardbench
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: ibm-research/justrank_judge_scores dataset, IBM leaderboard Space, ACL 2025 paper and arXiv:2412.09569; counts confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/justrank). No hands-on run."
tags:
  - evaluation
  - llm
  - benchmark
---

## Overview

JuStRank evaluates judges by what many production teams use them for: ranking systems. It takes responses from 63 systems to the same 500 Arena Hard prompts, has 48 judge realizations score them, aggregates those scores into system rankings, and compares each ranking with a human-derived Chatbot Arena ranking.

## What it Measures (and what it doesn’t)

Measures system-level ranking agreement, decisiveness and system-specific bias for LLM judges and reward models.

Does not measure single-response correctness, factual accuracy or judge calibration on a new domain. It also does not cover systems or judge models released after the pinned snapshot unless the benchmark is extended.

## Dataset & Protocol

- **Dataset:** JuStRank judge-score collection: 500 Arena Hard v0.1 instructions, responses from 63 systems, 48 judge realizations (10 LLMs in four prompting modes plus 8 reward models) and about 1.5 million individual judgments
- **Dataset URL:** https://huggingface.co/datasets/ibm-research/justrank_judge_scores
- **Evaluation setup:** Score every system response with a judge realization (Numeric, Likert, TokenProbs or Anchor for LLMs, or a reward model), aggregate scores into a system ranking with win-rate, mean, median or Bradley-Terry, and compare that ranking with the Chatbot Arena gold ranking using Kendall's tau. Report the realization and aggregator separately, and report decisiveness and system bias alongside agreement.
- **Version:** JuStRank (ACL 2025); Arena Hard v0.1 snapshot from September 2024

## Metrics

- **Kendall's tau ranking agreement** — higher is better — Correlation between the system ranking produced from judge scores and the Chatbot Arena gold ranking
- **decisiveness** — higher is better — Degree to which a judge separates stronger from weaker systems
- **system bias** — lower is better — Estimated judge bias toward or against particular systems

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('ibm-research/justrank_judge_scores'); print(d)"
```

The dataset card explains the score realizations and aggregation columns; the Hugging Face Space shows the leaderboard view.

## Known Issues, Leakage & Gaming Risks

- The gold ranking comes from Chatbot Arena human preferences and is a moving target, while the released responses are pinned to an older Arena Hard v0.1 snapshot with 63 systems.
- Judge prompting mode and aggregation method change the ranking: Numeric and Likert realizations differ from Anchor and TokenProbs, and mean versus Bradley-Terry aggregation can reorder systems.
- A judge can agree with the human ranking while showing system bias or weak decisiveness; Kendall's tau alone does not describe judge behavior.
- Newer systems, newer judge models and newer Arena prompts are not in the fixed release, so the benchmark needs an extension to cover them.

## How to Interpret Scores

- Compare judges using the same aggregation method; win-rate, mean, median and Bradley-Terry rank the same scores differently.
- Treat the realization as part of the method: Numeric, Likert, TokenProbs and Anchor are different judge prompts, not interchangeable settings.
- Use decisiveness and system bias to explain a low tau; a judge can be consistent yet compressed or biased toward particular systems.
- Do not compare a new leaderboard submission with the paper table unless the Arena Hard snapshot and gold ranking are the same.

## Recommended Usage

- Use JuStRank when you want to know whether a judge can produce a reliable system ranking, not just whether it grades individual responses correctly.
- Report Kendall's tau with the judge realization, aggregation method and confidence interval; include decisiveness and bias diagnostics.
- Pair it with Arena-Hard and LMArena for the underlying human-preference setting and with JudgeBench for response-level correctness.

## Related Benchmarks

- [LMArena (Chatbot Arena)](./lmarena.md) — human preference arena that supplies the gold ranking style
- [Arena-Hard-Auto](./arena-hard.md) — hard-prompt benchmark used for the system responses
- [JudgeBench](./judgebench.md) — response-level objective-correctness judge benchmark
- [RewardBench](./rewardbench.md) — reward-model evaluation across preference tasks

## Relation to the Arsenal

JuStRank is the system-ranking judge benchmark in evaluation-methods. It connects to LMArena and Arena-Hard for the human-preference source and to RewardBench and JudgeBench for other judge dimensions.

## Resources

- [Dataset (Hugging Face)](https://huggingface.co/datasets/ibm-research/justrank_judge_scores)
- [Leaderboard (Hugging Face Space)](https://huggingface.co/spaces/ibm/JuStRank)
- [ACL Anthology paper](https://aclanthology.org/2025.acl-long.34)
- [arXiv paper](https://arxiv.org/abs/2412.09569)
