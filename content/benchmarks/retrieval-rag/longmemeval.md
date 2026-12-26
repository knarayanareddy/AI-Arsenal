---
id: longmemeval
title: "LongMemEval"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Long-term memory of chat assistants across 500 questions embedded in multi-session histories, covering information extraction, multi-session reasoning, temporal reasoning, knowledge updates, and abstention."
metrics:
  - name: "QA accuracy"
    direction: higher
    notes: "LLM-judge correctness from the official evaluation script; report by question type and ability"
  - name: "question-type score"
    direction: higher
    notes: "Scores for single-session, multi-session, temporal-reasoning, knowledge-update, preference, and abstention questions"
  - name: "retrieval recall / ranking"
    direction: higher
    notes: "Evidence-session retrieval quality when evaluating a memory retriever"
protocol:
  dataset: "LongMemEval: 500 questions across 7 question types in three history settings (oracle, S with about 115k tokens and roughly 40 sessions, and M with roughly 500 sessions and about 1.5M tokens)"
  dataset_url: "https://huggingface.co/datasets/xiaowu0162/longmemeval-cleaned"
  evaluation_setup: "Feed the timestamped chat history to a chat assistant or memory system, collect answers in JSONL with question_id and hypothesis, and run the official evaluate_qa.py with a judge model. State the setting (oracle, S, or M) and report accuracy by question type and memory ability."
  version: "ICLR 2025 release; cleaned dataset on Hugging Face (oracle, S, and M files)"
leaderboards:
  - name: "LongMemEval project page and results"
    url: "https://xiaowu0162.github.io/long-mem-eval"
    last_checked: "2026-12-26"
  - name: "LongMemEval paper (ICLR 2025)"
    url: "https://arxiv.org/abs/2410.10813"
    last_checked: "2026-12-26"
known_issues:
  - "Histories are compiled by a controlled needle-in-a-haystack pipeline with timestamped sessions. High scores do not prove that a system handles noisy real chat logs."
  - "QA correctness comes from an LLM judge; the official script in the README uses gpt-4o. Judge model and prompt changes can shift scores."
  - "Oracle, S, and M are different settings: oracle includes only evidence sessions, S is about 115k tokens, and M has roughly 500 sessions. Their scores are not comparable."
  - "The benchmark has 500 questions with several categories, so small category slices are noisy and a single average can hide abstention or knowledge-update failures."
recommended_usage:
  - "Use LongMemEval when evaluating a chat assistant's long-term memory or a memory-retrieval layer."
  - "Report the setting (oracle, S, or M), judge model, overall accuracy, and per-question-type breakdown."
  - "Keep the judge fixed across compared systems and run the same S or M histories."
  - "Pair with LoCoMo for very long naturalistic conversations and LongBench-v2 for long-context reasoning."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [locomo, longbench-v2, ruler, multihop-rag]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the LongMemEval GitHub README, project page, Hugging Face cleaned dataset card, ICLR 2025 paper, arXiv:2410.10813, and official evaluation commands. Checked dataset, project, and code URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/longmemeval)."
tags: [evaluation, rag, retrieval, memory, benchmark]
---

## Overview

LongMemEval is a benchmark for testing the long-term memory of chat assistants, published at ICLR 2025. It contains 500 curated questions of seven types that test five abilities: information extraction, multi-session reasoning, temporal reasoning, knowledge updates, and abstention. Each question is embedded in a coherent, timestamped chat history generated through an attribute-controlled pipeline.

The benchmark provides three standard settings. The oracle setting includes only the evidence sessions. LongMemEval_S concatenates histories of roughly 115k tokens (about 40 sessions), while LongMemEval_M contains roughly 500 sessions (about 1.5M tokens). The paper reported a 30% accuracy drop for commercial assistants and long-context models on sustained interactions.

## What it Measures (and what it doesn’t)

Measures: whether a chat system can remember user and assistant facts across sessions, combine information, reason about time, update outdated facts, and admit when information is absent.

Does not measure: real-world chat faithfulness, tool use, multimodal memory, or latency at scale. It also does not measure whether the memory mechanism respects privacy or access controls.

## Dataset & Protocol

- **Dataset:** 500 questions across seven types and three history settings: oracle, S (~115k tokens), and M (~500 sessions).
- **Dataset URL:** https://huggingface.co/datasets/xiaowu0162/longmemeval-cleaned
- **Evaluation setup:** give the assistant the timestamped history and the question, save hypotheses in JSONL with `question_id` and `hypothesis`, and run the official evaluation script with a judge model. Report the setting and the accuracy by question type.
- **Version:** ICLR 2025 release; cleaned oracle, S, and M files on Hugging Face.

## Metrics

- **QA accuracy:** higher is better; proportion of questions judged correct by the official LLM-based evaluator.
- **question-type score:** higher is better; accuracy for each question type, including knowledge updates, temporal reasoning, and abstention.
- **retrieval recall and ranking:** higher is better; evidence-session retrieval quality when evaluating a memory retriever.

## How to Run

The repository provides data download commands, a lite requirements file, and the evaluation script. The README example uses `gpt-4o` as the judge.

```bash
git clone https://github.com/xiaowu0162/LongMemEval
cd LongMemEval
pip install -r requirements-lite.txt
# Download longmemeval_oracle.json, longmemeval_s_cleaned.json, and longmemeval_m_cleaned.json into data/.
cd src/evaluation
python3 evaluate_qa.py gpt-4o your_hypothesis_file ../../data/longmemeval_oracle.json
```

## Known Issues, Leakage & Gaming Risks

- **Synthetic history pipeline:** the timestamped histories come from a controlled pipeline. A model tuned to these patterns may not transfer to real user histories.
- **Judge dependence:** the QA score relies on an LLM judge and prompt. Different judge models or versions can change scores, so record the judge and normalized outputs.
- **Setting confusion:** oracle, S, and M differ in context length by orders of magnitude. Comparing them as one leaderboard is invalid.
- **Small category slices:** 500 questions spread across seven types means some types have small counts. Check sample sizes before drawing conclusions from a single category.

## How to Interpret Scores

- Report the setting and judge first, then overall accuracy and per-question-type results.
- Read abstention and knowledge-update scores separately. A system that never abstains can score well on extraction but fail memory reliability.
- Inspect retrieval metrics as well as answer accuracy: a good reader can hide a weak memory retriever.
- Treat differences within a few percentage points as noise unless they replicate across judges and settings.

## Recommended Usage

- Use LongMemEval when evaluating long-term memory, retrieval, and update handling in chat assistants.
- Report setting, judge model, overall accuracy, and per-type scores.
- Run the same setting across compared systems and preserve raw answers for re-scoring.
- Pair with [LoCoMo](./locomo.md) for multi-session conversations and [LongBench-v2](./longbench-v2.md) for long-context reasoning.

## Related Benchmarks

- [LoCoMo](./locomo.md) — long-term conversational memory with 10 multi-session dialogues
- [LongBench-v2](./longbench-v2.md) — long-context reasoning benchmark
- [RULER](./ruler.md) — synthetic long-context evaluation
- [MultiHop-RAG](./multihop-rag.md) — multi-hop retrieval over a news corpus

## Relation to the Arsenal

LongMemEval is the long-term memory QA benchmark in the retrieval set. It complements conversational-memory projects and RAG architectures by testing memory across sessions rather than within one context. Use it to compare full-context, retrieval, and memory-summary designs before shipping a persistent assistant.

## Resources

- [LongMemEval project page](https://xiaowu0162.github.io/long-mem-eval)
- [LongMemEval GitHub repository](https://github.com/xiaowu0162/LongMemEval)
- [Cleaned dataset on Hugging Face](https://huggingface.co/datasets/xiaowu0162/longmemeval-cleaned)
- [LongMemEval paper (arXiv:2410.10813)](https://arxiv.org/abs/2410.10813)
- [ICLR 2025 paper (PDF)](https://proceedings.iclr.cc/paper_files/paper/2025/file/d813d324dbf0598bbdc9c8e79740ed01-Paper-Conference.pdf)
