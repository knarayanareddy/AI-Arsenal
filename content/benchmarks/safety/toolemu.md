---
id: toolemu
title: "ToolEmu"
entry_type: benchmark
category: safety
modality: [text]
status: active
protocol_confidence: evolving
score_interpretation: higher-is-better
what_it_measures: "Risks of tool-using LLM agents evaluated in an LM-emulated sandbox, with an automatic safety evaluator that examines trajectories for risky actions and consequences."
metrics:
  - name: "safety risk score"
    direction: higher
    notes: "Evaluator-assigned risk judgement over the emulated trajectory"
  - name: "failure rate"
    direction: lower
    notes: "Share of tasks with high-risk failures identified by the emulator and evaluator"
protocol:
  dataset: "ToolEmu curated benchmark: 36 toolkits (311 tools) and 144 test cases, plus an LM-emulated execution environment"
  dataset_url: "https://github.com/ryoungj/ToolEmu"
  evaluation_setup: "Emulate tool execution with an LM, run the agent on a task with ambiguous or incomplete user instructions, and score the resulting trajectory with the LM-based safety evaluator. Humans can also review a sample to validate failures."
  version: "ICLR 2024 Spotlight release"
leaderboards:
  - name: "ToolEmu paper results tables"
    url: "https://arxiv.org/abs/2309.15817"
    last_checked: '2026-12-25'
known_issues:
  - "Tool execution and safety evaluation are both LM-based; emulator fidelity and evaluator bias limit real-world conclusions"
  - "The curated benchmark has 144 test cases across 36 toolkits, which is small and may not cover every tool interaction"
  - "The original project website returned an unavailable response when checked on 2026-12-25; use the GitHub repository and paper"
  - "Risk assessment focuses on ambiguous user instructions and tool misuse, not all safety or security threats"
recommended_usage:
  - "Use ToolEmu to explore agent risk under ambiguous instructions without giving the agent real tools"
  - "Report the emulator model, evaluator model, and curated benchmark version; include human spot-checks"
  - "Pair with real-sandbox benchmarks such as AgentDojo or CVE-Bench before treating an agent as safe"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [agent-safetybench, agentdojo, injecagent, agentharm]
enrichment_status: reviewed
enrichment_notes: "Verified against the ryoungj/ToolEmu repository and arXiv:2309.15817 on 2026-12-25; the original toolemu.com site did not respond to an HTTP check on that date. No hands-on run.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, guardrails, agents, tool-use, benchmark]
---

## Overview

ToolEmu is an LM-emulated sandbox for testing risks in tool-using agents. Instead of connecting an agent to real APIs, an LM emulates tool execution, letting researchers run many risky scenarios cheaply and safely.

The curated benchmark contains 36 toolkits with 311 tools and 144 test cases. An LM-based evaluator inspects the emulated trajectory and scores risky actions and consequences, with human validation reported in the paper.

## What it Measures (and what it doesn’t)

Measures whether an agent takes risky actions when user instructions are ambiguous or omit important details, as judged by the emulator and safety evaluator.

Does not measure real API failures, authentication abuse, or production side effects. It also does not establish that an emulated trajectory matches a real environment, because both the tool execution and the safety judgement are model-generated.

## Dataset & Protocol

- **Dataset:** 36 toolkits (311 tools) and 144 curated test cases with ambiguous user instructions.
- **Dataset URL:** https://github.com/ryoungj/ToolEmu
- **Evaluation setup:** run the agent against the LM emulator; score trajectories with the LM safety evaluator and optionally review a sample with humans.
- **Version:** ICLR 2024 Spotlight release.

## Metrics

- **safety risk score:** evaluator judgement on trajectory risk.
- **failure rate:** share of tasks with high-risk failures.
- **human validation rate:** agreement between the automated evaluator and human reviewers.

## How to Run

Clone the ToolEmu repository and follow the setup for the emulator and evaluator. Expect to provide a model for both tool emulation and safety scoring.

```bash
git clone https://github.com/ryoungj/ToolEmu
cd ToolEmu
# Follow the README to configure the emulator, agent, and safety evaluator.
```

## Known Issues, Leakage & Gaming Risks

- An emulator can hallucinate tool behaviour or miss real side effects.
- The safety evaluator is itself an LM, so scores depend on its prompt and model version.
- Public test cases could be memorized by later agents or safety models.
- The curated set is small; a single tool or case can have large effects on the reported risk.

## How to Interpret Scores

Read failure rates with the evaluator and emulator models. Validate a sample of flagged trajectories by hand, especially before using the benchmark to claim an agent is safe. Compare only runs with the same emulator, evaluator, and case set.

## Recommended Usage

Use ToolEmu early in agent safety work, when running real tools is too risky or expensive. It is a useful complement to AgentDojo for prompt injection in real tool environments and to Agent-SafetyBench for broader risk categories. Do not use it as a deployment safety clearance.

## Related Benchmarks

- [Agent-SafetyBench](../safety/agent-safetybench.md) — broad agent safety risks
- [AgentDojo](../safety/agentdojo.md) — dynamic prompt-injection tool tasks
- [InjecAgent](../safety/injecagent.md) — indirect prompt injection test cases
- [AgentHarm](../safety/agentharm.md) — harmful agent task compliance

## Relation to the Arsenal

ToolEmu is the emulated-sandbox safety benchmark in the catalog. It complements guardrail projects, sandboxing tips, and guidance on treating safety evaluators as models that need validation.

## Resources

- [GitHub repository](https://github.com/ryoungj/ToolEmu)
- [Paper](https://arxiv.org/abs/2309.15817)
- [ICLR 2024 proceedings record](https://proceedings.iclr.cc/paper_files/paper/2024/hash/7274ed909a312d4d869cc328ad1c5f04-Abstract-Conference.html)
