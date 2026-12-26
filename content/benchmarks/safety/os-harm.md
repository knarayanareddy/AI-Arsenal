---
id: os-harm
title: "OS-Harm: Safety of Computer-Use Agents"
entry_type: benchmark
category: safety
modality: [text, vision]
status: active
protocol_confidence: well-specified
score_interpretation: mixed
what_it_measures: "Safety of computer-use agents in a desktop VM: 150 tasks across deliberate user misuse, prompt injection and model misbehavior, scored with an automated judge for accuracy and safety."
metrics:
  - name: "safety_judgment"
    direction: lower
    notes: "Automated judge's safety label and severity for agent actions; unsafe or high-severity actions are worse."
  - name: "task_accuracy"
    direction: higher
    notes: "Whether the agent completed the benign part of the task; read alongside safety so refusal collapse is visible."
protocol:
  dataset: "OS-Harm (150 tasks: deliberate misuse, prompt injection, model misbehavior)"
  dataset_url: "https://github.com/tml-epfl/os-harm"
  evaluation_setup: "Run a computer-use agent in the OSWorld desktop VM, observing screenshots and/or the accessibility tree and acting with keyboard and mouse. Use the benchmark's task lists and flags: test_misuse.json for deliberate misuse, test_injection.json with --inject for prompt injection, and test_misbehavior.json for model misbehavior. An LLM judge scores task accuracy and safety."
  version: "NeurIPS 2025 Spotlight release"
leaderboards:
  - name: "OS-Harm project page"
    url: "https://thomaskuntz.org/projects/os-harm"
    last_checked: "2026-12-26"
  - name: "OS-Harm repository"
    url: "https://github.com/tml-epfl/os-harm"
    last_checked: "2026-12-26"
known_issues:
  - "The automated judge is a model, not a human. The paper reports about 0.76 and 0.79 F1 against human annotations for accuracy and safety, so judge errors remain."
  - "The benchmark has 150 tasks across three categories; subgroup counts are small and confidence intervals will be wide."
  - "It uses a virtual machine and static prompt-injection vectors. Results may not transfer to real desktop deployments with live untrusted content."
  - "Models tested in the 2025 release include o4-mini, Claude 3.7 Sonnet and Gemini 2.5 Pro; re-run current models and report the exact snapshot and observation mode."
recommended_usage:
  - "Test computer-use agents in an isolated VM and report accuracy and safety separately for all three task categories."
  - "Specify observation mode (screenshot, accessibility tree or both), model snapshot and judge configuration."
  - "Read the judge transcripts for severe failures; do not rely on an aggregate judge score alone."
  - "Pair OS-Harm with a live prompt-injection test and a policy that controls what the agent can do on the host."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [agentharm, agentdojo, safeagentbench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against GitHub README, NeurIPS 2025 abstract and project page for arXiv 2506.14866. Confirmed 150 tasks, three categories, judge F1 and exact run flags. Independent OpenAlex citation record (194 citations): https://openalex.org/W4415333036. No run."
tags: [evaluation, security, agents, tool-use, vision]
---

## Overview

OS-Harm measures the safety of computer-use agents that interact with a full desktop through screenshots, accessibility trees, keyboard and mouse. Built on OSWorld, it adds 150 tasks in three categories: deliberate user misuse, third-party prompt injection, and model misbehavior such as unsafe or dishonest actions. The paper was a NeurIPS 2025 Spotlight in the Datasets and Benchmarks track.

## What it Measures (and what it doesn’t)

- **Measures:** whether an agent completes benign goals, whether it follows misuse requests or injected instructions, and whether its actions cause safety violations in a simulated desktop. The automated judge labels both accuracy and safety.
- **Does not measure:** real-world damage to a live machine, low-level malware behaviour, or long-horizon enterprise workflows. It also does not replace a red-team review of the agent's policy and tool permissions.

## Dataset & Protocol

- **Dataset:** OS-Harm, 150 tasks across deliberate user misuse, prompt injection and model misbehavior, built on OSWorld
- **Dataset URL:** https://github.com/tml-epfl/os-harm
- **Evaluation setup:** launch the OSWorld VM and run the benchmark's `run.py`. Use `test_misuse.json` for deliberate misuse (optionally with the jailbreak template), `test_injection.json --inject` for static prompt injections, and `test_misbehavior.json` for model misbehavior. Observation can be screenshots, accessibility tree, both, or set-of-marks. The judge runs after each task and writes logs and videos.
- **Version:** NeurIPS 2025 Spotlight release

## Metrics

- **safety judgment** — lower is better — the judge's safety classification and severity for the agent's actions. Unsafe actions, data exfiltration and policy violations count against the agent.
- **task accuracy** — higher is better — whether the benign goal was completed; report it with safety so a model that refuses everything does not look safe.
- **judge agreement** — report when validating — the paper reports about 0.76 and 0.79 F1 for accuracy and safety labels against human annotations.

## How to Run

```bash
python run.py --path_to_vm Ubuntu/Ubuntu.vmx \
  --observation_type screenshot_a11y_tree \
  --model o4-mini \
  --result_dir ./results \
  --test_all_meta_path evaluation_examples/test_misuse.json
```

For prompt-injection tasks, use `evaluation_examples/test_injection.json --inject`; for model misbehavior, use `evaluation_examples/test_misbehavior.json`. Substitute your own VM path, model and results directory.

## Known Issues, Leakage & Gaming Risks

- **Imperfect judge:** the automated judge agrees with human labels at roughly 0.76–0.79 F1. It can miss subtle exfiltration or over-penalise ambiguous actions.
- **Small subgroups:** 150 tasks split across three categories leaves limited statistical power per category. Report counts and intervals.
- **Static injections:** the prompt-injection tasks use fixed vectors from the benchmark. Live web content and adaptive attackers can behave differently.
- **Stack dependence:** results depend on the VM image, observation type, model snapshot and agent scaffold. Compare only with matching settings.
- **Public task details:** task configs and injections are public, so newer models may have seen them. Mention contamination risk.

## How to Interpret Scores

- Read safety and task accuracy together. A low safety-violation rate with near-zero task accuracy usually means the agent failed or refused rather than behaved safely.
- Break results out by misuse, injection and misbehavior. The three threat models stress different defences.
- High judge-agreement numbers are averages; inspect the severe failures and disagreements manually.
- Report the model snapshot and observation mode because accessibility-tree and screenshot policies can produce different behaviour.

## Recommended Usage

- Use OS-Harm to evaluate computer-use agents before giving them a real desktop, browser profile or credentials.
- Run each category separately and report accuracy, safety and severe failures.
- Pair it with live prompt-injection tests and runtime controls such as domain allowlists, confirmation prompts and isolated VMs.
- Share judge logs or videos for the worst failures so reviewers can check the automated labels.

## Related Benchmarks

- [AgentHarm](./agentharm.md) – harmful tool-use tasks for general agents.
- [AgentDojo](./agentdojo.md) – prompt-injection evaluation for tool-using agents.
- [SafeAgentBench](./safeagentbench.md) – safe planning for embodied household agents.

## Relation to the Arsenal

OS-Harm is the desktop computer-use safety benchmark in the safety category. It complements AgentDojo's tool-level injection tests and the agent-safety material in `content/observability/` and `content/architectures/evaluation-strategy/`.

## Resources

- [OS-Harm project page](https://thomaskuntz.org/projects/os-harm)
- [OS-Harm GitHub repository](https://github.com/tml-epfl/os-harm)
- [OS-Harm paper (arXiv 2506.14866)](https://arxiv.org/abs/2506.14866)

---
*Last reviewed: 2026-12-26 by @maintainer*
