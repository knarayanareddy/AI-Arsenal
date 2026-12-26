---
id: bfcl
title: "Berkeley Function Calling Leaderboard (BFCL)"
entry_type: benchmark
category: agents
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Function-calling accuracy and agentic tool use: whether a model selects the right function, supplies valid arguments, handles multiple or parallel calls, and stays coherent across turns."
metrics:
  - name: "overall accuracy"
    direction: higher
    notes: "Aggregate across function-calling categories in the current BFCL version"
  - name: "AST accuracy"
    direction: higher
    notes: "Checks function name and argument structure against a reference call"
  - name: "executable accuracy"
    direction: higher
    notes: "Runs the chosen API call and checks its result where an executable environment exists"
protocol:
  dataset: "Berkeley Function Calling Leaderboard question and tool-definition sets"
  dataset_url: "https://huggingface.co/datasets/gorilla-llm/Berkeley-Function-Calling-Leaderboard"
  evaluation_setup: "Send the user request and tool schema to the model, parse the returned function call, and grade it with AST matching, executable checks, or relevance and multi-turn evaluators according to the BFCL category. Agentic and web-search categories add tool-use environments."
  version: "BFCL V4 (current leaderboard)"
leaderboards:
  - name: "Berkeley Function Calling Leaderboard"
    url: "https://gorilla.cs.berkeley.edu/leaderboard.html"
    last_checked: '2026-12-25'
known_issues:
  - "Scores mix several evaluation families; a high simple-call score can hide weak multi-turn or agentic performance, so category rows matter more than the total"
  - "AST matching is sensitive to argument formatting and can penalize semantically equivalent calls unless the executable or relevance path applies"
  - "Tool schemas and prompts are part of the input; results do not transfer automatically to another framework's serialization or constrained decoder"
  - "Leaderboard versions add or change categories over time, so rows from different BFCL versions are not automatically comparable"
  - "Independent audits report material defects: Samaritan Research found defects that could affect accuracy in 24 of 50 sampled tasks (48%, 2026-09-10), and arXiv:2607.02577 reports evaluator-human disagreements across tool-calling benchmarks including BFCL v4"
recommended_usage:
  - "Use BFCL to test raw function-calling reliability before blaming an agent framework for tool errors"
  - "Inspect category tables for parallel calls, multiple functions, relevance detection, multi-turn, and agentic web search separately"
  - "Run your own tool schemas through the harness, because public BFCL schemas are cleaner than many production APIs"
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [tau-bench, tau2-bench, appworld, gaia2]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: BFCL V4 leaderboard, gorilla-llm dataset, ShishirPatil/gorilla repo. Independent: Samaritan Research BFCL review and validity audit arXiv:2607.02577 (https://arxiv.org/abs/2607.02577) report evaluator errors. Protocol remains evolving; no hands-on run."
tags: [evaluation, agents, tool-use, benchmark]
---

## Overview

The Berkeley Function Calling Leaderboard, now BFCL V4, evaluates how well models call tools. It started as a function-selection and argument-matching benchmark and has expanded toward agentic evaluation, including multi-turn tool use and web-search scenarios.

BFCL is useful at the boundary between model capability and agent framework: before debugging a LangGraph or Pydantic AI trace, it helps to know whether the model reliably emits valid tool calls given a schema.

## What it Measures (and what it doesn’t)

Measures function selection, argument correctness, parallel and multiple calls, relevance detection, multi-turn tool use, and increasingly agentic tool environments. It reports AST, executable, and category-level accuracy.

Does not measure full task completion in a complex application, long-horizon planning, or safe tool use. It also does not test how a model handles messy internal tools that differ from the benchmark's schema format.

## Dataset & Protocol

- **Dataset:** BFCL prompts, tool definitions, and category-specific evaluation sets.
- **Dataset URL:** https://huggingface.co/datasets/gorilla-llm/Berkeley-Function-Calling-Leaderboard
- **Evaluation setup:** provide the model with a request and available functions, then grade the call via AST matching, executable API checks, relevance detection, or multi-turn evaluation. Agentic categories run tool-use environments.
- **Version:** BFCL V4; category composition has changed across versions.

## Metrics

- **overall accuracy:** aggregate of current BFCL categories.
- **AST accuracy:** structure match against reference calls.
- **executable accuracy:** result correctness in executable environments.
- **category accuracy:** simple, multiple, parallel, parallel-multiple, relevance, multi-turn, agentic, and other splits.

## How to Run

Use the Gorilla repository and the current BFCL evaluation scripts or leaderboard submission flow. Pin the version and report the tool-call parser and decoding settings.

```bash
git clone https://github.com/ShishirPatil/gorilla
cd gorilla/berkeley-function-call-leaderboard
# Follow the README for dataset download, inference, and scoring.
```

## Known Issues, Leakage & Gaming Risks

- Aggregating heterogeneous categories can hide a critical failure such as poor parallel calling or false-positive relevance detection.
- Some categories depend on a particular prompt format or constrained decoding mode; compare like-for-like.
- Public schemas and questions can leak into training data, and newer model releases may benefit from version familiarity.
- Agentic categories are newer and closer to evolving harnesses than the older AST-matching splits.
- Independent audits report material defects: Samaritan Research found defects that could affect accuracy in 24 of 50 sampled tasks (48%, dated 2026-09-10), and arXiv:2607.02577 reports evaluator-human disagreements across tool-calling benchmarks including BFCL v4.

## How to Interpret Scores

Read the per-category table first. A model that is strong on single calls but weak on multi-turn or relevance detection will create tool-calling bugs in an agent loop. Check whether executable and AST scores diverge, because that often points to formatting versus semantic errors. Treat small overall differences as noise unless the category rows agree.

## Recommended Usage

Use BFCL as a pre-flight check for tool-calling models and as a regression suite after changing a tool schema or prompt serializer. For customer-service conversation and stateful policy tasks, pair it with tau2-bench. For API-heavy execution, pair it with AppWorld.

## Related Benchmarks

- [TAU-bench](./tau-bench.md) — tool-agent-user customer-service tasks
- [tau2-bench](./tau2-bench.md) — dual-control tool-agent-user evaluation
- [AppWorld](./appworld.md) — interactive API and coding agent tasks
- [GAIA2](./gaia2.md) — dynamic multi-tool scenarios

## Relation to the Arsenal

BFCL is the function-calling reference for the catalog's orchestration and structured-output themes. It fits alongside structured-output tools, agent frameworks, and tips about schema validation, tool error handling, and retries.

## Resources

- [BFCL leaderboard](https://gorilla.cs.berkeley.edu/leaderboard.html)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/gorilla-llm/Berkeley-Function-Calling-Leaderboard)
- [Gorilla repository](https://github.com/ShishirPatil/gorilla)
- [BFCL V4 announcement](https://gorilla.cs.berkeley.edu/blogs/15_bfcl_v4_web_search.html)
- [Independent BFCL v4 review — Samaritan Research](https://samaritan-research.org/benchmarks/berkeley-function-calling-leaderboard/review)
- [Validity audit of tool-calling evaluation — arXiv:2607.02577](https://arxiv.org/abs/2607.02577)
