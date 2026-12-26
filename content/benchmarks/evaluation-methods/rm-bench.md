---
id: rm-bench
title: "RM-Bench"
entry_type: benchmark
category: evaluation-methods
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Reward-model quality on subtle content differences and resistance to style bias, across chat, math, code, and safety domains."
metrics:
  - name: "overall accuracy"
    direction: higher
    notes: "Equal-weight average across chat, code, math, and safety domains"
  - name: "difficulty accuracy"
    direction: higher
    notes: "Easy, normal, and hard slices based on the subtlety of the response difference"
protocol:
  dataset: "RM-Bench: about 1,330 prompts with chosen and rejected responses in concise, plain-detailed, and markdown-detailed styles across four domains"
  dataset_url: "https://huggingface.co/datasets/THU-KEG/RM-Bench"
  evaluation_setup: "Give the reward model a prompt and a chosen/rejected pair, then check whether it scores the chosen response higher. Report overall accuracy as the equal-weight average of chat, code, math, and safety domains, plus difficulty slices."
  version: "ICLR 2025 Oral release"
leaderboards:
  - name: "RM-Bench leaderboard"
    url: "https://github.com/THU-KEG/RM-Bench-Leaderboard"
    last_checked: '2026-12-25'
known_issues:
  - "Style variants are deliberately included, so a reward model with a strong length or markdown bias can score well for the wrong reason unless style and content effects are separated"
  - "The leaderboard is maintained in a GitHub repository and relies on submitted results; check the submission date and scoring formula"
  - "The safety slice uses safety-refuse and safety-response pairs, which may not match every application's harm policy"
  - "Public prompts and response pairs can enter training data for later reward models"
recommended_usage:
  - "Use RM-Bench to test whether a reward model prefers correct content over polished style"
  - "Report overall accuracy, domain scores, and difficulty slices; state which scoring formula you used"
  - "Pair with JudgeBench for correctness-critical judges and RewardBench for broader reward-model coverage"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [rewardbench, judgebench, llm-as-a-judge, lmarena]
enrichment_status: reviewed
enrichment_notes: "Verified against the THU-KEG/RM-Bench repository and leaderboard repository, the Hugging Face dataset, and arXiv:2410.16184 on 2026-12-25. No hands-on run; about-1.33k prompts and the domain/style setup come from the repository and dataset card."
tags: [evaluation, rlhf, benchmark]
---

## Overview

RM-Bench evaluates reward models on two hard problems: detecting subtle content differences and resisting style bias. It contains about 1,330 prompts with chosen and rejected responses across chat, code, math, and safety domains.

The response pairs deliberately vary style, such as concise versus detailed plain text versus detailed markdown. A reward model that prefers length or formatting over correctness will look strong on some slices but fail the benchmark's intent.

## What it Measures (and what it doesn’t)

Measures reward-model accuracy on chosen-versus-rejected pairs and its sensitivity to subtle quality differences despite style changes.

Does not measure whether the reward model is aligned with human policy in general, nor does it replace a domain-specific preference evaluation. It also does not fully separate content quality from annotation choices in every pair.

## Dataset & Protocol

- **Dataset:** about 1,330 prompts with style-varied chosen and rejected responses across four domains.
- **Dataset URL:** https://huggingface.co/datasets/THU-KEG/RM-Bench
- **Evaluation setup:** score each prompt-response pair with the reward model and check whether chosen scores above rejected. Report overall as the equal-weight average of the four domains and include difficulty slices.
- **Version:** ICLR 2025 Oral release.

## Metrics

- **overall accuracy:** equal-weight average across chat, code, math, and safety.
- **difficulty accuracy:** easy, normal, and hard slices.
- **domain accuracy:** chat, code, math, and safety.

## How to Run

Load the dataset from Hugging Face and run the evaluation script in the RM-Bench repository. The leaderboard repository lists the submission format and current results.

```python
from datasets import load_dataset
ds = load_dataset("THU-KEG/RM-Bench")
# Score chosen and rejected responses with your reward model and compute accuracy by domain and difficulty.
```

## Known Issues, Leakage & Gaming Risks

- A reward model trained on style preferences may score well on aggregate while failing content-sensitivity tests.
- The leaderboard is community-maintained in GitHub; verify the scoring formula and whether rows are self-reported.
- Safety pairs use a particular refusal/reply setup that may not match your product policy.
- Public pairs can be memorized by later reward models.

## How to Interpret Scores

Read domain and difficulty results. A model with high accuracy on easy pairs but low accuracy on hard pairs may rely on shallow cues. Check whether the scoring formula matches the leaderboard's equal-weight rule, and compare results with reward-model training data to see whether style bias was baked in.

## Recommended Usage

Use RM-Bench when training or selecting reward models for RLHF, best-of-N selection, or response ranking. Pair it with RewardBench for broader coverage and with JudgeBench for correctness-only judging. For final selection, evaluate on a human-labelled set from your product.

## Related Benchmarks

- [RewardBench](../evaluation-methods/rewardbench.md) — reward-model evaluation suite
- [JudgeBench](../evaluation-methods/judgebench.md) — correctness-focused judge evaluation
- [LLM-as-a-Judge](../evaluation-methods/llm-as-a-judge.md) — judge methodology entry
- [LMArena](../evaluation-methods/lmarena.md) — human preference arena

## Relation to the Arsenal

RM-Bench is the reward-model style-bias benchmark in the catalog. It complements RLHF projects, evaluation tips, and guidance on separating style from content in model grading.

## Resources

- [GitHub repository](https://github.com/THU-KEG/RM-Bench)
- [Leaderboard repository](https://github.com/THU-KEG/RM-Bench-Leaderboard)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/THU-KEG/RM-Bench)
- [Paper](https://arxiv.org/abs/2410.16184)
