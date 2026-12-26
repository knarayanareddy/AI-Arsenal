---
id: deepresearch-bench
title: "DeepResearch Bench"
entry_type: benchmark
category: agents
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Deep research agents on 100 PhD-level research tasks across 22 fields, evaluating long-form report quality and the accuracy and effectiveness of citations."
metrics:
  - name: "RACE report quality"
    direction: higher
    notes: "Reference-based adaptive criteria score for the generated research report"
  - name: "FACT citation accuracy"
    direction: higher
    notes: "Accuracy and effective-citation assessment for the report's sources"
  - name: "effective citations"
    direction: higher
    notes: "Count of citations that meet the FACT relevance criteria"
protocol:
  dataset: "DeepResearch Bench: 100 expert-authored research tasks, 50 Chinese and 50 English, across 22 fields"
  dataset_url: "https://huggingface.co/datasets/muset-ai/DeepResearch-Bench-Dataset"
  evaluation_setup: "Run the deep research agent on each task and collect the final report. RACE uses reference-based adaptive criteria to judge report quality; FACT checks citation relevance, effective citation count and citation accuracy with web search. Report both RACE and FACT, record evaluator model and backend, and keep Chinese and English tasks separate."
  version: "DeepResearch Bench (2025; 100 tasks). The repository documents a leaderboard migration from Gemini-2.5-Pro to GPT-5.5 evaluators with separate leaderboard eras; record which evaluator produced a score"
leaderboards:
  - name: "DeepResearch Bench leaderboard"
    url: "https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard"
    last_checked: "2026-12-26"
known_issues:
  - "Report scoring depends on LLM judges and adaptive reference criteria; evaluator model changes can move scores without a change in the agent"
  - "The official leaderboard documents a migration from Gemini-2.5-Pro to GPT-5.5 evaluation, with dual leaderboards during the transition; scores from different evaluator eras are not directly comparable"
  - "Task answers involve current web information, so results are time-sensitive and agents can differ because of search access or scraping failures"
  - "The benchmark has 100 tasks split across two languages and 22 fields, so per-field comparisons are based on very few tasks"
recommended_usage:
  - "Use DeepResearch Bench to compare deep research agents on both report quality and citation grounding, not on writing style alone"
  - "Report RACE and FACT separately, the evaluator model and era, language split and search/scraping setup"
  - "Pair it with Mind2Web 2 for agentic-search task completion and BrowseComp for short verifiable web answers"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mind2web-2, browsecomp, assistantbench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: deepresearch-bench.github.io, Ayanami0730/deep_research_bench, Hugging Face dataset and leaderboard, arXiv:2506.11763 (100 tasks; RACE and FACT). Independent: tensor.news integrity record (https://tensor.news/benchmarks/deepresearch-bench) notes public test set caveat. No hands-on run."
tags: [evaluation, agents, rag, reasoning, benchmark]
---

## Overview

DeepResearch Bench evaluates agents that autonomously browse the web, retrieve sources and write long-form, citation-backed research reports. It contains 100 PhD-level tasks across 22 fields, split evenly between Chinese and English. The tasks were written by domain experts to resemble real research briefs rather than short questions.

The benchmark separates two things a deep research agent must get right. RACE scores the quality of the generated report with reference-based adaptive criteria. FACT checks whether the citations actually support the report, using effective citation count and citation accuracy. The 2025 paper reported that the best tested system reached roughly 50–70% of human performance while using about half the time.

## What it Measures (and what it doesn’t)

- **Measures:** report quality, depth and structure, plus citation relevance and grounding on open-ended research tasks that require web search and synthesis.
- **Does not measure:** factual correctness on every claim, latency, cost, safety, or performance on short factoid queries with a single correct answer.
- It does not isolate the base model from the agent's search provider, browser, retrieval stack and report template; those components are part of the measured system.

## Dataset & Protocol

- **Dataset:** 100 research tasks across 22 fields, with 50 Chinese and 50 English prompts. The repository also links the report dataset and evaluation code.
- **Dataset URL:** https://huggingface.co/datasets/muset-ai/DeepResearch-Bench-Dataset
- **Evaluation setup:** run the agent on each task and collect the final report. Score report quality with RACE and citation behaviour with FACT. Report both components, the evaluator backend and model, the language split, and whether live web scraping was used. Leaderboard submissions follow the repository's submission requirements.
- **Version:** DeepResearch Bench (2025; 100 tasks). The repository documents a leaderboard migration from Gemini-2.5-Pro to GPT-5.5 evaluation, with separate leaderboards during the transition; pin the evaluator era.

## Metrics

- **RACE report quality:** higher is better; reference-based adaptive criteria score for the generated report's coverage, structure and argument.
- **FACT citation accuracy:** higher is better; whether the citations in the report support the claims and meet relevance checks.
- **effective citations:** higher is better, up to the point where citations are accurate; count of citations judged effective by FACT.

## How to Run

The evaluation code is in the repository and expects an LLM-judge backend plus a Jina API key for FACT web scraping. Clone the repository, install dependencies and configure API keys before running the evaluation pipeline.

```bash
git clone https://github.com/Ayanami0730/deep_research_bench.git
cd deep_research_bench
pip install -r requirements.txt
# Set LLM_BACKEND, OPENROUTER_API_KEY or OPENAI_API_KEY, and JINA_API_KEY.
```

## Known Issues, Leakage & Gaming Risks

- Both RACE and FACT use LLM-based judging. A new judge model or prompt version can change scores even when the agent output is identical.
- The leaderboard is maintained across an evaluator migration. Entries evaluated with Gemini-2.5-Pro and GPT-5.5 belong to separate eras and should not be pooled.
- Web answers and citations are time-varying. A report generated six months apart may cite different sources, and search failures can look like research failures.
- The task set is public and has only 100 prompts; task-specific overfitting and training-data contamination are possible.
- Report length and citation count can influence judge behaviour. Compare outputs under the same report-length limits and citation requirements.

## How to Interpret Scores

- Read RACE and FACT together. A well-written report with weak citations is less useful than a slightly plainer report whose claims are grounded.
- Check the evaluator model and era before comparing leaderboard positions. Treat the two migration columns as separate tables.
- Split Chinese and English tasks and review field-level results, where individual tasks dominate.
- Treat the score as an evaluation of the whole deep-research system, including search and scraping providers, not just the base model.

## Recommended Usage

- Use DeepResearch Bench when the deliverable is a long, cited report and you care about both synthesis quality and citation grounding.
- Report RACE, FACT, effective citations, evaluator model, search stack and language split; keep reports for manual spot checks.
- Pair it with Mind2Web 2 for task-level agentic search evaluation and BrowseComp for short verifiable answers.

## Related Benchmarks

- [Mind2Web 2](./mind2web-2.md) — long-horizon agentic search tasks with Agent-as-a-Judge evaluation
- [BrowseComp](./browsecomp.md) — short, hard-to-find web answers with verifiable ground truth
- [AssistantBench](./assistantbench.md) — realistic open-web assistant tasks with answer accuracy

## Relation to the Arsenal

DeepResearch Bench sits with the agentic-search and deep-research evaluations. It connects to the catalog's web-search APIs, browser tools and RAG entries, and to evaluation tips on LLM-judge calibration and citation verification.

## Resources

- [Official site](https://deepresearch-bench.github.io/)
- [Leaderboard (Hugging Face Space)](https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/muset-ai/DeepResearch-Bench-Dataset)
- [GitHub repository](https://github.com/Ayanami0730/deep_research_bench)
- [Paper (arXiv:2506.11763)](https://arxiv.org/abs/2506.11763)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
