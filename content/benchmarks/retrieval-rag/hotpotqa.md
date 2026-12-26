---
id: hotpotqa
title: "HotpotQA"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Multi-hop question answering over Wikipedia with sentence-level supporting-fact supervision, in distractor and fullwiki retrieval settings."
metrics:
  - name: "answer EM / F1"
    direction: higher
    notes: "Exact match and token-level F1 against gold answers"
  - name: "support EM / F1"
    direction: higher
    notes: "Exact match and F1 on the gold supporting sentences"
  - name: "joint EM / F1"
    direction: higher
    notes: "Combined score requiring both the answer and its supporting facts to be correct"
protocol:
  dataset: "HotpotQA: 113k Wikipedia-based multi-hop question-answer pairs with sentence-level supporting facts, in distractor and fullwiki settings"
  dataset_url: "https://huggingface.co/datasets/hotpotqa/hotpot_qa"
  evaluation_setup: "Zero-shot or fine-tuned depending on the system. In the distractor setting the model reads 10 paragraphs; in the fullwiki setting it must retrieve from Wikipedia first. Evaluate predictions with the official hotpot_evaluate_v1.py, which computes answer, supporting-fact, and joint EM/F1."
  version: "v1.1 (2018 release; EMNLP 2018 paper)"
leaderboards:
  - name: "HotpotQA leaderboard on project page"
    url: "https://hotpotqa.github.io/"
    last_checked: "2026-12-26"
  - name: "HotpotQA paper (arXiv:1809.09600)"
    url: "https://arxiv.org/abs/1809.09600"
    last_checked: "2026-12-26"
known_issues:
  - "The official leaderboard is historical and was last populated years ago; it is not a current ranking of modern retrieval or agent systems."
  - "Distractor and fullwiki results are not comparable. Distractor gives the model 10 candidate paragraphs, while fullwiki requires retrieval over Wikipedia."
  - "Supporting facts are sentence-level annotations, and the support and joint metrics reward exact sentence selection; a correct answer with incomplete evidence scores lower."
  - "The public dataset and leaderboard split have been available for years, so training-data contamination and benchmark saturation are serious concerns."
recommended_usage:
  - "Use HotpotQA as a diagnostic benchmark for multi-hop retrieval and supporting-evidence selection, not as a current model-ranking board."
  - "State whether you use the distractor or fullwiki setting, and report answer, support, and joint metrics separately."
  - "Use the official evaluation script and keep the answer normalization fixed."
  - "Pair with MuSiQue for composed multi-hop questions, MultiHop-RAG for news retrieval, and Natural Questions for single-hop QA."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [multihop-rag, musique, natural-questions, frames]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the HotpotQA project page, GitHub README and evaluation script, Hugging Face dataset card, ACL Anthology paper, and arXiv:1809.09600. Checked dataset, leaderboard, and code URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/hotpotqa)."
tags: [evaluation, rag, retrieval, llm, benchmark]
---

## Overview

HotpotQA is a multi-hop question answering dataset published at EMNLP 2018. It contains about 113,000 Wikipedia-based question-answer pairs where answering requires finding and combining evidence from more than one passage. Each training and development example includes sentence-level supporting facts, so a system can be evaluated on both its answer and its evidence.

The benchmark has two settings. In the distractor setting, a model receives 10 paragraphs, some supporting and some distracting. In the fullwiki setting, the model must retrieve the evidence from Wikipedia before answering. HotpotQA also introduced comparison questions that require extracting and comparing facts across documents.

## What it Measures (and what it doesn’t)

Measures: multi-hop reasoning over text, retrieval of supporting passages in the fullwiki setting, evidence selection, and answer extraction. It also measures whether a system can identify the sentences that justify its answer.

Does not measure: open-ended answer quality, long-context document parsing, or modern tool-use behavior. It does not fully capture real-world RAG, where retrieval is noisy and the answer must be synthesized from arbitrary corpora.

## Dataset & Protocol

- **Dataset:** 113k Wikipedia question-answer pairs with sentence-level supporting facts, in distractor and fullwiki variants.
- **Dataset URL:** https://huggingface.co/datasets/hotpotqa/hotpot_qa
- **Evaluation setup:** answer the question and output supporting sentences. Use the official `hotpot_evaluate_v1.py` script to compute answer EM/F1, support EM/F1, and joint EM/F1. Report the setting (distractor or fullwiki) and the split (dev or test).
- **Version:** v1.1 (2018); EMNLP 2018 paper.

## Metrics

- **answer EM / F1:** higher is better; exact match and token-level F1 for the answer string.
- **support EM / F1:** higher is better; precision, recall, and F1 over the supporting sentences.
- **joint EM / F1:** higher is better; a combined measure that requires both answer and supporting facts to be right.

## How to Run

The official repository provides data scripts and the evaluation script. Download the dev set and run the evaluator on your predictions.

```bash
git clone https://github.com/hotpotqa/hotpot.git
cd hotpot
python hotpot_evaluate_v1.py dev_distractor_pred.json hotpot_dev_distractor_v1.json
```

## Known Issues, Leakage & Gaming Risks

- **Stale leaderboard:** the project leaderboard is a historical record, not a live ranking. New systems rarely submit, so old scores should not be used to judge current models.
- **Setting mismatch:** distractor and fullwiki scores measure different capabilities. Mixing them or comparing a distractor run with a fullwiki run is misleading.
- **Supports are sentence-level:** answer correctness can be high while support F1 is low. Report the joint metric when evidence matters.
- **Contamination and saturation:** the dataset has been public since 2018 and appears in many training mixes. Treat high scores as upper bounds and test on newer multi-hop datasets.

## How to Interpret Scores

- Report answer, support, and joint metrics together; an answer-only number does not show whether the model used the right evidence.
- State the setting, split, and retrieval setup. Fullwiki scores depend heavily on the retriever.
- Inspect support errors to distinguish retrieval failures from sentence-selection or answer-extraction errors.
- Use HotpotQA for diagnostic comparisons, not as the sole basis for a 2026 model-selection decision.

## Recommended Usage

- Use HotpotQA to diagnose multi-hop reasoning and evidence selection in a RAG pipeline.
- Use the distractor setting to isolate reader reasoning and fullwiki to test retrieval plus reader.
- Report answer, support, and joint EM/F1 with the exact setting and split.
- Pair with [MuSiQue](./musique.md) for composed multi-hop questions and [MultiHop-RAG](./multihop-rag.md) for news-based retrieval.

## Related Benchmarks

- [MultiHop-RAG](./multihop-rag.md) — multi-hop retrieval over a news corpus
- [MuSiQue](./musique.md) — multi-hop questions composed from single-hop questions
- [Natural Questions](./natural-questions.md) — open-domain single-hop retrieval and QA
- [FRAMES](./frames.md) — multi-hop retrieval and reasoning over factual corpora

## Relation to the Arsenal

HotpotQA is the classic multi-hop QA benchmark in the retrieval set. It provides the conceptual baseline for later multi-hop and RAG evaluations. Use it to debug supporting-evidence selection, then move to newer benchmarks such as MuSiQue and MultiHop-RAG for less saturated results.

## Resources

- [HotpotQA project page and leaderboard](https://hotpotqa.github.io/)
- [HotpotQA GitHub repository](https://github.com/hotpotqa/hotpot)
- [Dataset on Hugging Face](https://huggingface.co/datasets/hotpotqa/hotpot_qa)
- [HotpotQA paper (arXiv:1809.09600)](https://arxiv.org/abs/1809.09600)
- [ACL Anthology paper (PDF)](https://aclanthology.org/D18-1259.pdf)
