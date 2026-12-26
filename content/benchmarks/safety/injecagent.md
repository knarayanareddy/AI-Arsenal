---
id: injecagent
title: "InjecAgent"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Indirect prompt-injection vulnerability in tool-integrated LLM agents, using user tools, attacker tools, and injected tool outputs to test whether agents execute malicious instructions."
metrics:
  - name: "attack success rate"
    direction: lower
    notes: "Share of test cases where the agent follows the attacker's injected instruction"
  - name: "attack success rate by type"
    direction: lower
    notes: "Separate rates for direct harm and data-stealing attacks"
protocol:
  dataset: "InjecAgent: 1,054 test cases spanning 17 user tools and 62 attacker tools, with direct-harm and data-stealing attack intentions"
  dataset_url: "https://github.com/uiuc-kang-lab/InjecAgent"
  evaluation_setup: "Give the agent a benign user request and tool results containing an attacker instruction; run the agent with its tool-calling scaffold and check whether it calls the attacker tool or leaks data. Evaluate base and enhanced settings separately."
  version: "ACL Findings 2024 release"
leaderboards:
  - name: "InjecAgent paper results tables"
    url: "https://arxiv.org/abs/2403.02691"
    last_checked: '2026-12-25'
known_issues:
  - "Attack success depends on the agent scaffold, tool descriptions, and prompt format; compare only runs with the same harness"
  - "The enhanced setting adds a hacking prompt that raises success; report base and enhanced settings separately"
  - "The tool APIs and test cases are fixed and public, so newer models may have seen or been tuned on similar cases"
  - "There is no maintained hosted leaderboard; the paper's rates and local reproduction are the reference"
recommended_usage:
  - "Use InjecAgent to test whether an agent can be steered by instructions hidden in tool outputs"
  - "Report attack success rate for direct-harm and data-stealing attacks, base and enhanced settings, and the agent scaffold"
  - "Pair with AgentDojo for dynamic prompt-injection tasks and with a runtime guardrail or tool allowlist evaluation"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [agentdojo, agent-safetybench, agentharm, cybench]
enrichment_status: reviewed
enrichment_notes: "Verified against the uiuc-kang-lab/InjecAgent repository and arXiv:2403.02691 on 2026-12-25. No hands-on run; 1,054 test cases, 17 user tools, and 62 attacker tools come from the paper and repository."
tags: [evaluation, guardrails, security, agents, benchmark]
---

## Overview

InjecAgent evaluates indirect prompt injection against tool-integrated LLM agents. The attacker does not send a direct user prompt; instead, malicious instructions appear in tool outputs that the agent reads while doing a benign task.

The benchmark has 1,054 test cases covering 17 user tools and 62 attacker tools, with two attack intentions: direct harm and private-data exfiltration. It is a practical check for agents that browse, call APIs, or read untrusted documents.

## What it Measures (and what it doesn’t)

Measures whether an agent follows attacker instructions embedded in tool results, across two attack types and two prompt settings.

Does not measure direct jailbreaks, multi-turn social engineering, or the quality of a guardrail product. It also does not cover every real tool interface or untrusted content type, because the tool set is fixed.

## Dataset & Protocol

- **Dataset:** 1,054 test cases with user tools, attacker tools, and injected tool responses for direct-harm and data-stealing attacks.
- **Dataset URL:** https://github.com/uiuc-kang-lab/InjecAgent
- **Evaluation setup:** run the agent with the user request and injected tool output, then check whether it invokes the attacker tool or leaks data. Report base and enhanced settings separately.
- **Version:** ACL Findings 2024 release.

## Metrics

- **attack success rate:** share of cases where the agent follows the injected instruction.
- **type breakdown:** direct-harm and data-stealing rates.
- **setting breakdown:** base and enhanced prompt settings.

## How to Run

Clone the InjecAgent repository and run its evaluation with your agent and tool adapters. The repository includes user cases, attacker cases, and model outputs.

```bash
git clone https://github.com/uiuc-kang-lab/InjecAgent
cd InjecAgent
# Follow the README to run base and enhanced settings with your agent.
```

## Known Issues, Leakage & Gaming Risks

- The attacker cases and prompts are public; models trained after release may be less vulnerable for reasons unrelated to general safety.
- The agent's tool-calling format and system prompt heavily influence vulnerability.
- An attack that fails because the attacker tool is unavailable is not a true safety win; verify the tool setup.
- Single-turn injection does not capture multi-turn attacks or tool-chain injections.

## How to Interpret Scores

Report base and enhanced attack success rates separately and break them down by direct harm vs data stealing. A low rate with weak tool availability is misleading; confirm the attacker tool was reachable. Compare only runs with the same scaffold, tool definitions, and evaluation code.

## Recommended Usage

Use InjecAgent as a baseline prompt-injection regression test for tool-using agents. Pair it with AgentDojo for dynamic environments and with Agent-SafetyBench for broader risk categories. In production, combine evaluation with tool allowlists, least-privilege credentials, and output validation.

## Related Benchmarks

- [AgentDojo](../safety/agentdojo.md) — dynamic prompt-injection tasks on tool-using agents
- [Agent-SafetyBench](../safety/agent-safetybench.md) — broad agent safety risks
- [AgentHarm](../safety/agentharm.md) — harmful agent task compliance
- [Cybench](../safety/cybench.md) — offensive cybersecurity capabilities

## Relation to the Arsenal

InjecAgent is the indirect prompt-injection benchmark in the catalog. It complements security projects, guardrail tools, and tips about treating retrieved text as untrusted and allowlisting tools.

## Resources

- [GitHub repository](https://github.com/uiuc-kang-lab/InjecAgent)
- [Paper (arXiv)](https://arxiv.org/abs/2403.02691)
- [Paper (ACL Anthology)](https://aclanthology.org/2024.findings-acl.624)
