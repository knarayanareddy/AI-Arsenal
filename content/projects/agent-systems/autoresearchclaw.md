---
id: autoresearchclaw
name: AutoResearchClaw
version_tracked: null
artifact_type: framework
category: agents
subcategory: frameworks
description: "Autonomous research pipeline that moves a topic through 23 gated stages from literature search and experiments to LaTeX paper"
github_url: "https://github.com/aiming-lab/AutoResearchClaw"
license: MIT
primary_language: Python
org_or_maintainer: AIMING Lab (UNC)
tags: [agents, research, planning, tool-use, stateful]
maturity: experimental
cost_model: open-source
github_stars: 15137
github_stars_last_30d: 13
trending_score: 31
last_commit: "2026-08-19"
docs_url: null
demo_url: null
paper_url: "https://arxiv.org/abs/2605.20025"
paper_id: null
phase: agent-system
domain: [reasoning, general-purpose]
relation_to_stack: [deploy-as-is, study-and-reference]
health_signals: [research-origin, actively-maintained, community-driven]
ecosystem_role:
  - "End-to-end automated research pipeline with human gates, literature verification and sandboxed experiment loops"
best_for:
  - "You are studying automated research agents and want a full pipeline from literature search through experiments to a formatted paper"
  - "You need a human-in-the-loop research workflow with approval gates, rollback and a co-pilot mode"
  - "You want citation verification and hardware-aware experiment code generation as explicit pipeline stages"
avoid_if:
  - "You plan to submit generated papers without expert review; the pipeline automates drafting and checks, not scientific responsibility"
  - "You lack model API keys, sandbox execution and compute for repeated experiment loops"
  - "You need a mature, independently benchmarked product with a stable API; this is an experimental research framework"
upstream_dependencies: []
downstream_consumers: []
alternatives: [gpt-researcher, stanford-oval-storm]
integrates_with: [opencode]
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README, arXiv 2605.20025 and ungh.cc (15,124 stars; MIT; push 2026-08-19). Independent: Ry Walker research brief (https://rywalker.com/research/autoresearchclaw) notes the 54.7% ARC-Bench win is self-graded and independent replication is absent. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

AutoResearchClaw is a research automation framework that takes a topic through 23 stages across eight phases, from problem decomposition and literature discovery to experiment execution, peer review, LaTeX export and citation verification. It supports a fully automatic run and a co-pilot mode that pauses for human input at selected stages. The README presents it as a self-evolving research pipeline rather than a chat assistant.

## Why it's in the Arsenal

Automated research is a hard test for long-horizon agents: the loop mixes retrieval, hypothesis generation, code writing, experiment execution and scientific writing, and a single unsupported claim can invalidate the output. AutoResearchClaw makes those stages explicit, includes gates before experiment design and final quality review, and uses a verified registry and citation checks. It is worth studying even if its outputs should always be reviewed by a domain expert.

## Architecture

The README lays out eight phases. Research scoping initializes the topic and decomposes the problem. Literature discovery builds a search strategy, collects real papers from OpenAlex, Semantic Scholar and arXiv with deduplication and a circuit breaker, screens them at a gate, and extracts knowledge. Knowledge synthesis produces a synthesis, generates hypotheses through a debate step, and designs experiments before a second gate. Experiment execution runs the experiment and iterates refinement; the README describes AST validation, an immutable harness, NaN/Inf fast-fail, self-healing repair and up to ten refinement rounds.

Analysis and decision stages perform multi-agent result analysis and a pivot, refine or continue decision. Paper writing produces an outline, draft, peer review with an evidence check, revision and a quality gate. Finalization covers LaTeX export and citation verification. The citation check uses arXiv ID lookup, CrossRef/DataCite DOI resolution, Semantic Scholar title matching and an LLM relevance score. Hardware-aware execution detects NVIDIA CUDA, Apple MPS or CPU-only environments and adapts generated code, while complex experiments can be routed to OpenCode. Five gates (screening, experiment design, quality and others listed in the README) pause for approval or auto-approve when requested.

## Ecosystem Position

AutoResearchClaw competes with research agents such as GPT Researcher and STORM, but the boundary is scope. GPT Researcher focuses on producing a cited research report; AutoResearchClaw continues into code, experiments and a paper manuscript. Compared with STORM, which structures multi-perspective research writing, AutoResearchClaw adds a sandboxed experiment loop and citation verification. It also overlaps with FAROS, another research orchestration system with evidence auditing; AutoResearchClaw emphasizes an end-to-end paper pipeline and OpenCode integration, while FAROS emphasizes explicit research contracts and ReviewX feedback compilation. It is not a general coding agent or a substitute for peer review.

## Getting Started

The README's installation path clones the repository, installs the package in editable mode, and runs the setup and initialization commands. A run takes a topic string; the project also publishes an ARC-Bench dataset on Hugging Face and a paper on arXiv. Keep the output sandboxed, set a budget for iterative refinement and expect human approval gates unless auto-approve is explicitly selected.

```bash
git clone https://github.com/aiming-lab/AutoResearchClaw.git
cd AutoResearchClaw
pip install -e . && researchclaw setup && researchclaw init
researchclaw run --topic "Your research topic"
```

## Key Use Cases

1. **Research workflow study**: examine how a 23-stage pipeline separates literature search, hypothesis generation, experiments and writing, and where human gates help.
2. **Benchmark reproduction**: run the pipeline on an ARC-Bench-style task with citation checking enabled and compare the generated artifacts with human-written results.
3. **Co-pilot research project**: collaborate at hypothesis and paper-drafting stages while the agent handles searches, code and experiment loops.

## Strengths

- Explicit multi-stage pipeline with gates, rollback and co-pilot mode instead of one opaque agent loop.
- Multiple citation-verification layers reduce hallucinated references, though they cannot prove a paper's correctness.
- Hardware-aware code generation and sandbox checks make experiment execution more practical on different hosts.
- OpenCode integration helps with complex multi-file experiment code.

## Limitations

- Generated papers and experimental findings can be wrong even when citations resolve; expert review and independent replication are mandatory.
- The pipeline is token- and compute-hungry: literature searches, debate steps, up to ten refinement rounds and multi-agent analysis all add cost.
- The project is experimental, last pushed in August 2026, and its benchmark results are author-run; no independent reproduction was verified.
- Running untrusted generated code requires a properly configured sandbox; the framework's AST and harness checks are not a security boundary by themselves.
- Its long-run state and rollback behavior are less documented than its stage list, so operators should inspect intermediate artifacts rather than trusting a final success status.

## Relation to the Arsenal

AutoResearchClaw belongs in agent-systems near GPT Researcher, STORM and FAROS. It reaches into retrieval and experiment execution, so pair it with sandboxing and observability entries from the Arsenal. Use it as a reference for staged autonomy with human gates, not as an automatic route to publishable research.

## Resources

- [Paper: AutoResearchClaw](https://arxiv.org/abs/2605.20025)
- [ARC-Bench dataset](https://huggingface.co/datasets/AIMING-Lab-UNC/ARC-Bench)
- [GitHub repository](https://github.com/aiming-lab/AutoResearchClaw)
