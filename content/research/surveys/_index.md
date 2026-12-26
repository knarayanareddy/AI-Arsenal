---
title: "Surveys Research"
section: "research/surveys"
auto_generated: false
---

# Surveys Research

## What belongs here

Comprehensive literature surveys of a subfield, included only when the survey itself functions as a primary engineering reference — engineers use it as a navigational map of a subfield's landscape and tradeoffs, not merely as a reading list or academic review.

## What does NOT belong here

A survey that is comprehensive but mainly useful for academic literature-review purposes, rather than for making an actual engineering decision, does not meet the inclusion bar — "it is a comprehensive review" is not sufficient justification; "engineers use this to decide between approaches" is. Most technique-specific papers belong in one of the other 7 phase folders instead, even if they contain a substantial related-work section.

## Engineering frame

When I need a map of an entire subfield's landscape — not a single technique, but the tradeoffs across many competing approaches — is there a survey an engineer would actually reach for instead of reading a dozen individual papers?

## Reading order guidance

- This folder is currently empty. No existing catalog entry is a literature survey; the 25 entries migrated during the research-vertical reorganisation are all individual technique or model papers (see `.migration/research-audit-report.md`).
- Future additions must pass the inclusion bar above — a maintainer should be able to name the specific engineering decision the survey helps make before adding it here.

## Papers in this phase

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Surveys in This Phase

### Recently Added

- [Memory for Autonomous LLM Agents: Mechanisms, Evaluation, and Emerging Frontiers](./du-2026-agent-memory-survey.md)
- [Anatomy of Agentic Memory: Taxonomy and Empirical Analysis of Evaluation and System Limitations](./jiang-2026-agentic-memory-anatomy.md)
- [Code as Agent Harness](./ning-2026-code-as-agent-harness.md)
- [Beyond Individual Intelligence: Surveying Collaboration, Failure Attribution, and Self-Evolution in LLM-based Multi-Agent Systems](./qi-2026-multi-agent-survey.md)
- [A Survey of Agentic Reasoning for Large Language Models: Towards Recursively Self-Improving and Collective Agents](./wei-2026-agentic-reasoning-survey.md)
- [Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond](./li-2026-generative-renderers.md)
- [Spatial Intelligence: Foundations, Architectures, Methodologies, Applications and Challenges](./wu-2026-spatial-intelligence.md)
- [Survey on Evaluation of LLM-based Agents](./yehudai-2026-agent-evaluation-survey.md)
- [Retrieval-Augmented Generation for Large Language Models: A Survey](./gao-2023-rag-survey.md)
- [A Survey on Hallucination in Large Language Models: Principles, Taxonomy, Challenges, and Open Questions](./huang-2023-hallucination-survey.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Memory for Autonomous LLM Agents: Mechanisms, Evaluation, and Emerging Frontiers](./du-2026-agent-memory-survey.md) — This survey formalizes agent memory as a write-manage-read loop and reviews five mechanism families, the shift to multi-session agentic memory tests, and engineering concerns such as write-path filtering, contradiction handling, latency, and privacy.
- [Retrieval-Augmented Generation for Large Language Models: A Survey](./gao-2023-rag-survey.md) — The standard map of the RAG landscape: organizes the field into Naive, Advanced, and Modular RAG paradigms and systematizes retrieval, generation, and augmentation techniques — the orientation document for anyone building retrieval systems
- [A Survey on Hallucination in Large Language Models: Principles, Taxonomy, Challenges, and Open Questions](./huang-2023-hallucination-survey.md) — The reference taxonomy for hallucination: splits it into factuality vs faithfulness, traces causes through data, training, and inference, and catalogs detection benchmarks and mitigation strategies — the structured map behind grounding and guardrail engineering
- [Anatomy of Agentic Memory: Taxonomy and Empirical Analysis of Evaluation and System Limitations](./jiang-2026-agentic-memory-anatomy.md) — This survey critiques agentic memory evaluation and systems, linking four memory structures to benchmark saturation, judge sensitivity, backbone-dependent accuracy, and latency/throughput overhead.
- [Video Models as Generative Renderers: Foundations, Interfaces, Systems, and Beyond](./li-2026-generative-renderers.md) — Surveys video models as generative renderers that fill in visual detail around external specifications; synthesises over 340 works and compares 72 systems across a four-tier ladder from text prompts to externally constructed structure and streaming state.
- [Code as Agent Harness](./ning-2026-code-as-agent-harness.md) — This survey frames code as the operational substrate of agent harnesses, organizing the field by harness interface, planning/memory/tool mechanisms, and multi-agent scaling, and names verification and regression-free improvement as open problems.
- [Beyond Individual Intelligence: Surveying Collaboration, Failure Attribution, and Self-Evolution in LLM-based Multi-Agent Systems](./qi-2026-multi-agent-survey.md) — This survey links multi-agent collaboration, failure attribution, and self-evolution as four causal stages—Lay, Integrate, Find faults, Evolve—and argues that tighter coordination also propagates errors across agents and rounds.
- [A Survey on Large Language Model based Autonomous Agents](./wang-2023-agents-survey.md) — The reference taxonomy for LLM agents: a unified four-module framework — profile, memory, planning, action — that organizes agent construction, applications, and evaluation; the profiling/memory/planning/action vocabulary most agent frameworks now use
- [A Survey of Agentic Reasoning for Large Language Models: Towards Recursively Self-Improving and Collective Agents](./wei-2026-agentic-reasoning-survey.md) — This survey maps agentic reasoning across foundational single-agent capabilities, self-evolving agents, and collective multi-agent systems, separating in-context orchestration from post-training methods.
- [Spatial Intelligence: Foundations, Architectures, Methodologies, Applications and Challenges](./wu-2026-spatial-intelligence.md) — A 662-page handbook on spatial intelligence for agents: spatially aware representations across 2D, 3D, 4D, language and audio, the perception-reasoning-generation pipeline, applications and open deployment gaps.
- [Survey on Evaluation of LLM-based Agents](./yehudai-2026-agent-evaluation-survey.md) — A comprehensive survey of LLM agent evaluation across core capabilities, application benchmarks, generalist agents, benchmark dimensions and developer frameworks; it tracks the shift to more realistic evaluations and flags cost-efficiency, safety and robustness gaps.
