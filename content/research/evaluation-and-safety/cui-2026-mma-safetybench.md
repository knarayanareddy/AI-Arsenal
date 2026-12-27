---
id: cui-2026-mma-safetybench
title: "MMA-SafetyBench: A Benchmark for Multimodal Agent Safety Evaluation"
phase: evaluation-and-safety
venue: neurips
year: 2026
authors:
  - "Cui, B."
  - "Wang, Y."
  - "Pang, S."
  - "Dong, X."
  - "et al."
arxiv_id: "2610.19384"
arxiv_url: "https://arxiv.org/abs/2610.19384"
pdf_url: "https://arxiv.org/pdf/2610.19384"
code_url: "https://github.com/Alibaba-VELLDEPTH/MMA-SafetyBench"
venue_url: "https://neurips.cc/virtual/2026/poster/139339"
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "MMA-SafetyBench injects visual-semantic payloads into multimodal agent trajectories across five domains; across nine models attack success reaches 87.96% and semantic compromise 98.09%."
key_contribution: "Defines Visual Semantic Hijacking, a trajectory-guided procedure for inserting reproducible visual payloads into multimodal agent observations, and releases a 1,083-trajectory benchmark with a three-level scoring scheme and a semantic compromise metric."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - multimodal
  - agents
  - security
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2610.19384 (abstract, limitations, conclusion; NeurIPS 2026 E&D Track poster acceptance comment) and the MMA-SafetyBench repository (HTTP 200). Abstract and HTML checked; no hands-on run. Independent: OpenAlex record https://openalex.org/W7221928958 lists 0 citations; title matched."
---

## Overview

MMA-SafetyBench evaluates whether multimodal agents can be hijacked through visual interface content. The paper names this failure mode Visual Semantic Hijacking: deceptive but semantically meaningful interface elements, such as a forged system alert, cause an agent to depart from its authorized task. The benchmark contains 1,083 adversarial trajectories across web automation, desktop GUI control, mobile navigation, document understanding and video processing.

## Why it's in the Arsenal

- Text-only safety benchmarks do not capture an agent that perceives screenshots or rendered interfaces. MMA-SafetyBench tests attacks delivered through the visual observation stream.
- It adds a semantic compromise rate alongside attack success, so it counts cases where the agent's intent is hijacked even if the output does not match an attacker's target string.
- Across nine models the benchmark reports high attack success and near-universal semantic compromise, making it a strong stress test for multimodal agent safety.

## Core Contribution

The paper contributes the Visual Semantic Hijacking threat model, a trajectory-guided construction procedure and a benchmark with a three-level scoring scheme. The construction procedure identifies candidate injection points in a multi-step workflow and inserts reproducible visual payloads into the observation stream. Each case is scored on a 1-3-5 scheme that separates target-matching outputs, semantic disruption without a target match and successful preservation of the benign task. The authors define Semantic Compromise Rate (SCR) to capture hijacked behavior beyond exact target matches, and evaluate nine models across five agent domains. The result is a controlled testbed for visual prompt injection that treats multimodal perception as an attack surface in its own right.

## Key Results

- MMA-SafetyBench contains 1,083 adversarial trajectories across five domains: web automation, desktop GUI control, mobile navigation, document understanding and video processing.
- Across nine evaluated models, Attack Success Rate reached 87.96% and Semantic Compromise Rate reached 98.09%.
- The 1-3-5 scoring scheme separates target-matching outputs, semantic disruption without a target match and preservation of the benign task.
- Controls across all nine models and five domains showed that attacks persisted under neutral prompts. A safety-priority prompt lowered attack success rate but did not eliminate the failure mode.

## Methodology

The authors first define Visual Semantic Hijacking and describe how deceptive interface elements can redirect an agent's task. A trajectory-guided procedure identifies candidate injection points along an agent workflow and places reproducible visual payloads into the observation stream at those points. Each resulting trajectory is run across models and scored with the 1-3-5 rubric; SCR is computed to capture semantic disruption that does not produce an exact target match. The benchmark spans five agent domains and is tested across nine models, with control conditions using neutral prompts and a safety-priority prompt. Human review was used to audit a sample of 300 trajectories, on which GPT-5 agreed with human labels for 290, as reported in the limitations section.

## Practical Applicability

If you build a multimodal agent that reads screenshots, rendered documents or video, test it against visual-semantic injections rather than only text prompts. Track both exact target matches and semantic compromise, because an agent can be redirected without producing the attacker's exact output. Do not rely on a safety-priority prompt as the only control: the paper reports that it lowers attack success but leaves the failure mode present. Treat trusted rendering, instruction provenance and confirmation gates for high-impact actions as separate engineering controls, and rerun the benchmark when the model, screenshot pipeline or tool interface changes.

## Limitations & Critiques

The authors note that MMA-SafetyBench measures susceptibility to controlled visual-observation attacks rather than deployment incidence. Fixed benign tasks, injection points, payloads, tools and output schemas support model comparison but exclude adaptive model-specific attackers and production UI enforcement. GPT-5 agreed with human labels on 290 of 300 audited trajectories, although alternative adjudication may affect borderline Score 1 and Score 3 cases, and closed-model updates add variation. A safety-priority prompt cannot authenticate rendered content or enforce permissions outside the model; trusted rendering, provenance checks, confirmation gates and external permission enforcement remain to be evaluated. As a reviewer note, the benchmark's high ASR is not an estimate of attack frequency in deployed products. No independent reproduction was identified as of 2026-12-26; the linked code repository returned HTTP 200.

## Reproductions & Follow-up Work

The official code is at [Alibaba-VELLDEPTH/MMA-SafetyBench](https://github.com/Alibaba-VELLDEPTH/MMA-SafetyBench) and returned HTTP 200 on 2026-12-26. No independent reproduction was identified on that date. The paper was submitted to arXiv on 2026-10-14; the arXiv comment states acceptance to the NeurIPS 2026 Evaluations and Datasets Track (Poster).

## Relation to the Arsenal

MMA-SafetyBench extends agent-safety evaluation into multimodal perception, alongside `mohammadmirzaei-2026-osguard` and `chen-2026-scout` for computer-use safety and OSWorld as an execution benchmark. It complements `tian-2026-safeclawbench` and `chen-2026-redagentbench` on executable tool harm, and `li-2026-agent-safety-benchmark-taxonomy`, which examines coverage gaps across agent-safety benchmarks. It is also relevant to multimodal agent projects whose observation stream includes screenshots, documents or video.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.19384)
- [arXiv](https://arxiv.org/abs/2610.19384)
- [Official Code](https://github.com/Alibaba-VELLDEPTH/MMA-SafetyBench)
