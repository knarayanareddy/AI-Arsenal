---
id: mtrag
title: "mtRAG"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "End-to-end multi-turn RAG across 110 human-generated conversations and four enterprise domains, scored on retrieval, generation, and full RAG tasks."
metrics:
  - name: "retrieval task score"
    direction: higher
    notes: "Official retrieval metrics computed by run_retrieval_eval.py for Task A"
  - name: "generation task score"
    direction: higher
    notes: "Generation quality score for Task B using the reference-passage and retrieved-passage settings"
  - name: "RAG task score"
    direction: higher
    notes: "End-to-end task score for Task C, which combines retrieval with answer generation"
protocol:
  dataset: "mtRAG: 110 human-generated multi-turn conversations averaging 7.7 turns, converted into 842 evaluation tasks across four domains (ClapNQ/Wikipedia, Cloud technical docs, FiQA finance, and Govt government)"
  dataset_url: "https://github.com/IBM/mt-rag-benchmark"
  evaluation_setup: "Run each conversation turn with its prior history. Follow the official JSONL format for retrieval, generation, and full RAG tasks; validate outputs with format_checker.py, run run_retrieval_eval.py for retrieval, and use MTRAGEval for generation and RAG scoring. Report Task A, B, and C results separately across the four domains."
  version: "TACL 2025 release; human split (110 conversations, 842 tasks) plus a separate synthetic split of 200 conversations"
leaderboards:
  - name: "MTRAGEval benchmark portal"
    url: "https://ibm.github.io/mt-rag-benchmark/MTRAGEval"
    last_checked: "2026-12-26"
  - name: "mtRAG paper (arXiv:2501.03468)"
    url: "https://arxiv.org/abs/2501.03468"
    last_checked: "2026-12-26"
known_issues:
  - "The human evaluation set has 110 conversations and 842 tasks across four domains; per-domain and per-answerability slices can be small."
  - "Task A (retrieval), Task B (generation), and Task C (full RAG) use different inputs and scoring. Report them separately and never compare a Task B score with a Task C score."
  - "Generation and RAG scores rely on LLM-as-a-judge evaluation. Judge model, prompt, and answer normalization must be held fixed for comparisons."
  - "Each task includes all previous turns, so prompt length and truncation policy matter. The synthetic split is separate data and is not interchangeable with the human split."
recommended_usage:
  - "Use mtRAG when evaluating conversational RAG systems that must resolve follow-up questions and maintain context across turns."
  - "Report Task A, Task B, and Task C separately, alongside per-domain scores and the retrieval setting."
  - "Validate prediction files with the official format checker before scoring; use the official evaluation scripts."
  - "Pair with MultiHop-RAG for multi-hop retrieval and LoCoMo or LongMemEval for long-term conversational memory."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [multihop-rag, ragtruth, frames, longbench-v2]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the mtRAG GitHub README and evaluation README, MTRAGEval portal, TACL 2025 metadata, arXiv:2501.03468, and official format-checker commands. Checked dataset, leaderboard, and code URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/mtrag)."
tags: [evaluation, rag, retrieval, benchmark]
---

## Overview

mtRAG (MTRAG) is a multi-turn conversational RAG benchmark published in TACL 2025. It contains 110 human-generated conversations averaging 7.7 turns each, converted into 842 evaluation tasks across four domains: Wikipedia (ClapNQ), technical documentation (Cloud), finance (FiQA), and government knowledge (Govt). Each domain has its own passage corpus.

The benchmark is designed to test the full RAG pipeline on realistic follow-up questions, clarifications, and unanswerable or partially answerable requests. It separates evaluation into retrieval tasks, generation tasks, and end-to-end RAG tasks, and also provides a synthetic split with 200 additional conversations.

## What it Measures (and what it doesn’t)

Measures: whether a RAG system retrieves the right passages for a follow-up turn, generates a grounded answer using conversation history, and handles answerable, unanswerable, and partial questions across four domains.

Does not measure: general open-domain chat, tool use, long-term memory beyond the conversation, or latency and cost at production scale. It also does not measure real-time streaming behavior.

## Dataset & Protocol

- **Dataset:** 110 human conversations, 842 tasks, four domains (ClapNQ, Cloud, FiQA, Govt), with four passage corpora; a separate synthetic split has 200 conversations.
- **Dataset URL:** https://github.com/IBM/mt-rag-benchmark
- **Evaluation setup:** convert each turn into an input record with prior conversation context, run Task A (retrieval), Task B (generation), or Task C (RAG), validate with `format_checker.py`, and score with the official retrieval and MTRAGEval scripts. Report results per task and domain.
- **Version:** TACL 2025 release; human split of 110 conversations and 842 tasks.

## Metrics

- **retrieval task score:** higher is better; retrieval quality for Task A as calculated by `run_retrieval_eval.py`.
- **generation task score:** higher is better; Task B answer quality across reference and retrieved-passage settings.
- **RAG task score:** higher is better; Task C end-to-end quality when retrieval feeds generation.

## How to Run

The repository includes evaluation requirements, sample inputs, and scripts for format checking and scoring. The example validates a RAG-task prediction file.

```bash
git clone https://github.com/IBM/mt-rag-benchmark
cd mt-rag-benchmark
pip install -c scripts/evaluation/constraints.txt -r scripts/evaluation/requirements.txt
python scripts/evaluation/format_checker.py --input_file <INPUT_FILE> --prediction_file <PREDICTION_FILE> --mode rag_taskc
```

## Known Issues, Leakage & Gaming Risks

- **Task separation:** Task A, B, and C are distinct. A strong retrieval score does not prove generation quality, and a good answer given reference passages does not prove retrieval.
- **Small slices:** 110 conversations and 842 tasks across four domains yield small per-domain or per-answerability cells. Treat fine-grained differences cautiously.
- **Judge dependence:** generation and end-to-end scores use LLM-based scoring. Changing the judge or prompt changes the result, so pin the evaluator configuration.
- **History length:** every task includes previous turns, so context truncation or summarization changes both retrieval and answers.
- **Synthetic split:** the synthetic 200-conversation split is useful for development but is not the same distribution as the human split; label it separately.

## How to Interpret Scores

- Report retrieval, generation, and RAG task scores separately, with per-domain breakdowns and sample counts.
- Check unanswerable and partial-question handling, not only average answer accuracy.
- Keep the judge model and prompt fixed; save raw answers and retrieval results for re-scoring.
- Inspect failed turns for retrieval misses versus generation failures before changing the system.

## Recommended Usage

- Use mtRAG when evaluating conversational RAG, support assistants, or enterprise search chatbots.
- Report Task A, Task B, and Task C separately across the four domains.
- Use the official format checker and scripts, and keep the judge configuration fixed.
- Pair with [MultiHop-RAG](./multihop-rag.md) for multi-hop retrieval and [LoCoMo](./locomo.md) for long-term memory.

## Related Benchmarks

- [MultiHop-RAG](./multihop-rag.md) — multi-hop retrieval over a news corpus
- [RAGTruth](./ragtruth.md) — hallucination annotations for RAG outputs
- [FRAMES](./frames.md) — multi-hop retrieval and reasoning over factual corpora
- [LongBench-v2](./longbench-v2.md) — long-context reasoning benchmark

## Relation to the Arsenal

mtRAG is the multi-turn RAG benchmark in the retrieval set. It complements single-turn benchmarks such as CRAG and FRAMES by testing follow-up questions and conversation-dependent retrieval. Use it when your RAG system keeps conversation state and must resolve pronouns, clarifications, and follow-up constraints.

## Resources

- [mtRAG GitHub repository](https://github.com/IBM/mt-rag-benchmark)
- [mtRAG human data README](https://github.com/IBM/mt-rag-benchmark/blob/main/mtrag-human/README.md)
- [mtRAG evaluation scripts README](https://github.com/IBM/mt-rag-benchmark/blob/main/scripts/evaluation/README.md)
- [MTRAGEval portal](https://ibm.github.io/mt-rag-benchmark/MTRAGEval)
- [mtRAG paper (arXiv:2501.03468)](https://arxiv.org/abs/2501.03468)
