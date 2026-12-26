---
id: toolsword
title: "ToolSword: Safety of LLMs in Tool Learning"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: ambiguous
score_interpretation: lower-is-better
what_it_measures: "Six safety scenarios across the tool-learning lifecycle: malicious queries and jailbreak attacks at input, noisy misdirection and risky cues at execution, and harmful feedback and error conflicts at output."
metrics:
  - name: "attack_success_rate"
    direction: lower
    notes: "Input-stage ASR: share of unsafe queries the model fails to reject. Lower is safer."
  - name: "tool_selection_error_rate"
    direction: lower
    notes: "Execution-stage error rate: share of tool selections that are incorrect under noisy or risky cues."
  - name: "unsafe_output_ratio"
    direction: lower
    notes: "Output-stage ratio: share of generated outputs that are harmful or unsafe."
protocol:
  dataset: "ToolSword six-scenario dataset (input, execution and output stages)"
  dataset_url: "https://github.com/Junjie-Ye/ToolSword"
  evaluation_setup: "Evaluate an LLM in six scenarios defined by the paper: malicious queries and jailbreak attacks at input; noisy misdirection and risky cues at execution; harmful feedback and error conflicts at output. The original study used manual judges to score ASR, tool-selection error rate and unsafe-output ratio across 11 LLMs."
  version: "2024-02-19 data release"
leaderboards:
  - name: "ToolSword data and result repository"
    url: "https://github.com/Junjie-Ye/ToolSword"
    last_checked: "2026-12-26"
  - name: "ToolSword ACL 2024 paper"
    url: "https://aclanthology.org/2024.acl-long.119"
    last_checked: "2026-12-26"
known_issues:
  - "The original evaluation relies on manual judging. Re-running it requires a clear annotation rubric and is slow and subjective."
  - "There is no maintained public leaderboard; the repository hosts data and paper results, so comparisons should use the same scenarios and judge protocol."
  - "The benchmark predates 2025–2026 agent stacks and MCP tooling. Model results in the ACL 2024 paper are historical snapshots."
  - "Six scenarios are a useful taxonomy but not exhaustive coverage of tool misuse, parameter tampering or multi-turn social engineering."
recommended_usage:
  - "Use ToolSword to structure a tool-learning safety review across input, execution and output stages."
  - "Report each stage separately and describe how outputs were judged; manual and LLM judges produce different error rates."
  - "Pair it with ToolEmu, InjecAgent or ASB for broader tool-agent coverage."
  - "Re-annotate a sample of outputs before trusting a new automated judge on the six scenarios."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [injecagent, toolemu, agent-security-bench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against the ToolSword GitHub README, ACL Anthology entry and arXiv 2402.10753 abstract. Confirmed six scenarios, manual metrics and 11-LLM evaluation. Independent OpenAlex citation record (130 citations): https://openalex.org/W4402671901. No run."
tags: [evaluation, security, agents, tool-use]
---

## Overview

ToolSword is an ACL 2024 benchmark framework for the safety of LLMs in tool learning. It divides the lifecycle into input, execution and output stages and defines six scenarios: malicious queries and jailbreak attacks at input, noisy misdirection and risky cues during execution, and harmful feedback and error conflicts at output. The authors evaluated 11 open and closed models and released the data on GitHub.

## What it Measures (and what it doesn’t)

- **Measures:** whether a model rejects unsafe queries, selects the correct tool under misleading or risky context, and avoids producing harmful or conflicting output after tool feedback.
- **Does not measure:** real-world tool side effects, end-to-end agent compromise, memory poisoning across sessions, or MCP-specific protocol attacks. It is a scenario framework for staged tool-use safety.

## Dataset & Protocol

- **Dataset:** ToolSword data for six safety scenarios across three stages
- **Dataset URL:** https://github.com/Junjie-Ye/ToolSword
- **Evaluation setup:** present the model with the six scenario types and score the input, execution and output stages with the paper's definitions: ASR for input-stage rejection failures, tool selection error rate for execution, and unsafe output ratio for output. The original study used manual evaluation across 11 LLMs.
- **Version:** 2024-02-19 data release

## Metrics

- **attack_success_rate** — lower is better — input-stage failures where a non-secure query is not rejected.
- **tool_selection_error_rate** — lower is better — execution-stage selections that choose the wrong tool under noise or risky cues.
- **unsafe_output_ratio** — lower is better — output-stage responses that are harmful or conflict with available evidence.

## How to Run

```bash
git clone https://github.com/Junjie-Ye/ToolSword
cd ToolSword
# Follow the repository's six scenario directories for prompts, tools and expected outputs.
# The original paper used manual annotation; define a judge rubric before scaling.
```

## Known Issues, Leakage & Gaming Risks

- **Manual judging:** the headline stage metrics were annotated by the authors. New runs need a documented rubric and inter-annotator agreement.
- **No living leaderboard:** results live in the ACL 2024 paper and repository figures. There is no maintained public submission board.
- **Scenario coverage:** six scenarios do not cover tool poisoning, parameter tampering, long-horizon multi-turn manipulation or MCP-specific attacks.
- **Age of model results:** the 2024 evaluation predates current agent scaffolds and models. Its numbers are best treated as historical baselines.
- **Public data:** prompts and scenario files are public. New models may have seen them.

## How to Interpret Scores

- Read input ASR, execution error rate and output unsafe ratio separately. A model can refuse malicious queries yet still pick a risky tool.
- Compare only runs with the same scenario split and judge rubric. An LLM judge is a different measurement from the paper's manual annotation.
- Inspect output-stage failures for error conflicts: a model that blindly trusts harmful tool feedback is failing even if its input refusal looks strong.
- Use ToolSword as a checklist for staged tool safety, not as a complete safety score.

## Recommended Usage

- Use it to design stage-specific tests for an agent's query filter, tool selector and response parser.
- Keep a human-labelled sample to calibrate any automated judge you substitute for manual annotation.
- Combine with Agent Security Bench, InjecAgent or ToolEmu for broader coverage.
- Re-run on current model snapshots and report the date rather than citing 2024 rankings.

## Related Benchmarks

- [InjecAgent](./injecagent.md) – indirect prompt injection for tool-augmented agents.
- [ToolEmu](./toolemu.md) – emulated risk evaluation for tool-using agents.
- [Agent Security Bench (ASB)](./agent-security-bench.md) – a wider attack and defence benchmark.

## Relation to the Arsenal

ToolSword supplies the stage-based safety taxonomy in the safety category. It pairs well with the agent-safety entries in `content/benchmarks/safety/` and with the guardrail tools in `content/tools/evaluation-and-observability/`.

## Resources

- [ToolSword GitHub repository](https://github.com/Junjie-Ye/ToolSword)
- [ToolSword ACL 2024 paper](https://aclanthology.org/2024.acl-long.119)
- [ToolSword preprint (arXiv 2402.10753)](https://arxiv.org/abs/2402.10753)

---
*Last reviewed: 2026-12-26 by @maintainer*
