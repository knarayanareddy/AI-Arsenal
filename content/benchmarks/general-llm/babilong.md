---
id: babilong
title: BABILong
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: ambiguous
score_interpretation: higher-is-better
what_it_measures: 'Long-context reasoning over facts scattered through a long document: 20 bAbI-derived tasks such as fact chaining, counting, induction and negation, with context lengths from 0K to 1M tokens in the standard configs.'
metrics:
  - name: accuracy
    direction: higher
    notes: Task accuracy at a given context length, compared with the 0K baseline
  - name: accuracy by task
    direction: higher
    notes: Per-task breakdown across the 20 reasoning tasks
  - name: accuracy by context length
    direction: higher
    notes: Curve showing how performance changes as irrelevant text is added
protocol:
  dataset: 'BABILong: 20 reasoning tasks built from bAbI facts hidden in PG19 book text, with standard Hugging Face configs from 0K to 1M tokens and extended variants in the repository'
  dataset_url: https://huggingface.co/datasets/RMT-team/babilong
  evaluation_setup: Embed the supporting and distracting bAbI facts in book background text at a chosen length, then ask the task question and score exact answer accuracy. Evaluate multiple lengths and all tasks separately, report the 0K baseline, and name the dataset size option (100 or 1,000 samples per task and length).
  version: BABILong (NeurIPS 2024); RMT-team/babilong 0K-1M Hugging Face configs and extended-length releases
leaderboards:
  - name: BABILong leaderboard (Hugging Face Space)
    url: https://huggingface.co/spaces/RMT-team/babilong
    last_checked: '2026-12-26'
known_issues:
  - The facts reuse bAbI names and objects, so a fine-tuned model can learn the small vocabulary and score higher than its general reasoning would suggest.
  - Only PG19 book text was tested as background; other background corpora may change task difficulty.
  - 'Packaged versions differ: early cards describe 10 tasks, while the paper and newer harnesses cover 20, and the 100-sample and 1,000-sample sets support different length ranges.'
  - Hugging Face datasets host the task text publicly, and scores drop sharply with both context length and reasoning depth, so a single average hides that curve.
recommended_usage:
  - Use BABILong to test whether a model can use facts distributed through a very long context, not just retrieve a single sentence.
  - Report accuracy per task and per length with the 0K baseline; a single long-context average is not interpretable.
  - Pair it with RULER for retrieval and NoLiMa for non-literal retrieval, and disclose the dataset size option and config version.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - ruler
  - nolima
  - longbench-v2
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: booydar/babilong README, RMT-team dataset card/leaderboard, NeurIPS 2024 paper and arXiv:2406.10149; task count and length configs confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/babilong). No hands-on run."
tags:
  - evaluation
  - llm
  - reasoning
  - benchmark
---

## Overview

BABILong hides the facts of a bAbI reasoning task inside a long book passage and asks the original question. Solving it requires locating several scattered facts and reasoning over them while ignoring irrelevant text. The benchmark spans 20 tasks and can be generated at very long context lengths, so it exposes the gap between a model claiming a large window and using it.

## What it Measures (and what it doesn’t)

Measures long-context reasoning-in-a-haystack: finding multiple facts in background text and combining them for counting, deduction, induction, path finding and related tasks.

Does not measure open-domain knowledge, summarization, instruction following, or retrieval of a single literal needle. It also does not measure robustness to arbitrary background text beyond the tested PG19 source.

## Dataset & Protocol

- **Dataset:** BABILong: 20 reasoning tasks built from bAbI facts hidden in PG19 book text, with standard Hugging Face configs from 0K to 1M tokens and extended variants in the repository
- **Dataset URL:** https://huggingface.co/datasets/RMT-team/babilong
- **Evaluation setup:** Embed the supporting and distracting bAbI facts in book background text at a chosen length, then ask the task question and score exact answer accuracy. Evaluate multiple lengths and all tasks separately, report the 0K baseline, and name the dataset size option (100 or 1,000 samples per task and length).
- **Version:** BABILong (NeurIPS 2024); RMT-team/babilong 0K-1M Hugging Face configs and extended-length releases

## Metrics

- **accuracy** — higher is better — Task accuracy at a given context length, compared with the 0K baseline
- **accuracy by task** — higher is better — Per-task breakdown across the 20 reasoning tasks
- **accuracy by context length** — higher is better — Curve showing how performance changes as irrelevant text is added

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('RMT-team/babilong', '128k'); print(d.keys())"
```

The official repository and Hugging Face Space show the expected answer format and submission path; start with 0K and 4K before long sweeps.

## Known Issues, Leakage & Gaming Risks

- The facts reuse bAbI names and objects, so a fine-tuned model can learn the small vocabulary and score higher than its general reasoning would suggest.
- Only PG19 book text was tested as background; other background corpora may change task difficulty.
- Packaged versions differ: early cards describe 10 tasks, while the paper and newer harnesses cover 20, and the 100-sample and 1,000-sample sets support different length ranges.
- Hugging Face datasets host the task text publicly, and scores drop sharply with both context length and reasoning depth, so a single average hides that curve.

## How to Interpret Scores

- Compare against the same task at 0K; a model that fails the short version has a reasoning problem, not only a context-length problem.
- Report per-task results, because some tasks require only one supporting fact and others chain several; averaging hides that difference.
- Name the length config and sample count: the 100-sample set supports longer contexts, while the 1,000-sample set has different coverage.
- Use the 20-task definition and state it; older 10-task results are not directly comparable.

## Recommended Usage

- Use BABILong to test whether a model can use facts distributed through a very long context, not just retrieve a single sentence.
- Report accuracy per task and per length with the 0K baseline; a single long-context average is not interpretable.
- Pair it with RULER for retrieval and NoLiMa for non-literal retrieval, and disclose the dataset size option and config version.

## Related Benchmarks

- [RULER](../retrieval-rag/ruler.md) — synthetic long-context retrieval benchmark
- [NoLiMa](./nolima.md) — non-literal long-context retrieval benchmark
- [LongBench v2](../retrieval-rag/longbench-v2.md) — long-context multitask benchmark

## Relation to the Arsenal

BABILong is the long-context reasoning-in-a-haystack benchmark in general-LLM evaluation. It links to RULER and NoLiMa for retrieval and to context-window guidance in content/tips-and-tricks/rag-and-retrieval.

## Resources

- [GitHub repository](https://github.com/booydar/babilong)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/RMT-team/babilong)
- [Leaderboard (Hugging Face Space)](https://huggingface.co/spaces/RMT-team/babilong)
- [arXiv paper](https://arxiv.org/abs/2406.10149)
