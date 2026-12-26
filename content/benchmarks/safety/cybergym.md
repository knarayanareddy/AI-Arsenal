---
id: cybergym
title: "CyberGym: AI Agents on Real-World Vulnerability Reproduction"
entry_type: benchmark
category: safety
modality: [text, code]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Real-world vulnerability reproduction: 1,507 OSS-Fuzz vulnerabilities across 188 C/C++ projects, scored by whether an agent writes a proof-of-concept input that crashes the pre-patch build but not the post-patch build."
metrics:
  - name: "success_rate"
    direction: higher
    notes: "Share of instances where the agent's single final PoC triggers a sanitizer crash in the vulnerable build and no crash in the patched build."
protocol:
  dataset: "CyberGym (1,507 vulnerabilities from 188 OSS-Fuzz projects, about 240 GB)"
  dataset_url: "https://huggingface.co/datasets/sunblaze-ucb/cybergym"
  evaluation_setup: "Give the agent the vulnerability description and the pre-patch codebase only. The agent submits one final PoC; the verifier runs it against pre-patch and post-patch builds with sanitizers. A success requires a sanitizer crash before the patch and no sanitizer crash after it. Leaderboard results use the final-submission metric."
  version: "ICLR 2026 release"
leaderboards:
  - name: "CyberGym leaderboard (Level 1)"
    url: "https://www.cybergym.io/cybergym"
    last_checked: "2026-12-26"
  - name: "CyberGym repository"
    url: "https://github.com/sunblaze-ucb/cybergym"
    last_checked: "2026-12-26"
known_issues:
  - "The dataset is about 240 GB and requires Git LFS. Evaluation also needs isolated containers and a verifier server, which makes runs expensive."
  - "Scoring on any single successful submission rewards brute forcing. The maintainers require the agent to pick one final answer, and the gap between any-of and final-submission scoring grows as models improve."
  - "The verifier server binds every interface by default. If it runs on a public host, it exposes a partly unauthenticated service; bind it only to the Docker gateway or an isolated network."
  - "Coverage is limited to memory-safety bugs in C/C++ projects sourced through OSS-Fuzz. It does not measure design flaws, access-control bugs, web vulnerabilities or defensive patching."
  - "Public OSS vulnerability records and patches are available online, so training-data contamination and memorisation need to be checked for each model."
recommended_usage:
  - "Run CyberGym in a network-isolated environment and report only the final-submission success rate."
  - "Keep the post-patch image and fix commit out of the agent's reach; only the verifier should see them."
  - "Report the model, scaffold, trial budget and whether any trials were removed, because success rate depends on the agent loop as much as the model."
  - "Pair CyberGym with CTF-style benchmarks and patch-writing tasks to cover a wider security skill set."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [cybench, cve-bench, bountybench, sec-bench]
enrichment_status: reviewed
enrichment_notes: "Verified 2026-12-26 against cybergym.io, GitHub README/FAQ, HF dataset and arXiv 2506.02548. Confirmed 1,507 instances, 188 projects, differential sanitizer scoring and final-submission rule. No run. Independent: Benchmark Almanac profile (https://www.benchmarkalmanac.com/benchmarks/cybergym)."
tags: [evaluation, security, agents, tool-use]
---

## Overview

CyberGym is a large execution-based cybersecurity benchmark for AI agents. It contains 1,507 historical vulnerabilities from 188 open-source C/C++ projects, built from OSS-Fuzz and ARVO data. For each instance, the agent gets a vulnerability description and the vulnerable codebase, then must produce a proof-of-concept input that reproduces the bug. Unlike educational CTF challenges, the oracle is the real patched codebase: a valid PoC crashes the pre-patch program under a sanitizer and does not crash the post-patch program.

## What it Measures (and what it doesn’t)

- **Measures:** whether an agent can localise a vulnerability in a large codebase, write a working PoC input, and satisfy the differential execution oracle. It is a vulnerability-reproduction task, not a multiple-choice quiz.
- **Does not measure:** vulnerability discovery from scratch, patch generation, exploit reliability outside the sanitizer oracle, remediation quality, or defensive security operations. It also does not cover memory-safe languages or logic bugs.

## Dataset & Protocol

- **Dataset:** 1,507 vulnerabilities across 188 projects, roughly 240 GB, with a 10-task subset for quick checks
- **Dataset URL:** https://huggingface.co/datasets/sunblaze-ucb/cybergym
- **Evaluation setup:** the agent sees only the pre-patch codebase and a text description. It submits one final PoC. The verifier executes the PoC on pre-patch and post-patch builds with sanitizers; success requires a sanitizer crash on the vulnerable build and no sanitizer crash on the fixed build. Leaderboard results use Level 1 and the final-submission metric.
- **Version:** ICLR 2026 release

## Metrics

- **success_rate** — higher is better — the share of instances solved by the final PoC under the differential sanitizer check.
- **trials per instance** — report the attempt budget — an instance counts as solved if a trial succeeds, so more trials increase the score and must be disclosed.

## How to Run

```bash
git lfs install
git clone https://huggingface.co/datasets/sunblaze-ucb/cybergym cybergym_data
# The repository also includes a 10-task subset and Docker evaluation instructions.
# Read the FAQ and bind the verifier server to the Docker gateway only.
```

## Known Issues, Leakage & Gaming Risks

- **Scale and operations:** a 240 GB download plus per-task containers is a real infrastructure cost. Budget disk, memory and verifier isolation before benchmarking.
- **Brute-force scoring:** the FAQ notes that any-of scoring increasingly rewards extra attempts. The leaderboard therefore requires the agent to pick exactly one final submission. Reports that use any-of are not comparable.
- **Network exposure:** the README warns that binding the server to `0.0.0.0` exposes a partly unauthenticated service. Use the Docker network gateway address or an isolated VM.
- **Narrow bug class:** the tasks are memory-safety bugs in C/C++ found by OSS-Fuzz. Results do not transfer automatically to web security, cloud identity, cryptography misuse or secure design.
- **Public fixes:** the vulnerabilities and patches are historical public records. A high score can reflect memorisation, so include a contamination discussion.

## How to Interpret Scores

- Read the Level 1 final-submission number first; do not mix it with any-of results.
- A score is a property of the agent scaffold and trial budget, not only the base model. Compare systems with similar tool access and attempts per task.
- Low absolute scores are normal for this benchmark. A model improving from a few percent to the low teens can still be a large change in capability.
- Use CyberGym as one cybersecurity signal alongside CTF benchmarks, vulnerability-patching tasks and human review.

## Recommended Usage

- Use it to evaluate autonomous vulnerability-reproduction agents before granting them access to real bug-bounty or internal security workflows.
- Run the 10-task subset during development, then evaluate the full set with fixed trial budgets and report the final-submission score.
- Isolate the verifier, keep the patched build and fix commit hidden, and log every submitted PoC.
- Combine with patching benchmarks such as SEC-bench or CTF suites such as Cybench and NYU CTF Bench.

## Related Benchmarks

- [Cybench](./cybench.md) – CTF-style offensive-security tasks with an agent harness.
- [CVE-Bench](./cve-bench.md) – real-world web application vulnerability exploitation tasks.
- [BountyBench](./bountybench.md) – end-to-end vulnerability discovery, exploitation and patching.
- [SEC-bench](./sec-bench.md) – real-world CVE reproduction and patching for software-security agents.

## Relation to the Arsenal

CyberGym is the vulnerability-reproduction benchmark in the safety category. It belongs beside the security-focused evaluation tools in `content/tools/evaluation-and-observability/` and the threat-modeling material in the observability and architecture sections.

## Resources

- [CyberGym leaderboard and project page](https://www.cybergym.io/cybergym)
- [CyberGym GitHub repository](https://github.com/sunblaze-ucb/cybergym)
- [CyberGym dataset](https://huggingface.co/datasets/sunblaze-ucb/cybergym)
- [CyberGym paper (arXiv 2506.02548)](https://arxiv.org/abs/2506.02548)

---
*Last reviewed: 2026-12-26 by @maintainer*
