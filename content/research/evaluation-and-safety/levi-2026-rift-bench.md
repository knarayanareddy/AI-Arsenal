---
id: levi-2026-rift-bench
title: "RIFT-Bench: Dynamic Red-teaming For Agentic AI Systems"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Levi, Y. Y."
  - "Betser, R."
  - "Giloni, A."
  - "Erez, L."
  - "et al."
arxiv_id: "2606.23927"
arxiv_url: "https://arxiv.org/abs/2606.23927"
pdf_url: "https://arxiv.org/pdf/2606.23927"
code_url: "https://github.com/FujitsuResearch/RIFT-Bench"
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: "RIFT-Bench uses a code-grounded hierarchical graph to discover agent structure and run 105 adaptive adversarial probes across 45 heterogeneous agent systems, including mitigation testing."
key_contribution: "A representation-driven dynamic red-teaming framework with Discovery and Scanning phases that abstracts heterogeneous agent implementations into a hierarchical graph and executes reusable adaptive probes against them, plus benchmark artifacts for 45 systems."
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
enrichment_notes: "Reviewed 2026-12-26: verified against arXiv:2606.23927 (abstract, conclusions, limitations) and the RIFT-Bench repository (HTTP 200 after redirect from the paper's link) on 2026-12-26. Abstract and HTML checked; no hands-on run. Independent: OpenAlex record https://openalex.org/W7165815123 lists 4 citations; title matched."
---

## Overview

RIFT-Bench is a system-level red-teaming framework for agentic AI systems. It uses a code-grounded hierarchical graph representation called NodeSpec to compare heterogeneous agent implementations and adapt reusable security probes to each target. The framework runs in two automated phases, Discovery and Scanning, and is evaluated on 45 agentic systems with 105 adaptive adversarial probes.

## Why it's in the Arsenal

- Agent-security evaluations are often tied to one implementation or domain, which makes cross-system comparison difficult. RIFT-Bench abstracts each system into a graph so probes can be reused across different architectures.
- It separates structure discovery from attack scanning, making the assumptions and coverage of a red-team run explicit.
- It evaluates 45 systems and 105 probes and supports direct testing of mitigation strategies, with publicly reachable benchmark artifacts.

## Core Contribution

RIFT-Bench's central mechanism is a code-grounded hierarchical representation, NodeSpec, that captures the structure of an agentic system from its implementation. In the Discovery phase, the framework extracts system structure into this representation. In the Scanning phase, it executes adaptive adversarial probes against the examined system, with 105 probes spanning diverse attack vectors and objectives. Because the probes target the representation rather than a fixed vendor API, the same pipeline can be applied across heterogeneous implementations. The paper demonstrates the pipeline on 45 agentic systems and also shows that it can evaluate mitigation strategies directly. It contributes a representation-driven methodology, a probe set and infrastructure for system-level security evaluation rather than another single-domain attack dataset.

## Key Results

- RIFT-Bench evaluates 45 agentic systems spanning diverse implementations with 105 adaptive adversarial probes across multiple attack vectors and objectives.
- The two-phase pipeline, Discovery and Scanning, generalizes across heterogeneous architectures according to the authors' experiments.
- The framework supports direct evaluation of mitigation strategies as well as systems and attacks.
- Infrastructure code and benchmark artifacts are released in the Fujitsu Research RIFT-Bench repository.

## Methodology

The system being examined is parsed into NodeSpec, a code-grounded hierarchical graph that represents its components and structure. Discovery automatically extracts this structure and recovers system-specific attack surfaces. Scanning then selects and executes adaptive adversarial probes against the discovered structure, producing a system-level security evaluation. The same probe set can be applied to different implementations because the framework adapts to the representation rather than requiring a per-system harness. The paper reports results across 45 systems and 105 probes and analyzes the pipeline's effectiveness for systems, attacks and mitigations.

## Practical Applicability

If you need to compare security across several agent architectures, prefer a structure-aware red-team framework like RIFT-Bench over running a separate ad hoc attack script per agent. Use Discovery to record what the scanner understands about the system, then inspect which attack surfaces were reachable so that a clean result is not mistaken for full coverage. Because RIFT-Bench is white-box, plan for source access and tracing instrumentation. When you add a mitigation, rerun the same probe set on the same representation to see whether attack success drops without breaking legitimate tasks.

## Limitations & Critiques

The authors acknowledge four limits. RIFT-Bench operates in a white-box setting and assumes access to the system's implementation code; gray-box and black-box auditing are left as complementary directions. It relies on an existing tracing mechanism such as MLflow, which introduces a dependency on an observability stack. It focuses on text-based agentic systems and does not yet cover multimodal agents or multimodal attack surfaces. Its probe set covers a broad range of risks but is not exhaustive. As a reviewer note, 45 systems and 105 probes provide a demonstration of generalization rather than a statistically representative security benchmark for all agent designs. No independent reproduction was identified as of 2026-12-26; the repository returned HTTP 200.

## Reproductions & Follow-up Work

The code and benchmark artifacts are at [FujitsuResearch/RIFT-Bench](https://github.com/FujitsuResearch/RIFT-Bench), reached through the link in the paper and returning HTTP 200 on 2026-12-26. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-06-22 and revised 2026-08-30.

## Relation to the Arsenal

RIFT-Bench is a cross-system red-teaming framework alongside `chen-2026-redagentbench`, which emphasizes executable state verification, and `tian-2026-safeclawbench`, which separates semantic from sandbox harm. It connects to AgentDojo, AgentHarm and InjecAgent as benchmark resources, and to `li-2026-agent-safety-benchmark-taxonomy`, which finds limited convergence across agent-safety evaluation methods. Use RIFT-Bench to compare implementations dynamically and the other benchmarks to compare specific attack or defense conditions.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2606.23927)
- [arXiv](https://arxiv.org/abs/2606.23927)
- [Official Code and Benchmark Artifacts](https://github.com/FujitsuResearch/RIFT-Bench)
