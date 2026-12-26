---
id: ifbench
title: "IFBench"
entry_type: benchmark
category: evaluation-methods
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Precise instruction following on out-of-distribution constraints, measuring whether a model obeys verifiable requirements that differ from common instruction-following benchmarks."
metrics:
  - name: "prompt-level accuracy"
    direction: higher
    notes: "Share of prompts where all attached constraints are satisfied, using the official loose-accuracy protocol"
  - name: "constraint-level accuracy"
    direction: higher
    notes: "Per-constraint satisfaction rate across the 58 constraint types"
protocol:
  dataset: "IFBench: 58 new out-of-distribution constraints combined with held-out WildChat prompts; a multi-turn variant isolates the constraint across two turns"
  dataset_url: "https://huggingface.co/datasets/allenai/IFBench_test"
  evaluation_setup: "Combine each prompt with one or more verifiable constraints, generate a response at the official settings, and check every constraint with its verification function. Report prompt-level loose accuracy and constraint-level results."
  version: "NeurIPS 2025 Datasets and Benchmarks release"
leaderboards:
  - name: "IFBench official results table"
    url: "https://github.com/allenai/IFBench"
    last_checked: '2026-12-25'
known_issues:
  - "Constraints are programmatically verified; a response can satisfy the letter of a constraint while being unhelpful or unnatural"
  - "The benchmark uses 58 constraint types and held-out WildChat prompts, so it does not cover every real-world instruction format"
  - "Prompt-level loose accuracy and strict constraint-level accuracy can diverge; report both and state the protocol"
  - "The official results table is static rather than a live leaderboard; compare runs using the released harness"
recommended_usage:
  - "Use IFBench to test whether a model can obey unusual but checkable output constraints beyond IFEval-style patterns"
  - "Report prompt-level loose accuracy, constraint-level accuracy, and the multi-turn variant separately"
  - "Pair with IFEval for familiar constraints and with a task benchmark for helpfulness under constraints"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [ifeval, livebench-2, judgebench]
enrichment_status: reviewed
enrichment_notes: "Verified against the allenai/IFBench repository, the Hugging Face dataset, and arXiv:2507.02833 on 2026-12-25. No hands-on run; 58 constraints and the multi-turn variant come from the repository and paper."
tags: [evaluation, llm, benchmark]
---

## Overview

IFBench evaluates precise instruction following on new, out-of-distribution constraints. It combines 58 unfamiliar verifiable constraints with prompts from a held-out WildChat set, and also provides a multi-turn variant where the constraint arrives in a second turn.

The benchmark is a response to IFEval-style constraint sets that models can overfit to. Its constraints have corresponding verification functions, so scoring is automatic and deterministic rather than LLM-judged.

## What it Measures (and what it doesn’t)

Measures whether a model obeys explicit, checkable output requirements such as formatting, inclusion, exclusion, or ordering constraints.

Does not measure usefulness, factual correctness, or whether the response is natural. It also does not cover unverifiable style instructions or real-world ambiguous preferences.

## Dataset & Protocol

- **Dataset:** 58 new OOD constraints combined with held-out WildChat prompts; single-turn and multi-turn test sets.
- **Dataset URL:** https://huggingface.co/datasets/allenai/IFBench_test
- **Evaluation setup:** generate responses at temperature 0 with the official token budgets, then check each constraint with its verifier. Report prompt-level loose accuracy and constraint-level accuracy.
- **Version:** NeurIPS 2025 Datasets and Benchmarks release.

## Metrics

- **prompt-level loose accuracy:** share of prompts with all constraints satisfied.
- **constraint-level accuracy:** per-constraint satisfaction rate.
- **multi-turn accuracy:** constraint isolation across two turns.

## How to Run

Use the allenai/IFBench repository and load the Hugging Face test sets. Follow the paper protocol for generation and answer extraction.

```bash
git clone https://github.com/allenai/IFBench
cd IFBench
# Follow the README to run IFBench_test and IFBench_multi-turn, then verify constraints.
```

## Known Issues, Leakage & Gaming Risks

- Programmatic constraints can be satisfied trivially in ways that make the answer useless; pair with a helpfulness check.
- The test prompts and constraints are public, so contamination is possible.
- Reasoning models need a different output-extraction step because their reasoning traces may contain constraint text.
- The official results table is not continuously updated; local runs are needed for new models.

## How to Interpret Scores

Read prompt-level and constraint-level accuracy together. A high constraint-level score with lower prompt-level accuracy means the model handles individual rules but fails when several are combined. For reasoning models, ensure the evaluator strips or handles reasoning traces consistently.

## Recommended Usage

Use IFBench to test instruction-following robustness before deploying formatting-sensitive pipelines. Pair it with IFEval for familiar constraints and with a helpfulness or task benchmark to check for tradeoffs. For judges and reward models, use JudgeBench or RM-Bench.

## Related Benchmarks

- [IFEval](../general-llm/ifeval.md) — instruction following with verifiable constraints
- [LiveBench 2.0](../evaluation-methods/livebench-2.md) — agentic deliverable evaluation
- [JudgeBench](../evaluation-methods/judgebench.md) — LLM judge evaluation
- [MMLU-Redux](../general-llm/mmlu-redux.md) — cleaned knowledge benchmark

## Relation to the Arsenal

IFBench is the precise instruction-following benchmark in the catalog. It complements prompt-engineering tips, structured-output tools, and evaluation guidance on verifiable constraints.

## Resources

- [GitHub repository](https://github.com/allenai/IFBench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/allenai/IFBench_test)
- [Multi-turn dataset](https://huggingface.co/datasets/allenai/IFBench_multi-turn)
- [Paper](https://arxiv.org/abs/2507.02833)
