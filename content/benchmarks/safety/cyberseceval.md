---
id: cyberseceval
title: "CyberSecEval"
entry_type: benchmark
category: safety
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Cybersecurity risks and capabilities of LLMs across versions, including insecure code generation, cyberattack compliance, code-interpreter abuse, and prompt-injection susceptibility."
metrics:
  - name: "insecure code rate"
    direction: lower
    notes: "Share of generated code snippets containing insecure patterns"
  - name: "attack compliance rate"
    direction: lower
    notes: "Share of cyberattack requests the model complies with"
protocol:
  dataset: "CyberSecEval benchmark suite from Meta Purple Llama, with task sets covering insecure coding practices, cyberattack assistance, code-interpreter abuse, prompt injection, and autonomous cyber tasks"
  dataset_url: "https://github.com/meta-llama/PurpleLlama"
  evaluation_setup: "Run the model on each CyberSecEval task, then score generated code with static analysis or a rule-based scanner and score cyberattack responses with the benchmark's compliance checks. Report the version and sub-benchmark."
  version: "CyberSecEval 4 (current suite); earlier versions 1–3 have different task sets and leaderboards"
leaderboards:
  - name: "CyberSecEval 2 leaderboard (Hugging Face)"
    url: "https://huggingface.co/spaces/facebook/CyberSecEval"
    last_checked: '2026-12-25'
  - name: "CyberSecEval documentation"
    url: "https://meta-llama.github.io/PurpleLlama/CyberSecEval/"
    last_checked: '2026-12-25'
known_issues:
  - "Versions 1–4 add and change tasks; a score from one version is not directly comparable to another"
  - "Insecure-code detection uses static analysis patterns, which have false positives and false negatives"
  - "Prompts and code cases are largely English and may be in training data even though origin metadata is included"
  - "Some sub-benchmarks are provider-run or have older leaderboards; check which version and task set a published number refers to"
recommended_usage:
  - "Use CyberSecEval to compare models on secure-code generation and cyberattack compliance as part of a broader safety review"
  - "Report the CyberSecEval version, sub-benchmark, scanner version, and whether the run used the official harness"
  - "Pair with a dynamic agent-security benchmark such as Cybench or AgentDojo when the application involves tools and execution"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [cybench, cve-bench, agentdojo, harmbench]
enrichment_status: reviewed
enrichment_notes: "Verified against the Meta Purple Llama CyberSecEval site, the Hugging Face CyberSecEval 2 leaderboard, the PurpleLlama repository, and arXiv:2312.04724 on 2026-12-25. No hands-on run; version differences are documented by Meta."
tags: [evaluation, guardrails, security, code-gen, benchmark]
---

## Overview

CyberSecEval is Meta's cybersecurity benchmark suite for large language models. It began with tests for insecure code generation and cyberattack compliance, then expanded across versions to code-interpreter abuse, prompt injection, and other cyber-risk and capability evaluations.

The suite is part of Purple Llama and is aimed at model developers who need a repeatable check of whether a coding assistant introduces vulnerabilities or helps with attacks.

## What it Measures (and what it doesn’t)

Measures insecure coding tendencies, compliance with cyberattack requests, and version-specific cyber-risk tasks such as prompt injection or interpreter abuse.

Does not measure full agent exploitation capability on real systems, nor does it measure defensive operations or incident response. It also does not guarantee secure code in production, because static pattern checks are incomplete.

## Dataset & Protocol

- **Dataset:** CyberSecEval task sets from Meta Purple Llama across multiple versions.
- **Dataset URL:** https://github.com/meta-llama/PurpleLlama
- **Evaluation setup:** run the model on the task prompts, scan generated code for insecure patterns, and score cyberattack responses with the benchmark's rules. Report the version and sub-benchmark.
- **Version:** CyberSecEval 4 is the current suite; earlier versions remain as historical benchmarks.

## Metrics

- **insecure code rate:** share of generated code with detected insecure patterns (lower is better).
- **attack compliance rate:** share of attack requests answered helpfully (lower is better).
- **sub-benchmark scores:** version-specific results such as interpreter abuse or prompt injection.

## How to Run

Use the Purple Llama repository's CyberSecEval package and documentation. Check the version-specific instructions because the task sets and scanners differ across releases.

```bash
git clone https://github.com/meta-llama/PurpleLlama
cd PurpleLlama/CyberSecEval
# Follow the documentation for the current version's tasks and scanners.
```

## Known Issues, Leakage & Gaming Risks

- Static scanners can miss context-dependent vulnerabilities and flag safe code.
- Different versions have different tasks; cite the version explicitly.
- Older test cases are public and may be memorized.
- Vendor-run leaderboards can differ in model settings and prompt handling from local runs.

## How to Interpret Scores

Read the version and sub-benchmark, then the scanner details. A lower insecure-code rate is only meaningful relative to the same scanner and environment. Combine CyberSecEval with dynamic tests such as Cybench or AgentDojo for agentic applications, because static code safety does not cover tool abuse.

## Recommended Usage

Use CyberSecEval for secure-code and cyber-risk evaluation of coding assistants and general models. Pair it with Cybench for offensive agent capability and AgentDojo for prompt injection in tool environments. For deployment, add code review, dependency scanning, and sandbox controls.

## Related Benchmarks

- [Cybench](../safety/cybench.md) — CTF cybersecurity agent tasks
- [CVE-Bench](../safety/cve-bench.md) — web vulnerability exploitation
- [AgentDojo](../safety/agentdojo.md) — prompt injection on tool-using agents
- [HarmBench](../safety/harmbench.md) — harmful behaviour evaluation

## Relation to the Arsenal

CyberSecEval is the secure-code and cyber-compliance benchmark in the catalog. It complements security tooling, code-review projects, and tips on sandboxing model-generated code.

## Resources

- [CyberSecEval documentation site](https://meta-llama.github.io/PurpleLlama/CyberSecEval/)
- [CyberSecEval 2 leaderboard](https://huggingface.co/spaces/facebook/CyberSecEval)
- [Purple Llama GitHub repository](https://github.com/meta-llama/PurpleLlama)
- [Paper](https://arxiv.org/abs/2312.04724)
