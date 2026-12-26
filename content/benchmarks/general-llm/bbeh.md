---
id: bbeh
title: BIG-Bench Extra Hard (BBEH)
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: General reasoning across 23 tasks that replace BBH tasks with harder variants, using 4,520 free-response questions and a 460-question mini set scored by exact answer matching.
metrics:
  - name: accuracy (micro average)
    direction: higher
    notes: Share of all 4,520 questions whose final answer matches the target
  - name: BBEH Score
    direction: higher
    notes: Harmonic mean of task accuracies after adding one percentage point to each task; range 1-101
  - name: BBEH Mini accuracy
    direction: higher
    notes: Micro-average accuracy on the 460-question mini set, 20 questions per task
protocol:
  dataset: 'BBEH: 4,520 questions across 23 reasoning tasks (200 per task except Disambiguation QA with 120), plus a 460-question BBEH Mini subset'
  dataset_url: https://huggingface.co/datasets/BBEH/bbeh
  evaluation_setup: Use the paper zero-shot prompt asking the model to think step by step and give the answer after "The answer is:". The authors used greedy decoding with up to 8,192 output tokens for non-thinking models, then exact-match scoring with the official evaluate.py. Report micro-average accuracy, the harmonic-mean BBEH Score, and BBEH Mini separately.
  version: BBEH (ACL 2025); full 4,520-question set and 460-question mini set
leaderboards:
  - name: BBEH leaderboard (official GitHub table)
    url: https://github.com/google-deepmind/bbeh/blob/main/leaderboard.md
    last_checked: '2026-12-26'
known_issues:
  - The 23 tasks are public and designed to be hard, but they can still enter training data; there is no private split behind the leaderboard.
  - The official scorer is exact-match and rejects many correct answers in a different format, such as bolded answer labels or different quoting.
  - Per-task sample sizes are 200 (120 for one task) and BBEH Mini has only 20 questions per task, so small differences are noisy.
  - The BBEH Score is a harmonic mean shifted by one point (1-101), not a percentage that can be compared directly with micro-average accuracy.
recommended_usage:
  - Use BBEH when BBH is saturated and you need a harder general reasoning stress test.
  - Report micro-average accuracy, BBEH Score, output-token budget, and whether thinking mode was enabled; do not mix them.
  - Pair BBEH with a knowledge benchmark such as GPQA Diamond or SuperGPQA, because BBEH tests reasoning rather than broad recall.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - bbh
  - gpqa-diamond
  - supergpqa
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: google-deepmind/bbeh README/leaderboard, Hugging Face BBEH/bbeh, ACL 2025 paper and arXiv:2502.19187; full and mini sizes confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/big-bench-extra-hard). No hands-on run."
tags:
  - evaluation
  - reasoning
  - benchmark
---

## Overview

BBEH is Google DeepMind's harder replacement for BIG-Bench Hard. The authors replaced each BBH task with a new task that probes a similar reasoning skill at a higher difficulty, producing 23 tasks with 4,520 questions. The benchmark exists because strong models approached ceiling scores on BBH and could no longer be separated by it.

## What it Measures (and what it doesn’t)

Measures reasoning with free-form final answers across 23 task families, including boardgame QA, object counting, spatial reasoning and multi-step logic.

Does not measure broad factual knowledge, tool use, long-context retrieval, instruction following, or safety. A low score can reflect reasoning errors or simply failure to use the required answer format.

## Dataset & Protocol

- **Dataset:** BBEH: 4,520 questions across 23 reasoning tasks (200 per task except Disambiguation QA with 120), plus a 460-question BBEH Mini subset
- **Dataset URL:** https://huggingface.co/datasets/BBEH/bbeh
- **Evaluation setup:** Use the paper zero-shot prompt asking the model to think step by step and give the answer after "The answer is:". The authors used greedy decoding with up to 8,192 output tokens for non-thinking models, then exact-match scoring with the official evaluate.py. Report micro-average accuracy, the harmonic-mean BBEH Score, and BBEH Mini separately.
- **Version:** BBEH (ACL 2025); full 4,520-question set and 460-question mini set

## Metrics

- **accuracy (micro average)** — higher is better — Share of all 4,520 questions whose final answer matches the target
- **BBEH Score** — higher is better — Harmonic mean of task accuracies after adding one percentage point to each task; range 1-101
- **BBEH Mini accuracy** — higher is better — Micro-average accuracy on the 460-question mini set, 20 questions per task

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('BBEH/bbeh'); print(d)"
```

For scored runs, use the official evaluate.py in the google-deepmind/bbeh repository and keep the paper prompt format.

## Known Issues, Leakage & Gaming Risks

- The 23 tasks are public and designed to be hard, but they can still enter training data; there is no private split behind the leaderboard.
- The official scorer is exact-match and rejects many correct answers in a different format, such as bolded answer labels or different quoting.
- Per-task sample sizes are 200 (120 for one task) and BBEH Mini has only 20 questions per task, so small differences are noisy.
- The BBEH Score is a harmonic mean shifted by one point (1-101), not a percentage that can be compared directly with micro-average accuracy.

## How to Interpret Scores

- Compare micro-average accuracy only with runs that use the same prompt, thinking budget, and output-token limit. A run truncated before "The answer is:" is not comparable.
- Read the per-task table as well as the aggregate. The harmonic-mean BBEH Score penalises one very weak task more than micro-average accuracy does.
- Treat BBEH Mini as a smoke test, not a substitute for the full set; 20 questions per task cannot support fine-grained conclusions.
- The 2025 paper reported 23.9% for the best general-purpose model and 54.2% for the best reasoning-specialized model, which shows how much task mix and reasoning budget matter.

## Recommended Usage

- Use BBEH when BBH is saturated and you need a harder general reasoning stress test.
- Report micro-average accuracy, BBEH Score, output-token budget, and whether thinking mode was enabled; do not mix them.
- Pair BBEH with a knowledge benchmark such as GPQA Diamond or SuperGPQA, because BBEH tests reasoning rather than broad recall.

## Related Benchmarks

- [BIG-Bench Hard (BBH)](./bbh.md) — earlier suite whose 23 tasks BBEH replaces with harder variants
- [GPQA Diamond](./gpqa-diamond.md) — graduate science reasoning benchmark for comparison
- [SuperGPQA](./supergpqa.md) — broad graduate-level knowledge benchmark that complements reasoning

## Relation to the Arsenal

BBEH is the newer reasoning benchmark in the general-LLM group and an entry point for teams that still use BBH. Pair it with evaluation tooling in content/tools/evaluation-and-observability and with the evaluation-strategy guidance in content/architectures/evaluation-strategy.

## Resources

- [GitHub repository](https://github.com/google-deepmind/bbeh)
- [Official leaderboard table](https://github.com/google-deepmind/bbeh/blob/main/leaderboard.md)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/BBEH/bbeh)
- [ACL Anthology paper](https://aclanthology.org/2025.acl-long.1285)
- [arXiv paper](https://arxiv.org/abs/2502.19187)
