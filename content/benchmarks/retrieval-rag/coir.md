---
id: coir
title: "CoIR"
entry_type: benchmark
category: retrieval-rag
modality: [text, code]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Code information retrieval across 10 datasets, 8 retrieval subtasks, and 7 domains, covering text-to-code, code-to-code, code-to-text, and hybrid code retrieval."
metrics:
  - name: "average nDCG@10"
    direction: higher
    notes: "Mean of nDCG@10 across the 10 CoIR datasets"
  - name: "per-task nDCG@10"
    direction: higher
    notes: "Dataset-level retrieval quality, needed to see failures hidden by the average"
protocol:
  dataset: "CoIR: 10 curated code-retrieval datasets covering 8 subtasks and 7 domains, with about 2M documents across 14 programming languages"
  dataset_url: "https://huggingface.co/CoIR-Retrieval"
  evaluation_setup: "Encode queries and code or text corpora with a retrieval model, rank the corpus for each query, and score with the CoIR evaluation package or MTEB's CoIR tasks. Report the average nDCG@10 across all 10 datasets and the per-task table. Use the same instruction prefixes and query/document formatting as the baseline."
  version: "ACL 2025 Main release; CoIR evaluation package and Hugging Face datasets"
leaderboards:
  - name: "CoIR leaderboard"
    url: "https://archersama.github.io/coir/"
    last_checked: "2026-12-26"
  - name: "CoIR paper (ACL 2025)"
    url: "https://aclanthology.org/2025.acl-long.1072/"
    last_checked: "2026-12-26"
known_issues:
  - "The code repository is Apache-2.0, but component datasets carry different licenses and use conditions, including research or non-commercial terms for some code corpora. Check the source dataset before commercial use."
  - "The CoIR and MTEB leaderboards have reported different scores for the same models because of harness and formatting differences. Name the evaluation path used."
  - "The benchmark aggregates 10 datasets with very different corpus sizes and query styles; the average hides weak code-to-code, text-to-SQL, or code-to-text retrieval."
  - "Code retrieval depends heavily on instruction prefixes, max sequence length, and language handling. Changing those settings can move nDCG@10 as much as changing the model."
recommended_usage:
  - "Use CoIR when selecting embeddings or rerankers for code search, repository assistants, or code-aware RAG."
  - "Report average nDCG@10 and the per-dataset table, and state the instruction prefix and sequence-length settings."
  - "Name whether you used CoIR's own package or MTEB, and compare only runs measured through the same path."
  - "Pair with BEIR or BRIGHT for natural-language retrieval and check license terms for the code corpora you plan to use."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [beir, bright, msmarco, multihop-rag]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against the CoIR GitHub README, Hugging Face organization page, CoIR leaderboard, ACL Anthology paper, arXiv:2407.02883, and MTEB CoIR leaderboard. Checked dataset, leaderboard, and code URLs; no hands-on run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/coir)."
tags: [evaluation, rag, retrieval, code-gen, benchmark]
---

## Overview

CoIR (Code Information Retrieval) is a benchmark for code retrieval, published at ACL 2025 Main. It contains 10 curated datasets covering eight retrieval subtasks across seven domains, with about two million documents spanning 14 programming languages. The benchmark organizes tasks into four directions: text-to-code, code-to-code, code-to-text, and hybrid code retrieval.

CoIR is designed to standardize code retrieval evaluation, where earlier work used different datasets, metrics, and formats. It provides a Python package with a schema compatible with MTEB and BEIR, so the same embedding models can be compared across natural-language and code-retrieval tasks.

## What it Measures (and what it doesn’t)

Measures: retrieval quality for code-related information needs — finding a function from a description, finding code similar to given code, generating a docstring from code, text-to-SQL retrieval, and finding StackOverflow answers for code questions.

Does not measure: end-to-end code generation correctness, repository-level navigation, execution-based bug fixing, or latency on a real codebase. It also does not measure whether retrieved code compiles or fits a project's dependencies.

## Dataset & Protocol

- **Dataset:** 10 datasets: Apps, CosQA, Synthetic Text2SQL, CodeSearchNet, CodeSearchNet-CCR, CodeTrans-Contest, CodeTrans-DL, StackOverflowQA, CodeFeedback-ST, and CodeFeedback-MT.
- **Dataset URL:** https://huggingface.co/CoIR-Retrieval
- **Evaluation setup:** embed queries and corpora with a retrieval model, retrieve the top candidates for each query, and compute nDCG@10. Run through `coir-eval` or the MTEB integration; report average nDCG@10 and per-dataset results.
- **Version:** ACL 2025 Main release; datasets and model leaderboards hosted by CoIR-Retrieval.

## Metrics

- **average nDCG@10:** higher is better; mean nDCG@10 across the 10 datasets.
- **per-task nDCG@10:** higher is better; retrieval quality for each code task.
- **code/query matching:** higher is better; the underlying retrieval scores that make up the per-task metrics, reported alongside latency and embedding dimension in practice.

## How to Run

The official package is installed with pip. The README shows a minimal path to load tasks and inspect them.

```bash
pip install coir-eval
python -c "from coir.data_loader import get_tasks; print(get_tasks(tasks=['apps']))"
```

For a full run, follow the README example that wraps your model with a CoIR model adapter and calls `COIR(tasks=tasks, batch_size=128).run(model, output_folder=...)`.

## Known Issues, Leakage & Gaming Risks

- **Mixed dataset licenses:** the CoIR code is Apache-2.0, but its component corpora inherit different terms, including research or non-commercial restrictions for some datasets. Verify each corpus you use in a product.
- **Harness differences:** the CoIR and MTEB leaderboards can disagree because of formatting, instruction prefixes, and implementation details. Do not mix scores from the two leaderboards in one table.
- **Average over heterogeneous tasks:** a model that dominates text-to-code can hide poor code-to-code or code-to-text performance. Always show per-dataset results.
- **Public code and contamination:** code search corpora and model outputs are public. Models trained on GitHub or StackOverflow may have seen queries or target code; inspect unusually high scores.

## How to Interpret Scores

- Compare per-dataset nDCG@10 for the task closest to your product: search, code completion, docstring retrieval, or text-to-SQL.
- State the evaluation harness (CoIR or MTEB), instruction prefix, and embedding dimension.
- Treat score differences under a few points as noise unless they hold across multiple datasets.
- Combine retrieval scores with execution or human relevance checks on your own codebase.

## Recommended Usage

- Use CoIR when choosing an embedding model or reranker for code search or code-aware RAG.
- Report average and per-task nDCG@10, plus the formatting and harness used.
- Check component dataset licenses before using CoIR data in commercial training or evaluation.
- Pair with [BEIR](./beir.md) for natural-language retrieval and [MS MARCO](./msmarco.md) for web-scale passage ranking.

## Related Benchmarks

- [BEIR](./beir.md) — heterogeneous zero-shot retrieval benchmark
- [BRIGHT](./bright.md) — reasoning-intensive retrieval across technical domains
- [MS MARCO](./msmarco.md) — English passage ranking at web scale
- [MultiHop-RAG](./multihop-rag.md) — multi-hop retrieval over a news corpus

## Relation to the Arsenal

CoIR is the code-retrieval benchmark in the retrieval set. It fills the gap between natural-language retrieval benchmarks and coding agents: a general embedding model can lead BEIR and still miss code-specific queries. Use CoIR when building code search, repository RAG, or a coding assistant that retrieves examples before generation.

## Resources

- [CoIR leaderboard](https://archersama.github.io/coir/)
- [CoIR GitHub repository](https://github.com/CoIR-team/coir)
- [CoIR datasets on Hugging Face](https://huggingface.co/CoIR-Retrieval)
- [CoIR paper (ACL 2025)](https://aclanthology.org/2025.acl-long.1072/)
- [CoIR paper (arXiv:2407.02883)](https://arxiv.org/abs/2407.02883)
- [CoIR on the MTEB leaderboard](https://leaderboard.mteb.org/benchmark/CoIR)
