---
id: agentjudgebench
title: AgentJudgeBench
entry_type: benchmark
category: evaluation-methods
modality:
  - text
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: 'LLM-as-a-judge reliability on agentic tool-calling plans: how closely judge scores match a deterministic programmatic scorer across six workflow topologies, three difficulty tiers and paired with/without ground-truth conditions.'
metrics:
  - name: judge alignment
    direction: higher
    notes: Mean of 1 minus the absolute difference between LLM score and programmatic score, scaled to 0-100; 100 is perfect
  - name: per-metric alignment
    direction: higher
    notes: Alignment on tool selection, parameter structure, sequence accuracy and query coverage
  - name: ground-truth lift
    direction: higher
    notes: Alignment with ground truth minus alignment without ground truth; can be negative for some judges
protocol:
  dataset: 'AgentJudgeBench: 3,808 synthetic base records across six DAG topologies, three difficulty tiers, five generator models and six LLM judges, with deterministic tool-call scores and paired ground-truth conditions'
  dataset_url: https://huggingface.co/datasets/ServiceNow-AI/AgentJudgeBench
  evaluation_setup: Give the judge the user query, available tool schemas and the generated tool-call sequence. Ask it to score four dimensions (tool selection, parameter structure, sequence accuracy, query coverage) at 0, 0.5 or 1, once with the ground-truth calls and once without. Compare each score with the deterministic programmatic score using alignment = 1 - |programmatic - judge|. Report overall and per-metric alignment, broken down by difficulty tier and topology, and state the judge prompt and decoding settings.
  version: AgentJudgeBench (EMNLP 2026); 3,808-record base set with with/without ground-truth paired runs
leaderboards:
  - name: AgentJudgeBench paper results tables (no maintained public leaderboard)
    url: https://arxiv.org/abs/2608.26623
    last_checked: '2026-12-26'
known_issues:
  - The records are synthetic enterprise queries across 15 business domains, not real production agent logs, so distributions differ from real traffic.
  - The programmatic scorer is the reference, but it rewards tool names, argument structure, order and coverage rather than whether the final task was solved; a plan can score well without producing a correct final answer.
  - 'Difficulty rewrites are not equally strong: the paper notes that easy-to-medium rewrites were less clearly validated than medium-to-hard rewrites, so the difficulty ladder is uneven.'
  - Alignment drops with difficulty even without ground truth, and all six judges landed in a 77-82% band on hard no-ground-truth items, showing a task-level ceiling rather than a simple model-size ranking.
recommended_usage:
  - Use AgentJudgeBench when you want to measure whether an LLM judge can grade tool-call plans, not just open-ended answer quality.
  - Report with-ground-truth and without-ground-truth scores separately, plus per-metric alignment; do not collapse them into one number.
  - Pair it with JudgeBench for objective answer judging and with a task-success benchmark such as Tau2-Bench for end-to-end agent outcomes.
last_reviewed: '2026-12-26'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks:
  - judgebench
  - llm-as-a-judge
  - longjudgebench
  - mcjudgebench
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: ServiceNow-AI/AgentJudgeBench dataset card, SyGra task docs, ACL Anthology EMNLP 2026 paper, arXiv:2608.26623 (3,808 instances; 6 judges). Independent: Agentiqa analysis (https://agentiqa.com/en/blog/llm-as-a-judge-for-ai-agents) confirms the 77–82% hard/no-reference band. No hands-on run."
tags:
  - evaluation
  - agents
  - llm
  - benchmark
---

## Overview

AgentJudgeBench asks whether an LLM judge can score an agent tool-calling plan correctly. It compares LLM judgments with a deterministic programmatic scorer on four properties: right tools, right argument structure, right order and complete coverage of the request. A paired design turns the ground-truth plan on and off to measure how much the reference helps.

## What it Measures (and what it doesn’t)

Measures alignment between an LLM judge and a programmatic tool-call scorer across workflow topologies, difficulty tiers and ground-truth conditions.

Does not measure whether the agent solved the user task, the quality of the final response, or correctness of argument values. It also does not measure how well a judge grades real production trajectories, because the base records are synthetic.

## Dataset & Protocol

- **Dataset:** AgentJudgeBench: 3,808 synthetic base records across six DAG topologies, three difficulty tiers, five generator models and six LLM judges, with deterministic tool-call scores and paired ground-truth conditions
- **Dataset URL:** https://huggingface.co/datasets/ServiceNow-AI/AgentJudgeBench
- **Evaluation setup:** Give the judge the user query, available tool schemas and the generated tool-call sequence. Ask it to score four dimensions (tool selection, parameter structure, sequence accuracy, query coverage) at 0, 0.5 or 1, once with the ground-truth calls and once without. Compare each score with the deterministic programmatic score using alignment = 1 - |programmatic - judge|. Report overall and per-metric alignment, broken down by difficulty tier and topology, and state the judge prompt and decoding settings.
- **Version:** AgentJudgeBench (EMNLP 2026); 3,808-record base set with with/without ground-truth paired runs

## Metrics

- **judge alignment** — higher is better — Mean of 1 minus the absolute difference between LLM score and programmatic score, scaled to 0-100; 100 is perfect
- **per-metric alignment** — higher is better — Alignment on tool selection, parameter structure, sequence accuracy and query coverage
- **ground-truth lift** — higher is better — Alignment with ground truth minus alignment without ground truth; can be negative for some judges

## How to Run

```bash
pip install datasets
python -c "from datasets import load_dataset; d = load_dataset('ServiceNow-AI/AgentJudgeBench'); print(d)"
```

The paper code is in the ServiceNow SyGra branch linked from the paper; load the dataset configs for generators, judges and ground-truth conditions separately.

## Known Issues, Leakage & Gaming Risks

- The records are synthetic enterprise queries across 15 business domains, not real production agent logs, so distributions differ from real traffic.
- The programmatic scorer is the reference, but it rewards tool names, argument structure, order and coverage rather than whether the final task was solved; a plan can score well without producing a correct final answer.
- Difficulty rewrites are not equally strong: the paper notes that easy-to-medium rewrites were less clearly validated than medium-to-hard rewrites, so the difficulty ladder is uneven.
- Alignment drops with difficulty even without ground truth, and all six judges landed in a 77-82% band on hard no-ground-truth items, showing a task-level ceiling rather than a simple model-size ranking.

## How to Interpret Scores

- Compare judges within the same difficulty tier, topology and ground-truth condition; aggregate averages blend very different regimes.
- Read per-metric results; a judge may handle tool selection well but fail parameter structure or sequence order.
- A positive ground-truth lift means the reference helped, but the paper shows some strong judges were over-anchored by ground truth and lost alignment.
- The hard without-ground-truth band near 77-82% is a task-level ceiling in this benchmark; do not assume a larger judge will move far above it without a different evaluation design.

## Recommended Usage

- Use AgentJudgeBench when you want to measure whether an LLM judge can grade tool-call plans, not just open-ended answer quality.
- Report with-ground-truth and without-ground-truth scores separately, plus per-metric alignment; do not collapse them into one number.
- Pair it with JudgeBench for objective answer judging and with a task-success benchmark such as Tau2-Bench for end-to-end agent outcomes.

## Related Benchmarks

- [JudgeBench](./judgebench.md) — objective-correctness judge benchmark for answer pairs
- [LLM-as-a-Judge](./llm-as-a-judge.md) — methodology entry for LLM judge design and failure modes
- [LongJudgeBench](./longjudgebench.md) — judge benchmark for long-form outputs
- [MCJudgeBench](./mcjudgebench.md) — constraint-level judge benchmark for instruction following

## Relation to the Arsenal

AgentJudgeBench is the tool-call judge benchmark in evaluation-methods. It links to JudgeBench, LLM-as-a-Judge and the long-form and constraint-level judge benchmarks, and to evaluation guidance in content/architectures/evaluation-strategy.

## Resources

- [Dataset (Hugging Face)](https://huggingface.co/datasets/ServiceNow-AI/AgentJudgeBench)
- [ACL Anthology paper](https://aclanthology.org/2026.emnlp-main.659)
- [arXiv paper](https://arxiv.org/abs/2608.26623)
