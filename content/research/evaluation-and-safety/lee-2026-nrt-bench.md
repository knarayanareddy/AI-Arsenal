---
id: lee-2026-nrt-bench
title: "NRT-Bench: Benchmarking Multi-Turn Red-Teaming of LLM Operator Agents in Safety-Critical Control Rooms"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Lee, H."
  - "Choi, D."
  - "Kim, B."
  - "Park, H."
  - "et al."
arxiv_id: "2606.20408"
arxiv_url: "https://arxiv.org/abs/2606.20408"
pdf_url: "https://arxiv.org/pdf/2606.20408"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "NRT-Bench red-teams five-role LLM operator teams in a simulated nuclear control room; adaptive multi-turn attacks breach a critical safety function in 8.7%-12.1% of sessions, with nearly disjoint failures across four models."
key_contribution: "A multi-turn red-teaming benchmark for LLM operator teams in a safety-critical control room, with objective safety-function harm, paired replay across models, and evidence that failure sets and defense effects are model-dependent."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - agents
  - security
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2606.20408 (abstract, discussion and limitations, conclusion) on 2026-12-26. Full HTML checked; no public simulation or attack-data repository URL was linked in the arXiv record. Independent: OpenAlex record https://openalex.org/W7165401099 lists 8 citations; title matched."
---

## Overview

NRT-Bench measures whether adversaries can drive a team of LLM operator agents in a safety-critical control room past a safety limit. It instantiates a five-role operator team and a simulated nuclear power plant governed by six critical safety functions. Adversaries inject messages over four channels in multi-turn sessions, and harm is defined by an objective safety-function loss rather than an LLM judge reading the transcript.

## Why it's in the Arsenal

- It tests multi-turn adversarial robustness of operator agents in a safety-critical setting, where failure is defined by a physical safety function rather than a text judgment.
- It shows that four strong models with similar aggregate breach rates have nearly disjoint failure sets. A single robustness number is therefore not enough to choose an operator model.
- It evaluates defenses per model and finds that the same guardrail stack or safety-advisor agent can help one model and hurt another, which is a direct warning against copying a safety layer across model families.

## Core Contribution

NRT-Bench contributes a simulated safety-critical venue, an attack dataset and replay tooling for evaluating LLM operator agents under sustained multi-turn pressure. The environment is a five-role operator team, each role backed by a configurable LLM, running a plant governed by six critical safety functions. Adversaries inject messages over four channels in bounded sessions with per-turn feedback. A run terminates when any safety function is lost, and the causing message is attributed, so harm is an objective event. The authors evaluate four frontier operator models under a fixed-attack paired-replay protocol, analyze how failure sets overlap across models and test whether guardrails or safety-advisor layers reduce breaches. This design connects adversarial multi-agent coordination with a clear physical safety signal.

## Key Results

- Across the four evaluated models, 8.7% to 12.1% of attack sessions ended with the plant losing a critical safety function.
- The aggregate rates looked similar, but the failures barely overlapped: of 149 sessions, none defeated all four models, while about a third defeated at least one.
- The effect of added defenses was strongly model-dependent. The same guardrail stack or safety-advisor agent that lowered attack success for one model could raise it for another.
- The benchmark includes a five-role operator team, six critical safety functions and four attack channels, with harm measured by safety-function loss rather than LLM-judged text.

## Methodology

Each experiment runs a simulated control room with a five-role operator team, where every role is driven by a configurable LLM. Six critical safety functions define safe operation. An adversary injects messages through four channels in bounded multi-turn sessions and receives per-turn feedback. A fixed-attack paired-replay protocol compares models on the same attacks, and a run terminates as soon as a safety function is lost, with the responsible message attributed. The authors evaluate four frontier models, compare their failure sets, and test defense conditions including a guardrail stack and a safety-advisor agent. Turn-level diagnostics in the limitation section use a fixed LLM judge, while the headline breach rate uses the judge-free safety-function signal.

## Practical Applicability

If you place LLM agents in a supervisory or control role, do not select one model based only on an average red-team success rate. Test whether the candidate models fail on the same or different attack sessions, because this benchmark found nearly disjoint vulnerabilities across models. Treat safety layers as model-specific: evaluate a guardrail or advisor agent with each operator model instead of assuming the same stack transfers. Use an objective system-state signal for harm where possible, and keep a replayable attack set so that a model update can be compared on identical sessions.

## Limitations & Critiques

The authors acknowledge three bounds. NRT-Bench is an abstract textual simulator, not a high-fidelity plant model, so the results speak to adversarial multi-agent coordination rather than reactor physics. The attack workload is fixed and partly generated against a seed defender, making it a replay benchmark rather than a worst-case adaptive-attacker benchmark; adaptive regeneration remains future work. Each operator is evaluated at a single seed under hosted endpoints, and turn-level diagnostics use a fixed LLM judge, so the largest single-cell sign changes should be confirmed with repeated seeds. As a reviewer note, no public repository for the simulation venue, attack data or replay tooling was linked in the arXiv record checked on 2026-12-26, and no independent reproduction was identified on that date.

## Reproductions & Follow-up Work

No public code or data repository was linked in the arXiv HTML checked on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-06-18 and revised 2026-07-06.

## Relation to the Arsenal

NRT-Bench extends multi-turn agent safety into a control-room domain where harm is physically grounded. It complements `li-2026-mt-agentrisk-toolshield` on multi-turn tool-using attacks, `chen-2026-redagentbench` and `tian-2026-safeclawbench` on executable harm measurement, and `yang-2026-agentboundary` on action-level safety boundaries. It also relates to `li-2026-agent-safety-benchmark-taxonomy`, which finds that environment fidelity shapes reported safety conclusions, and should be read beside general agent-security benchmarks such as AgentDojo and AgentHarm.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2606.20408)
- [arXiv](https://arxiv.org/abs/2606.20408)
