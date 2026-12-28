---
id: embabel-agent
name: Embabel Agent Framework
version_tracked: null
artifact_type: framework
category: agents
subcategory: agent-frameworks
description: "JVM agent framework combining typed domain models with dynamic goal-driven planning and Spring-based execution"
github_url: "https://github.com/embabel/embabel-agent"
license: Apache-2.0
primary_language: Other
org_or_maintainer: Embabel
tags: [agents, planning, orchestration, tool-use, structured-output]
maturity: beta
cost_model: open-source
github_stars: 4594
github_stars_last_30d: 0
trending_score: 30
last_commit: "2026-12-28"
docs_url: "https://docs.embabel.com/embabel-agent/guide/1.5.0-SNAPSHOT/"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [language, reasoning, general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, org-backed]
ecosystem_role:
  - "JVM/Spring agent framework that plans over strongly typed domain actions and goals instead of fixed state-machine graphs"
best_for:
  - "Your team runs Java or Kotlin services on Spring Boot and wants agent planning to reuse existing typed domain objects and business services."
  - "You need dynamic plans assembled from reusable actions and goals rather than a fixed state machine or a Python-only agent SDK."
avoid_if:
  - "You are starting a greenfield Python service; the JVM and Spring stack add integration work with no benefit for that runtime."
  - "You need a tiny agent loop library with minimal dependencies; Embabel assumes Spring conventions, a domain model and a Maven or Gradle project."
upstream_dependencies: []
downstream_consumers: []
alternatives: [spring-ai, semantic-kernel, langchain4j]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README/docs (4,594 stars, pushed 2026-12-26, Apache-2.0, Kotlin/Java). Independent: InfoQ (https://www.infoq.com/news/2026/08/embabel-1) confirms GOAP planner, typed domain actions, Spring base and 1.0 GA. No Maven build or agent run tested."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Embabel is an agent framework for the JVM, built on Spring and usable from Java or Kotlin. Its model centres on typed domain objects, actions, goals and conditions. Rather than asking the developer to draw a fixed state machine, Embabel generates a plan from the available actions and replans after each step. The project targets teams that want to put agent workflows beside existing enterprise services and reuse their domain model.

## Why it's in the Arsenal

Java and Kotlin shops have years of business logic in typed Spring services, but most agent SDKs live in Python. Embabel is worth tracking because it treats the domain model as an input to planning rather than something the agent only reaches through JSON tools. That architectural bet makes it a useful comparison for enterprise teams deciding between a Python sidecar and an agent layer that stays inside the JVM.

## Architecture

Developers define actions (steps the agent can take), goals (what it must achieve), conditions that determine when an action or goal applies, and domain objects that carry state and behaviour. Conditions are reassessed after every action, and plans are formulated by a non-LLM planning algorithm and revised after each step, in an observe-orient-decide-act loop. Application code often needs only data flow, because pre- and post-conditions can be inferred from inputs and outputs. The framework is strongly typed, builds on Spring and Spring AI, allows different LLMs to be assigned to different actions, and can expose an application as an MCP server. README presents Spring AI as the lower-level integration layer and Embabel as the higher-level orchestration layer.

## Ecosystem Position

Embabel overlaps with Spring AI and LangChain4j in the Java LLM stack, but those libraries mainly provide model clients, prompt templates and tool calling, while Embabel adds planning and goal-directed execution. It competes with LangGraph and Python frameworks for agent orchestration, and with Semantic Kernel where a Microsoft stack is already in use. Its boundary is useful: Spring AI handles model integration, and Embabel coordinates typed actions over that integration rather than replacing it. A developer can also combine Embabel with MCP servers for tools outside the JVM.

## Getting Started

```bash
git clone https://github.com/embabel/embabel-agent-examples
cd embabel-agent-examples
# Or start from embabel/java-agent-template or embabel/kotlin-agent-template
```

The README recommends starting from the Java or Kotlin agent template, setting the required model provider environment variables, and using Maven to build. Run the example agents before designing a custom domain model; the repository includes a travel planner example that exercises planning with multiple tools.

## Key Use Cases

1. **Enterprise workflow orchestration**: let an agent plan over existing Spring services and typed domain entities without exporting every service as a separate HTTP tool.
2. **Research and analysis agents**: compose reusable actions such as data retrieval, document analysis and summarisation into plans that adapt when intermediate results arrive.
3. **JVM agent API**: expose an Embabel application as an MCP server so other agents can call its specialised capabilities.

## Strengths

- Strongly typed actions, goals and domain objects give the planner structure that ad hoc prompt tool lists often lack.
- Dynamic replanning allows known actions to be combined in new orders without rewriting a fixed workflow graph.
- Tight Spring and JVM integration lets enterprises reuse existing beans, validation and observability conventions.
- Support for mixing LLMs makes it practical to reserve expensive models for complex actions and cheaper models for narrow ones.

## Limitations

- It is JVM-first with Kotlin and Java examples; teams outside that stack, especially Python-only groups, face a heavy integration boundary.
- Dynamic planning behaves differently from explicit graphs: understanding why a plan was chosen and controlling its search space require deliberate testing and logging.
- The project is young and its documentation URL points at a versioned guide; APIs and extension points can change between releases.
- README content is extensive but this review did not build the framework or run an example agent, so startup cost and planner latency remain unmeasured here.

## Relation to the Arsenal

Embabel Agent Framework belongs in the framework phase beside Spring AI, Semantic Kernel and LangChain4j. Choose it when Spring, Java or Kotlin and typed domain services are fixed constraints; choose Spring AI for lower-level model integration, and LangGraph or Google ADK for Python-first graph orchestration. For tools, it can act as an MCP server alongside the MCP SDK and FastMCP entries.

## Resources

- [GitHub repository](https://github.com/embabel/embabel-agent)
- [Embabel documentation](https://docs.embabel.com/embabel-agent/guide/1.5.0-SNAPSHOT/)
- [Embabel examples](https://github.com/embabel/embabel-agent-examples)
- [Java agent template](https://github.com/embabel/java-agent-template)
