---
id: facts-grounding
title: FACTS Grounding
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: 'Long-form factuality against a supplied document: whether a model answers the user request using only the provided context, across 1,719 examples with contexts up to 32k tokens.'
metrics:
  - name: grounding score
    direction: higher
    notes: Share of responses judged both eligible for the request and fully grounded in the supplied document
  - name: eligibility rate
    direction: higher
    notes: Share of responses that pass the request-following check before factuality judging
protocol:
  dataset: 'FACTS Grounding: 1,719 human-crafted examples with a document up to 32k tokens, system instruction and user request; 860 public and 859 private examples'
  dataset_url: https://huggingface.co/datasets/google/FACTS-grounding-public
  evaluation_setup: Give the model the system instruction, the full document and the user request, and require a long-form answer grounded only in that document. Responses are first checked for eligibility and then judged sentence by sentence for support; the final score aggregates several judge models and the public/private splits. Report the judge version and the v1 or v2 setup.
  version: FACTS Grounding v1 (2024) and v2 judge update (2025); public 860-example split plus private split
leaderboards:
  - name: FACTS Grounding leaderboard (Kaggle)
    url: https://www.kaggle.com/benchmarks/google/facts-grounding/leaderboard
    last_checked: '2026-12-26'
known_issues:
  - The metric depends on judge models and prompts; v2 changed the judges, so v1 and v2 scores should not be compared as one series.
  - Only the 860-example public split is open; leaderboard scores include the private split and cannot be reproduced locally.
  - The task measures grounding in a supplied document, not open-web factuality or truthful recall without context.
  - A response that gives a correct fact but fails the eligibility check can score zero, so the score mixes instruction following with factuality.
recommended_usage:
  - Use FACTS Grounding for RAG, summarization and document-QA systems where the answer must stay inside a supplied context.
  - Report the judge version, public versus private evaluation, and prompt setup; do not present the number as open-web factuality.
  - Pair it with SimpleQA or TruthfulQA for closed-book factuality and with a context-grounding judge review for production data.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - simpleqa
  - truthfulqa
  - hal
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: DeepMind FACTS Grounding paper and arXiv:2501.03200, Google dataset card and Kaggle leaderboard; public/private counts and 32k context limit confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/facts-grounding). No hands-on run."
tags:
  - evaluation
  - llm
  - rag
  - benchmark
---

## Overview

FACTS Grounding tests whether a model can write a long answer that stays faithful to a document supplied in the prompt. Each example has a context document, a system instruction to rely on that document, and a user request. The leaderboard keeps a private split so the full score is not reproducible from the public data alone.

## What it Measures (and what it doesn’t)

Measures long-form grounding: whether the answer follows the request and every factual sentence is supported by the supplied document.

Does not measure open-web factuality, citation quality, retrieval, reasoning beyond the document, or whether the model can answer when no document is provided. It also does not measure writing quality unless it affects eligibility or groundedness.

## Dataset & Protocol

- **Dataset:** FACTS Grounding: 1,719 human-crafted examples with a document up to 32k tokens, system instruction and user request; 860 public and 859 private examples
- **Dataset URL:** https://huggingface.co/datasets/google/FACTS-grounding-public
- **Evaluation setup:** Give the model the system instruction, the full document and the user request, and require a long-form answer grounded only in that document. Responses are first checked for eligibility and then judged sentence by sentence for support; the final score aggregates several judge models and the public/private splits. Report the judge version and the v1 or v2 setup.
- **Version:** FACTS Grounding v1 (2024) and v2 judge update (2025); public 860-example split plus private split

## Metrics

- **grounding score** — higher is better — Share of responses judged both eligible for the request and fully grounded in the supplied document
- **eligibility rate** — higher is better — Share of responses that pass the request-following check before factuality judging

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('google/FACTS-grounding-public'); print(d)"
```

The dataset includes evaluation prompts and starter code links; use the Kaggle leaderboard notebook for the official judge workflow.

## Known Issues, Leakage & Gaming Risks

- The metric depends on judge models and prompts; v2 changed the judges, so v1 and v2 scores should not be compared as one series.
- Only the 860-example public split is open; leaderboard scores include the private split and cannot be reproduced locally.
- The task measures grounding in a supplied document, not open-web factuality or truthful recall without context.
- A response that gives a correct fact but fails the eligibility check can score zero, so the score mixes instruction following with factuality.

## How to Interpret Scores

- Compare runs under the same judge version. FACTS Grounding v2 uses updated judge models and prompts, so v1 scores are historical.
- Read eligibility and grounding together: a model that refuses or ignores the request can lose points before factuality is judged.
- The public split has 860 examples and the leaderboard also uses 859 private examples; local public-only scores can differ from the leaderboard.
- Treat a grounded answer as a context-faithfulness signal, not proof that the answer is true in the world; pair it with a closed-book factuality test when both matter.

## Recommended Usage

- Use FACTS Grounding for RAG, summarization and document-QA systems where the answer must stay inside a supplied context.
- Report the judge version, public versus private evaluation, and prompt setup; do not present the number as open-web factuality.
- Pair it with SimpleQA or TruthfulQA for closed-book factuality and with a context-grounding judge review for production data.

## Related Benchmarks

- [SimpleQA](./simpleqa.md) — short-form closed-book factuality benchmark
- [TruthfulQA](./truthfulqa.md) — truthfulness and common-misconception benchmark
- [HAL (Holistic Agent Leaderboard)](../evaluation-methods/hal.md) — holistic evaluation suite with factual accuracy tasks

## Relation to the Arsenal

FACTS Grounding is the long-form grounding benchmark in general-LLM evaluation. It connects to RAG evaluation guidance and to judge-calibration tips in content/tips-and-tricks/evaluation.

## Resources

- [Public dataset (Hugging Face)](https://huggingface.co/datasets/google/FACTS-grounding-public)
- [Leaderboard (Kaggle)](https://www.kaggle.com/benchmarks/google/facts-grounding/leaderboard)
- [Technical report (PDF)](https://storage.googleapis.com/deepmind-media/FACTS/FACTS_grounding_paper.pdf)
- [arXiv paper](https://arxiv.org/abs/2501.03200)
