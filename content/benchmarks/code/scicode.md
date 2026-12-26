---
id: scicode
title: "SciCode"
entry_type: benchmark
category: code
modality: [text, code]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Research-level scientific coding: can a model turn a scientist-written problem into working code, both at the level of main problems and decomposed subproblems?"
metrics:
  - name: "main problem resolve rate"
    direction: higher
    notes: "Share of scientific problems solved end to end"
  - name: "subproblem accuracy"
    direction: higher
    notes: "Share of decomposed subproblems whose numerical checks pass"
protocol:
  dataset: "SciCode: scientist-curated scientific coding problems decomposed into subproblems, with execution-based numerical tests"
  dataset_url: "https://huggingface.co/datasets/SciCode1/SciCode"
  evaluation_setup: "Provide the scientific background and coding task, execute the generated code against hidden numerical tests, and report subproblem accuracy plus main-problem resolve rate. The official harness and leaderboard use separate subproblem and main-problem columns."
  version: "NeurIPS 2024 Datasets and Benchmarks release"
leaderboards:
  - name: "SciCode leaderboard"
    url: "https://scicode-bench.github.io/leaderboard/"
    last_checked: '2026-12-25'
known_issues:
  - "The task set is small and expert-curated, so confidence intervals are wide and domain coverage is uneven"
  - "Subproblem scores can be much higher than main-problem scores; reporting only subproblem accuracy overstates end-to-end ability"
  - "Numerical tests require specific scientific libraries and versions, so environment drift can change results"
  - "The public leaderboard updates more slowly than model releases; check whether your model or protocol is represented"
recommended_usage:
  - "Use SciCode to evaluate scientific coding where the task requires domain knowledge and numerical correctness"
  - "Report main-problem resolve rate and subproblem accuracy together, with library versions and model scaffold"
  - "Inspect whether failures are scientific reasoning errors, API/library errors, or numerical precision issues"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [ds-1000, bigcodebench, swe-bench]
enrichment_status: reviewed
enrichment_notes: "Verified against scicode-bench.github.io and its leaderboard, the SciCode GitHub repository, the Hugging Face dataset, and arXiv:2407.13168 on 2026-12-25. No hands-on run.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, code-gen, research, benchmark]
---

## Overview

SciCode is a coding benchmark built by scientists for scientific problems. Each problem starts with domain context and research background, then asks for code that produces numerical outputs checked by hidden tests. Problems are decomposed into subproblems that can be scored separately from full problem resolution.

It is useful for separating general programming skill from scientific reasoning: a model can write syntactically valid Python but still fail because it chose the wrong physical model, units, or numerical method.

## What it Measures (and what it doesn’t)

Measures scientific problem comprehension, numerical algorithm implementation, and correct use of scientific libraries. The main-problem resolve rate measures end-to-end success; subproblem accuracy gives a finer-grained view.

Does not measure research creativity, experimental design, or long-horizon multi-tool work. It also does not cover every branch of science, and the tests reflect the reference implementation's numerical assumptions.

## Dataset & Protocol

- **Dataset:** scientist-curated main problems decomposed into subproblems with numerical tests.
- **Dataset URL:** https://huggingface.co/datasets/SciCode1/SciCode
- **Evaluation setup:** run generated code in the supplied environment, compare numerical outputs against hidden tests, and report both subproblem accuracy and main-problem resolve rate.
- **Version:** NeurIPS 2024 release; use the official harness.

## Metrics

- **main problem resolve rate:** full-problem success after all required steps.
- **subproblem accuracy:** partial-credit success on decomposed steps.
- **domain breakdown:** results by scientific discipline where available.

## How to Run

Use the SciCode repository and Hugging Face dataset. The harness runs generated code against tests; set up the scientific Python dependencies before scoring.

```bash
git clone https://github.com/scicode-bench/SciCode
cd SciCode
# Follow the README and load SciCode1/SciCode from Hugging Face.
```

## Known Issues, Leakage & Gaming Risks

- Small problem counts make per-domain comparisons noisy.
- Scientific libraries and numerical solvers change over time; pin versions to keep tests stable.
- Decomposed subproblems can leak the solution structure for the main problem, so subproblem-only scores should not be read as independent end-to-end performance.
- Public tasks and hidden tests may be partially exposed through papers or model training data.

## How to Interpret Scores

Read the main-problem column first, then inspect subproblem accuracy to see where the process breaks. A large gap between subproblem and main-problem scores usually points to integration, ordering, or numerical consistency failures. Check the evaluation environment before blaming a model for a small score change.

## Recommended Usage

Use SciCode for scientific coding assistants, theorem-to-code workflows, and models intended for research support. Pair it with DS-1000 for data-science coding and with BigCodeBench for library-composition skill. For general software engineering, use SWE-bench.

## Related Benchmarks

- [DS-1000](./ds-1000.md) — data-science code generation
- [BigCodeBench](../../projects/benchmarks-and-evals/bigcodebench.md) — practical library-composition tasks
- [SWE-bench](./swe-bench.md) — repository issue resolution
- [BIG-Bench Hard](../general-llm/bbh.md) — reasoning tasks

## Relation to the Arsenal

SciCode is the scientific coding benchmark in the catalog. It complements research-agent projects, scientific computing tools, and tips about numerical verification and reproducible environments.

## Resources

- [SciCode website](https://scicode-bench.github.io/)
- [SciCode leaderboard](https://scicode-bench.github.io/leaderboard/)
- [GitHub repository](https://github.com/scicode-bench/SciCode)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/SciCode1/SciCode)
- [Paper](https://arxiv.org/abs/2407.13168)
