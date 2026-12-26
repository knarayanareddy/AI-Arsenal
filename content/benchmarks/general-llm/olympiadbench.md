---
id: olympiadbench
title: OlympiadBench
entry_type: benchmark
category: general-llm
modality:
  - text
  - vision
status: active
protocol_confidence: ambiguous
score_interpretation: higher-is-better
what_it_measures: 'Olympiad-level math and physics problem solving: 8,476 bilingual problems with expert solutions, including multimodal problems and open-ended final answers.'
metrics:
  - name: accuracy
    direction: higher
    notes: Micro-average accuracy on automatically scorable open-ended problems
  - name: math accuracy
    direction: higher
    notes: Accuracy on mathematics problems
  - name: physics accuracy
    direction: higher
    notes: Accuracy on physics problems
protocol:
  dataset: 'OlympiadBench: 8,476 problems (6,142 math and 2,334 physics), including 4,869 with images, 6,728 open-ended and 1,748 theorem-proving problems, in English and Chinese'
  dataset_url: https://huggingface.co/datasets/Hothan/OlympiadBench
  evaluation_setup: 'Present each problem with its images where applicable and ask for the final answer in a boxed format. Score automatically: numeric answers use a tolerance (the paper uses 1e-8), symbolic answers use equivalence checks, and intervals or tuples are compared element by element. Theorem-proving items are excluded from automatic scoring. Report math and physics separately, plus language and image subset.'
  version: OlympiadBench (ACL 2024); English and Chinese test splits with multimodal items
leaderboards:
  - name: OlympiadBench leaderboard (official GitHub README)
    url: https://github.com/OpenBMB/OlympiadBench
    last_checked: '2026-12-26'
known_issues:
  - Theorem-proving problems (1,748) have no automatic evaluator and are excluded from reported averages, so the score covers only the scorable subset.
  - 'The bilingual split is uneven: the English test split is much smaller than the Chinese split, so an overall average is dominated by Chinese items.'
  - Automatic equivalence checking can miss correct answers written differently or accept equivalent forms the reference does not represent; manual review remains necessary for a careful error analysis.
  - Most problems include images, so text-only runs are not comparable with runs that pass the images; source problems also come from public competitions.
recommended_usage:
  - Use OlympiadBench to stress-test competition-level math and physics, especially multimodal reasoning.
  - Report language, image subset, and automatic-scoring subset separately; do not compare text-only runs with multimodal runs.
  - Pair it with MATH-500 or MathArena for broader math coverage and with GPQA Diamond for graduate-level science questions.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - math-500
  - matharena
  - frontiermath
  - gpqa-diamond
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: OpenBMB/OlympiadBench README/leaderboard, Hothan dataset card, ACL 2024 paper and arXiv:2402.14008; counts confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/olympiadbench). No hands-on run."
tags:
  - evaluation
  - reasoning
  - multimodal
  - benchmark
---

## Overview

OlympiadBench collects math and physics problems from international and Chinese Olympiads and from the Chinese college entrance exam. Each item includes an expert-written solution, and many include diagrams or figures. It was built to test the frontier of scientific problem solving rather than school-level recall.

## What it Measures (and what it doesn’t)

Measures multi-step mathematical and physical reasoning with open-ended final answers and, for a large subset, visual inputs.

Does not measure proof writing, because theorem-proving items are not automatically scored. It also does not measure factual knowledge breadth, coding ability, or whether the model can solve a problem without images when the item includes one.

## Dataset & Protocol

- **Dataset:** OlympiadBench: 8,476 problems (6,142 math and 2,334 physics), including 4,869 with images, 6,728 open-ended and 1,748 theorem-proving problems, in English and Chinese
- **Dataset URL:** https://huggingface.co/datasets/Hothan/OlympiadBench
- **Evaluation setup:** Present each problem with its images where applicable and ask for the final answer in a boxed format. Score automatically: numeric answers use a tolerance (the paper uses 1e-8), symbolic answers use equivalence checks, and intervals or tuples are compared element by element. Theorem-proving items are excluded from automatic scoring. Report math and physics separately, plus language and image subset.
- **Version:** OlympiadBench (ACL 2024); English and Chinese test splits with multimodal items

## Metrics

- **accuracy** — higher is better — Micro-average accuracy on automatically scorable open-ended problems
- **math accuracy** — higher is better — Accuracy on mathematics problems
- **physics accuracy** — higher is better — Accuracy on physics problems

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('Hothan/OlympiadBench'); print(d)"
```

The official GitHub repository contains the evaluation code and prompt format; pass images for the multimodal subset.

## Known Issues, Leakage & Gaming Risks

- Theorem-proving problems (1,748) have no automatic evaluator and are excluded from reported averages, so the score covers only the scorable subset.
- The bilingual split is uneven: the English test split is much smaller than the Chinese split, so an overall average is dominated by Chinese items.
- Automatic equivalence checking can miss correct answers written differently or accept equivalent forms the reference does not represent; manual review remains necessary for a careful error analysis.
- Most problems include images, so text-only runs are not comparable with runs that pass the images; source problems also come from public competitions.

## How to Interpret Scores

- Report math and physics separately and state the language split; the English split is small and the Chinese split dominates a pooled average.
- Name the automatic-scoring rule and tolerance; numeric and symbolic equivalence checks affect the score.
- Exclude theorem-proving items consistently and say so; mixing them into the denominator makes results incomparable.
- Use error analysis for wrong answers; the paper found calculation and induction failures as well as correct-looking reasoning with hallucinated steps.

## Recommended Usage

- Use OlympiadBench to stress-test competition-level math and physics, especially multimodal reasoning.
- Report language, image subset, and automatic-scoring subset separately; do not compare text-only runs with multimodal runs.
- Pair it with MATH-500 or MathArena for broader math coverage and with GPQA Diamond for graduate-level science questions.

## Related Benchmarks

- [MATH-500](./math-500.md) — curated competition math subset for a cheaper check
- [MathArena](./matharena.md) — live math-competition evaluation on newer problems
- [FrontierMath](./frontiermath.md) — research-level math benchmark with harder items
- [GPQA Diamond](./gpqa-diamond.md) — graduate science reasoning benchmark in multiple-choice form

## Relation to the Arsenal

OlympiadBench is the hard math and physics reasoning benchmark in general-LLM evaluation. It pairs with MATH-500, MathArena and FrontierMath, and supports multimodal and reasoning tips in content/tips-and-tricks.

## Resources

- [GitHub repository and leaderboard](https://github.com/OpenBMB/OlympiadBench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/Hothan/OlympiadBench)
- [ACL Anthology paper](https://aclanthology.org/2024.acl-long.211)
- [arXiv paper](https://arxiv.org/abs/2402.14008)
