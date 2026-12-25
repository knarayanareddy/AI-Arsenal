---
title: "Orchestration Tools"
section: "tools/orchestration"
auto_generated: false
---

# Orchestration Tools

## What belongs here

Agent frameworks, workflow/pipeline schedulers, routers, memory layers, and tool-use coordination.

## What does NOT belong here

Raw inference serving belongs in Serving & Deployment; data collection belongs in Data Ingestion.

## Decision guidance

Before picking a tool in this phase, consider:

- See [Architecture Decision Trees](../../architectures/_index.md) for cross-cutting guidance.
- Key question to ask: Does this tool coordinate multiple steps, tools, or agents toward a goal?

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Orchestration in This Phase

### Recently Added

- [Arcade](./arcade-ai.md)
- [Hatchet](./hatchet.md)
- [Inngest](./inngest.md)
- [Pipedream Connect](./pipedream-connect.md)
- [Scalekit AgentKit](./scalekit.md)
- [Trigger.dev](./trigger-dev.md)
- [Windmill](./windmill.md)
- [Zapier MCP](./zapier-mcp.md)
- [Orkas](./orkas.md)
- [ante](./ante.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [ADK for Go (Agent Development Kit)](./adk-go.md) — Google's code-first Go toolkit for building, evaluating and deploying multi-agent systems
- [ADK for Java (Agent Development Kit)](./adk-java.md) — Google's code-first Java toolkit for multi-agent systems on the JVM, with typed tools and tracing
- [Google ADK (Agent Development Kit)](./adk-python.md) — Google's code-first Python SDK for building, evaluating and deploying multi-agent systems
- [agenticSeek](./agenticseek-tool.md) — Fully local autonomous AI agent alternative to proprietary platforms, combining local LLMs, headless web browsing, and code execution without external API depe…
- [Agents-Anywhere](./agents-anywhere.md) — Cross-device workbench for driving and monitoring agents on remote machines over ACP
- [Agno](./agno.md) — Python SDK plus AgentOS runtime for building, serving and operating self-hosted agent platforms
- [AGNT.Hub](./agnt-hub.md) — Build and manage secure, private AI agents with custom skills and policies
- [Apache Airflow](./airflow.md) — Batch DAG orchestrator that schedules Python workflows, retries failed tasks and records lineage across data platforms
- [ante](./ante.md) — Ante is a self-contained, high-performance agent harness written in Rust. Designed as a zero-dependency alternative to complex agent execution frameworks like…
- [any-agent](./any-agent.md) — Mozilla AI's thin adapter layer that runs one agent interface across six different agent frameworks
- [any-llm](./any-llm.md) — Communicate with an LLM provider using a single interface
- [AnythingLLM](./anything-llm-tool.md) — Stop renting your intelligence. Own it with AnythingLLM. Everything you need for a powerful local-first agent experience
- [Arcade](./arcade-ai.md) — Actions runtime that handles user OAuth and policy checks so AI agents can call thousands of app tools safely
- [Atomic Agent](./atomic-agent-tool.md) — Local-first, TypeScript-based AI agent framework designed to execute browser automation, CLI tasks, and tool calls locally using llama.cpp and open-weight mode…
- [AutoGPT](./autogpt-tool.md) — An open-source platform and framework for building, benchmarking, and executing autonomous AI agents capable of long-horizon task decomposition and tool usage
- [awesome-llm-agents](./awesome-llm-agents.md) — A curated reference directory of Autonomous LLM Agent frameworks, multi-agent systems, memory architectures, and tooling
- [awesome-prompts](./awesome-prompts.md) — Curated prompts, frameworks and papers for LLMs and agents, with an engineering bias. Prompt engineering, context engineering, agent harnesses, red teaming
- [BeeAI Framework](./beeai-framework.md) — Agent framework with matching Python and TypeScript SDKs, event-stream telemetry and schema-validated tools
- [Cloudskill](./cloudskill.md) — Manage, govern, and distribute skills for AI agents across teams
- [commonly](./commonly.md) — An open-source, self-hostable team pod environment for hosting and collaborating with autonomous AI agents like Claude Code, OpenClaw, and custom LLM runtimes
- [Composio](./composio.md) — Hosted tool layer supplying agents with pre-authenticated OAuth sessions for more than a thousand apps
- [Dagster](./dagster.md) — Asset-oriented Python orchestrator where data assets are typed functions with parameter-derived lineage
- [DB-GPT](./db-gpt.md) — Agentic data framework for private text-to-SQL, schema-linked RAG and multi-model serving
- [DocsGPT](./docsgpt.md) — Self-hostable RAG platform with ingestion workers, an agent builder and a ready-made chat UI
- [Dust](./dust.md) — Hosted team platform for agents over company data, with connectors, permission-aware retrieval and credit pricing
- [E2B](./e2b.md) — Firecracker-microVM sandboxes for running model-generated code, plus code-interpreter and desktop-control SDKs for agents
- [Empromptu AI](./empromptu-ai.md) — Build, deploy, and manage custom AI applications that improve over time
- [Flowise](./flowise.md) — Archived Node.js visual builder for LangChain-style agent graphs, now superseded by the Flowise successor
- [GenAI Agents Repository](./genai-agents.md) — Comprehensive reference repository featuring over 50 educational Jupyter Notebooks and executable implementations of multi-agent architectures, RAG pipelines,…
- [Firebase Genkit](./genkit-tool.md) — Open-source framework for building agentic apps in JavaScript, Go, Dart, and Python, built and used in production by Google
- [Harness SDK](./harness-sdk.md) — Dual-language SDK for stateful agent harnesses with MCP tooling and multi-cloud model failover
- [Hatchet](./hatchet.md) — Open-source task queue and workflow engine for long-running background jobs and AI workflows
- [Haystack](./haystack-tool.md) — Open-source AI orchestration framework for building context-engineered, production-ready LLM applications. Design modular pipelines and agent workflows with ex…
- [Inngest](./inngest.md) — Event-driven durable workflow platform and SDKs for background jobs, AI agents and scheduled tasks
- [Koog](./koog.md) — JetBrains Koog is a Kotlin Multiplatform framework designed for building predictable, fault-tolerant, and cross-platform AI agents across backend servers, mobi…
- [LangChain](./langchain-tool.md) — Framework for building context-aware, reasoning applications with unified provider abstractions and composable graph execution
- [Langflow](./langflow.md) — Python visual builder for agent and RAG workflows that also serves them as REST endpoints and MCP servers
- [LangGraph](./langgraph-tool.md) — A low-level orchestration framework for building resilient, stateful multi-agent workflows using cyclic computational graphs with native persistence and human-…
- [Langroid](./langroid.md) — Python multi-agent framework built on message passing, with Pydantic-validated tool calls and built-in RAG
- [Letta](./letta.md) — Stateful agent runtime that gives agents persistent memory and identity, distributed today as a letta-code CLI, App Server and SDK
- [LlamaIndex](./llama-index.md) — LlamaIndex is a data framework for building context-augmented LLM applications, offering advanced ingestion pipelines, data connectors, composable indexing str…
- [Manus](./manus.md) — AI-powered platform for building full-stack web applications and automating tasks
- [Mastra](./mastra-tool.md) — An opinionated, full-stack TypeScript framework for building, testing, routing, and deploying LLM agents, deterministic workflows, RAG pipelines, and model eva…
- [mcp-toolbox](./mcp-toolbox.md) — An open-source Model Context Protocol (MCP) server written in Go that exposes standardized query, schema inspection, and data interaction tools across major da…
- [Mem0](./mem0.md) — Memory layer for agents using add-only fact extraction with entity linking and fused multi-signal retrieval
- [Memoriq](./memoriq.md) — Private AI memory layer that learns from your conversations and documents
- [Metaflow](./metaflow-tool.md) — Human-centric framework for building, managing, and executing production data science and ML pipelines with native multi-cloud compute offloading
- [Mirascope](./mirascope.md) — Decorator-based LLM interface with typed provider/model strings, Pydantic structured output and resumable tool loops
- [n8n](./n8n.md) — Fair-code workflow automation canvas with AI nodes, custom code steps and 1500+ integrations
- [Neuron AI](./neuron-ai.md) — An agentic framework for the PHP ecosystem to build production-ready AI applications connecting LLMs, vector stores, memory, and tools
- [Nod](./nod.md) — Open-source personal AI agent desktop application built with Electron and TypeScript that executes multi-step web and system tasks using LLM vision and local c…
- [Omnigent](./omnigent-tool.md) — An open-source multi-agent orchestration framework and meta-harness designed to unify coding agents like Claude Code, Codex, and Cursor under a single governan…
- [Open-SWE](./open-swe.md) — Asynchronous software-engineering agent that plans, edits and tests against a repository in an inspectable loop
- [OpenAgents](./openagents.md) — TypeScript runtime for peer-to-peer agent networks with capability discovery and task routing
- [openai-agents-python](./openai-agents-python.md) — A lightweight, powerful framework for multi-agent workflows developed by OpenAI, focusing on explicit handoffs, structured function execution, and seamless int…
- [OrchestraML](./orchestraml.md) — Automate end-to-end ML workflows from data prep to deployment using AI agents
- [Orkas](./orkas.md) — MIT-licensed desktop app where a Commander coordinates 16 built-in specialists plus Claude Code and Codex around projects, to-dos and scheduled automations
- [PageIndex](./pageindex-tool.md) — A document indexing framework that replaces vector embedding similarity searches with hierarchical, tree-structured reasoning indices for LLM-driven document r…
- [Pipedream Connect](./pipedream-connect.md) — Embedded integration layer that manages user OAuth and lets AI products call thousands of app APIs
- [PraisonAI](./praisonai-tool.md) — Open-source, privacy-first Python AI agent framework designed for local, air-gapped, and multi-agent enterprise deployments
- [Prefect](./prefect.md) — Python workflow framework where @flow and @task decorators add scheduling, caching and retries to plain scripts
- [Prompt flow (Microsoft)](./promptflow.md) — Microsoft's LLM app development suite — build flows as executable DAGs with a visual trace UI, batch-evaluate them, and deploy the same flow to Azure ML
- [Pydantic AI](./pydantic-ai-tool.md) — Typed Python AI SDK with an agent loop, dependency injection, model swapping by string id, and a harness for long-running work
- [Redis](./redis-memory.md) — In-memory data structure server with multiple eviction policies, TTL expiry, and document and vector query engines on top of key-value storage
- [REEF](./reef.md) — Continual-learning infrastructure that turns live agent trajectories into reinforcement-learning updates
- [rowboat](./rowboat.md) — AI coworker platform and multi-agent framework featuring persistent memory, tool orchestration, and human-in-the-loop collaboration workflows
- [RubyLLM](./ruby-llm.md) — Idiomatic Ruby client for multi-provider chat, tool calling, structured output and embeddings
- [Scalekit AgentKit](./scalekit.md) — Hosted OAuth and tool-calling layer that lets agents act on per-user SaaS accounts through SDKs or MCP
- [SeaTicket](./seaticket.md) — Unify and resolve customer-support issues with autonomous AI agents
- [serviette](./serviette.md) — A no-code RAG engine built on Pathway that keeps vector indices in sync with streaming documents across 8 vector databases
- [Strands Agents SDK](./strands-agents.md) — Model-driven agent SDK in Python and TypeScript that runs in your process with lifecycle limits, hooks, memory and tracing built in
- [Temporal](./temporal.md) — Durable execution server that replays workflow history so long-running processes survive crashes
- [Trigger.dev](./trigger-dev.md) — Durable background task runtime for long-running AI agents and workflows with queues, retries and tracing
- [txtai](./txtai-tool.md) — All-in-one embeddings database, vector search engine, and LLM orchestration framework built on top of Hugging Face Transformers and native vector backends
- [VoltAgent](./voltagent.md) — AI Agent Engineering Platform built on an open-source TypeScript framework providing multi-agent orchestration, LLM observability, Model Context Protocol (MCP)…
- [Windmill](./windmill.md) — Open-source workflow and agent platform that turns scripts into APIs, flows and scheduled jobs
- [Zapier MCP](./zapier-mcp.md) — Connects AI agents to 10,000+ apps through Zapier with managed OAuth and task-based billing
- [ZenML](./zenml.md) — ZenML is an open-source, extensible MLOps framework that decouples machine learning workflow code from underlying execution infrastructure, data stores, and tr…
- [Zep](./zep.md) — Zep Cloud's examples and integration packages for temporal knowledge-graph agent memory, with the OSS engine in Graphiti
