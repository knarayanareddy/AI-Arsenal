---
id: mt-bench-101
title: MT-Bench-101
entry_type: benchmark
category: evaluation-methods
modality:
  - text
status: active
protocol_confidence: ambiguous
score_interpretation: higher-is-better
what_it_measures: 'Fine-grained multi-turn dialogue ability across 13 tasks: 1,388 dialogues and 4,208 turns that test context memory, adaptability, reasoning and interaction quality.'
metrics:
  - name: turn quality score
    direction: higher
    notes: LLM-judge score for each response turn on a 0-10 scale
  - name: dialogue score
    direction: higher
    notes: Lowest turn score in a dialogue, following the paper protocol
  - name: per-task score
    direction: higher
    notes: Breakdown across the 13 tasks in the three-tier ability taxonomy
protocol:
  dataset: 'MT-Bench-101: 1,388 multi-turn dialogues and 4,208 turns across 13 tasks in three ability tiers (perceptivity, adaptability and interactivity)'
  dataset_url: https://github.com/mtbench101/mt-bench-101
  evaluation_setup: Run each dialogue turn by turn with the prior history in context and generate a response for every user turn. Score each turn with the official GPT-4 judge prompt, then compute the dialogue score as the lowest turn score and report per-task and overall averages. Name the judge model, prompt version and decoding settings.
  version: MT-Bench-101 (ACL 2024); 13-task release with 1,388 dialogues
leaderboards:
  - name: MT-Bench-101 leaderboard and results (official GitHub README)
    url: https://github.com/mtbench101/mt-bench-101
    last_checked: '2026-12-26'
known_issues:
  - Responses are scored by GPT-4 with a subjective rubric; judge version, prompt and sampling settings can change results, and scores are not rule-checkable.
  - Dialogues were generated with GPT-4 and then curated, so model answers can reflect the generator style and the dataset is public.
  - The dialogue score takes the lowest turn score, which makes one bad turn dominate and complicates comparison with average-turn metrics.
  - There are only 13 tasks and 1,388 dialogues, so per-task comparisons have small samples and should be read with uncertainty in mind.
recommended_usage:
  - Use MT-Bench-101 when you need to diagnose which multi-turn ability fails, such as context memory, topic shift or self-correction, rather than a single chat quality score.
  - Report the judge setup, both turn-level and dialogue-level scores, and per-task results.
  - Pair it with MT-Bench for a simpler multi-turn baseline and with LongJudgeBench when the judge itself, not the model, is the object of study.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - mt-bench
  - arena-hard
  - alpacaeval
  - longjudgebench
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: mtbench101/mt-bench-101 README and data format, ACL 2024 paper and arXiv:2402.14762; counts and task taxonomy confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mt-bench-101). No hands-on run."
tags:
  - evaluation
  - llm
  - reasoning
  - benchmark
---

## Overview

MT-Bench-101 breaks multi-turn chat quality into finer abilities. It organizes 13 tasks into perceptivity, adaptability and interactivity tiers, then asks a judge to score every turn. The design is meant to reveal failures such as forgetting earlier turns, mishandling a topic shift or failing to correct a mistake.

## What it Measures (and what it doesn’t)

Measures fine-grained multi-turn dialogue behavior and the ability to sustain context, follow changes and interact over several turns.

Does not measure factual accuracy with deterministic rules, tool use, long-document reasoning or safety. It also does not measure judges themselves; it uses a judge as the measurement instrument.

## Dataset & Protocol

- **Dataset:** MT-Bench-101: 1,388 multi-turn dialogues and 4,208 turns across 13 tasks in three ability tiers (perceptivity, adaptability and interactivity)
- **Dataset URL:** https://github.com/mtbench101/mt-bench-101
- **Evaluation setup:** Run each dialogue turn by turn with the prior history in context and generate a response for every user turn. Score each turn with the official GPT-4 judge prompt, then compute the dialogue score as the lowest turn score and report per-task and overall averages. Name the judge model, prompt version and decoding settings.
- **Version:** MT-Bench-101 (ACL 2024); 13-task release with 1,388 dialogues

## Metrics

- **turn quality score** — higher is better — LLM-judge score for each response turn on a 0-10 scale
- **dialogue score** — higher is better — Lowest turn score in a dialogue, following the paper protocol
- **per-task score** — higher is better — Breakdown across the 13 tasks in the three-tier ability taxonomy

## How to Run

```bash
git clone https://github.com/mtbench101/mt-bench-101
cd mt-bench-101
# Follow the README to run the official evaluation on data/subjective/mtbench101.jsonl
```

The repository includes the dataset file and the OpenCompass-based evaluation instructions.

## Known Issues, Leakage & Gaming Risks

- Responses are scored by GPT-4 with a subjective rubric; judge version, prompt and sampling settings can change results, and scores are not rule-checkable.
- Dialogues were generated with GPT-4 and then curated, so model answers can reflect the generator style and the dataset is public.
- The dialogue score takes the lowest turn score, which makes one bad turn dominate and complicates comparison with average-turn metrics.
- There are only 13 tasks and 1,388 dialogues, so per-task comparisons have small samples and should be read with uncertainty in mind.

## How to Interpret Scores

- Compare runs with the same judge prompt and model version; a different judge can shift all scores even for identical responses.
- Use per-task results to locate specific failures, but remember each task has a small number of dialogues.
- A dialogue score based on the lowest turn penalizes a single weak turn more than an average would; report both views when possible.
- Do not compare MT-Bench-101 scores directly with MT-Bench or Arena-Hard, because the task mix, judge and aggregation differ.

## Recommended Usage

- Use MT-Bench-101 when you need to diagnose which multi-turn ability fails, such as context memory, topic shift or self-correction, rather than a single chat quality score.
- Report the judge setup, both turn-level and dialogue-level scores, and per-task results.
- Pair it with MT-Bench for a simpler multi-turn baseline and with LongJudgeBench when the judge itself, not the model, is the object of study.

## Related Benchmarks

- [MT-Bench](./mt-bench.md) — simpler multi-turn LLM-judge benchmark
- [Arena-Hard-Auto](./arena-hard.md) — hard-prompt pairwise benchmark for chat quality
- [AlpacaEval 2.0 (Length-Controlled)](./alpacaeval.md) — single-turn preference evaluation
- [LongJudgeBench](./longjudgebench.md) — benchmark for judges of long-form outputs

## Relation to the Arsenal

MT-Bench-101 is the fine-grained multi-turn dialogue benchmark in evaluation-methods. It sits beside MT-Bench, Arena-Hard and AlpacaEval and connects to LLM-judge methodology in content/tips-and-tricks/evaluation.

## Resources

- [GitHub repository](https://github.com/mtbench101/mt-bench-101)
- [ACL Anthology paper](https://aclanthology.org/2024.acl-long.401)
- [arXiv paper](https://arxiv.org/abs/2402.14762)
