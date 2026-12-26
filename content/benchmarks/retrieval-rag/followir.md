---
id: followir
title: "FollowIR"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Instruction-following retrieval: whether a retriever changes its ranking when given detailed TREC narrative instructions alongside a query, measured by paired instruction sensitivity (p-MRR)."
metrics:
  - name: "p-MRR"
    direction: higher
    notes: "Pairwise Mean Reciprocal Rank change, on a -100 to 100 scale; 0 means no change, negative means the ranking moved opposite to the instruction"
  - name: "nDCG@5 (News21)"
    direction: higher
    notes: "Standard retrieval quality on the News21 portion"
  - name: "MAP@1000 (Core17, Robust04)"
    direction: higher
    notes: "Standard retrieval quality on the Core17 and Robust04 portions"
protocol:
  dataset: "FollowIR: three TREC collections (Robust04, Core17, News21) with assessor narratives and paired original/modified instructions that narrow the relevant set"
  dataset_url: "https://huggingface.co/datasets/mteb/Core17InstructionRetrieval"
  evaluation_setup: "Retrieve or rerank documents for each query under both the original and modified instruction. Compare the two rankings with p-MRR, and also report the collection's standard retrieval metric. Use MTEB's FollowIR instruction-retrieval task or the official repository for compatible evaluation."
  version: "NAACL 2025 release; evaluation tasks integrated into MTEB"
leaderboards:
  - name: "FollowIR on the MTEB leaderboard"
    url: "https://leaderboard.mteb.org/benchmark/FollowIR"
    last_checked: "2026-12-26"
  - name: "FollowIR paper (NAACL 2025)"
    url: "https://aclanthology.org/2025.naacl-long.597/"
    last_checked: "2026-12-26"
known_issues:
  - "p-MRR is a change metric, not an absolute quality metric: 0 means the model ignored the instruction, and a negative score means it moved in the wrong direction. Report it with standard nDCG or MAP."
  - "The benchmark covers three English TREC collections. Results may not transfer to other domains, languages, or query styles."
  - "The modified narratives change which documents are relevant, so standard relevance labels and scores for the original and modified conditions are not interchangeable."
  - "The FollowIR-train set uses synthetic documents generated with an LLM; it is training data, not the evaluation benchmark. Do not mix train examples into reported test scores."
recommended_usage:
  - "Use FollowIR when evaluating retrievers or rerankers that accept natural-language instructions, filters, or relevance definitions."
  - "Report p-MRR together with the collection's standard retrieval metric; neither alone describes instruction-following quality."
  - "Keep instruction formatting consistent across models, and state how the instruction was passed to the retriever."
  - "Pair with BEIR for ordinary relevance and with MS MARCO or Natural Questions for classic ad-hoc retrieval."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [beir, msmarco, natural-questions, bright]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the FollowIR GitHub README, MTEB FollowIR leaderboard, NAACL 2025 paper, arXiv:2403.15246, and MTEB task implementation. Checked dataset, leaderboard, and code URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/followir)."
tags: [evaluation, rag, retrieval, benchmark]
---

## Overview

FollowIR is an instruction-following retrieval benchmark published at NAACL 2025. Standard retrieval benchmarks ask a model to rank documents for a query; FollowIR also gives the model a detailed instruction, called a narrative, that defines what makes a document relevant. The narratives come from three TREC collections: Robust04, Common Core 2017, and News21.

The key evaluation design is pairwise. For each query, the benchmark compares an original assessor narrative with a modified narrative that makes some previously relevant documents non-relevant. A retriever that follows the instruction should demote those documents. The benchmark measures that movement with p-MRR (pairwise Mean Reciprocal Rank change) and also reports standard retrieval metrics.

## What it Measures (and what it doesn’t)

Measures: whether a retrieval or reranking model uses natural-language relevance instructions, and whether it can change a ranking in the instructed direction rather than treating the instruction as extra keywords.

Does not measure: instruction following in multi-turn agents, generative answer faithfulness, or retrieval in languages other than English. It also does not measure absolute retrieval quality without pairing p-MRR with a standard metric.

## Dataset & Protocol

- **Dataset:** three TREC collections (Robust04, Core17, News21) with original and modified narrative instructions; the `FollowIR-train` set is separate training data.
- **Dataset URL:** https://huggingface.co/datasets/mteb/Core17InstructionRetrieval
- **Evaluation setup:** run the retriever twice for each query, once with the original instruction and once with the modified instruction. Compute p-MRR from the rank changes, and report nDCG@5 for News21 or MAP@1000 for Core17 and Robust04. MTEB exposes the evaluation task for compatible models.
- **Version:** NAACL 2025 release; instruction-retrieval tasks are part of MTEB.

## Metrics

- **p-MRR:** higher is better; pairwise rank-change metric on a -100 to 100 scale. Zero means no instruction sensitivity, and a negative value means the model moved in the opposite direction.
- **nDCG@5:** higher is better; standard retrieval quality on the News21 portion.
- **MAP@1000:** higher is better; standard retrieval quality on the Core17 and Robust04 portions.

## How to Run

The official repository recommends evaluating through the MTEB library and a compatible model. The command below follows the repository's example; replace the model and dataset names as needed.

```bash
pip install mteb
mteb -m $MODEL_NAME -t Core17InstructionRetrieval
```

## Known Issues, Leakage & Gaming Risks

- **p-MRR is not absolute quality:** a model that ignores the instruction gets p-MRR near zero even if its base retrieval is decent. Always report a standard retrieval metric alongside it.
- **Collection differences:** the three TREC collections differ in size, domains, and metric choice. Aggregate claims should name the collections included.
- **Narrative sensitivity:** results depend on how the instruction is appended or encoded. Instruction-tuned models may behave differently with the same content formatted as a system prompt.
- **Training-set mix-up:** FollowIR-train contains synthetic documents for training. Evaluating on it or tuning on evaluation narratives would invalidate the benchmark.

## How to Interpret Scores

- Read p-MRR and the standard retrieval metric together. High nDCG with near-zero p-MRR means the model retrieves well but ignores instructions.
- Always label the collections and metrics; do not compare a News21 nDCG@5 number with a Core17 MAP@1000 number.
- Inspect negative-p-MRR queries to see whether the model treated the narrative as a keyword boost or reversed the relevance condition.
- State how the instruction was presented to each model and keep that format fixed across comparisons.

## Recommended Usage

- Use FollowIR when evaluating retrievers for search systems that accept natural-language filters or relevance criteria.
- Report p-MRR and the corresponding standard metric for every collection.
- Use MTEB or the official repository so the paired comparison is computed consistently.
- Pair with [BEIR](./beir.md) for ordinary zero-shot retrieval and [MS MARCO](./msmarco.md) for ad-hoc ranking.

## Related Benchmarks

- [BEIR](./beir.md) — zero-shot retrieval across diverse datasets
- [MS MARCO](./msmarco.md) — English passage ranking at web scale
- [Natural Questions](./natural-questions.md) — open-domain retrieval and question answering
- [BRIGHT](./bright.md) — reasoning-intensive retrieval benchmark

## Relation to the Arsenal

FollowIR is the instruction-following retrieval benchmark in the retrieval set. It fills a gap left by relevance-only benchmarks such as BEIR and MS MARCO: a retriever can rank well for a bare query yet ignore explicit relevance instructions. Use it when designing search or RAG systems where users or applications supply filters and criteria in natural language.

## Resources

- [FollowIR GitHub repository](https://github.com/orionw/FollowIR)
- [FollowIR on the MTEB leaderboard](https://leaderboard.mteb.org/benchmark/FollowIR)
- [Core17 instruction-retrieval dataset](https://huggingface.co/datasets/mteb/Core17InstructionRetrieval)
- [FollowIR paper (NAACL 2025)](https://aclanthology.org/2025.naacl-long.597/)
- [FollowIR paper (arXiv:2403.15246)](https://arxiv.org/abs/2403.15246)
