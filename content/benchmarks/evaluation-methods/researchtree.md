---
id: "researchtree"
title: "ResearchTree"
entry_type: benchmark
category: evaluation-methods
modality:
  - text
status: active
protocol_confidence: evolving
score_interpretation: mixed
what_it_measures: "How much of a research paper a language model can reconstruct independently, from atomic derivation steps up to a whole paper, measured by node scores, research horizon, and decomposition deficit."
metrics:
  - name: "node score"
    direction: higher
    notes: "Judge score for an answer against the paper's own derivation at a tree node."
  - name: "research horizon H50 (steps)"
    direction: higher
    notes: "Problem size, in atomic steps, where a model's expected score falls to one half."
  - name: "decomposition deficit"
    direction: lower
    notes: "Share of a paper still missed, averaged across decomposition levels; lower means more recovery when a problem is broken into parts."
protocol:
  dataset: "ResearchTree v1: 40 recent theoretical papers converted into trees with 2,065 problems, 20,650 answers, and 62,540 judgments."
  dataset_url: "https://huggingface.co/datasets/ResearchTree/ResearchTree"
  evaluation_setup: "Convert a paper into a tree of self-contained problems from the main result down to atomic steps with solutions from the paper. The model answers every problem independently and a judge scores each answer against the derivation beneath it. Fit the research horizon H50 on log problem size and compute the decomposition curve and deficit; resample papers for intervals."
  version: "ResearchTree v1 (arXiv:2612.39702, posted 2026-12-23)"
leaderboards:
  - name: "ResearchTree online leaderboard and explorer"
    url: "https://researchtree.online/"
    last_checked: "2026-12-28"
known_issues:
  - "Answers are scored by an LLM judge (Claude Sonnet 5 in the paper), so judge prompts and model updates can move node scores and derived horizons."
  - "The benchmark covers 40 recent theoretical papers; results may not transfer to experimental science, engineering papers, or older derivations."
  - "Each model ran in its own agent harness with a Python sandbox and no web search, so harness differences are part of the measured result."
  - "ResearchTree is designed to be renewed after new papers and model releases; compare results only within the same dataset version and tree set."
recommended_usage:
  - "Report H50, decomposition deficit, and node scores together; atomic-step accuracy alone hides the drop on whole-paper problems."
  - "Pin the dataset version, judge model, and agent harness; the benchmark is dynamic and judge-dependent."
  - "Use the explorer to inspect which derivation nodes fail, and separate omitted steps from incorrect steps."
  - "Treat the horizon as a relative ruler across models in the same run, not as a literal measure of research ability in other domains."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: researchtree.online, GitHub researchtree-bench/ResearchTree, HF dataset ResearchTree/ResearchTree, arXiv:2612.39702 (posted 2026-12-23; 40 papers, 2,065 problems, 62,540 judgments). README commands and paper abstract fetched. No run."
tags:
  - evaluation
  - benchmark
  - reasoning
  - research
  - llm
---

## Overview

ResearchTree measures how far up a research paper a model can reconstruct on its own. Posted on 2026-12-23, it turns each recent theoretical paper into a tree of self-contained problems, from atomic derivation steps to the main result, and scores every node against the paper's derivation. The benchmark introduces a research horizon, the problem size where expected score falls to half, and finds that strong models solve most atomic steps but recover much less of whole papers.

## What it Measures (and what it doesn’t)

- **Measures:** research reconstruction ability through node-level judging, research horizon H50, and decomposition deficit on trees built from recent papers.
- **Does not measure:** novel research generation, experiment design, citation accuracy, or writing quality; the model is reconstructing existing derivations rather than discovering new results.

## Dataset & Protocol

A paper is decomposed into a tree whose leaves are atomic steps and whose root is the main result, with solutions taken from the paper. In the released v1 dataset, 40 papers yield 2,065 problems, 20,650 answers, and 62,540 judgments. A judge scores each answer against the derivation beneath it. The research horizon fits a logistic curve of node score against log problem size; the decomposition curve merges scores deepest-first. The repository contains analysis scripts and a scoring CLI for new runs.

- **Dataset:** ResearchTree v1: 40 recent theoretical papers converted into trees with 2,065 problems, 20,650 answers, and 62,540 judgments.
- **Dataset URL:** https://huggingface.co/datasets/ResearchTree/ResearchTree
- **Evaluation setup:** Convert a paper into a tree of self-contained problems from the main result down to atomic steps with solutions from the paper. The model answers every problem independently and a judge scores each answer against the derivation beneath it. Fit the research horizon H50 on log problem size and compute the decomposition curve and deficit; resample papers for intervals.
- **Version:** ResearchTree v1 (arXiv:2612.39702, posted 2026-12-23)

## Metrics

- **node score** — higher is better — Judge score for an answer against the paper's own derivation at a tree node.
- **research horizon H50 (steps)** — higher is better — Problem size, in atomic steps, where a model's expected score falls to one half.
- **decomposition deficit** — lower is better — Share of a paper still missed, averaged across decomposition levels; lower means more recovery when a problem is broken into parts.

Node score measures local correctness on an independent problem. The research horizon H50 is the number of atomic steps at which expected score falls to 0.5; larger is better. Decomposition deficit measures how much of a whole paper remains missed when the same content is presented in smaller parts; lower is better. Because a model can score high on single steps and still miss whole-paper composition, the metrics intentionally point in different directions.

## How to Run

Clone the repository, create a Python environment with the development dependencies, and reproduce the paper's measurement tables and figures from the released files.

```bash
git clone https://github.com/researchtree-bench/ResearchTree.git
cd ResearchTree
uv venv && source .venv/bin/activate && uv pip install -e ".[dev]"
python analysis/measure.py
python analysis/figures.py
```

Run `python analysis/measure.py --boot 0` for a fast check without bootstraps. To score a new model run, use the `researchtree.runs score` command documented in the repository README, keeping the judge model and tree version fixed.

## Known Issues, Leakage & Gaming Risks

- Answers are scored by an LLM judge (Claude Sonnet 5 in the paper), so judge prompts and model updates can move node scores and derived horizons.
- The benchmark covers 40 recent theoretical papers; results may not transfer to experimental science, engineering papers, or older derivations.
- Each model ran in its own agent harness with a Python sandbox and no web search, so harness differences are part of the measured result.
- ResearchTree is designed to be renewed after new papers and model releases; compare results only within the same dataset version and tree set.

The decomposition design is a strength and a limitation: it tests whether a model can handle a derivation when given independent subproblems, but different decompositions of the same paper may vary. The judge is an LLM, and the paper notes a human author study over 783 scored pairs that found most sub-problems faithful and reference solutions correct while agreeing with the model ranking. The reported horizon can also be extrapolated beyond the observed problem sizes, so read it with confidence intervals.

## How to Interpret Scores

- A model with high atomic-step accuracy but low H50 fails at composition, not at isolated derivations.
- A large decomposition deficit means the model misses much of a paper even when the paper is split into easier pieces.
- Because scoring uses a judge, do not compare numbers across judge models or prompt versions without re-scoring.
- ResearchTree is renewed over time; a later version with newer papers is not directly comparable to the v1 leaderboard.

## Recommended Usage

- Report H50, decomposition deficit, and node scores together; atomic-step accuracy alone hides the drop on whole-paper problems.
- Pin the dataset version, judge model, and agent harness; the benchmark is dynamic and judge-dependent.
- Use the explorer to inspect which derivation nodes fail, and separate omitted steps from incorrect steps.
- Treat the horizon as a relative ruler across models in the same run, not as a literal measure of research ability in other domains.

Use ResearchTree to evaluate multi-step scientific reasoning and to design curricula for post-training. It is useful for testing whether a model can reconstruct derivations rather than recall answers. Pair it with expert review or formal verification for high-stakes mathematical claims, and build domain-specific trees when your field is outside theoretical physics and mathematics.

## Related Benchmarks

OpenProblemBench tests counterexample discovery on open conjectures, while ResearchTree tests reconstruction of derivations from existing papers. GPQA and FrontierMath measure final-answer reasoning; ResearchTree adds node-level decomposition and a research-horizon measure that those benchmarks do not provide.

## Relation to the Arsenal

ResearchTree belongs in the scientific-reasoning and evaluation-methods lane. It connects benchmark design to training: the trees can be used as RL environments, and the horizon gives a scale for comparing models beyond single-step accuracy. Use it with judge-validation checks and dataset versioning, because both the judge and the live tree set can change.

## Resources

- [Project site and leaderboard](https://researchtree.online/)
- [GitHub repository](https://github.com/researchtree-bench/ResearchTree)
- [Hugging Face dataset](https://huggingface.co/datasets/ResearchTree/ResearchTree)
- [Paper (arXiv:2612.39702)](https://arxiv.org/abs/2612.39702)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
