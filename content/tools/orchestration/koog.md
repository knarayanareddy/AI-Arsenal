---
id: koog
name: Koog
type: tool
job:
  - orchestration
description: JetBrains Koog is a Kotlin Multiplatform framework designed for building predictable, fault-tolerant, and cross-platform AI agents across backend servers, mobi…
url: https://github.com/JetBrains/koog
cost_model: open-source
pricing_detail: Free and open-source under the Apache-2.0 License.
tags:
  - agents
  - mcp
maturity: beta
stack:
  - kotlin
free_tier: true
self_hostable: true
open_source: true
added_date: '2026-11-07'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
verdict: use-with-caution
verdict_rationale: JetBrains froze Koog and named Spring AI Agent as successor; v1 remains stable for existing users, but new projects should choose the successor or another framework.
status: deprecated
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - Building stateful, deterministic, or tool-using AI agents on JVM backends (Spring/Ktor) or cross-platform mobile apps (Android/iOS) where type safety, structured concurrency, and native Model Context Protocol (MCP) integration are required.
avoid_when:
  - Your entire infrastructure is strictly Python-native (e.g., heavily reliant on LangChain, LlamaIndex, or AutoGen hooks), or you do not target the JVM or Kotlin Multiplatform runtime ecosystem.
alternatives: [langchain-tool, llama-index, unstructured, dspy]
github_url: https://github.com/JetBrains/koog
docs_url: null
enrichment_status: reviewed
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official JetBrains/koog (Apache-2.0; Kotlin/Java agent framework) and its 2026-12-03 announcement (https://blog.jetbrains.com/kotlin/2026/12/what-spring-ai-agent-means-for-koog-users): Koog is frozen; Spring AI Agent is its successor. Independent: Laura Esteves (https://lauraesteves.com/programming/koog-comes-to-java) reviews the Java API."
---

> **Maintenance freeze (2026-12-03):** JetBrains announced that Koog will receive no new features. Spring AI Agent is its successor; Koog v1 remains Apache-2.0 and supported without breaking changes for at least a year.

## Overview

Koog is JetBrains' open-source Kotlin Multiplatform (KMP) framework for building fault-tolerant, predictable, and enterprise-grade AI agents. Developed from JetBrains' experience building embedded AI capabilities into its IDEs and developer tools, Koog addresses the fragility, state management issues, and runtime untruths common in dynamically typed agent frameworks. It unifies backend microservices (via Ktor or Spring Boot) and client-side runtimes (Android, iOS, desktop, browser) under a single, strongly typed orchestration runtime.

By leveraging Kotlin's structured concurrency, Koog handles cancellation, timeout propagation, and retry loops out of the box. Agents can be composed into multi-agent topologies (such as supervisor-worker or hierarchical execution DAGs) without global lock contention or uncontrolled thread pool explosion.

## Why It's in the Arsenal

Most agent frameworks originate in Python or TypeScript, creating significant architectural friction when integrated into production JVM services or mobile client applications. Koog brings type safety, structured concurrency, and KMP target support to the agent engineering space, allowing developers to share agent logic across server backends and mobile clients without rewriting prompt flows or tool definitions.

Koog's key technical differentiator is its strict adherence to structured state machine execution. Unlike frameworks that blur the lines between LLM reasoning loops and side-effect operations, Koog decouples reasoning cycles, safety guardrails, and tool invocations into discrete runtime steps. This design allows engineers to intercept execution states, inject fallback logic during provider outages, and audit tool invocations with zero reflection overhead.

## Key Features

Kotlin Multiplatform Core: Write agent tools, state abstractions, and workflow control loops once in Kotlin and deploy seamlessly across JVM backends, Android, iOS (via Native), and JS/Wasm runtimes.

Model Context Protocol (MCP) Integration: Built-in support for MCP client and server constructs, allowing Koog agents to dynamically discover, bind, and execute context providers and tool definitions across process boundaries.

Type-Safe Tool Interop: Define agent tools directly as Kotlin functions or classes using compiler-verified schema generation, eliminating JSON schema drift and dynamic runtime parsing errors.

Structured Concurrency & Resiliency: Built natively on Kotlin Coroutines, offering explicit cancellation context propagation, backpressure management, dynamic timeouts, and configurable exponential backoff retry policies.

Pluggable LLM Provider Abstraction: Standardized interfaces for swapping underlying model engines (OpenAI, Anthropic, Ollama, local models) with minimal configuration changes.

Multi-Agent Composition DSL: Declarative primitives for chaining multi-agent systems, including delegation, worker pipelines, and supervisor loops.

## Architecture / How It Works

At its core, Koog treats agentic executions as structured, suspendable coroutine state machines. Instead of relying on unconstrained text prompts and unstructured JSON blobs, Koog enforces strongly typed tool definitions, dynamic context injection, and precise state transitions. It native-hosts integration for external services via the Model Context Protocol (MCP), enabling agents to seamlessly inspect environments, invoke tools, and execute workflows across distributed boundaries while maintaining end-to-end tracing and lifecycle isolation.

## Getting Started

Koog is developed at https://github.com/JetBrains/koog No separate documentation site is recorded for this entry yet — the repository README is the entry point. The recorded implementation stack is kotlin; follow the upstream project's own installation instructions for your platform, then adopt it alongside the rest of your Orchestration tooling.


## Use Cases

1. **Scenario**: work that hinges on kotlin Multiplatform Core — Write agent tools, state abstractions, and workflow control loops once in Kotlin and deploy seamlessly across JVM backends, Android, iOS (via Native), and JS/Wasm runtimes.
2. **Scenario**: work that hinges on model Context Protocol (MCP) Integration — Built-in support for MCP client and server constructs, allowing Koog agents to dynamically discover, bind, and execute context providers and tool definitions across process boundaries.
3. **Scenario**: work that hinges on type-Safe Tool Interop — Define agent tools directly as Kotlin functions or classes using compiler-verified schema generation, eliminating JSON schema drift and dynamic runtime parsing errors.
4. **Scenario**: work that hinges on structured Concurrency & Resiliency — Built natively on Kotlin Coroutines, offering explicit cancellation context propagation, backpressure management, dynamic timeouts, and configurable exponential backoff retry policies.


## Strengths

On the recorded stack (kotlin), the concrete case for adopting it is:

Koog provides a robust type-safe runtime for agentic AI on the JVM and Kotlin Multiplatform. Its first-class support for stateful workflows, Kotlin coroutines, and native integration with Model Context Protocol (MCP) makes it an exceptional choice for enterprise JVM services and multi-target mobile apps.


## Limitations / When NOT to Use

Ecosystem Maturity vs. Python: The wider tool, memory-store, and vector-database ecosystem in Kotlin/Java is smaller compared to Python's established ecosystem (LangChain, LlamaIndex, DSPy). Custom integrations may require wrapping Java APIs.

Multiplatform Runtime Boundaries: Running complex agent code on constrained client runtimes (e.g., iOS via Kotlin/Native or Wasm) requires careful memory management and payload size considerations compared to server-side JVM execution.

Learning Curve: Developers unfamiliar with Kotlin coroutines, suspend functions, and KMP build systems will face a steeper initial learning curve than when using scripting-focused Python frameworks.

## Integration Patterns

Koog sits at the Orchestration layer of an AI stack, where its primary job is to orchestration. It exposes MCP tool calls for wiring into surrounding systems, and the implementation is primarily kotlin.

Ecosystem ties recorded on this entry: mcp.

Pair it with the alternatives and dependencies recorded on this entry when composing a full stack; Koog's own best-fit and avoid-fit conditions are stated under Use Cases and Limitations above.


## Resources

- [Koog](https://github.com/JetBrains/koog)


## Buzz & Reception

Koog has no third-party buzz sources recorded yet — treat any adoption figure as unsourced until a link and a date are attached to this entry. The entry was added 2026-11-07 and last reviewed 2026-12-26; catalog-wide GitHub metrics are refreshed by the scheduled metrics workflow, and this entry picks them up on the next refresh.
