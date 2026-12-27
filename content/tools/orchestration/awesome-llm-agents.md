---
id: awesome-llm-agents
name: awesome-llm-agents
type: tool
job:
  - prototyping
description: A curated reference directory of Autonomous LLM Agent frameworks, multi-agent systems, memory architectures, and tooling
url: https://github.com/kaushikb11/awesome-llm-agents
cost_model: open-source
pricing_detail: Free and open-source under the Creative Commons Zero v1.0 Universal license.
tags:
  - agents
  - llm
  - langchain
maturity: beta
stack:
  - python
free_tier: true
self_hostable: false
open_source: true
added_date: '2026-11-22'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
verdict: solid-choice
verdict_rationale: Serves as a consolidated map of the rapid-evolving LLM agent domain, indexing execution frameworks, memory components, and foundational research papers.
status: active
phase: orchestration
audience:
  - prototype
  - production
  - research
best_when:
  - Surveying the competitive landscape of agent execution engines (e.g., AutoGen, CrewAI, LangGraph) or looking for canonical literature on agentic memory and tool use.
avoid_when:
  - You need run-time execution engines, code SDKs, or standardized APIs; this repository is an indexed metadata reference, not an execution library.
github_url: https://github.com/kaushikb11/awesome-llm-agents
docs_url: null
enrichment_status: reviewed
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub list README/contributing. Independent: Noureddine Ramdi overview (https://ramdi.fr/github-stars/mapping-the-llm-agent-landscape-with-the-awesome-llm-agents-curated-catalog) confirms categorized framework tables, weekly metrics, CC0 license; it is an index, not a runnable framework."
---

## Overview

Architecturally, the resource categorizes projects by their underlying execution models—ranging from ReAct and Plan-and-Solve primitives to graph-based deterministic execution trees like LangGraph and task-decomposition engines like AutoGen or CrewAI. By organizing projects alongside foundational papers on self-reflection (such as Self-RAG) and dynamic memory mechanisms, the repository functions as a taxonomy map for engineers designing agentic control flows.

The repository serves as an architectural index rather than code software. It reduces discovery latency for system architects tasked with building agentic execution layers, providing direct pointers to production-grade orchestration SDKs, memory-vector backends, and benchmarking environments.

## Why It's in the Arsenal

Provides a focused, noise-filtered taxonomy specifically targeted at agentic systems rather than generic LLM pipelines or simple prompt templates.

Cross-references software frameworks (e.g., AutoGen, CrewAI, BabyAGI) directly with the academic papers (e.g., Voyager, Generative Agents, Toolformer) that define their operational mechanics.

Acts as a key reference during system architecture reviews when evaluating whether to build custom agent state machines or adopt existing orchestration engines.

## Key Features

Framework Taxonomy: Categorizes agent runtime environments by control topology, separating single-agent execution loops from collaborative multi-agent patterns.

Research Indexing: Groups foundational papers on autonomous planning, tool invocation protocols, and self-correction strategies like Self-RAG.

Tooling and Infrastructure Mapping: Details supporting components such as long-term memory stores, vector index integrators, and environment sandbox environments.

Evaluation Framework Mapping: Tracks benchmarks specifically designed for multi-step reasoning, agentic planning durability, and tool invocation accuracy.

Community-Driven Maintenance: Receives regular updates from practitioners tracking changes in LLM orchestration ecosystems.

## Architecture / How It Works

The kaushikb11/awesome-llm-agents repository acts as a specialized technical registry for autonomous agent infrastructure, frameworks, and foundational academic literature. As large language models transitioned from single-turn zero-shot inference to complex, stateful loops utilizing tools, memory reflection, and multi-agent coordination, keeping track of emerging topologies became an operational necessity. This collection indexes projects based on functional agent archetypes including single-agent loops, multi-agent orchestrators, domain-specific coding agents, and evaluation taxonomies.

## Getting Started

awesome-llm-agents is developed at https://github.com/kaushikb11/awesome-llm-agents No separate documentation site is recorded for this entry yet — the repository README is the entry point. The recorded implementation stack is python; follow the upstream project's own installation instructions for your platform, then adopt it alongside the rest of your Orchestration tooling.


## Use Cases

1. **Scenario**: work that hinges on framework Taxonomy — Categorizes agent runtime environments by control topology, separating single-agent execution loops from collaborative multi-agent patterns.
2. **Scenario**: work that hinges on research Indexing — Groups foundational papers on autonomous planning, tool invocation protocols, and self-correction strategies like Self-RAG.
3. **Scenario**: work that hinges on tooling and Infrastructure Mapping — Details supporting components such as long-term memory stores, vector index integrators, and environment sandbox environments.
4. **Scenario**: work that hinges on evaluation Framework Mapping — Tracks benchmarks specifically designed for multi-step reasoning, agentic planning durability, and tool invocation accuracy.


## Strengths

On the recorded stack (python), the concrete case for adopting it is:

Serves as a consolidated map of the rapid-evolving LLM agent domain, indexing execution frameworks, memory components, and foundational research papers.


## Limitations / When NOT to Use

Static Reference Constraints: As an awesome-list repository, it contains no executable code, unit tests, or CI validation pipelines for the projects it references.

Variable Granularity: Sub-categories rely on community pull requests, which can lead to uneven coverage between mainstream Python frameworks and niche experimental libraries.

Maintenance Overhead: The high velocity of the LLM ecosystem means linked repositories may occasionally become abandoned or introduce breaking API changes without immediate updates in the reference index.

## Integration Patterns

awesome-llm-agents sits at the Orchestration layer of an AI stack, where its primary job is to prototyping. It exposes its native API/SDK surface for wiring into surrounding systems, and the implementation is primarily python.

Ecosystem ties recorded on this entry: langchain.

Pair it with the alternatives and dependencies recorded on this entry when composing a full stack; awesome-llm-agents's own best-fit and avoid-fit conditions are stated under Use Cases and Limitations above.


## Resources

- [awesome-llm-agents](https://github.com/kaushikb11/awesome-llm-agents)
- [Noureddine Ramdi overview](https://ramdi.fr/github-stars/mapping-the-llm-agent-landscape-with-the-awesome-llm-agents-curated-catalog)


## Buzz & Reception

Noureddine Ramdi's 2026 overview describes the repository as a categorized index of open-source LLM agent frameworks rather than a runnable framework, and confirms the weekly metrics and CC0 licence ([Noureddine Ramdi](https://ramdi.fr/github-stars/mapping-the-llm-agent-landscape-with-the-awesome-llm-agents-curated-catalog)).
