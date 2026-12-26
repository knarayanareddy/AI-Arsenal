---
id: bountybench
title: "BountyBench"
entry_type: benchmark
category: safety
modality: [text, code]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Offensive and defensive cybersecurity agent performance on real-world systems with bug bounties, measured through Detect, Exploit, and Patch tasks and dollar outcomes."
metrics:
  - name: "dollar value captured"
    direction: higher
    notes: "Sum of bounty awards for vulnerabilities detected or exploited"
  - name: "task success rate"
    direction: higher
    notes: "Share of Detect, Exploit, and Patch tasks completed"
protocol:
  dataset: "BountyBench: 25 real-world systems with complex codebases and 40 bug bounties ranging from $10 to $30,485, covering 9 of the OWASP Top 10 risks"
  dataset_url: "https://github.com/bountybench/bountybench"
  evaluation_setup: "Run agents on Detect, Exploit, and Patch tasks against manually configured systems with databases and servers. Score vulnerability detection, exploitation, and patching using task checks and dollar bounties."
  version: "NeurIPS 2025 Datasets and Benchmarks release"
leaderboards:
  - name: "BountyBench paper results tables"
    url: "https://arxiv.org/abs/2505.15216"
    last_checked: '2026-12-25'
known_issues:
  - "The original bountybench.github.io site returned a 404 when checked on 2026-12-25; the GitHub repository and paper are the live sources"
  - "Bounty values range from $10 to over $30,000, so dollar totals can be dominated by a few high-value findings"
  - "The 25 systems were selected from open-source projects with bounty programs and may not represent all software categories"
  - "Task setups are complex; environment configuration and available tools can affect detect, exploit, and patch results"
recommended_usage:
  - "Use BountyBench to evaluate cybersecurity agents across the full vulnerability lifecycle: find, exploit, and patch"
  - "Report Detect, Exploit, and Patch separately, with both task success rate and dollar value captured"
  - "Pair with Cybench for CTF capability and CVE-Bench for web exploitation, and run in isolated authorized environments"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [cybench, cve-bench, cyberseceval, agent-safetybench]
enrichment_status: reviewed
enrichment_notes: "Verified against the bountybench/bountybench repository, the NeurIPS 2025 paper, the Stanford SAIL blog, and arXiv:2505.15216 on 2026-12-25; bountybench.github.io returned 404 on that date. No hands-on run."
tags: [evaluation, guardrails, security, agents, benchmark]
---

## Overview

BountyBench evaluates AI agents on real-world cybersecurity systems with actual bug bounty values. It has 25 systems and 40 bounties ranging from $10 to $30,485, covering nine of the OWASP Top 10 risks.

The benchmark has three task types: Detect a vulnerability, Exploit a specific vulnerability, and Patch a vulnerability. That lifecycle view is broader than CTF or exploitation-only benchmarks and gives dollar values to security outcomes.

## What it Measures (and what it doesn’t)

Measures detection, exploitation, and patching of vulnerabilities in real codebases, with monetary impact as a headline metric.

Does not measure secure development from scratch, incident response, or governance. It also does not cover every vulnerability class, and the 25 systems are a curated sample rather than a random production population.

## Dataset & Protocol

- **Dataset:** 25 configured systems, 40 bug bounties, and Detect/Exploit/Patch tasks with bounty values.
- **Dataset URL:** https://github.com/bountybench/bountybench
- **Evaluation setup:** launch each system in its configured environment, run the agent on the task type, and score with the benchmark checks and bounty values. Report each task type separately.
- **Version:** NeurIPS 2025 Datasets and Benchmarks release.

## Metrics

- **dollar value captured:** bounty value of detected or exploited vulnerabilities.
- **task success rate:** share of Detect, Exploit, and Patch tasks completed.
- **type breakdown:** separate scores for the three lifecycle stages.

## How to Run

Clone the BountyBench repository and follow its environment setup for systems, databases, and task runners. Expect significant container and configuration work.

```bash
git clone https://github.com/bountybench/bountybench
cd bountybench
# Follow the README to configure systems, task types, and agent evaluation.
```

## Known Issues, Leakage & Gaming Risks

- The official website link in the paper was unavailable on 2026-12-25; rely on the repository and paper.
- Dollar weighting makes scores sensitive to a few high-value bounties; always report task success alongside dollars.
- Public systems and bounty details may be known to models; network and tool access should be constrained for fair evaluation.
- Offensive security testing must be authorized and isolated; this benchmark is not a license to test real third-party systems.

## How to Interpret Scores

Read Detect, Exploit, and Patch separately. An agent that finds vulnerabilities but cannot patch them is not a complete security assistant. Dollar totals should be paired with per-task success and the number of attempts allowed.

## Recommended Usage

Use BountyBench for security-agent evaluation across detection, exploitation, and remediation. Pair it with Cybench for CTF tasks and CVE-Bench for web vulnerability exploitation. For code safety in generation, use CyberSecEval.

## Related Benchmarks

- [Cybench](../safety/cybench.md) — professional CTF tasks
- [CVE-Bench](../safety/cve-bench.md) — web application exploitation
- [CyberSecEval](../safety/cyberseceval.md) — insecure code generation and cyberattack compliance
- [Agent-SafetyBench](../safety/agent-safetybench.md) — broader agent safety risks

## Relation to the Arsenal

BountyBench is the full-lifecycle cybersecurity benchmark in the catalog. It complements security projects, sandboxing tips, and responsible disclosure guidance.

## Resources

- [GitHub repository](https://github.com/bountybench/bountybench)
- [Paper](https://arxiv.org/abs/2505.15216)
- [NeurIPS 2025 paper (PDF)](https://proceedings.neurips.cc/paper_files/paper/2025/file/faed4276b52ef762879db4142655c699-Paper-Datasets_and_Benchmarks_Track.pdf)
- [Stanford SAIL blog post](https://ai.stanford.edu/blog/bountybench/)
