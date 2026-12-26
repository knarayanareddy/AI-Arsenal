---
id: longbench-v2
title: "LongBench v2"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Deep understanding and reasoning over long contexts, with realistic multitasks spanning 8k to 2M words across six categories."
metrics:
  - name: "accuracy"
    direction: higher
    notes: "Multiple-choice accuracy, reported with and without chain-of-thought prompting"
  - name: "difficulty and length breakdown"
    direction: higher
    notes: "Scores by context length and task category show where long-context handling degrades"
protocol:
  dataset: "LongBench v2: 503 challenging multiple-choice questions with contexts from 8k to 2M words across six task categories"
  dataset_url: "https://huggingface.co/datasets/THUDM/LongBench-v2"
  evaluation_setup: "Give the model a long context and a multiple-choice question; collect the answer with the official evaluation script, both without and with a chain-of-thought prompt. The leaderboard reports overall accuracy, length buckets, and task breakdowns."
  version: "ACL 2025 release"
leaderboards:
  - name: "LongBench v2 leaderboard"
    url: "https://longbench2.github.io/"
    last_checked: '2026-12-25'
known_issues:
  - "Only 503 questions; the authors note that the small size can make results less stable"
  - "Without chain-of-thought and with chain-of-thought are distinct settings and should be reported separately"
  - "Multiple-choice format can reward elimination and may not reflect open-ended long-context reasoning"
  - "Contexts include web, code, dialogue, and structured data, but the set is fixed and public, so contamination risk grows over time"
recommended_usage:
  - "Use LongBench v2 to test long-context models on realistic tasks rather than synthetic needle-in-a-haystack recall"
  - "Report accuracy with and without chain-of-thought, plus length and task breakdowns"
  - "Pair with HELMET for thorough long-context evaluation and with RULER for synthetic length stress tests"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [ruler, helmet, loft]
enrichment_status: reviewed
enrichment_notes: "Verified against longbench2.github.io, the THUDM/LongBench repository, the Hugging Face dataset, and arXiv:2412.15204 on 2026-12-25. No hands-on run; 503 questions, six categories, and context range come from the paper and project page."
tags: [evaluation, reasoning, retrieval, benchmark]
---

## Overview

LongBench v2 evaluates long-context understanding and reasoning on realistic tasks. It contains 503 multiple-choice questions with contexts ranging from 8k to 2M words across six categories, including single-document QA, multi-document QA, long in-context learning, dialogue history, code repositories, and structured data.

The dataset was collected from nearly 100 highly educated contributors and reviewed for quality and difficulty. The authors reported human experts at 53.7% under a 15-minute limit and the strongest model in the 2025 paper at 50.1% without reasoning, showing that the tasks still challenge models.

## What it Measures (and what it doesn’t)

Measures long-context comprehension, information integration, and reasoning across realistic tasks and context lengths.

Does not measure open-ended generation quality, tool use, or retrieval-augmented context assembly. It also does not eliminate the influence of prompt format and reasoning mode.

## Dataset & Protocol

- **Dataset:** 503 multiple-choice questions across six task categories; contexts from 8k to 2M words.
- **Dataset URL:** https://huggingface.co/datasets/THUDM/LongBench-v2
- **Evaluation setup:** evaluate each question with the official script, once without chain-of-thought and once with a chain-of-thought prompt. Report accuracy, length buckets, and task categories.
- **Version:** ACL 2025 release.

## Metrics

- **accuracy:** multiple-choice accuracy overall.
- **w/o CoT and w/ CoT:** separate settings.
- **length and category breakdown:** slices by context length and task type.

## How to Run

Load LongBench v2 from Hugging Face and use the evaluation code in the THUDM/LongBench repository. The official leaderboard accepts submissions in the two CoT settings.

```python
from datasets import load_dataset
ds = load_dataset("THUDM/LongBench-v2", split="train")
# Use the official LongBench evaluation script and report w/o CoT and w/ CoT scores.
```

## Known Issues, Leakage & Gaming Risks

- Small question count makes individual results noisy.
- Public contexts and questions can enter training data.
- The multiple-choice format may allow elimination or educated guessing.
- Very long contexts can exceed model or infrastructure limits; treating a truncated context as a full-context score is wrong.

## How to Interpret Scores

Compare within the same CoT setting and report both. Look at the context-length breakdown to see whether accuracy collapses at longer lengths. If only the overall number is available, check whether it is a w/ CoT score before comparing with a w/o CoT run.

## Recommended Usage

Use LongBench v2 as a realistic long-context reasoning benchmark for models and context-handling strategies. Pair it with RULER for controlled length stress tests and HELMET for application-centric long-context categories.

## Related Benchmarks

- [RULER](../retrieval-rag/ruler.md) — synthetic long-context length benchmark
- [HELMET](../retrieval-rag/helmet.md) — application-centric long-context evaluation
- [LOFT](../retrieval-rag/loft.md) — long-context retrieval and reasoning frontiers

## Relation to the Arsenal

LongBench v2 is the realistic long-context benchmark in the catalog. It complements context-compaction tips, long-context model projects, and retrieval guidance.

## Resources

- [LongBench v2 leaderboard](https://longbench2.github.io/)
- [GitHub repository](https://github.com/THUDM/LongBench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/THUDM/LongBench-v2)
- [Paper](https://arxiv.org/abs/2412.15204)
