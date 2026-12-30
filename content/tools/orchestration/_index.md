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

- [Chord](./chord.md)
- [Dockazor](./dockazor.md)
- [Lamatic](./lamatic.md)
- [Multica](./multica.md)
- [Muxlio](./muxlio.md)
- [NeptuneMemory](./neptunememory.md)
- [OpenNöe](./opennoe.md)
- [OpenWork](./openwork.md)
- [Partite Mesh](./partite-mesh.md)
- [Taskade](./taskade.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Activepieces](./activepieces.md) — Open-source workspace for AI agents, flows, tables, chat and MCP tools with 770+ app integrations
- [ADK for Go (Agent Development Kit)](./adk-go.md) — Google's code-first Go toolkit for building, evaluating and deploying multi-agent systems
- [ADK for Java (Agent Development Kit)](./adk-java.md) — Google's code-first Java toolkit for multi-agent systems on the JVM, with typed tools and tracing
- [Google ADK (Agent Development Kit)](./adk-python.md) — Google's code-first Python SDK for building, evaluating and deploying multi-agent systems
- [Agency Swarm](./agency-swarm.md) — Open-source Python framework for multi-agent orchestration built on the OpenAI Agents SDK and Responses API
- [agenticSeek](./agenticseek-tool.md) — Fully local autonomous AI agent alternative to proprietary platforms, combining local LLMs, headless web browsing, and code execution without external API depe…
- [Agents-Anywhere](./agents-anywhere.md) — Cross-device workbench for driving and monitoring agents on remote machines over ACP
- [Agno](./agno.md) — Python SDK plus AgentOS runtime for building, serving and operating self-hosted agent platforms
- [AGNT.Hub](./agnt-hub.md) — Hosted platform for private cloud AI agents with installable skills, isolated VMs and approval queues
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
- [Microsoft Foundry Agent Service](./azure-ai-foundry-agent-service.md) — Managed Azure runtime for prompt agents, workflows and hosted agents built with open-source frameworks
- [Beam AI](./beam-ai.md) — Agentic automation platform with graph-based agent flows, evaluations, self-healing outputs and 1,500+ integrations
- [BeeAI Framework](./beeai-framework.md) — Agent framework with matching Python and TypeScript SDKs, event-stream telemetry and schema-validated tools
- [Camunda](./camunda.md) — Process orchestration platform that coordinates AI agents, people and systems across end-to-end business workflows
- [Chord](./chord.md) — Desktop workspace where small teams co-write plans, run coding agents in parallel git-worktree lanes, and review diffs beside the spec
- [Cloudflare Workflows](./cloudflare-workflows.md) — Durable multi-step execution engine on Cloudflare Workers with retries, sleeps, approvals and persisted state
- [Cloudskill](./cloudskill.md) — Hosted catalogue that versions, reviews, distributes and audits AI agent skills across a team
- [commonly](./commonly.md) — An open-source, self-hostable team pod environment for hosting and collaborating with autonomous AI agents like Claude Code, OpenClaw, and custom LLM runtimes
- [Composio](./composio.md) — Hosted tool layer supplying agents with pre-authenticated OAuth sessions for 2,500+ apps and toolkits
- [Coze](./coze.md) — ByteDance no-code platform for building collaborative AI bots and workflows with daily credit-based pricing
- [Dagster](./dagster.md) — Asset-oriented Python orchestrator where data assets are typed functions with parameter-derived lineage
- [DB-GPT](./db-gpt.md) — Agentic data framework for private text-to-SQL, schema-linked RAG and multi-model serving
- [DBOS](./dbos.md) — Postgres-native durable execution library for agents and workflows, with DBOS Conductor for production operations
- [Dockazor](./dockazor.md) — macOS app that runs coding-agent CLIs in parallel, each in its own git worktree, with review, conflict checks and merge controls
- [DocsGPT](./docsgpt.md) — Self-hostable RAG platform with ingestion workers, an agent builder and a ready-made chat UI
- [Dust](./dust.md) — Hosted team platform for agents over company data, with connectors, permission-aware retrieval and credit pricing
- [E2B](./e2b.md) — Firecracker-microVM sandboxes for running model-generated code, plus code-interpreter and desktop-control SDKs for agents
- [Empromptu AI](./empromptu-ai.md) — Managed platform for building, deploying and continuously improving custom AI apps, focused on regulated industries and VPC deployment
- [Flowise](./flowise.md) — Archived Node.js visual builder for LangChain-style agent graphs; the company wound down in August 2026
- [GenAI Agents Repository](./genai-agents.md) — Comprehensive reference repository featuring over 50 educational Jupyter Notebooks and executable implementations of multi-agent architectures, RAG pipelines,…
- [Firebase Genkit](./genkit-tool.md) — Open-source framework for building agentic apps in JavaScript, Go, Dart, and Python, built and used in production by Google
- [Gumloop](./gumloop.md) — No-code agent and workflow builder with hosted MCP servers, 35+ models and credit-based pricing
- [Harness SDK](./harness-sdk.md) — Dual-language SDK for stateful agent harnesses with MCP tooling and multi-cloud model failover
- [Hatchet](./hatchet.md) — Open-source task queue and workflow engine for long-running background jobs and AI workflows
- [Haystack](./haystack-tool.md) — Open-source AI orchestration framework for building context-engineered, production-ready LLM applications. Design modular pipelines and agent workflows with ex…
- [Honcho](./honcho.md) — Open-source memory layer that models users, agents and sessions through background reasoning and a context API
- [Inngest](./inngest.md) — Event-driven durable workflow platform and SDKs for background jobs, AI agents and scheduled tasks
- [Koog](./koog.md) — JetBrains Koog is a Kotlin Multiplatform framework designed for building predictable, fault-tolerant, and cross-platform AI agents across backend servers, mobi…
- [Lamatic](./lamatic.md) — Low-code studio and middleware for building, testing and deploying AI agent flows, with a hosted MCP server for coding assistants
- [LangChain](./langchain-tool.md) — Framework for building context-aware, reasoning applications with unified provider abstractions and composable graph execution
- [Langflow](./langflow.md) — Python visual builder for agent and RAG workflows that also serves them as REST endpoints and MCP servers
- [LangGraph](./langgraph-tool.md) — A low-level orchestration framework for building resilient, stateful multi-agent workflows using cyclic computational graphs with native persistence and human-…
- [Langroid](./langroid.md) — Python multi-agent framework built on message passing, with Pydantic-validated tool calls and built-in RAG
- [Letta](./letta.md) — Stateful agent runtime that gives agents persistent memory and identity, distributed today as a letta-code CLI, App Server and SDK
- [Lindy](./lindy.md) — Hosted AI employee platform that turns triggers, tools and approvals into agents for recurring work
- [LlamaIndex](./llama-index.md) — LlamaIndex is a data framework for building context-augmented LLM applications, offering advanced ingestion pipelines, data connectors, composable indexing str…
- [Make](./make.md) — Visual automation platform where AI agents, scenarios, MCP tools and 3,500+ app integrations share one canvas
- [Manus](./manus.md) — AI-powered platform for building full-stack web applications and automating tasks
- [Mastra](./mastra-tool.md) — An opinionated, full-stack TypeScript framework for building, testing, routing, and deploying LLM agents, deterministic workflows, RAG pipelines, and model eva…
- [mcp-toolbox](./mcp-toolbox.md) — An open-source Model Context Protocol (MCP) server written in Go that exposes standardized query, schema inspection, and data interaction tools across major da…
- [Mem0](./mem0.md) — Memory layer for agents using add-only fact extraction with entity linking and fused multi-signal retrieval
- [Memori](./memori.md) — Open-source, agent-native memory layer that turns execution traces into reusable state and offers managed production tiers
- [Memoriq](./memoriq.md) — Encrypted personal vault that saves, searches and organizes AI chats from ChatGPT, Claude, Gemini and Grok; hosted or self-hosted
- [Metaflow](./metaflow-tool.md) — Human-centric framework for building, managing, and executing production data science and ML pipelines with native multi-cloud compute offloading
- [Microsoft Copilot Studio](./microsoft-copilot-studio.md) — Low-code Microsoft platform for building custom agents and workflows with generative orchestration and multi-agent handoffs
- [Mirascope](./mirascope.md) — Decorator-based LLM interface with typed provider/model strings, Pydantic structured output and resumable tool loops
- [Multica](./multica.md) — Source-available workspace where a shared issue board, Docs, MCP and a daemon run the coding-agent CLIs your team already uses
- [Muxlio](./muxlio.md) — Apache-2.0 durable workflow coordinator that compiles assistant-authored plans and runs coding agents alongside shell checks
- [n8n](./n8n.md) — Fair-code workflow automation canvas with AI nodes, custom code steps and 1500+ integrations
- [NeptuneMemory](./neptunememory.md) — Apache-2.0 MCP memory server from AWS that stores episodic, decision and procedural memory in an Amazon Neptune Analytics graph
- [Neuron AI](./neuron-ai.md) — An agentic framework for the PHP ecosystem to build production-ready AI applications connecting LLMs, vector stores, memory, and tools
- [Nod](./nod.md) — Open-source personal AI agent desktop application built with Electron and TypeScript that executes multi-step web and system tasks using LLM vision and local c…
- [Omnigent](./omnigent-tool.md) — An open-source multi-agent orchestration framework and meta-harness designed to unify coding agents like Claude Code, Codex, and Cursor under a single governan…
- [Open-SWE](./open-swe.md) — Asynchronous software-engineering agent that plans, edits and tests against a repository in an inspectable loop
- [OpenAgents](./openagents.md) — TypeScript runtime for peer-to-peer agent networks with capability discovery and task routing
- [OpenAI Agents API](./openai-agents-api.md) — OpenAI-managed agent runtime that runs a hosted Codex harness with durable sessions, tools, MCP and selectable execution environments
- [openai-agents-python](./openai-agents-python.md) — A lightweight, powerful framework for multi-agent workflows developed by OpenAI, focusing on explicit handoffs, structured function execution, and seamless int…
- [OpenNöe](./opennoe.md) — Hosted MCP project-memory layer with versioned decisions, results, tasks, facts and handoffs for people and AI agents
- [OpenWork](./openwork.md) — OpenCode-based desktop workspace where agents edit local files, share team skills and MCP tools, and connect to self-hosted gateways
- [OrchestraML](./orchestraml.md) — Automate end-to-end ML workflows from data prep to deployment using AI agents
- [Orkas](./orkas.md) — MIT-licensed desktop app where a Commander coordinates 16 built-in specialists plus Claude Code and Codex around projects, to-dos and scheduled automations
- [PageIndex](./pageindex-tool.md) — A document indexing framework that replaces vector embedding similarity searches with hierarchical, tree-structured reasoning indices for LLM-driven document r…
- [Partite Mesh](./partite-mesh.md) — Open-source Go engine and managed platform that run multi-agent graphs behind an API with memory, MCP tools, versioning and traces
- [Pipedream Connect](./pipedream-connect.md) — Embedded integration layer that manages user OAuth and lets AI products call thousands of app APIs
- [PraisonAI](./praisonai-tool.md) — Open-source, privacy-first Python AI agent framework designed for local, air-gapped, and multi-agent enterprise deployments
- [Prefect](./prefect.md) — Python workflow framework where @flow and @task decorators add scheduling, caching and retries to plain scripts
- [Prompt flow (Microsoft)](./promptflow.md) — Microsoft's LLM app development suite — build flows as executable DAGs with a visual trace UI, batch-evaluate them, and deploy the same flow to Azure ML
- [Pydantic AI](./pydantic-ai-tool.md) — Typed Python AI SDK with an agent loop, dependency injection, model swapping by string id, and a harness for long-running work
- [Redis](./redis-memory.md) — In-memory data structure server with multiple eviction policies, TTL expiry, and document and vector query engines on top of key-value storage
- [REEF](./reef.md) — Continual-learning infrastructure that turns live agent trajectories into reinforcement-learning updates
- [Relevance AI](./relevance-ai.md) — Hosted AI workforce platform for GTM teams with agents, tools, actions, approvals and tracing
- [Restate](./restate.md) — Durable execution runtime for agents, workflows and services, with a hosted cloud, BYOC option and self-hosted server
- [Retool Agents](./retool-agents.md) — Enterprise agent platform for building, running and evaluating agents over Retool apps, data and external tools
- [rowboat](./rowboat.md) — AI coworker platform and multi-agent framework featuring persistent memory, tool orchestration, and human-in-the-loop collaboration workflows
- [RubyLLM](./ruby-llm.md) — Idiomatic Ruby client for multi-provider chat, tool calling, structured output and embeddings
- [Salesforce Agentforce](./salesforce-agentforce.md) — Salesforce platform for building, deploying and metering AI agents with Agent Script, CRM actions and Flex Credits
- [Scalekit AgentKit](./scalekit.md) — Hosted OAuth and tool-calling layer that lets agents act on per-user SaaS accounts through SDKs or MCP
- [SeaTicket](./seaticket.md) — Open-source AI support center that syncs GitHub, Discord, Discourse and email into one workspace and drafts replies for your team to approve
- [serviette](./serviette.md) — A no-code RAG engine built on Pathway that keeps vector indices in sync with streaming documents across 8 vector databases
- [Sim](./sim.md) — Open-source workflow-to-agent platform with 280+ integrations, durable execution, knowledge graph and cloud or self-hosted surfaces
- [Stack AI](./stack-ai.md) — Enterprise agent factory for building, deploying and governing AI workflows across cloud, VPC or on-premise
- [Strands Agents SDK](./strands-agents.md) — Model-driven agent SDK in Python and TypeScript that runs in your process with lifecycle limits, hooks, memory and tracing built in
- [Taskade](./taskade.md) — AI app builder and automation workspace whose hosted MCP server lets assistants create apps, agents and branching workflows
- [Temporal](./temporal.md) — Durable execution server that replays workflow history so long-running processes survive crashes
- [Tray.ai](./tray-ai.md) — AI orchestration platform for apps, agents and integrations with MCP gateway, governance and usage-credit pricing
- [Trigger.dev](./trigger-dev.md) — Durable background task runtime for long-running AI agents and workflows with queues, retries and tracing
- [txtai](./txtai-tool.md) — All-in-one embeddings database, vector search engine, and LLM orchestration framework built on top of Hugging Face Transformers and native vector backends
- [Vercel Workflows](./vercel-workflows.md) — Durable execution service for TypeScript, JavaScript and Python functions on Vercel, with events, steps and resumable agent loops
- [Vertex AI Agent Engine](./vertex-ai-agent-engine.md) — Managed Google Cloud runtime for deploying, scaling and operating AI agents with sessions, memory and code execution
- [VoltAgent](./voltagent.md) — AI Agent Engineering Platform built on an open-source TypeScript framework providing multi-agent orchestration, LLM observability, Model Context Protocol (MCP)…
- [IBM watsonx Orchestrate](./watsonx-orchestrate.md) — IBM enterprise platform for building, orchestrating and governing AI agents with a tools catalog and control plane
- [Windmill](./windmill.md) — Open-source workflow and agent platform that turns scripts into APIs, flows and scheduled jobs
- [Zapier MCP](./zapier-mcp.md) — Connects AI agents to 10,000+ apps through Zapier with managed OAuth and task-based billing
- [ZenML](./zenml.md) — ZenML is an open-source, extensible MLOps framework that decouples machine learning workflow code from underlying execution infrastructure, data stores, and tr…
- [Zep](./zep.md) — Zep Cloud's examples and integration packages for temporal knowledge-graph agent memory, with the OSS engine in Graphiti
