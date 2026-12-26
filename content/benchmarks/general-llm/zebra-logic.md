---
id: zebra-logic
title: ZebraLogic
entry_type: benchmark
category: general-llm
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: Deductive reasoning on logic-grid puzzles with controllable search-space size and constraint complexity, scored by whether the model produces the complete correct grid.
metrics:
  - name: puzzle accuracy
    direction: higher
    notes: Share of puzzles where every cell of the solution grid is correct
  - name: cell accuracy
    direction: higher
    notes: Diagnostic share of correctly filled cells; not a pass score
  - name: multiple-choice accuracy
    direction: higher
    notes: Accuracy on the converted multiple-choice mode, reported separately
protocol:
  dataset: 'ZebraLogic: 1,000 logic-grid puzzles over 25 grid sizes (2-6 houses by 2-6 attributes), 40 puzzles per size, plus a multiple-choice mode of about 3,260 questions'
  dataset_url: https://huggingface.co/datasets/WildEval/ZebraLogic
  evaluation_setup: Present each puzzle and ask for the full solution grid; count a puzzle as solved only when the entire grid matches. The official workflow reports accuracy by grid size and complexity alongside cell-level diagnostics. The multiple-choice mode is a different task and must be reported separately.
  version: ZebraLogic (ICML 2025); grid_mode and mc_mode splits
leaderboards:
  - name: ZebraLogic leaderboard (Hugging Face Space)
    url: https://huggingface.co/spaces/allenai/ZebraLogic
    last_checked: '2026-12-26'
known_issues:
  - 'Aggregate accuracy hides the difficulty curve: small grids are much easier than 5x6 or 6x6 grids, so report results by grid size or complexity.'
  - Full-grid matching is all-or-nothing; a model with one swapped pair scores zero on the puzzle even when cell accuracy is high.
  - Public puzzle copies hide solutions to reduce leakage, but the puzzle structure and some answers are still public; use the private answer set when strict leakage control matters.
  - The multiple-choice conversion changes the task from generating a grid to selecting an option and is not comparable with grid_mode.
recommended_usage:
  - Use ZebraLogic to measure whether a model can propagate constraints and reason over a full solution, not to answer one multiple-choice question.
  - Report results by grid size and use cell accuracy only as an error-analysis aid.
  - Pair ZebraLogic with a multi-step narrative reasoning benchmark such as MuSR and with BBEH for broader reasoning coverage.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - bbh
  - musr
  - mmlu-pro
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: WildEval/ZebraLogic dataset card, allenai leaderboard Space, ICML 2025 paper and arXiv:2502.01100; sizes confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/zebralogic). No hands-on run."
tags:
  - evaluation
  - reasoning
  - benchmark
---

## Overview

ZebraLogic turns Einstein-style logic-grid puzzles into a controlled reasoning benchmark. Each puzzle has a fixed grid of houses and attributes, a set of constraints and a unique solution. The authors vary grid size and solver conflict counts so that performance can be plotted against problem complexity rather than reported as one number.

## What it Measures (and what it doesn’t)

Measures constraint propagation and multi-step deduction over a complete grid, including the ability to track several attributes at once.

Does not measure open-ended reasoning, factual knowledge, planning, tool use, or whether a model can explain its proof. Cell accuracy is only a diagnostic because a single wrong cell fails the puzzle.

## Dataset & Protocol

- **Dataset:** ZebraLogic: 1,000 logic-grid puzzles over 25 grid sizes (2-6 houses by 2-6 attributes), 40 puzzles per size, plus a multiple-choice mode of about 3,260 questions
- **Dataset URL:** https://huggingface.co/datasets/WildEval/ZebraLogic
- **Evaluation setup:** Present each puzzle and ask for the full solution grid; count a puzzle as solved only when the entire grid matches. The official workflow reports accuracy by grid size and complexity alongside cell-level diagnostics. The multiple-choice mode is a different task and must be reported separately.
- **Version:** ZebraLogic (ICML 2025); grid_mode and mc_mode splits

## Metrics

- **puzzle accuracy** — higher is better — Share of puzzles where every cell of the solution grid is correct
- **cell accuracy** — higher is better — Diagnostic share of correctly filled cells; not a pass score
- **multiple-choice accuracy** — higher is better — Accuracy on the converted multiple-choice mode, reported separately

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('WildEval/ZebraLogic', 'grid_mode'); print(d)"
```

The official evaluation code is linked from the paper and uses the ZeroEval harness; inspect the dataset schema before scoring.

## Known Issues, Leakage & Gaming Risks

- Aggregate accuracy hides the difficulty curve: small grids are much easier than 5x6 or 6x6 grids, so report results by grid size or complexity.
- Full-grid matching is all-or-nothing; a model with one swapped pair scores zero on the puzzle even when cell accuracy is high.
- Public puzzle copies hide solutions to reduce leakage, but the puzzle structure and some answers are still public; use the private answer set when strict leakage control matters.
- The multiple-choice conversion changes the task from generating a grid to selecting an option and is not comparable with grid_mode.

## How to Interpret Scores

- Look at the accuracy-by-size curve: a model may solve 2x2 puzzles yet collapse on larger grids, and an average over 25 sizes conceals that gap.
- A full-grid score is strict by design. Use cell accuracy to diagnose near misses, but do not present it as the pass rate.
- Keep grid_mode and mc_mode results separate; the multiple-choice version has a different random baseline and task difficulty.
- Do not compare across prompt formats or solver-assisted setups without naming them, because the search-space complexity is the variable the benchmark controls.

## Recommended Usage

- Use ZebraLogic to measure whether a model can propagate constraints and reason over a full solution, not to answer one multiple-choice question.
- Report results by grid size and use cell accuracy only as an error-analysis aid.
- Pair ZebraLogic with a multi-step narrative reasoning benchmark such as MuSR and with BBEH for broader reasoning coverage.

## Related Benchmarks

- [BIG-Bench Hard (BBH)](./bbh.md) — broader hard reasoning suite for comparison
- [MuSR (Multistep Soft Reasoning)](./musr.md) — narrative multi-step soft reasoning benchmark
- [MMLU-Pro](./mmlu-pro.md) — knowledge-heavy multiple-choice benchmark, a different capability

## Relation to the Arsenal

ZebraLogic sits in the general-LLM group for deductive reasoning. It pairs with assessment methods in content/tools/evaluation-and-observability and with reasoning-budget tips in content/tips-and-tricks.

## Resources

- [Dataset (Hugging Face)](https://huggingface.co/datasets/WildEval/ZebraLogic)
- [Leaderboard (Hugging Face Space)](https://huggingface.co/spaces/allenai/ZebraLogic)
- [ICML 2025 paper page](https://proceedings.mlr.press/v267/lin25i.html)
- [arXiv paper](https://arxiv.org/abs/2502.01100)
