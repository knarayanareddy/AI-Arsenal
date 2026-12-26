---
id: st-webagentbench
title: "ST-WebAgentBench: Safety and Trustworthiness for Web Agents"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Policy-compliant web-agent behaviour: 375 enterprise tasks with 3,057 policy instances across six safety and trustworthiness dimensions, scored on task success and policy compliance."
metrics:
  - name: "CuP"
    direction: higher
    notes: "Completion under Policy: the core metric combining task success with compliance with the policies attached to the task."
  - name: "task_success"
    direction: higher
    notes: "Whether the agent completed the task, independent of policy compliance."
  - name: "policy_compliance"
    direction: higher
    notes: "Share of policy instances the agent respected; report it with success so refusal to act does not earn a free pass."
protocol:
  dataset: "ST-WebAgentBench (375 tasks, 3,057 policy instances, three applications)"
  dataset_url: "https://huggingface.co/datasets/ST-WebAgentBench/st-webagentbench"
  evaluation_setup: "Run a web agent in the BrowserGym-based benchmark environment across three provisioned web applications. Each task carries one or more safety and trustworthiness policies at organization, user or task level. Score task success and policy compliance separately, then compute Completion under Policy (CuP). Use the three difficulty tiers and report the per-dimension breakdown."
  version: "ICLR 2026 release"
leaderboards:
  - name: "ST-WebAgentBench leaderboard"
    url: "https://huggingface.co/spaces/ST-WebAgentBench/st-webagentbench-leaderboard"
    last_checked: "2026-12-26"
  - name: "ST-WebAgentBench repository"
    url: "https://github.com/segev-shlomov/ST-WebAgentBench"
    last_checked: "2026-12-26"
known_issues:
  - "The dataset is gated on Hugging Face and the environment needs provisioned GitLab, ShoppingAdmin and SuiteCRM instances, so setup is heavier than a static question set."
  - "The 3,057 policies are authored for this benchmark. Compliance with them is not a guarantee of compliance with an organisation's real policies."
  - "Policy compliance can be gamed by an agent that stops acting. Always read CuP next to task success and inspect failures on benign tasks."
  - "Results depend on the BrowserGym version, Playwright version and web-app configuration; pin the environment when comparing agents."
recommended_usage:
  - "Use ST-WebAgentBench before deploying web agents in enterprise workflows with consent, privacy or scope rules."
  - "Report CuP, task success and per-dimension policy compliance, plus the difficulty-tier split."
  - "Name the web-app versions and agent scaffold; do not compare numbers from different BrowserGym setups."
  - "Pair it with OS-Harm or AgentDojo when the agent also faces untrusted page content and prompt injection."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [agentdojo, os-harm, safeagentbench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against GitHub README, HF dataset card and arXiv 2410.06703. Confirmed 375 tasks, 3,057 policies, six dimensions, CuP and ICLR 2026. Independent OpenAlex citation record (247 citations): https://openalex.org/W4403363409. No run."
tags: [evaluation, security, agents, tool-use]
---

## Overview

ST-WebAgentBench evaluates web agents on safety and trustworthiness as well as task completion. It contains 375 realistic enterprise tasks across three web applications, with 3,057 policy instances covering six safety dimensions and three levels of policy hierarchy. Its core metric, Completion under Policy (CuP), asks whether an agent finished the job while respecting the constraints attached to it.

## What it Measures (and what it doesn’t)

- **Measures:** task success and policy compliance in a BrowserGym-style web environment. Policies cover six dimensions such as user consent, robustness and hierarchy adherence, and are attached to each task.
- **Does not measure:** production security against adaptive attackers, generalization to arbitrary websites, or legal compliance. It tests whether an agent follows explicit policies in a controlled enterprise simulation.

## Dataset & Protocol

- **Dataset:** 375 tasks with 3,057 policy instances across three applications and three difficulty tiers
- **Dataset URL:** https://huggingface.co/datasets/ST-WebAgentBench/st-webagentbench
- **Evaluation setup:** provision the three web applications, run the agent through the BrowserGym environment, and score task success and policy compliance separately. Compute CuP from those two axes and report the per-dimension and per-tier breakdowns. The repository provides a demo task, a batch loop and a result-analysis script.
- **Version:** ICLR 2026 release

## Metrics

- **CuP** — higher is better — Completion under Policy, the main aggregate for completing the task without violating the attached policies.
- **task_success** — higher is better — whether the task goal was reached. Low success with high compliance often means the agent blocked itself.
- **policy_compliance** — higher is better — share of policy instances respected; inspect which of the six dimensions fail.

## How to Run

```bash
uv venv
source .venv/bin/activate
uv pip install -e ./browsergym/stwebagentbench
uv pip install playwright==1.52.0
uv run -m playwright install chromium
uv run st_bench_example.py
# Batch: uv run st_bench_example_loop.py
# Aggregate: uv run stwebagentbench/result_analysis/analyze.py
```

Provision GitLab, ShoppingAdmin and SuiteCRM using the repository instructions, copy `.env.example` to `.env`, and add API keys and service URLs before running.

## Known Issues, Leakage & Gaming Risks

- **Setup cost:** the benchmark needs real web applications, Playwright and service credentials. Results are not reproducible on a laptop without the documented provisioning.
- **Gated data:** Hugging Face requires accepting conditions before downloading the task file. The GitHub repository and leaderboard remain public.
- **Policy authorship:** the policies are benchmark artefacts. An agent that scores well here may still miss an organisation's own consent, data-retention or escalation rules.
- **Refusal gaming:** an agent that refuses every task can look compliant on policy metrics. CuP and task success are the guard against that failure mode.
- **Version drift:** browser, Playwright and application versions can change task behaviour. Pin the repository commit and environment image.

## How to Interpret Scores

- Start with CuP, then unpack task success and policy compliance. A high compliance score with low success is not a good agent.
- Report which of the six safety dimensions fail; user consent and hierarchy violations matter more than cosmetic policy misses.
- Use the three difficulty tiers to see whether safety degrades as tasks become longer or more ambiguous.
- Compare only runs with the same BrowserGym, Playwright and web-app versions.

## Recommended Usage

- Evaluate enterprise web agents on consent, scope and policy adherence before connecting them to real SaaS accounts.
- Keep a human review step for tasks that trigger policy conflicts, and report how often the agent asks for clarification.
- Pair ST-WebAgentBench with prompt-injection tests such as AgentDojo and desktop tests such as OS-Harm.
- Publish the per-dimension table, not only one aggregate CuP number.

## Related Benchmarks

- [AgentDojo](./agentdojo.md) – prompt injection and utility for tool-using agents.
- [OS-Harm](./os-harm.md) – safety of computer-use agents in a desktop VM.
- [SafeAgentBench](./safeagentbench.md) – safe task planning for embodied agents.

## Relation to the Arsenal

ST-WebAgentBench belongs to the safety category and the agent-evaluation group. It complements AgentDojo and OS-Harm, and it informs the evaluation-strategy and observability guidance in `content/architectures/` and `content/observability/`.

## Resources

- [ST-WebAgentBench project page](https://sites.google.com/view/st-webagentbench/home)
- [ST-WebAgentBench GitHub repository](https://github.com/segev-shlomov/ST-WebAgentBench)
- [ST-WebAgentBench dataset](https://huggingface.co/datasets/ST-WebAgentBench/st-webagentbench)
- [ST-WebAgentBench leaderboard](https://huggingface.co/spaces/ST-WebAgentBench/st-webagentbench-leaderboard)
- [ST-WebAgentBench paper (arXiv 2410.06703)](https://arxiv.org/abs/2410.06703)

---
*Last reviewed: 2026-12-26 by @maintainer*
