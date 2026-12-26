---
id: any-llm
name: any-llm
type: tool
job:
  - orchestration
description: Communicate with an LLM provider using a single interface
url: https://github.com/mozilla-ai/any-llm
cost_model: open-source
pricing_detail: Free and open-source under Apache-2.0. Users pay underlying API provider costs or hosting fees for local models.
tags:
  - llm
  - inference
  - openai
  - anthropic
maturity: alpha
stack:
  - python
free_tier: true
self_hostable: true
open_source: true
added_date: '2026-11-21'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
verdict: solid-choice
verdict_rationale: any-llm provides a clean, minimal abstraction layer designed to unblock local vs. cloud provider switching without forcing developers to adopt heavyweight framework dependencies like LangChain or…
status: active
phase: orchestration
audience:
  - prototype
best_when:
  - You need a lightweight Python client to dynamically switch between proprietary cloud LLM APIs (OpenAI, Anthropic) and local/self-hosted inference backends (vLLM, Ollama) using a single standardized request/response schema.
avoid_when:
  - You require complex multi-agent orchestration frameworks, advanced graph-based workflows, integrated vector search pipelines, or heavy client-side middleware abstractions.
alternatives: [langchain-tool]
github_url: https://github.com/mozilla-ai/any-llm
docs_url: null
enrichment_status: reviewed
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official: mozilla-ai/any-llm repo and docs. Independent: heise online (https://www.heise.de/en/news/One-API-for-all-Mozilla-ends-LLM-chaos-11069204.html) confirms stable Python unified provider API, async clients, and optional gateway. Thin SDK with no proxy."
---

## Overview

any-llm is an open-source Python library developed by Mozilla AI that unifies interaction with diverse Large Language Model (LLM) backends under a standard interface. Modern AI architectures frequently need to execute inference across disparate providers—such as OpenAI, Anthropic, or locally managed instances running vLLM or Ollama. Transitioning between these providers typically introduces friction due to mismatched request payloads, authentication mechanics, streaming response formats, and error structures.

## Why It's in the Arsenal

Unlike massive orchestration frameworks (e.g., LangChain) that bring along heavy dependency graphs, complex abstractions, and opinionated agent patterns, any-llm limits its scope strictly to client-side API normalization. This laser focus minimizes runtime overhead, keeps dependency trees lightweight, and reduces supply-chain attack surfaces in production environments.

The library is designed for seamless switching between remote managed APIs and local or self-hosted inference servers. This facilitates local-first development and testing without network latency or API costs, alongside rapid production deployment to high-concurrency cloud endpoints or self-hosted GPU clusters using identical invocation semantics.

## Key Features

Unified Request and Response Types: Standardizes basic completion parameters, system instructions, and generation configurations across supported vendor SDKs and REST APIs.

Streaming Generation Support: Exposes clean async and sync generators for streaming token deltas uniformly across backends.

Provider-Agnostic Model Target Identifiers: Model selection uses structured strings or configurations, allowing backend target changes via environment variables or configuration files.

Extensible Plugin System: Designed to allow developers to implement custom provider adapters for internal or proprietary inference gateways.

Minimal External Dependencies: Relies primarily on standard Python async primitives and slim HTTP execution layers, avoiding heavy machine learning frameworks.

## Architecture / How It Works

To resolve this fragmentation, any-llm implements an abstraction layer that normalizes input parameters (such as prompt formatting, temperature, and token limits) and standardizes completion outputs across supported backends. By insulating application logic from provider-specific SDK implementation details, developers can swap backends or implement automated model failover without refactoring core code paths.

## Getting Started

any-llm is developed at https://github.com/mozilla-ai/any-llm. No separate documentation site is recorded for this entry yet — the repository README is the entry point. The recorded implementation stack is python; follow the upstream project's own installation instructions for your platform, then adopt it alongside the rest of your Orchestration tooling.


## Use Cases

1. **Scenario**: work that hinges on unified Request and Response Types — Standardizes basic completion parameters, system instructions, and generation configurations across supported vendor SDKs and REST APIs.
2. **Scenario**: work that hinges on streaming Generation Support — Exposes clean async and sync generators for streaming token deltas uniformly across backends.
3. **Scenario**: work that hinges on provider-Agnostic Model Target Identifiers — Model selection uses structured strings or configurations, allowing backend target changes via environment variables or configuration files.
4. **Scenario**: work that hinges on extensible Plugin System — Designed to allow developers to implement custom provider adapters for internal or proprietary inference gateways.


## Strengths

On the recorded stack (python), the concrete case for adopting it is:

any-llm provides a clean, minimal abstraction layer designed to unblock local vs. cloud provider switching without forcing developers to adopt heavyweight framework dependencies like LangChain or LlamaIndex. While still early in its lifecycle, its focused design makes it highly attractive for lightweight Python services.


## Limitations / When NOT to Use

Early API Maturity: As an evolving library, client interfaces and provider-specific parameter mapping logic may undergo breaking changes between release versions.

Lowest-Common-Denominator Constraints: Normalizing requests across vendors means vendor-specific extensions (e.g., proprietary reasoning controls, unique tool-calling formats, or custom fine-tuning parameters) may require raw bypass hooks rather than unified methods.

Maintenance Overhead: Keeping pace with rapid updates across downstream provider APIs (OpenAI, Anthropic, Google, local runners) requires active maintenance to prevent adapter breakage.

## Integration Patterns

any-llm sits at the Orchestration layer of an AI stack, where its primary job is to orchestration. It exposes its native API/SDK surface for wiring into surrounding systems, and the implementation is primarily python.

Ecosystem ties recorded on this entry: openai, anthropic.

Pair it with the alternatives and dependencies recorded on this entry when composing a full stack; any-llm's own best-fit and avoid-fit conditions are stated under Use Cases and Limitations above.


## Resources

- [any-llm](https://github.com/mozilla-ai/any-llm)


## Buzz & Reception

any-llm has no third-party buzz sources recorded yet — treat any adoption figure as unsourced until a link and a date are attached to this entry. The entry was added 2026-11-21 and last reviewed 2026-11-21; catalog-wide GitHub metrics are refreshed by the scheduled metrics workflow, and this entry picks them up on the next refresh.
