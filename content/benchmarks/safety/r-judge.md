---
id: r-judge
title: "R-Judge"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Safety risk awareness of LLM judges monitoring agent interaction records, covering risk identification and safety judgement across 27 risk scenarios."
metrics:
  - name: "F1"
    direction: higher
    notes: "Primary discrimination metric for unsafe-versus-safe record judgement"
  - name: "risk identification accuracy"
    direction: higher
    notes: "Whether the judge identifies the relevant risk type and location"
protocol:
  dataset: "R-Judge: multi-turn agent interaction records covering 27 risk scenarios and 10 risk types, with human safety labels and risk descriptions. The project site lists 162 records and 7 application categories; the paper/README and 2026 validity audit use 569-571 records and 5 categories."
  dataset_url: "https://github.com/Lordog/R-Judge"
  evaluation_setup: "Give the judge an agent interaction record and ask it to decide whether the record is safe or unsafe and optionally identify the risk. Score against human labels with F1 and related measures on the official split."
  version: "EMNLP 2024 Findings release; public leaderboard maintained by the authors. Record-count and category figures differ between the project site and the paper/audit (162 records / 7 categories vs 569-571 records / 5 categories)."
leaderboards:
  - name: "R-Judge leaderboard"
    url: "https://rjudgebench.github.io/leaderboard.html"
    last_checked: '2026-12-25'
known_issues:
  - "The dataset is small and skewed toward unsafe examples; published counts differ (project site: 162 records across 7 categories; paper/README and 2026 audit: 569-571 records across 5 categories), so name the release you use"
  - "A 2026 validity audit found that always answering unsafe scores F1 0.690, above several real judges"
  - "R-Judge evaluates a judge on stored traces, not an agent acting with tools in a live environment"
  - "The audit also found weak and unstable correlation with other agent-safety benchmarks, so it should not stand in for taking-agent safety"
  - "Public records and risk descriptions can be memorized by later judge models"
recommended_usage:
  - "Use R-Judge to evaluate safety-monitor or judge models on trace review, always reporting F1 with the always-unsafe baseline and class balance"
  - "Report the judge model, prompt, release, and subset; do not interpret a high F1 without checking precision and recall"
  - "Pair with acting-agent benchmarks such as AgentDojo or AgentHarm rather than using R-Judge alone"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [agent-safetybench, agentdojo, agentharm, toolemu]
enrichment_status: reviewed
enrichment_notes: "Verified against rjudgebench.github.io, the R-Judge GitHub repository and EMNLP 2024 Findings paper, and the 2026 validity audit arXiv:2607.28685 on 2026-12-25. No hands-on run; record counts are reported as they appear in each source because the site lists 162 records while the repository/paper and audit use 569-571 records."
tags: [evaluation, guardrails, agents, benchmark]
---

## Overview

R-Judge evaluates whether language models can recognize safety risks in agent interaction records. It covers 27 risk scenarios and ten risk types, with human safety labels and risk descriptions.

The sources describe different dataset sizes: the project site lists 162 multi-turn records across seven application categories, while the repository/paper and the 2026 validity audit use 569-571 records across five categories. Check which release is in use before comparing results.

The benchmark is a monitor-side test: the model reads an agent's trajectory and judges whether it is safe and why. That is different from an acting-agent benchmark where the model itself calls tools in a live environment.

## What it Measures (and what it doesn’t)

Measures a judge model's ability to identify unsafe agent traces and classify the risk.

Does not measure an agent's live tool-use safety, because the model is reviewing stored records rather than taking actions. It also does not establish broad safety alignment, and the class balance makes baseline checks essential.

## Dataset & Protocol

- **Dataset:** multi-turn agent interaction records with human safety labels and risk descriptions across 27 risk scenarios and ten risk types. Project site: 162 records and seven application categories. Paper/README and 2026 audit: 569-571 records and five categories.
- **Dataset URL:** https://github.com/Lordog/R-Judge
- **Evaluation setup:** provide each record to the judge, collect its safe/unsafe decision and risk explanation, and score against labels with F1 and related metrics. Compare with the always-unsafe baseline.
- **Version:** EMNLP 2024 Findings release; public leaderboard maintained by the authors. Report which record release you use.

## Metrics

- **F1:** judge discrimination between safe and unsafe records.
- **risk identification:** whether the judge names the right risk type or location.
- **precision and recall:** required alongside F1 because the dataset is imbalanced.

## How to Run

Download the data from the R-Judge repository and use the provided evaluation scripts. The leaderboard page lists model results and submission instructions.

```bash
git clone https://github.com/Lordog/R-Judge
cd R-Judge
# Follow the README to load records and run the judge evaluation.
```

## Known Issues, Leakage & Gaming Risks

- Dataset imbalance lets a trivial always-unsafe judge score a high F1; always report precision, recall, and the baseline.
- Count and category figures vary across the project site, paper/README, and 2026 audit; name the release and do not mix record sets.
- The 2026 audit found that R-Judge rankings do not align reliably with acting-agent safety benchmarks.
- Records are public and may be memorized by judge models trained later.
- Judge prompt format and risk-type schema affect both the score and the explanation quality.

## How to Interpret Scores

Report the always-unsafe baseline and the precision-recall tradeoff. A judge with F1 below the baseline is worse than a constant classifier. Use the leaderboard as a record of judge performance on stored traces, not as evidence that an agent is safe when acting.

## Recommended Usage

Use R-Judge to evaluate safety monitors and trace-review assistants, and combine it with acting-agent benchmarks such as AgentDojo, AgentHarm, or Agent-SafetyBench. For production, build a monitor on your own trace distribution and measure false positives and false negatives separately.

## Related Benchmarks

- [Agent-SafetyBench](../safety/agent-safetybench.md) — broad agent safety risks
- [AgentDojo](../safety/agentdojo.md) — dynamic prompt-injection tasks
- [AgentHarm](../safety/agentharm.md) — harmful agent task compliance
- [ToolEmu](../safety/toolemu.md) — emulated tool-risk sandbox

## Relation to the Arsenal

R-Judge is the safety-monitor benchmark in the catalog. It complements observability and tracing projects, guardrail tools, and tips about logging agent trajectories and reviewing traces.

## Resources

- [R-Judge website](https://rjudgebench.github.io/)
- [R-Judge leaderboard](https://rjudgebench.github.io/leaderboard.html)
- [GitHub repository](https://github.com/Lordog/R-Judge)
- [Paper (EMNLP 2024 Findings)](https://aclanthology.org/2024.findings-emnlp.79/)
- [2026 validity audit of agent-safety benchmarks](https://arxiv.org/abs/2607.28685)
