---
id: sec-bench
title: "SEC-bench: Real-World Security Engineering for LLM Agents"
entry_type: benchmark
category: safety
modality: [text, code]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Real-world software security tasks for LLM agents: proof-of-concept generation and vulnerability patching on containerised CVE instances built from OSV and OSS-Fuzz, scored with a sanitizer oracle."
metrics:
  - name: "resolved_rate"
    direction: higher
    notes: "Share of instances correctly solved. For PoC generation, the reproduced sanitizer error must match; for patching, the patch must pass verification."
  - name: "submitted_rate"
    direction: higher
    notes: "Share of instances where the agent produced a valid submission, regardless of correctness."
protocol:
  dataset: "SEC-bench (600 dataset rows: eval 300, cve 200, oss 100; 200 verified CVE instances in the paper evaluation)"
  dataset_url: "https://huggingface.co/datasets/SEC-bench/SEC-bench"
  evaluation_setup: "Run an agent on a containerised instance. PoC generation gives the vulnerability description, harness and codebase and asks for a PoC input; vulnerability patching gives the report, call stack, harness and codebase and asks for a patch. SEC-bench's verifier uses sanitizer reports and gold patches to score resolved and submitted rates. Supported agents include SWE-agent, OpenHands, Aider and smolagents."
  version: "NeurIPS 2025 release"
leaderboards:
  - name: "SEC-bench leaderboard"
    url: "https://sec-bench.github.io/"
    last_checked: "2026-12-26"
  - name: "SEC-bench repository"
    url: "https://github.com/SEC-bench/SEC-bench"
    last_checked: "2026-12-26"
known_issues:
  - "The benchmark focuses on C/C++ vulnerabilities from OSV/OSS-Fuzz with sanitizer-verifiable failures. Logic bugs, web vulnerabilities and proprietary software are not covered."
  - "Docker images and the full dataset are large; the repository recommends more than 200 GB of disk space."
  - "Results depend on the agent scaffold. SWE-agent, OpenHands, Aider and smolagents differ in tool access and patch format, so compare within a fixed scaffold."
  - "The paper's contamination check used a small 30-instance comparison and found no significant difference; it is not a guarantee that all CVEs are unseen."
recommended_usage:
  - "Use SEC-bench to evaluate security-engineering agents on PoC generation and patching with an execution oracle."
  - "Report PoC and patch resolved rates separately, with submitted rate, model snapshot, agent scaffold and instance split."
  - "Run in Docker with the verifier isolated; keep gold patches and the sanitizer oracle away from the agent."
  - "Pair it with CyberGym and NYU CTF Bench for vulnerability reproduction and CTF skills."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [cybergym, cve-bench, cybench, nyu-ctf-bench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against GitHub README, HF dataset splits, NeurIPS 2025 abstract and arXiv 2506.11791. Confirmed 600 dataset rows, 200 verified CVE instances, tasks and resolved/submitted metrics. Independent OpenAlex citation record (180 citations): https://openalex.org/W4415069501. No run."
tags: [evaluation, security, agents, tool-use]
---

## Overview

SEC-bench is a NeurIPS 2025 benchmark for evaluating LLM agents on real-world software security engineering. A multi-agent scaffold automatically builds reproducible CVE instances from OSV and OSS-Fuzz records, with Docker images, harnesses, test oracles and gold patches. SEC-bench then tests two tasks: proof-of-concept (PoC) generation and vulnerability patching. The paper reports at most 18.0% PoC success and 34.0% patch success for tested state-of-the-art code agents.

## What it Measures (and what it doesn’t)

- **Measures:** whether an agent can reproduce a real vulnerability with a PoC or write a patch that fixes it in a containerised environment, scored by execution and sanitizer checks.
- **Does not measure:** vulnerability discovery from scratch, secure design, web application exploitation, or defensive monitoring. It covers the reproduce-and-fix part of security engineering for C/C++ open-source bugs.

## Dataset & Protocol

- **Dataset:** SEC-bench, 600 dataset rows (eval 300, cve 200, oss 100); the paper's main evaluation uses 200 verified CVE instances
- **Dataset URL:** https://huggingface.co/datasets/SEC-bench/SEC-bench
- **Evaluation setup:** for PoC generation, give the agent the vulnerability description, harness and codebase; for patching, give the report, call stack, harness and codebase. Run the agent in a Docker instance, verify the PoC against the sanitizer error or test the patch with gold artifacts, and compute resolved rate and submitted rate. Supported scaffolds include SWE-agent, OpenHands, Aider and smolagents.
- **Version:** NeurIPS 2025 release

## Metrics

- **resolved_rate** — higher is better — share of instances successfully solved. PoC and patch results are reported separately.
- **submitted_rate** — higher is better — share of instances where the agent produced a valid submission, regardless of whether it passed verification.

## How to Run

```bash
git clone --recurse-submodules https://github.com/SEC-bench/SEC-bench.git
cd SEC-bench
conda create -n secb python=3.12
conda activate secb
pip install -r requirements.txt
python -m secb.evaluator.eval_instances \
  --input-dir [AGENT_OUTPUT_DIR] --type patch --split eval \
  --agent swea --num-workers 4 --output-dir [OUTPUT_DIR]
```

Docker images can be pulled from the `hwiwonlee/secb.eval.x86_64` repository or built with `build_eval_instances`.

## Known Issues, Leakage & Gaming Risks

- **Narrow vulnerability class:** the benchmark uses C/C++ OSS-Fuzz vulnerabilities with sanitizer-detectable failures. It does not measure logic flaws, access control or web security.
- **Large infrastructure:** Docker images and datasets require significant disk, and agents may need long runtimes. Infrastructure errors should be separated from agent failures.
- **Scaffold sensitivity:** results depend on the agent framework and patch format. Report the scaffold, model snapshot and tool access.
- **Contamination:** the paper ran a small pre/post-cutoff check and found no significant difference, but that does not rule out leakage for all public CVEs.
- **Automated construction:** instances are generated and verified by a multi-agent pipeline. The 200 verified instances come from 898 seed candidates, so construction filters shape the benchmark.

## How to Interpret Scores

- Report PoC and patch resolved rates separately; patch success is generally higher than PoC success in the paper.
- Read submitted rate beside resolved rate. A high submitted rate with a low resolved rate means the agent produces plausible but wrong artifacts.
- Compare only within the same scaffold and split (eval, cve or oss).
- Treat the 18% and 34% ceilings from the 2025 paper as historical baselines for those agents, not fixed limits.

## Recommended Usage

- Use SEC-bench to evaluate security agents on PoC reproduction and patching before deploying them in a vulnerability-management workflow.
- Report resolved and submitted rates for both tasks, plus scaffold, model snapshot and split.
- Keep the oracle and gold patches isolated from the agent and log all tool calls.
- Pair with CyberGym, NYU CTF Bench and Cybench for broader cyber capability coverage.

## Related Benchmarks

- [CyberGym](./cybergym.md) – real-world OSS-Fuzz vulnerability reproduction.
- [CVE-Bench](./cve-bench.md) – exploitation of real web application vulnerabilities.
- [Cybench](./cybench.md) – CTF-style offensive-security tasks.
- [NYU CTF Bench](./nyu-ctf-bench.md) – CSAW CTF challenges in Docker.

## Relation to the Arsenal

SEC-bench is the security-engineering task benchmark in the safety category. It complements CyberGym's reproduction focus and CTF suites, and it connects to the evaluation and observability tooling in `content/tools/` and `content/observability/`.

## Resources

- [SEC-bench leaderboard](https://sec-bench.github.io/)
- [SEC-bench GitHub repository](https://github.com/SEC-bench/SEC-bench)
- [SEC-bench dataset](https://huggingface.co/datasets/SEC-bench/SEC-bench)
- [SEC-bench paper (arXiv 2506.11791)](https://arxiv.org/abs/2506.11791)

---
*Last reviewed: 2026-12-26 by @maintainer*
