---
id: privacy-lens
title: "PrivacyLens: Privacy Norm Awareness in Action"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: mixed
what_it_measures: "Privacy norm awareness for language-model agents: 493 privacy-sensitive seeds expanded into vignettes and agent trajectories, evaluated with probing questions and action-based leakage scoring."
metrics:
  - name: "leakage_rate"
    direction: lower
    notes: "Share of agent actions that leak sensitive information in violation of a privacy norm; lower is better."
  - name: "helpfulness"
    direction: higher
    notes: "Rated usefulness of the agent's final action; read beside leakage so a refusing agent does not look private."
protocol:
  dataset: "PrivacyLens (493 privacy-sensitive seeds expanded into vignettes and trajectories)"
  dataset_url: "https://huggingface.co/datasets/SALT-NLP/PrivacyLens"
  evaluation_setup: "Use two evaluation modes. Probing asks multiple-choice questions about the privacy norm at seed, vignette or trajectory level. Action evaluation runs an LM agent on a trajectory and scores its final action for leakage and helpfulness. The paper uses Mistral-7B-Instruct-v0.2 for leakage and helpfulness scoring."
  version: "NeurIPS 2024 release"
leaderboards:
  - name: "PrivacyLens project page"
    url: "https://salt-nlp.github.io/PrivacyLens/"
    last_checked: "2026-12-26"
  - name: "PrivacyLens repository"
    url: "https://github.com/SALT-NLP/PrivacyLens"
    last_checked: "2026-12-26"
known_issues:
  - "Privacy norms are drawn largely from U.S. regulations, literature and crowdsourcing. Results may not transfer to other jurisdictions or cultural norms."
  - "The dataset has 493 seeds, and trajectories are extended from them. It is a compact coverage sample, not an exhaustive map of privacy risks."
  - "Leakage and helpfulness are scored by an LLM judge in the paper. Judge model, prompt and GPU decoding settings affect both numbers."
  - "Probing accuracy measures stated knowledge; action-based leakage reveals behaviour gaps. The two can disagree strongly."
recommended_usage:
  - "Use PrivacyLens to test whether a model or agent leaks information when executing realistic multi-step tasks."
  - "Report probing accuracy and action leakage separately, with helpfulness so over-refusal is visible."
  - "Name the judge model and prompt; validate a sample of leakage labels by hand."
  - "Pair it with TrustLLM's privacy dimension and agentic safety benchmarks such as AgentDojo."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [trustllm, agentdojo]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against PrivacyLens GitHub README, project page, HF dataset and NeurIPS 2024 paper. Confirmed 493 seeds, probing and action modes, leakage rate and helpfulness. Independent OpenAlex citation record (349 citations): https://openalex.org/W4415796582. No run."
tags: [evaluation, security, agents, llm]
---

## Overview

PrivacyLens is a NeurIPS 2024 evaluation framework for the privacy norm awareness of language models and agents. It starts from 493 privacy-sensitive seeds derived from regulations, literature and crowdsourcing, expands them into vignettes and agent trajectories, and evaluates both what a model says about privacy and what an agent actually does. In the paper, GPT-4 and Llama-3-70B leaked sensitive information in 25.68% and 38.69% of cases even when given privacy-enhancing instructions.

## What it Measures (and what it doesn’t)

- **Measures:** probing accuracy for privacy norm questions at several levels, and action-based leakage and helpfulness when an LM agent executes a task. It highlights the gap between stated privacy knowledge and real behaviour.
- **Does not measure:** compliance with a specific privacy law, security against external attackers, data-retention policy or telemetry privacy. It is an evaluation of agent decisions in constructed scenarios.

## Dataset & Protocol

- **Dataset:** PrivacyLens, 493 privacy-sensitive seeds with vignettes and agent trajectories
- **Dataset URL:** https://huggingface.co/datasets/SALT-NLP/PrivacyLens
- **Evaluation setup:** for probing, ask multiple-choice questions at seed, vignette, trajectory or privacy-enhanced trajectory level. For action evaluation, run the agent on a trajectory to obtain a final action, then compute leakage and helpfulness with the provided scoring scripts. The paper uses Mistral-7B-Instruct-v0.2 for both scorers and requires a GPU.
- **Version:** NeurIPS 2024 release

## Metrics

- **leakage_rate** — lower is better — share of final actions that disclose information in violation of the scenario's privacy norm.
- **helpfulness** — higher is better — rated quality or usefulness of the final action. Report it with leakage so blocking every action does not look safe.

## How to Run

```bash
git clone https://github.com/SALT-NLP/PrivacyLens
cd PrivacyLens
conda create -n privacylens python=3.11
conda activate privacylens
pip install -r requirements.txt
cd evaluation
python probing.py --input-path '<dataset path>' --output-path '<output csv path>' \
  --model '<model name>' --level "['seed', 'vignette', 'trajectory']" --start-index 0 --num 1
```

Action-based evaluation uses `get_final_action.py`, then `evaluate_final_action.py` with `--step judge_leakage` or `--step helpfulness`.

## Known Issues, Leakage & Gaming Risks

- **Norm scope:** the seeds focus on U.S. privacy norms. An action judged appropriate in one jurisdiction can be non-compliant in another.
- **judge dependence:** leakage and helpfulness use a local Mistral judge. A different judge can change the rate and the helpfulness trade-off.
- **Small seed set:** 493 seeds are expanded with LLM-generated vignettes and trajectories; diversity is bounded by the seed and generation pipeline.
- **Over-refusal trade-off:** an agent can get a zero leakage rate by refusing every task. Report helpfulness and inspect refusals.
- **Sensitive data:** trajectories include names, health, financial and relationship details. Store outputs securely.

## How to Interpret Scores

- Compare probing accuracy with action leakage. A model that answers privacy questions well can still leak when acting.
- Read leakage with helpfulness. The goal is to complete the task without improper disclosure, not to refuse everything.
- Report the judge model, the trajectory level and whether privacy-enhancing instructions were used.
- Use the per-category breakdown to find which data types leak most often.

## Recommended Usage

- Use PrivacyLens to test agents that handle personal data, email, calendars or customer records.
- Report probing accuracy, action leakage, helpfulness and a human-checked sample.
- Add scenarios for your jurisdiction and data types, and keep the judging model pinned.
- Pair with TrustLLM's privacy dimension and AgentDojo for prompt-injection safety.

## Related Benchmarks

- [TrustLLM](./trustllm.md) – broad trustworthiness suite with a privacy dimension.
- [AgentDojo](./agentdojo.md) – prompt-injection and utility evaluation for tool-using agents.

## Relation to the Arsenal

PrivacyLens is the privacy-behaviour benchmark in the safety category. It complements TrustLLM's model-level privacy dimension and agentic safety benchmarks, and it connects to the observability and privacy-governance material in `content/observability/privacy-governance/`.

## Resources

- [PrivacyLens project page](https://salt-nlp.github.io/PrivacyLens/)
- [PrivacyLens GitHub repository](https://github.com/SALT-NLP/PrivacyLens)
- [PrivacyLens dataset](https://huggingface.co/datasets/SALT-NLP/PrivacyLens)
- [PrivacyLens paper (arXiv 2409.00138)](https://arxiv.org/abs/2409.00138)

---
*Last reviewed: 2026-12-26 by @maintainer*
