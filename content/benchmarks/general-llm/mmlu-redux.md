---
id: mmlu-redux
title: "MMLU-Redux"
entry_type: benchmark
category: general-llm
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "A manually re-annotated MMLU test set with error-labelled rows, used to measure model knowledge without MMLU's broken questions and wrong ground-truth answers."
metrics:
  - name: "accuracy on clean rows"
    direction: higher
    notes: "Exact match on rows labelled error_type == ok, under a declared MMLU protocol"
  - name: "coverage of scored rows"
    direction: higher
    notes: "The scored subset and excluded error categories should be reported so results are reproducible"
protocol:
  dataset: "MMLU-Redux 2.0: 100 re-annotated MMLU test questions per subject for 57 subjects (5,700 rows); 5,330 rows are labelled ok and scored"
  dataset_url: "https://huggingface.co/datasets/edinburgh-dawg/mmlu-redux-2.0"
  evaluation_setup: "Use the MMLU 5-shot protocol, extract a one-letter answer, and score exact match on rows whose error_type is ok. Exclude or separately report the 370 rows flagged with wrong ground truth, unclear question, multiple correct answers, or no correct answer."
  version: "MMLU-Redux 2.0 (57 subjects); v1 covered 30 subjects and is superseded"
leaderboards:
  - name: "MMLU-Redux paper results tables"
    url: "https://arxiv.org/abs/2406.04127"
    last_checked: '2026-12-25'
known_issues:
  - "The benchmark is a cleaned subset of MMLU, not a replacement for measuring new knowledge; it inherits MMLU's subject mix and age"
  - "Scores depend on which error rows are excluded and on the prompt/few-shot protocol; report the filter and harness"
  - "The 370 non-ok rows are intentionally not scored, so a model's raw MMLU behaviour on those rows is not captured in the headline"
  - "Public test questions and annotations may be in training data; treating MMLU-Redux as contamination-free would be wrong"
recommended_usage:
  - "Use MMLU-Redux 2.0 when you need a cleaner MMLU score and want to avoid known bad ground truth"
  - "State the protocol (five-shot, answer parser, scored-row filter) and compare only identical configurations"
  - "Keep the row-level error categories in mind when auditing large score differences; inspect whether the excluded rows matter for your domain"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mmlu, mmlu-pro, supergpqa, gpqa-diamond]
enrichment_status: reviewed
enrichment_notes: "Verified against the mmlu-redux-2.0 dataset card and citation, the DeepMind gbench protocol notes, and arXiv:2406.04127 on 2026-12-25. No hands-on run; the 57-subject and 5,330 scored-row figures come from the dataset card and protocol notes."
tags: [evaluation, llm, benchmark]
---

## Overview

MMLU-Redux is a re-annotated version of the MMLU test set. Human reviewers checked questions and answers and labelled each row as correct, wrong ground truth, unclear, multiple-correct, no-correct, or another error category.

The 2.0 release covers all 57 MMLU subjects with 100 re-annotated questions per subject. It is useful when an MMLU score is part of a model-selection decision and you need to know how much of the score came from broken or ambiguous questions.

## What it Measures (and what it doesn’t)

Measures broad academic knowledge on a cleaner subset of MMLU questions, scored by exact match on rows labelled as valid.

Does not measure reasoning separately from recall, and it does not cover topics outside MMLU's subject list. It also does not replace newer, harder knowledge benchmarks such as GPQA or SuperGPQA.

## Dataset & Protocol

- **Dataset:** 5,700 re-annotated rows across 57 subjects; 5,330 rows have error_type ok and are scored.
- **Dataset URL:** https://huggingface.co/datasets/edinburgh-dawg/mmlu-redux-2.0
- **Evaluation setup:** use the MMLU five-shot protocol, produce a one-letter answer, and compute exact match on the ok rows. Report the scored-row filter and the harness version.
- **Version:** MMLU-Redux 2.0; v1 is superseded.

## Metrics

- **accuracy on clean rows:** exact match over rows labelled ok.
- **row coverage:** number of scored rows and excluded categories; both are needed to reproduce the number.

## How to Run

Load the 2.0 dataset and use an existing MMLU harness with the ok-row filter. The DeepMind gbench notes describe a reproducible protocol.

```python
from datasets import load_dataset
ds = load_dataset("edinburgh-dawg/mmlu-redux-2.0")
# Filter error_type == "ok" and apply the five-shot MMLU protocol.
```

## Known Issues, Leakage & Gaming Risks

- The remaining ok rows are still public MMLU questions and can be memorized.
- Different harnesses disagree on prompt formatting, few-shot examples, and answer extraction.
- Excluding non-ok rows improves validity but changes the denominator; comparing with raw MMLU scores requires care.
- MMLU-Redux 2.0 is static and will age as models train on public exam data.

## How to Interpret Scores

Read the protocol and scored-row count first. A score is not comparable to a raw MMLU number unless both use the same 5,330-row filter. Use the error categories for auditing, not as a separate leaderboard, and treat small differences as noise.

## Recommended Usage

Use MMLU-Redux 2.0 as a cleaned broad-knowledge baseline, especially for comparing models within the same harness. Pair it with MMLU-Pro for harder questions and with SuperGPQA for specialist disciplines. For contamination-resistant evaluation, use newer benchmarks.

## Related Benchmarks

- [MMLU](../general-llm/mmlu.md) — original broad knowledge benchmark
- [MMLU-Pro](../general-llm/mmlu-pro.md) — harder MMLU variant
- [SuperGPQA](../general-llm/supergpqa.md) — graduate-level specialist knowledge
- [GPQA Diamond](../general-llm/gpqa-diamond.md) — graduate-level science questions

## Relation to the Arsenal

MMLU-Redux is the dataset-quality correction for MMLU in the catalog. It complements evaluation guidance on benchmark hygiene, row-level filtering, and prompt-protocol documentation.

## Resources

- [Dataset (Hugging Face)](https://huggingface.co/datasets/edinburgh-dawg/mmlu-redux-2.0)
- [Paper](https://arxiv.org/abs/2406.04127)
- [DeepMind gbench scoring notes](https://github.com/google-deepmind/gbench/blob/main/docs/evals/mmlu_redux.md)
- [MMLU-Redux v1 dataset note](https://huggingface.co/datasets/edinburgh-dawg/mmlu-redux)
