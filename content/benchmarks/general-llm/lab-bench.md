---
id: lab-bench
title: LAB-Bench
entry_type: benchmark
category: general-llm
modality:
  - text
  - vision
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: 'Practical biology research capabilities: 2,457 multiple-choice questions across eight categories, including literature retrieval, figure and table reasoning, protocol troubleshooting and sequence manipulation.'
metrics:
  - name: accuracy
    direction: higher
    notes: Correct multiple-choice answers over all questions in a category
  - name: precision
    direction: higher
    notes: Correct answers among questions where the model did not choose the insufficient-information option (selective accuracy)
  - name: coverage
    direction: higher
    notes: Share of questions the model answered rather than marking insufficient information
protocol:
  dataset: 'LAB-Bench: 2,457 multiple-choice questions across 8 categories (LitQA2, SuppQA, FigQA, TableQA, DbQA, ProtocolQA, SeqQA and Cloning Scenarios); 1,967 public and 490 private'
  dataset_url: https://huggingface.co/datasets/futurehouse/lab-bench
  evaluation_setup: Run the eight categories in zero-shot chain-of-thought mode with the official prompt and answer options, including images for FigQA and TableQA. Score accuracy, precision (selective accuracy excluding insufficient-information answers) and coverage. State whether the run uses the public 1,967-question split or the full 2,457-question set; the private subset is held out.
  version: LAB-Bench v1 (2024); public split of 1,967 questions and private 490-question subset
leaderboards:
  - name: LAB-Bench results and split description (FutureHouse)
    url: https://www.futurehouse.org/research-announcements/lab-bench-measuring-capabilities-of-language-models-for-biology-research
    last_checked: '2026-12-26'
known_issues:
  - The public repository includes about 80% of the questions, so public-split scores are exposed to training contamination; the private 490-question subset exists to monitor that risk.
  - Most categories use multiple-choice format because the authors judged open-ended answers unreliable to auto-score; this limits what the benchmark says about free-form research work.
  - LAB-Bench v1 is designed for closed-book, no-retrieval answering; later biology benchmarks such as LABBench2 add web search and tool use, so they are separate protocols.
  - FigQA and TableQA need image handling, the cloning subset is small, and paper totals use 2,457 questions while the public split has 1,967.
recommended_usage:
  - Use LAB-Bench to test practical biology-research skills such as protocol troubleshooting, figure reading and sequence reasoning, not general scientific knowledge alone.
  - Report accuracy, precision and coverage per category and disclose public versus private split; do not compare a public-only run with a full-set score.
  - Pair it with GPQA Diamond for broad graduate science reasoning and with a literature-retrieval evaluation when the workflow requires search.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - gpqa-diamond
  - healthbench
  - simpleqa
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: Future-House/LAB-Bench README/dataset, FutureHouse announcement, arXiv:2407.10362 and Inspect Evals docs; counts confirmed. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/lab-bench). No hands-on run."
tags:
  - evaluation
  - llm
  - vision
  - reasoning
  - benchmark
---

## Overview

LAB-Bench measures whether a language model can perform tasks that biology researchers actually do: locate a result in a paper, read a figure or table, troubleshoot a protocol, query a database, and reason about DNA or protein sequences. It is a multiple-choice benchmark with a private subset for contamination monitoring.

## What it Measures (and what it doesn’t)

Measures practical biology-research skills across eight categories, from literature and database recall to figure interpretation, protocol design and sequence manipulation.

Does not measure wet-lab execution, open-ended experimental design, tool use or retrieval in its v1 protocol. It also does not cover all of biology; the categories are selected around common research workflows.

## Dataset & Protocol

- **Dataset:** LAB-Bench: 2,457 multiple-choice questions across 8 categories (LitQA2, SuppQA, FigQA, TableQA, DbQA, ProtocolQA, SeqQA and Cloning Scenarios); 1,967 public and 490 private
- **Dataset URL:** https://huggingface.co/datasets/futurehouse/lab-bench
- **Evaluation setup:** Run the eight categories in zero-shot chain-of-thought mode with the official prompt and answer options, including images for FigQA and TableQA. Score accuracy, precision (selective accuracy excluding insufficient-information answers) and coverage. State whether the run uses the public 1,967-question split or the full 2,457-question set; the private subset is held out.
- **Version:** LAB-Bench v1 (2024); public split of 1,967 questions and private 490-question subset

## Metrics

- **accuracy** — higher is better — Correct multiple-choice answers over all questions in a category
- **precision** — higher is better — Correct answers among questions where the model did not choose the insufficient-information option (selective accuracy)
- **coverage** — higher is better — Share of questions the model answered rather than marking insufficient information

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('futurehouse/lab-bench'); print(d)"
```

The official GitHub repository contains category files and the prompt/evaluation format; handle images for FigQA and TableQA.

## Known Issues, Leakage & Gaming Risks

- The public repository includes about 80% of the questions, so public-split scores are exposed to training contamination; the private 490-question subset exists to monitor that risk.
- Most categories use multiple-choice format because the authors judged open-ended answers unreliable to auto-score; this limits what the benchmark says about free-form research work.
- LAB-Bench v1 is designed for closed-book, no-retrieval answering; later biology benchmarks such as LABBench2 add web search and tool use, so they are separate protocols.
- FigQA and TableQA need image handling, the cloning subset is small, and paper totals use 2,457 questions while the public split has 1,967.

## How to Interpret Scores

- Read accuracy with precision and coverage: a model can raise accuracy by answering only easy questions and declaring insufficient information elsewhere.
- Compare category results separately; literature recall, figure reading and cloning scenarios stress different abilities.
- State the split: 1,967 public questions are not the full 2,457-question benchmark, and the private subset is the cleaner contamination check.
- Do not mix LAB-Bench v1 with LABBench2 or agentic search protocols; they use different tasks and tools.

## Recommended Usage

- Use LAB-Bench to test practical biology-research skills such as protocol troubleshooting, figure reading and sequence reasoning, not general scientific knowledge alone.
- Report accuracy, precision and coverage per category and disclose public versus private split; do not compare a public-only run with a full-set score.
- Pair it with GPQA Diamond for broad graduate science reasoning and with a literature-retrieval evaluation when the workflow requires search.

## Related Benchmarks

- [GPQA Diamond](./gpqa-diamond.md) — graduate-level science reasoning in multiple-choice form
- [HealthBench](./healthbench.md) — clinical-domain evaluation with open-ended rubric scoring
- [SimpleQA](./simpleqa.md) — short-form factuality benchmark, a different knowledge probe

## Relation to the Arsenal

LAB-Bench is the practical biology-research benchmark in general-LLM evaluation. It links to GPQA Diamond and HealthBench and to domain-evaluation guidance in content/architectures/evaluation-strategy.

## Resources

- [GitHub repository](https://github.com/Future-House/LAB-Bench)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/futurehouse/lab-bench)
- [FutureHouse announcement](https://www.futurehouse.org/research-announcements/lab-bench-measuring-capabilities-of-language-models-for-biology-research)
- [arXiv paper](https://arxiv.org/abs/2407.10362)
