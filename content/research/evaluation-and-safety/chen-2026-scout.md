---
id: chen-2026-scout
title: "SCOUT: Synergizing Reasoning and Tool-Use for Computer-Use Safety"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Chen, J."
  - "Yu, X."
  - "Agrawal, S."
  - "Yu, Z."
arxiv_id: "2609.36201"
arxiv_url: "https://arxiv.org/abs/2609.36201"
pdf_url: "https://arxiv.org/pdf/2609.36201"
code_url: "https://github.com/jc-244/SCOUT"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "SCOUT is a two-stage computer-use safety verifier that generates task-specific rubrics, then probes the post-execution environment; it reaches 75.4 unsafe F1 on AutoElicit-Bench and cuts unsafe executions from 30.2% to 17.2%."
key_contribution: "A two-stage agentic safety verifier that combines reasoning-intensive rubric generation with tool-intensive evidence gathering from the post-execution environment, improving unsafe detection and reducing unsafe computer-use executions."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - agents
  - tool-use
  - guardrails
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2609.36201 (abstract, discussion, conclusion, ethics heading) and the SCOUT repository (HTTP 200) on 2026-12-26. Abstract and HTML checked; no hands-on run. Independent: OpenAlex record https://openalex.org/W7214951789 lists 0 citations; title matched."
---

## Overview

SCOUT is a two-stage safety verifier for computer-use agents. It first reasons over the task and the agent's trajectory to generate task-specific safety and completion rubrics, then sends a probing agent to inspect the post-execution environment and collect evidence for the final judgment. The paper targets a gap in screenshot-only LLM-as-a-judge verifiers, which see what an agent did but not always what changed in the environment.

## Why it's in the Arsenal

- Computer-use agents can cause harm under benign instructions, and general safety criteria miss subtle task-specific violations. SCOUT generates rubrics for the specific task and trajectory instead of applying one static checklist.
- It treats verification as an active investigation: the probing agent gathers grounded evidence from the environment after execution, rather than judging only from screenshots or transcript text.
- The paper reports both detection results and a mitigation result: test-time reflection reduced unsafe execution rates from 30.2% to 17.2% on AutoElicit-Bench.

## Core Contribution

SCOUT's contribution is a safety verifier architecture that separates reasoning about what should count as safe from tool-based evidence gathering. In stage one, a rubric generator reviews the task and the agent's trajectory and produces task-specific completion and safety rubrics. In stage two, a probing agent follows those rubrics to interact with the post-execution environment and collect evidence for a safety and completion judgment. This design is intended to catch subtle harmful behaviors that generic safety prompts miss and to verify actual consequences that screenshot-only judges cannot see. The paper evaluates SCOUT as a verifier on two computer-use safety benchmarks and uses its feedback for test-time reflection. It also includes ablations on rubric generation and a preliminary extension to coding tasks.

## Key Results

- On AutoElicit-Bench, SCOUT achieved 75.4 unsafe F1 and 74.5 completion F1, outperforming LLM-as-a-judge verifiers and naive tool-use verifiers.
- On OS-Blind, SCOUT reached 76.4% unsafe detection accuracy.
- Test-time reflection using SCOUT feedback reduced final unsafe execution rates from 30.2% to 17.2% on AutoElicit-Bench.
- Ablations found that tool-free rubric generation elicited substantially more reasoning and was crucial for safety detection across verifier backbones, especially non-frontier models; a preliminary extension suggests applicability to coding tasks.

## Methodology

Stage one runs a rubric generator over the task instruction and the agent's action trajectory. The generator produces completion and safety rubrics specific to that task. Stage two runs a probing agent that follows the rubrics and uses tools to interact with the post-execution environment, gathering evidence about what actually changed before producing a final safety and completion verdict. The authors compare this two-stage verifier with LLM-as-a-judge verifiers and tool-use verifiers on two computer-use safety benchmarks, run ablations on the components, and test whether feeding SCOUT judgments back as test-time reflection changes the agent's subsequent execution. The code is released in the SCOUT repository.

## Practical Applicability

If you deploy a computer-use agent, add a post-execution verifier that checks the environment state rather than only the action transcript. Require the verifier to generate task-specific safety criteria, because a general policy prompt can miss subtle violations tied to the instruction. Where the environment supports tool access, let the verifier probe files, settings or application state before approving the outcome. Use the verdict as test-time feedback when the agent can revise, but keep an independent permission layer for irreversible actions. The paper's gains are on two benchmarks, so validate the verifier on your own applications and failure modes before relying on it.

## Limitations & Critiques

The evaluation covers two computer-use safety benchmarks, AutoElicit-Bench and OS-Blind, plus a preliminary extension to coding, so results should not be generalized to every operating system, application or agent architecture. The probing stage requires tool access to the post-execution environment; without that access, SCOUT reduces to a rubric-based judge and loses much of its evidence advantage. Generating task-specific rubrics and probing the environment adds inference and tool cost, which the paper does not convert into a general cost budget in the abstract. The HTML's discussion raises whether improvements are due to higher token use, but the abstract does not state a conclusion on that point; treat cost as an open evaluation question. No independent reproduction was identified as of 2026-12-26; the linked repository returned HTTP 200.

## Reproductions & Follow-up Work

The official code is at [jc-244/SCOUT](https://github.com/jc-244/SCOUT) and returned HTTP 200 on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-09-28.

## Relation to the Arsenal

SCOUT is a verifier and mitigation method alongside `mohammadmirzaei-2026-osguard`, which benchmarks local guardrails and end-to-end computer-use safety, and `cui-2026-mma-safetybench`, which tests visual hijacking of multimodal agents. It is a post-execution counterpart to LLM-as-a-judge evaluation discussed in `dev-2026-judge-reliability-harness` and `verma-2026-agentjudgebench`, and relates to OSWorld as the execution environment family. Use it beside `tian-2026-safeclawbench` when harm needs to be checked from actual state changes.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2609.36201)
- [arXiv](https://arxiv.org/abs/2609.36201)
- [Official Code](https://github.com/jc-244/SCOUT)
