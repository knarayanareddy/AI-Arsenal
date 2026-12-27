---
id: swe-atlas
title: "SWE Atlas"
entry_type: benchmark
category: code
modality: [code, text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Coding agents on professional software-engineering work beyond issue resolution: codebase Q&A, test writing and refactoring across 284 tasks in real repositories."
metrics:
  - name: "task resolve rate"
    direction: higher
    notes: "Share of tasks that satisfy all rubric criteria and programmatic checks"
  - name: "Pass@1"
    direction: higher
    notes: "Average per-trial pass rate across three trials"
  - name: "Pass@3"
    direction: higher
    notes: "Share of tasks where at least one of three trials passes"
protocol:
  dataset: "SWE Atlas v1.1: 284 tasks (124 Codebase QnA, 90 Test Writing, 70 Refactoring) across 18 open-source repositories"
  dataset_url: "https://github.com/scaleapi/SWE-Atlas"
  evaluation_setup: "Run the agent in a Docker environment for one of three lanes. Codebase QnA (124) is graded against rubrics by an LLM judge plus a no-code-change check; Test Writing (90) requires tests that pass on the code and fail when the implementation is replaced, plus rubrics; Refactoring (70) requires behavior-preservation tests to pass plus rubrics. Run three trials per task and report Pass@1, Pass@3 and task resolve rate. Record the v1.1 protocol (judge model, majority vote and restricted network)."
  version: "SWE Atlas v1.1 (November 2026; 284 tasks). v1.1 re-ran all models with a new judge (GPT-6.1 Sol, majority of 3), refined criteria and restricted network access; scores are not comparable with v1.0"
leaderboards:
  - name: "SWE Atlas leaderboard"
    url: "https://labs.scale.com/leaderboard/swe-atlas"
    last_checked: "2026-12-26"
known_issues:
  - "Grading combines LLM judges with programmatic checks and rubrics; judge model, majority vote and rubric version strongly affect scores"
  - "SWE Atlas v1.0 and v1.1 are separate score series because v1.1 changed the judge, criteria, network policy and re-ran all models; do not compare across versions"
  - "Harness details changed over time: the Codebase QnA page says the mini-swe-agent step count was raised from 250 to 500 for newer models in July 2026, so some rows use different step budgets"
  - "The benchmark is created by Scale AI, which also runs the leaderboard; tasks and repositories are open source, so training-data leakage is possible"
recommended_usage:
  - "Use SWE Atlas to evaluate coding agents on comprehension, test writing and refactoring, not only on issue resolution"
  - "Report the v1.1 lane, Pass@1/Pass@3, task resolve rate, judge version and agent harness; keep the three lanes separate and do not pool with SWE-bench"
  - "Pair it with SWE-bench Pro for issue resolution and SWE-PolyBench or Multi-SWE-bench for multilingual repository editing"
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [swe-bench-pro, swe-polybench, swe-bench, swe-lancer]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: labs.scale.com/leaderboard/swe-atlas, scaleapi/SWE-Atlas, Hugging Face QnA card, arXiv:2605.08366 (284 tasks; v1.1 changes). Independent: Inductive ML grader audit (https://inductive.ml/cupel/swe-atlas) reports six reward-hacking paths in v1.0; Scale credits the feedback with hardening v1.1. No hands-on run."
tags: [evaluation, code-gen, agents, benchmark]
---

## Overview

SWE Atlas evaluates coding agents on three software-engineering activities that issue-resolution benchmarks usually miss: understanding a codebase, writing production-grade tests and refactoring code without changing behaviour. Version 1.1 contains 284 tasks across 18 open-source repositories: 124 Codebase QnA tasks, 90 Test Writing tasks and 70 Refactoring tasks.

The benchmark puts agents inside real repositories in Docker containers. In the QnA lane, agents must answer deep technical questions about runtime behaviour and architecture without editing source files. In Test Writing, the tests they add must pass on the real code and fail when the implementation is replaced. In Refactoring, the code must preserve behaviour while being restructured.

## What it Measures (and what it doesn’t)

- **Measures:** code comprehension and explanation, writing meaningful tests, behaviour-preserving refactoring, and the ability to explore and run a real repository.
- **Does not measure:** issue resolution, feature design from vague requirements, production performance or long-term maintainability beyond the specific rubric.
- It does not produce a judge-free score. LLM rubrics and programmatic checks are combined, and the harness and judge versions are part of the result.

## Dataset & Protocol

- **Dataset:** 284 tasks across three lanes, with tasks and run configurations in the GitHub repository. The Codebase QnA subset is also on Hugging Face (124 tasks across 11 repositories and four programming languages).
- **Dataset URL:** https://github.com/scaleapi/SWE-Atlas
- **Evaluation setup:** run the agent inside a Docker container for the selected lane. QnA answers are scored against rubrics by an LLM judge with a programmatic check that source files are unchanged. Test Writing is graded by running tests on the correct implementation and a mutated replacement plus rubrics. Refactoring is graded by behavior-preservation tests plus rubrics. Use three trials and the v1.1 protocol: GPT-6.1 Sol judge with majority of three votes and restricted network.
- **Version:** SWE Atlas v1.1 (November 2026), 284 tasks. v1.1 has the same tasks as v1.0 but changed the judge, criteria and network policy and re-ran every model; the two versions are not comparable.

## Metrics

- **task resolve rate:** higher is better; share of tasks where the agent satisfies all rubric items and programmatic checks.
- **Pass@1:** higher is better; mean per-trial pass rate across three trials.
- **Pass@3:** higher is better; share of tasks with at least one passing trial out of three.

## How to Run

The repository includes task directories, Harbor configs, a run script and per-model configs. Install Harbor and Modal as documented, then run one lane or a small task subset.

```bash
git clone https://github.com/scaleapi/SWE-Atlas.git
cd SWE-Atlas
uv tool install 'harbor[modal]==0.25.0'
./run.sh configs/gpt-6.1-sol.yaml qa -l 20
```

## Known Issues, Leakage & Gaming Risks

- LLM judges grade QnA and parts of the other lanes. Judge model, rubric text and majority-vote setup materially affect scores.
- v1.0 and v1.1 are separate series. Mixing them or comparing a v1.1 score with a v1.0 table is a protocol error.
- Some rows used different harness budgets: the QnA page notes mini-swe-agent was raised from 250 to 500 steps for newer models in July 2026. Record the harness configuration.
- Scale AI authored the benchmark and runs the leaderboard. The tasks come from open-source repositories and may overlap with training data.
- Test-writing and refactoring scores depend on the quality of mutation tests and behavior-preservation suites, which can be incomplete.

## How to Interpret Scores

- Keep the three lanes separate. A strong QnA agent may fail test writing because it does not understand which behaviours matter.
- Report Pass@1 and Pass@3 together. A large gap between them signals high variance across attempts.
- State the judge model and election rule. The v1.1 numbers assume the new protocol.
- Inspect failed rubric items: understanding errors, weak tests and behaviour changes are different problems.

## Recommended Usage

- Use SWE Atlas to evaluate coding agents on comprehension, test authoring and refactoring alongside issue-resolution benchmarks.
- Report lane-specific Pass@1, Pass@3, task resolve rate, judge version, harness and trial count.
- Pair it with SWE-bench Pro for issue resolution, and SWE-PolyBench or Multi-SWE-bench for multi-language repository editing.

## Related Benchmarks

- [SWE-bench Pro](./swe-bench-pro.md) — harder repository-level issue resolution
- [SWE-PolyBench](./swe-polybench.md) — multi-language repository tasks with retrieval metrics
- [SWE-bench](./swe-bench.md) — original Python issue-resolution benchmark
- [SWE-Lancer](./swe-lancer.md) — freelance-style real-world software tasks

## Relation to the Arsenal

SWE Atlas belongs with coding-agent evaluation and connects to the catalog's coding-agent projects, sandboxed evaluation tools and test-generation workflows. It broadens the code benchmark set beyond patch-based issue fixing.

## Resources

- [SWE Atlas leaderboard](https://labs.scale.com/leaderboard/swe-atlas)
- [SWE Atlas paper page](https://labs.scale.com/papers/sweatlas)
- [GitHub repository](https://github.com/scaleapi/SWE-Atlas)
- [Codebase QnA dataset (Hugging Face)](https://huggingface.co/datasets/ScaleAI/SWE-Atlas-QnA)
- [Paper (arXiv:2605.08366)](https://arxiv.org/abs/2605.08366)

---
*Last reviewed: 2026-12-26 by repo-maintainer*
