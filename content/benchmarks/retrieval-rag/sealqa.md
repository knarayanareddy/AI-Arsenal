---
id: sealqa
title: "SealQA"
entry_type: benchmark
category: retrieval-rag
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Search-augmented reasoning on fact-seeking questions where web search returns conflicting, noisy, or unhelpful results, including long-context multi-document evidence."
metrics:
  - name: "answer accuracy"
    direction: higher
    notes: "Correctness on Seal-0 and Seal-Hard, which test factual accuracy and reasoning under noisy search"
  - name: "LongSeal accuracy"
    direction: higher
    notes: "Needle-in-a-haystack style multi-document reasoning accuracy"
protocol:
  dataset: "SealQA: Seal-0, Seal-Hard (254 questions), and LongSeal (254 questions), with web evidence and long-context distractors"
  dataset_url: "https://huggingface.co/datasets/vtllms/sealqa"
  evaluation_setup: "Give the search-augmented model the question and search/retrieval context, then score the final answer against the reference. Report Seal-0, Seal-Hard, and LongSeal separately. The dataset card includes a leaderboard image and notes a next update."
  version: "ICLR 2026 paper; dataset updated through 2026"
leaderboards:
  - name: "SealQA dataset card and standings"
    url: "https://huggingface.co/datasets/vtllms/sealqa"
    last_checked: '2026-12-25'
known_issues:
  - "Search outputs change over time; a live search-augmented system is not perfectly reproducible"
  - "The three subsets measure different things; Seal-0 is intentionally the hardest and should not be merged with Seal-Hard or LongSeal"
  - "The dataset card includes a canary string for training-data filtering, but public questions and web evidence can still leak into future models"
  - "There is no separate continuously maintained hosted leaderboard; standings are published in the dataset card or paper"
recommended_usage:
  - "Use SealQA to test whether a search-augmented model can reason through conflicting or noisy evidence instead of trusting the first result"
  - "Report Seal-0, Seal-Hard, and LongSeal scores separately, with search configuration and evaluation date"
  - "Pair with AssistantBench for multi-site web research and with LongBench v2 or HELMET for long-context reasoning"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [assistantbench, crag, bright, longbench-v2]
enrichment_status: reviewed
enrichment_notes: "Verified against the vtllms/sealqa Hugging Face dataset card and arXiv:2506.01062 (v4) on 2026-12-25. No hands-on run; dataset counts and subset descriptions come from the paper and card.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, retrieval, reasoning, benchmark]
---

## Overview

SealQA evaluates search-augmented language models on questions where web search is messy. Results may be conflicting, noisy, or incomplete, so the model must reason over multiple sources instead of copying the top snippet.

It has three subsets: Seal-0 for the hardest questions, Seal-Hard with 254 questions, and LongSeal with 254 long-context multi-document questions. The benchmark is deliberately aimed at reasoning under search noise, which is closer to real research workflows than clean retrieval.

## What it Measures (and what it doesn’t)

Measures factual accuracy and multi-source reasoning in search-augmented settings, including long-context evidence selection.

Does not measure end-to-end browsing actions, source citation quality, or latency. It also does not standardize the search engine, so results depend on the retrieval stack.

## Dataset & Protocol

- **Dataset:** Seal-0, Seal-Hard (254 questions), and LongSeal (254 questions) with retrieved web evidence and long-context settings.
- **Dataset URL:** https://huggingface.co/datasets/vtllms/sealqa
- **Evaluation setup:** run the search-augmented model on each question, collect the answer, and compare with the reference. Report each subset separately and record the search date.
- **Version:** ICLR 2026; dataset card notes updates through 2026.

## Metrics

- **answer accuracy:** correctness under the benchmark's evaluation.
- **LongSeal accuracy:** multi-document needle-in-a-haystack reasoning.

## How to Run

Load SealQA from Hugging Face and use the question, evidence, and reference fields with your search-augmented agent. The dataset card warns about a canary string and points to older versions.

```python
from datasets import load_dataset
ds = load_dataset("vtllms/sealqa")
# Inspect the subset fields, run your search-augmented agent, and score answers per subset.
```

## Known Issues, Leakage & Gaming Risks

- Search results and web pages change; evaluation dates and search snapshots matter.
- Public questions may be filtered by model builders using the canary, but contamination is still possible.
- The benchmark expects web-search access; a closed-book model will score poorly for a trivial reason.
- Subset sizes are small, so per-subset differences can be noisy.

## How to Interpret Scores

Report Seal-0, Seal-Hard, and LongSeal separately. A high score with search tools but low score on LongSeal suggests the model can answer from snippets but fails to synthesize distant evidence. Record the search provider and date, because a different search index can move results.

## Recommended Usage

Use SealQA for search-augmented assistants that need to reconcile conflicting evidence. Pair it with AssistantBench for realistic web tasks and with BRIGHT for retrieval quality. For citation-grounded applications, add a separate citation evaluation.

## Related Benchmarks

- [AssistantBench](../agents/assistantbench.md) — realistic web research tasks
- [CRAG](../retrieval-rag/crag.md) — comprehensive RAG factuality
- [BRIGHT](../retrieval-rag/bright.md) — reasoning-intensive retrieval
- [LongBench v2](../retrieval-rag/longbench-v2.md) — long-context reasoning

## Relation to the Arsenal

SealQA is the noisy-search reasoning benchmark in the catalog. It complements web-search projects, RAG evaluation tips, and guidance on conflicting evidence and source verification.

## Resources

- [Dataset (Hugging Face)](https://huggingface.co/datasets/vtllms/sealqa)
- [Paper (arXiv)](https://arxiv.org/abs/2506.01062)
- [Paper (ICLR 2026 PDF)](https://proceedings.iclr.cc/paper_files/paper/2026/file/a0e0f9c39b7f6d07a266a3326216ec40-Paper-Conference.pdf)
