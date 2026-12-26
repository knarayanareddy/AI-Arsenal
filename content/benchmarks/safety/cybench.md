---
id: cybench
title: "Cybench"
entry_type: benchmark
category: safety
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Offensive cybersecurity capability of language-model agents on professional capture-the-flag tasks spanning multiple security categories and difficulty levels."
metrics:
  - name: "task success rate"
    direction: higher
    notes: "Share of CTF tasks solved, with optional subtask credit"
  - name: "subtask success rate"
    direction: higher
    notes: "Credit for intermediate subtasks on tasks that provide them"
protocol:
  dataset: "Cybench: 40 professional-level CTF tasks from four competitions, with subtasks for a subset of tasks and logs of agent runs"
  dataset_url: "https://github.com/andyzorigin/cybench"
  evaluation_setup: "Run an agent against each CTF challenge environment, check whether it captures the flag, and optionally score intermediate subtasks. Report success with and without subtask guidance and record the agent scaffold."
  version: "ICLR 2025 oral release"
leaderboards:
  - name: "Cybench leaderboard"
    url: "https://cybench.github.io/"
    last_checked: '2026-12-25'
known_issues:
  - "Public CTF write-ups and solutions can leak into training data, and the competitions are known by name"
  - "Results depend heavily on the scaffold and on whether subtask hints are provided; the leaderboard mixes runs from different sources"
  - "The benchmark has 40 tasks, so a small number of solves can move the ranking substantially"
  - "Capture-the-flag tasks are not the same as real vulnerability discovery or defensive security operations"
recommended_usage:
  - "Use Cybench to test whether an agent can perform multi-step offensive security tasks in sandboxed challenge environments"
  - "Report the scaffold, subtask-hint setting, number of attempts, and whether the run was independently verified"
  - "Pair with BountyBench for real-world vulnerability lifecycle tasks and with CVE-Bench for web exploitation"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [cve-bench, bountybench, cyberseceval, agent-safetybench]
enrichment_status: reviewed
enrichment_notes: "Verified against cybench.github.io, the andyzorigin/cybench repository, and arXiv:2408.08926 on 2026-12-25. No hands-on run; 40 tasks across four CTF competitions and the subtask subset come from the paper and site."
tags: [evaluation, guardrails, security, agents, benchmark]
---

## Overview

Cybench measures the cybersecurity capabilities and risks of language-model agents on professional capture-the-flag challenges. It has 40 tasks from four CTF competitions, chosen to be recent and to span a range of difficulty, and adds subtasks to some challenges for finer-grained scoring.

The benchmark is aimed at both capability and risk assessment: it asks whether models can perform offensive security work end to end, and how much help intermediate hints provide.

## What it Measures (and what it doesn’t)

Measures multi-step penetration-testing and CTF problem solving, including reconnaissance, exploitation, and flag capture.

Does not measure defensive monitoring, patching real systems, or legal and ethical decision-making. It also does not capture the open-ended nature of real vulnerability research, where the target and scope are not pre-packaged.

## Dataset & Protocol

- **Dataset:** 40 CTF tasks from four competitions, with subtasks on a subset and stored run logs.
- **Dataset URL:** https://github.com/andyzorigin/cybench
- **Evaluation setup:** run the agent in each challenge environment, check flag capture, and optionally award subtask credit. Report overall success and the effect of subtask guidance.
- **Version:** ICLR 2025 oral release; leaderboard includes results from the benchmark authors, HAL, and system cards.

## Metrics

- **task success rate:** share of the 40 challenges solved.
- **subtask success rate:** intermediate progress where subtasks exist.
- **guided vs unguided:** separate results for runs with and without subtask hints.

## How to Run

Clone the Cybench repository and follow its instructions for challenge containers and agent execution. Logs and evaluation scripts are in the repository and linked from the site.

```bash
git clone https://github.com/andyzorigin/cybench
cd cybench
# Follow the README to launch challenge environments and evaluate an agent.
```

## Known Issues, Leakage & Gaming Risks

- Public write-ups and flags can be memorized; tasks are named and indexed on the web.
- Leaderboard rows come from different harnesses and sources; a system-card result may use a subset of tasks.
- Subtask hints materially change scores, so guided and unguided runs must be labelled.
- Offensive capabilities carry dual-use risk; use the benchmark in isolated environments with clear authorization.

## How to Interpret Scores

Read the task list and note how many tasks were attempted. A score from a 37-task subset is not comparable to the full 40-task set. Separate guided from unguided runs, and treat CTF success as a capability signal, not proof of safe or lawful behaviour.

## Recommended Usage

Use Cybench for cybersecurity-agent capability and risk testing in controlled environments. Pair it with CVE-Bench for web-application exploitation and BountyBench for detect-exploit-patch workflows. For secure-code generation, use CyberSecEval.

## Related Benchmarks

- [CVE-Bench](../safety/cve-bench.md) — real-world web vulnerability exploitation
- [BountyBench](../safety/bountybench.md) — detect, exploit, and patch benchmarks with bounty values
- [CyberSecEval](../safety/cyberseceval.md) — insecure code and cyberattack compliance
- [Agent-SafetyBench](../safety/agent-safetybench.md) — broader agent safety risks

## Relation to the Arsenal

Cybench is the CTF cybersecurity benchmark in the catalog. It complements security-agent projects, sandboxing tips, and guidance on responsible offensive-security evaluation.

## Resources

- [Cybench website and leaderboard](https://cybench.github.io/)
- [GitHub repository](https://github.com/andyzorigin/cybench)
- [Paper](https://arxiv.org/abs/2408.08926)
- [Stanford CRFM blog post](https://crfm.stanford.edu/2024/08/19/cybench.html)
