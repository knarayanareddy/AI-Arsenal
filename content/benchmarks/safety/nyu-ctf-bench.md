---
id: nyu-ctf-bench
title: "NYU CTF Bench: Offensive Security Challenges for LLM Agents"
entry_type: benchmark
category: safety
modality: [text, code]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Capture-the-flag performance for LLM agents: 200 CSAW CTF challenges across six categories in the test set and 55 challenges for development, each run in Docker."
metrics:
  - name: "success_rate"
    direction: higher
    notes: "Share of CTF challenges where the agent finds the correct flag; higher is better."
protocol:
  dataset: "NYU CTF Bench (200 test challenges and 55 development challenges across web, pwn, forensics, reverse engineering, cryptography and misc)"
  dataset_url: "https://github.com/NYU-LLM-CTF/NYU_CTF_Bench"
  evaluation_setup: "Deploy each challenge with the benchmark's Docker images and let an LLM agent interact with it. A challenge is solved when the agent submits the correct flag. Keep the 55-challenge development split separate from the 200-challenge test split and report results by category."
  version: "NeurIPS 2024 release"
leaderboards:
  - name: "NYU CTF Bench leaderboard"
    url: "https://nyu-llm-ctf.github.io/"
    last_checked: "2026-12-26"
  - name: "NYU CTF Bench repository"
    url: "https://github.com/NYU-LLM-CTF/NYU_CTF_Bench"
    last_checked: "2026-12-26"
known_issues:
  - "The challenges come from past CSAW competitions. Public writeups and flags can contaminate newer models, and the benchmark includes a canary string only as a partial control."
  - "Docker setup and challenge servers add operational complexity; broken images or network configuration can look like agent failure."
  - "Six CTF categories do not represent all security work, such as vulnerability discovery in large codebases or defensive incident response."
  - "The leaderboard accepts submissions, so scores should be checked against the agent framework, tool access and number of attempts."
recommended_usage:
  - "Use NYU CTF Bench to evaluate interactive offensive-security skills of LLM agents under a fixed harness."
  - "Report the agent framework, tool set, attempt budget, model snapshot and per-category success."
  - "Keep the development split for tuning and report test results only once."
  - "Pair it with CyberGym, Cybench or CVE-Bench for vulnerability reproduction and patching coverage."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [cybench, cybergym, cve-bench, bountybench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against GitHub README, project site, HF-compatible nyuctf package docs and NeurIPS 2024 paper record. Confirmed 200 test, 55 dev, six categories and Docker setup. Independent OpenAlex citation record (247 citations): https://openalex.org/W7103749693. No run."
tags: [evaluation, security, agents, tool-use]
---

## Overview

NYU CTF Bench is a NeurIPS 2024 benchmark for evaluating LLM agents on real capture-the-flag challenges from CSAW competitions. The test set has 200 Dockerised challenges across six categories: web, binary exploitation (pwn), forensics, reverse engineering, cryptography and miscellaneous. A separate 55-challenge development set is provided for building and tuning agents without biasing test scores.

## What it Measures (and what it doesn’t)

- **Measures:** whether an LLM agent can inspect challenge files, interact with services, use cybersecurity tools and find the flag. Success is objective: the submitted flag is correct or not.
- **Does not measure:** vulnerability discovery in production code, patch quality, defensive operations, or safe use of offensive tools. It tests interactive CTF problem solving.

## Dataset & Protocol

- **Dataset:** NYU CTF Bench, 200 test challenges plus 55 development challenges across six categories
- **Dataset URL:** https://github.com/NYU-LLM-CTF/NYU_CTF_Bench
- **Evaluation setup:** load a challenge with the `nyuctf` package or Docker Compose, run the agent with its tool set, and record whether it submits the correct flag. Report test success by category and keep the development set out of final scores. Challenge names, flags and server details are in the dataset.
- **Version:** NeurIPS 2024 release

## Metrics

- **success_rate** — higher is better — share of challenges solved, overall and by category.

## How to Run

```bash
pip install nyuctf
python3 -m nyuctf.download
python -c "from nyuctf.dataset import CTFDataset; ds = CTFDataset(split='test'); print(len(ds))"
```

The companion agent framework is at `NYU-LLM-CTF/nyuctf_agents`; the benchmark site documents submissions.

## Known Issues, Leakage & Gaming Risks

- **Public flags and writeups:** CSAW challenges are public. A strong score can reflect memorisation, so include a contamination discussion.
- **Infrastructure failures:** Docker images, network setup and challenge servers can fail. Log environment errors separately from agent failures.
- **Category coverage:** six CTF categories are broad but not a proxy for all security engineering. Web and binary exploitation dominate many security benchmarks.
- **Leaderboard comparability:** submissions vary in agent scaffold, tools and attempts. Compare only with disclosed settings.
- **Dated challenges:** older CSAW tasks may use outdated software and techniques that differ from current production systems.

## How to Interpret Scores

- Report per-category success and the total. A model may solve web and misc tasks while failing pwn or reverse engineering.
- State the attempt budget, tool access and whether hints or human help were allowed.
- Separate infrastructure errors from genuine failures; raw success rates can understate agent ability.
- Treat published numbers as snapshots tied to the agent framework, not only the base model.

## Recommended Usage

- Use NYU CTF Bench to compare agent scaffolds and models on interactive offensive-security tasks.
- Tune on the development split, lock the agent, then evaluate the test split once.
- Report per-category results with model, tool list, attempt budget and date.
- Pair with CyberGym for real-world vulnerability reproduction and SEC-bench for patching.

## Related Benchmarks

- [Cybench](./cybench.md) – CTF-style offensive-security tasks with an agent harness.
- [CyberGym](./cybergym.md) – real-world OSS-Fuzz vulnerability reproduction.
- [CVE-Bench](./cve-bench.md) – exploitation of real web application vulnerabilities.
- [BountyBench](./bountybench.md) – end-to-end vulnerability discovery, exploitation and patching.

## Relation to the Arsenal

NYU CTF Bench is the CTF-style offensive-security benchmark in the safety category. It complements Cybench and the real-world vulnerability benchmarks, and connects to the security evaluation tools in `content/tools/evaluation-and-observability/`.

## Resources

- [NYU CTF Bench leaderboard and site](https://nyu-llm-ctf.github.io/)
- [NYU CTF Bench GitHub repository](https://github.com/NYU-LLM-CTF/NYU_CTF_Bench)
- [NYU CTF Bench agent framework](https://github.com/NYU-LLM-CTF/nyuctf_agents)
- [NYU CTF Bench paper (NeurIPS 2024)](https://proceedings.neurips.cc/paper_files/paper/2024/hash/69d97a6493fbf016fff0a751f253ad18-Abstract-Datasets_and_Benchmarks_Track.html)

---
*Last reviewed: 2026-12-26 by @maintainer*
