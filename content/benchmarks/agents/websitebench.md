---
id: "websitebench"
title: "WebsiteBench"
entry_type: benchmark
category: agents
modality:
  - vision
  - text
  - code
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Whether AI agents can explore a reference website through a browser without source-code access and build a full-stack offline replica that passes hidden tests for responses, visual fidelity, interactions, and state persistence."
metrics:
  - name: "overall hidden-test pass rate"
    direction: higher
    notes: "Share of hidden test cases a reconstruction passes across all 70 websites; eight evaluated models range from 7.3% to 26.1%."
  - name: "individual page response pass rate"
    direction: higher
    notes: "Hidden tests for page responses and content; Claude Opus 5.5 scored 71.2% in the paper."
  - name: "interactive workflow pass rate"
    direction: higher
    notes: "Hidden tests for multi-step interactions and stateful workflows; Claude Opus 5.5 scored 21.8%."
  - name: "cost per task (USD)"
    direction: lower
    notes: "Leaderboard also reports mean model cost, tokens, and turns per task."
protocol:
  dataset: "WebsiteBench v1: 70 full-stack websites built and reviewed by experts, with 46,916 hidden tests covering page responses, visual fidelity, multi-step interactions, and state persistence across restarts."
  dataset_url: "https://huggingface.co/datasets/TIGER-Lab/WebsiteBench"
  evaluation_setup: "Give the agent up to 16 hours to explore the reference website through a browser, with no access to its source code, and build an offline full-stack replica. Hidden tests check functional responses, visual checkpoints (normalized SSIM of 0.99), multi-step interactions, and state persistence; a task reward is the share of its test cases that pass. Each task has 302 to 2,016 hidden tests."
  version: "WebsiteBench v1 (arXiv:2612.39766, posted 2026-12-23)"
leaderboards:
  - name: "WebsiteBench leaderboard"
    url: "https://website-bench.com/"
    last_checked: "2026-12-28"
known_issues:
  - "The reference sites reproduce third-party websites for evaluation and are licensed for non-commercial research; task definitions carry a canary GUID and should be excluded from training data."
  - "The 16-hour agent budget and model harness affect results: the leaderboard includes cost, tokens, and turns, and a cheap model failure is not a pure capability ranking."
  - "Visual checkpoints use a normalized SSIM threshold of 0.99, which rewards pixel-level similarity and may not capture usability or accessibility differences."
  - "The task definitions and hidden tests are public after release; models trained on them or on similar site code may gain an advantage, so report the evaluation date and harness."
recommended_usage:
  - "Report overall pass rate beside request, interaction, and state-persistence breakdowns; a model can rebuild static pages while failing workflows."
  - "Compare systems under the same agent harness, time budget, network permissions, and Docker/Harbor environment."
  - "Include cost and token use when comparing models; high pass rates can come with very large budgets per task."
  - "Use the oracle reference solution to verify a task before running an agent, and keep hidden-test results per website."
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: []
last_reviewed: "2026-12-28"
enrichment_status: draft
enrichment_notes: "Reviewed 2026-12-28. Official: website-bench.com, GitHub TIGER-AI-Lab/WebsiteBench, HF dataset TIGER-Lab/WebsiteBench, Harbor dataset, arXiv:2612.39766 (posted 2026-12-23; 70 sites, 46,916 tests). README commands and leaderboard fetched. No hands-on run."
tags:
  - agents
  - benchmark
  - evaluation
  - code-gen
  - vision
  - tool-use
---

## Overview

WebsiteBench asks an AI agent to rebuild a full-stack website after exploring the reference site only through a browser. Posted on 2026-12-23, it contains 70 expert-built websites and 46,916 hidden tests covering page responses, visual fidelity, multi-step interactions, and state persistence across restarts. Across eight frontier models, overall test pass rates range from 7.3% to 26.1%, with a large gap between static page responses and interactive workflows.

## What it Measures (and what it doesn’t)

- **Measures:** whether an agent can discover how a website behaves and turn that understanding into a working offline replica that survives hidden functional, visual, and stateful tests.
- **Does not measure:** software architecture quality, maintainability, accessibility, security, or performance under realistic traffic; the score is hidden-test pass rate on reconstructed sites.

## Dataset & Protocol

Each task gives a reference website and a 16-hour budget. The agent may revisit the site during development but cannot access its source code. Hidden tests include 302 to 2,016 cases per task and check page responses, visual checkpoints at a normalized SSIM threshold of 0.99, multi-step interactions, and state persistence through restarts. The benchmark can run through Harbor on the cloud or locally; an oracle agent checks that a task is solvable.

- **Dataset:** WebsiteBench v1: 70 full-stack websites built and reviewed by experts, with 46,916 hidden tests covering page responses, visual fidelity, multi-step interactions, and state persistence across restarts.
- **Dataset URL:** https://huggingface.co/datasets/TIGER-Lab/WebsiteBench
- **Evaluation setup:** Give the agent up to 16 hours to explore the reference website through a browser, with no access to its source code, and build an offline full-stack replica. Hidden tests check functional responses, visual checkpoints (normalized SSIM of 0.99), multi-step interactions, and state persistence; a task reward is the share of its test cases that pass. Each task has 302 to 2,016 hidden tests.
- **Version:** WebsiteBench v1 (arXiv:2612.39766, posted 2026-12-23)

## Metrics

- **overall hidden-test pass rate** — higher is better — Share of hidden test cases a reconstruction passes across all 70 websites; eight evaluated models range from 7.3% to 26.1%.
- **individual page response pass rate** — higher is better — Hidden tests for page responses and content; Claude Opus 5.5 scored 71.2% in the paper.
- **interactive workflow pass rate** — higher is better — Hidden tests for multi-step interactions and stateful workflows; Claude Opus 5.5 scored 21.8%.
- **cost per task (USD)** — lower is better — Leaderboard also reports mean model cost, tokens, and turns per task.

The overall pass rate is the share of hidden tests passed. The request breakdown covers page responses and content, while the interaction breakdown covers multi-step workflows and state. Visual checkpoints require a high SSIM match at each checkpoint. The leaderboard also lists mean cost, tokens, and turns per task, which are secondary operational measures rather than correctness scores.

## How to Run

Install the WebsiteBench package to download tasks, then install Harbor and run an agent on the dataset or a single task. The commands below are the official quickstart for a Codex agent; substitute your agent and model.

```bash
pip install websitebench
websitebench download --task medium
uv tool install harbor==0.25.0
export OPENAI_API_KEY='<key>'
harbor run --dataset websitebench/WebsiteBench@v1 \
  --agent codex --model '<model>' --n-concurrent 1 \
  --allow-environment-host snapshot.debian.org \
  --allow-environment-host raw.githubusercontent.com \
  --allow-environment-host github.com \
  --allow-environment-host nodejs.org \
  --allow-environment-host registry.npmjs.org
```

For one task, replace `--dataset websitebench/WebsiteBench@v1` with `--task websitebench/medium@v1`; to sanity-check a task with the reference solution, use `harbor run --task websitebench/medium@v1 --agent oracle`. Each trial writes its reward to jobs/<job>/<trial>/verifier/reward.txt.

## Known Issues, Leakage & Gaming Risks

- The reference sites reproduce third-party websites for evaluation and are licensed for non-commercial research; task definitions carry a canary GUID and should be excluded from training data.
- The 16-hour agent budget and model harness affect results: the leaderboard includes cost, tokens, and turns, and a cheap model failure is not a pure capability ranking.
- Visual checkpoints use a normalized SSIM threshold of 0.99, which rewards pixel-level similarity and may not capture usability or accessibility differences.
- The task definitions and hidden tests are public after release; models trained on them or on similar site code may gain an advantage, so report the evaluation date and harness.

The gap between page-response and workflow pass rates is the most important signal: a model can reproduce visible pages while failing the stateful behaviour that makes the site work. Exploration is also a bottleneck; the paper reports that agents fail to reproduce most stateful workflows they explore and sometimes stop early despite time remaining. Because the reference sites replicate third-party products and the task definitions include a training canary, contamination and licence boundaries need attention.

## How to Interpret Scores

- A high request score with a low interaction score indicates a static clone, not a working full-stack application.
- Read cost, tokens, and turns together with pass rate; a 16-hour budget and large token spend can make a small score difference expensive.
- Check the per-site breakdown; a few easy sites can lift an aggregate while most reconstructions fail.
- Do not compare a cloud-harness run with a different network policy or timeout against the leaderboard without normalising those settings.

## Recommended Usage

- Report overall pass rate beside request, interaction, and state-persistence breakdowns; a model can rebuild static pages while failing workflows.
- Compare systems under the same agent harness, time budget, network permissions, and Docker/Harbor environment.
- Include cost and token use when comparing models; high pass rates can come with very large budgets per task.
- Use the oracle reference solution to verify a task before running an agent, and keep hidden-test results per website.

Use WebsiteBench to evaluate browser-using coding agents on realistic reverse-engineering and full-stack delivery. It is especially useful for testing whether an agent can turn observations into persistent state, not just generate a screenshot-like page. Run your own tasks with a fresh site and check accessibility and security separately, because those qualities are outside the hidden-test score.

## Related Benchmarks

WebArena and Mind2Web test using an existing website to complete tasks, while WebsiteBench tests rebuilding one from browser exploration. SWE-bench and 3DGameAgentBench evaluate code changes or game generation; WebsiteBench sits at the intersection of browser exploration, full-stack implementation, and visual fidelity.

## Relation to the Arsenal

WebsiteBench belongs in the browser-agent and software-engineering evaluation lane. It connects visual understanding, exploration, and deployment checks in one loop. Use it with the catalog's agent-harness and evaluation guidance, and keep the runtime, token, and cost telemetry attached to every result.

## Resources

- [Project site and leaderboard](https://website-bench.com/)
- [GitHub repository](https://github.com/TIGER-AI-Lab/WebsiteBench)
- [Hugging Face dataset](https://huggingface.co/datasets/TIGER-Lab/WebsiteBench)
- [Harbor Hub dataset](https://hub.harborframework.com/datasets/websitebench/WebsiteBench)
- [Paper (arXiv:2612.39766)](https://arxiv.org/abs/2612.39766)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
