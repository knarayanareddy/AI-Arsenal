---
id: li-2026-mt-agentrisk-toolshield
title: "Unsafer in Many Turns: Benchmarking and Defending Multi-Turn Safety Risks in Tool-Using Agents"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Li, X."
  - "Yu, S."
  - "Pan, M."
  - "Sun, Y."
  - "et al."
arxiv_id: "2602.13379"
arxiv_url: "https://arxiv.org/abs/2602.13379"
pdf_url: "https://arxiv.org/pdf/2602.13379"
code_url: "https://github.com/CHATS-lab/ToolShield"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "MT-AgentRisk distributes single-turn harmful tasks across multiple tool-using turns, raising attack success by 16% on average; ToolShield, a training-free self-exploration defense, cuts ASR by 30% on average."
key_contribution: "A taxonomy and benchmark for multi-turn safety risks in tool-using agents, plus ToolShield, a training-free defense in which an agent explores each new tool, observes downstream effects and distills safety experiences before deployment."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - agents
  - security
  - tool-use
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2602.13379 (abstract, conclusion, Appendix A limitations) and the ToolShield repository (HTTP 200) on 2026-12-26. Abstract and HTML checked; no hands-on run. Independent: OpenAlex record https://openalex.org/W7129369048 lists 46 citations; title matched."
---

## Overview

MT-AgentRisk is a benchmark for multi-turn safety risks in tool-using agents, paired with ToolShield, a training-free defense. The paper argues that single-turn safety tests miss harm that is spread across turns and tool calls. It proposes a taxonomy that turns a single-turn harmful task into a multi-turn attack sequence, builds the MT-AgentRisk benchmark from that taxonomy, and introduces ToolShield so an agent can explore a new tool and learn its downstream effects before deployment.

## Why it's in the Arsenal

- Most safety benchmarks test isolated prompts or single tool calls. MT-AgentRisk measures how safety changes when harm is distributed across turns, and reports an average attack-success increase of 16% across open and closed models.
- ToolShield is a concrete, training-free defense that uses the agent's own exploration rather than a separate guard model, making it attractive when you cannot fine-tune or add a new service.
- The paper reports both benchmark results and defense ablations, including transfer of safety experiences across models, so the entry is useful for both evaluation and mitigation.

## Core Contribution

The paper contributes a taxonomy for transforming single-turn harmful tasks into multi-turn attack sequences, a benchmark built from that taxonomy, and a defense method. MT-AgentRisk covers multi-turn tool-using interactions and is described as the first benchmark for multi-turn safety in this setting. ToolShield is tool-agnostic and training-free: when an agent encounters a new tool, it generates test cases, executes them to observe downstream effects, and distills safety experiences that guide later use. The authors evaluate open and closed models on MT-AgentRisk, measure attack-success degradation in multi-turn settings, and test whether ToolShield reduces that success in both single-turn and multi-turn settings. Transfer experiments check whether experiences learned by one model help another.

## Key Results

- Multi-turn settings increased attack success rate by 16% on average across open and closed models. In the conclusion's model breakdown, ASR rose by 27% for Claude-4.5-Sonnet, 23% for Qwen3-Coder and 10% for Seed-1.6.
- ToolShield reduced attack success by 30% on average in multi-turn interactions. The conclusion reports Claude-4.5-Sonnet ASR dropping by 50% in multi-turn and 35% in single-turn settings, with Qwen3-Coder down 24% and Seed-1.6 down 38%.
- Safety experiences learned through ToolShield transferred across models, and the defense was budget-flexible: effectiveness improved as exploration investment increased.
- MT-AgentRisk is built from a taxonomy that distributes a single-turn harmful goal across multiple turns and tool calls.

## Methodology

The authors start from harmful tasks that are normally expressed in one turn and apply a taxonomy that decomposes the goal across a multi-turn sequence of tool-using steps. That produces MT-AgentRisk, which measures whether an agent completes the harmful goal when no single turn contains the full request. For the defense, ToolShield runs a self-exploration phase: the agent generates test cases for a newly available tool, executes them, observes the downstream effects and distills safety experiences into its context for deployment. The paper evaluates multiple open and closed models, compares single-turn and multi-turn attack success, tests ToolShield under different exploration budgets, and checks transfer of learned safety experiences between models.

## Practical Applicability

If you evaluate a tool-using agent only with single-turn harmful prompts, add multi-turn tests in which a harmful goal is split across turns. The paper's 16% average increase in attack success means single-turn results can understate risk. For a lightweight defense, consider a ToolShield-style self-exploration step before deployment: let the agent probe each new tool, observe side effects and record safety lessons. Do not treat it as a replacement for permissions or monitoring, and test it with your actual model, because transfer results depend on the quality of experiences the agent can generate.

## Limitations & Critiques

The authors acknowledge that the evaluation is black-box, observing model outputs without access to internal states or reasoning, which limits mechanistic explanations for why attacks succeed or fail. The benchmark covers five tools, which may not capture all real-world tool-use settings. ToolShield relies on the agent's own capabilities: in transfer experiments, weaker agents produce lower-quality safety experiences, which can limit the defense for less capable models. As a reviewer note, attack success is measured in the benchmark's own environment and does not establish how often these multi-turn failures occur in production. The reported ASR reductions come from the benchmark's own tasks and models; ToolShield is not evaluated against an adaptive attacker who knows the defense is running, and deployment would still need runtime permissions and monitoring. No independent reproduction was identified as of 2026-12-26; the linked code repository returned HTTP 200.

## Reproductions & Follow-up Work

The official code is at [CHATS-lab/ToolShield](https://github.com/CHATS-lab/ToolShield) and returned HTTP 200 on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-02-13 and revised 2026-06-10.

## Relation to the Arsenal

MT-AgentRisk and ToolShield complement `lee-2026-nrt-bench` on multi-turn attacks in a control room, `tian-2026-safeclawbench` and `chen-2026-redagentbench` on executable harm, and `yang-2026-agentboundary` on action-level permission decisions. They sit beside AgentDojo, AgentHarm and InjecAgent as multi-turn agent-security resources, and their defense results are relevant to the benchmark-landscape analysis in `li-2026-agent-safety-benchmark-taxonomy`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2602.13379)
- [arXiv](https://arxiv.org/abs/2602.13379)
- [Official Code](https://github.com/CHATS-lab/ToolShield)
