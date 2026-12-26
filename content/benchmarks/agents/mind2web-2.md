---
id: mind2web-2
title: "Mind2Web 2"
entry_type: benchmark
category: agents
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Agentic search and deep research systems on 130 long-horizon, real-time web tasks, evaluated with an Agent-as-a-Judge rubric for partial completion and full-task success."
metrics:
  - name: "partial completion"
    direction: higher
    notes: "Average root-node score across tasks, reflecting rubric coverage"
  - name: "success rate"
    direction: higher
    notes: "Share of tasks that receive a perfect root-node score"
  - name: "Pass@3"
    direction: higher
    notes: "At least one of three runs succeeds; the leaderboard uses three runs per task"
protocol:
  dataset: "Mind2Web 2: 130 realistic long-horizon web tasks (10 dev, 120 test) requiring real-time browsing and multi-source synthesis"
  dataset_url: "https://huggingface.co/datasets/osunlp/Mind2Web-2"
  evaluation_setup: "Run the agent three times per task, save answers as Markdown, then evaluate with the task-specific Agent-as-a-Judge rubric trees for answer correctness, partial completion and source attribution. The dev set has 10 tasks and the test set has 120; the leaderboard uses the private test set, and the gated dataset requires accepting its terms."
  version: "Mind2Web 2 (NeurIPS 2025 Datasets & Benchmarks; 130 tasks; evaluation scripts released October 2025)"
leaderboards:
  - name: "Mind2Web 2 leaderboard"
    url: "https://osu-nlp-group.github.io/Mind2Web-2/#leaderboard"
    last_checked: "2026-12-26"
known_issues:
  - "Answers depend on live web content and time-varying sources; a task that was stable at release can change meaning later"
  - "Evaluation relies on Agent-as-a-Judge rubric trees, and judge prompts, browser setup and run count affect comparability with the private test leaderboard"
  - "The dev set has only 10 tasks; local iteration on dev can overfit quickly"
  - "Submissions to the test leaderboard depend on gated data access and an evaluation service; the public test set is not directly inspectable without accepting terms"
recommended_usage:
  - "Use Mind2Web 2 to evaluate agentic search systems on synthesis, multi-source grounding and citation-backed answers rather than short factoid lookup"
  - "Report partial completion, success rate and Pass@3 with the judge and browser versions; do not mix dev numbers with test leaderboard scores"
  - "Pair it with BrowseComp for short verifiable answers and DeepResearch Bench for long-form report quality"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mind2web, browsecomp, assistantbench, deepresearch-bench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Mind2Web-2 site, OSU-NLP-Group/Mind2Web-2, Hugging Face dataset, arXiv:2506.21506 (130 tasks; Agent-as-a-Judge). Independent: CausaMind audit BI-2026-021 (https://causamind.com/benchmark-issues/BI-2026-021) reports dev evaluator defects. No hands-on run."
tags: [evaluation, agents, rag, benchmark]
---

## Overview

Mind2Web 2 evaluates agentic search systems on long-horizon web tasks that require real-time browsing, synthesis across sources and citation-backed answers. It contains 130 tasks: 10 for development and 120 for the private test set. The tasks were built with over 1,000 hours of human labour and focus on answers that change over time or require integrating many sources.

Its evaluation method is Agent-as-a-Judge. Each task has a tree-structured rubric that decomposes the expected answer into finer criteria. Judge agents score partial completion and full-task success, including whether sources are attributed correctly. The 2025 paper reported that the strongest tested system reached roughly 50–70% of human performance while taking about half the time.

## What it Measures (and what it doesn’t)

- **Measures:** long-horizon web browsing, multi-source synthesis, answer correctness against a rubric tree and source attribution.
- **Does not measure:** short factoid retrieval, coding ability, offline knowledge or production search latency.
- It does not measure a base model in isolation. The browser, search engine, scraping stack, judge model and agent harness all contribute to the result.

## Dataset & Protocol

- **Dataset:** Mind2Web 2 with 130 tasks (10 dev, 120 test), gated on Hugging Face. The repository provides evaluation scripts and judge agents.
- **Dataset URL:** https://huggingface.co/datasets/osunlp/Mind2Web-2
- **Evaluation setup:** run the agent three times per task on the test set and save answers as Markdown. Evaluate with the task-specific Agent-as-a-Judge tree rubric for partial completion and success rate, plus source attribution. Accept the dataset terms before downloading; use the 10-task dev set for local checks.
- **Version:** Mind2Web 2 (NeurIPS 2025 Datasets & Benchmarks). Evaluation scripts for the dev and test sets were released in October 2025.

## Metrics

- **partial completion:** higher is better; average root-node rubric score across tasks, capturing partial satisfaction.
- **success rate:** higher is better; share of tasks that receive a perfect root-node score.
- **Pass@3:** higher is better; share of tasks solved in at least one of three runs, matching the three-run leaderboard protocol.

## How to Run

The repository includes a Python package and CLI. Install the browser dependency, then cache and evaluate the example task locally; the test leaderboard uses the private test set with three runs.

```bash
git clone https://github.com/OSU-NLP-Group/Mind2Web-2.git
cd Mind2Web-2
uv run patchright install --no-shell chromium
uv run mind2web2 cache example
uv run mind2web2 evaluate example
```

## Known Issues, Leakage & Gaming Risks

- Long-horizon web answers are time-varying. A source can disappear, change or be superseded, so scores drift without any change in the agent or judge.
- Agent-as-a-Judge uses LLM judges with rubric trees. Judge model choice, prompt version and run count affect results and should be recorded.
- The dev set is only 10 tasks, so iterative tuning on dev can overfit and say little about the 120-task test set.
- Public leaderboard entries are self-submitted using released scripts; the private test set and the submitter's environment remain partly outside independent control.
- Browsing live sites can trigger anti-bot defences, so a low score may reflect access failures rather than retrieval or reasoning weakness.

## How to Interpret Scores

- Read partial completion and success rate together. A system can satisfy many rubric nodes yet rarely produce a fully correct answer.
- Compare Pass@3 with single-run scores. The three-run protocol rewards systems that recover from one failed trajectory.
- Keep judge version, browser version, search provider and run count in the comparison table; changing any of them changes comparability.
- Inspect failed root nodes for citation errors, missing sources and time-sensitive facts; these are the actionable failure modes.

## Recommended Usage

- Use Mind2Web 2 for deep-research and agentic-search systems that must synthesize changing web information and cite sources.
- Report partial completion, success rate, Pass@3, judge version, model harness and search/browser stack; do not compare dev scores with test leaderboard scores.
- Pair it with BrowseComp for short verifiable web answers and DeepResearch Bench for report-level quality and citation accuracy.

## Related Benchmarks

- [Mind2Web](./mind2web.md) — earlier general web navigation action benchmark
- [BrowseComp](./browsecomp.md) — hard short-form web answer benchmark with verifiable answers
- [AssistantBench](./assistantbench.md) — realistic open-web assistant tasks with answer accuracy
- [DeepResearch Bench](./deepresearch-bench.md) — report quality and citation assessment for deep research agents

## Relation to the Arsenal

Mind2Web 2 belongs with agentic-search and deep-research evaluation. It connects to the catalog's browser-automation frameworks, web-search APIs and retrieval systems, and to evaluation tips on rubric judges, source attribution and time-sensitive test sets.

## Resources

- [Official site and leaderboard](https://osu-nlp-group.github.io/Mind2Web-2/)
- [GitHub repository](https://github.com/OSU-NLP-Group/Mind2Web-2)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/osunlp/Mind2Web-2)
- [Paper (arXiv:2506.21506)](https://arxiv.org/abs/2506.21506)
- [NeurIPS 2025 paper (PDF)](https://proceedings.neurips.cc/paper_files/paper/2025/file/fdcec9f5b99aa4fc8f4fb8487802d737-Paper-Datasets_and_Benchmarks_Track.pdf)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
