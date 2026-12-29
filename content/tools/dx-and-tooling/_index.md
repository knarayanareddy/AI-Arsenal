---
title: "DX & Tooling Tools"
section: "tools/dx-and-tooling"
auto_generated: false
---

# DX & Tooling Tools

## What belongs here

SDKs, CLIs, notebook/demo UI frameworks, prompt management, IDE/terminal assistants, and testing utilities for the humans building the system.

## What does NOT belong here

Tools whose primary consumer is the running AI system itself (not the developer) belong in one of the other five phases.

## Decision guidance

Before picking a tool in this phase, consider:

- See [Architecture Decision Trees](../../architectures/_index.md) for cross-cutting guidance.
- Key question to ask: Does this tool primarily make the developer faster or the prompt/asset workflow easier, rather than run in production?

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Dx And Tooling in This Phase

### Recently Added

- [PromptPro](./promptpro.md)
- [unrefuse](./unrefuse.md)
- [Augment Code](./augment-code.md)
- [Bito](./bito.md)
- [Code2Prompt](./code2prompt.md)
- [CodeRabbit](./coderabbit.md)
- [Devin](./devin.md)
- [Graphite](./graphite.md)
- [Greptile](./greptile.md)
- [Jules](./jules.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [AdalFlow](./adalflow.md) — PyTorch-style library that makes LLM prompts differentiable parameters so RAG and agent pipelines can be auto-optimised rather than hand-prompted
- [Agent Skills (Addy Osmani)](./addyosmani-agent-skills.md) — Collection of 26 markdown SKILL.md skills and 10 lifecycle slash commands that install process gates into Claude Code, Cursor, Codex and 70+ agents
- [AI Engineering From Scratch](./ai-engineering-from-scratch.md) — Dependency-light implementations of transformers, agent loops, RAG and MCP servers written to be read and run
- [Aider](./aider.md) — Terminal pair-programming tool that maps your codebase, edits files in place and auto-commits each change so you can diff and undo with git
- [Amp](./amp.md) — Agentic coding tool with terminal, editor, mobile apps and remote Orbs for long-running tasks
- [Augment Code](./augment-code.md) — Agentic coding platform with a Context Engine, CLI, Cosmos cloud compute, and GitHub code review under flat team plans
- [awesome-ai-apps](./awesome-ai-apps.md) — A curated collection of practical AI applications showcasing Retrieval-Augmented Generation (RAG), multi-agent systems, workflow automation, and Model Context…
- [Awesome-AITools](./awesome-aitools.md) — Curated bilingual index of AI applications, agent skills and developer utilities across major model ecosystems
- [awesome-opensource-ai](./awesome-opensource-ai.md) — Opinionated index of genuinely open-source AI models, serving engines, RAG frameworks and MLOps tooling
- [BAML](./baml.md) — DSL for LLM functions: define typed prompts/schemas in .baml files and generate type-safe clients with parsing that repairs malformed model output
- [Basedash](./basedash.md) — AI-native platform for generating dashboards, reports, and insights from natural-language queries
- [Bito](./bito.md) — AI code review platform plus an AI model router for coding agents, with codebase context and spend analytics
- [Chainlit](./chainlit.md) — Python framework for building chat and agent front ends, with decorators for steps, tool calls and message handlers over a bundled React UI
- [Chrome DevTools MCP](./chrome-devtools-mcp.md) — Google's MCP server that gives a coding agent Chrome DevTools itself: trace recording, network and console inspection, heap snapshots and Puppeteer-driven input
- [Vesta Player (formerly Claude Artifact Player)](./claude-artifact-player.md) — Free macOS app that runs Claude and other AI-generated HTML, JSX, TSX, SVG and Markdown artifacts locally in a sandbox
- [Claude Code](./claude-code.md) — Anthropic's terminal coding agent, distributed as a CLI that reads a repository, edits files, runs commands and handles git work from natural language
- [Cline](./cline.md) — Apache-2.0 coding agent published as a CLI, Tauri desktop app, VS Code and JetBrains extensions and an embeddable Node SDK; Cline joined Replit in December 2026
- [Code2Prompt](./code2prompt.md) — Rust CLI and library that turns a codebase into a structured LLM prompt with templates, git context, and token estimates
- [Codebase Memory MCP](./codebase-memory-mcp.md) — MCP server that indexes codebases into a persistent knowledge graph for fast agent code intelligence
- [CodeRabbit](./coderabbit.md) — AI code review platform for pull requests, CLI, IDE, and agent loops with security, testing, and triage features
- [Codex Plugin for Claude Code](./codex-plugin-cc.md) — Official OpenAI plugin that runs Codex from inside Claude Code for second-opinion code reviews and background task delegation
- [Continue](./continue-dev.md) — Open-source IDE extension and CLI for custom AI coding assistants; acquired by Cursor in June 2026 and no longer maintained
- [CopilotKit](./copilotkit-tool.md) — The open-source frontend stack for building AI copilot interfaces, generative UI elements, and agentic workflows using React hooks, components, and backend pro…
- [Corsair](./corsair.md) — Integration gateway handling user OAuth, token refresh and schema normalisation for agent tools
- [Crush](./crush.md) — Charm terminal coding agent with configurable model providers, ACP editor support and background jobs
- [Cursor](./cursor.md) — AI-native code editor (VS Code fork) with agent mode, codebase-aware chat, and predictive multi-line edits
- [dbhub](./dbhub.md) — Token conscious database MCP server for Postgres, MySQL, SQL Server, Oracle, MariaDB, and SQLite
- [Devin](./devin.md) — Cognition's autonomous software engineer with desktop editing, cloud agents, Devin Bots, DeepWiki, and an API
- [Dropstone 3](./dropstone-3.md) — Collaborative AI coding agent and workspace by Blankline with persistent memory across chat, CLI and dashboard
- [Factory](./factory.md) — Agent-native software development platform with Droid CLI, SDK, app and parallel Workstreams
- [Gemini CLI](./gemini-cli.md) — Google's open-source terminal coding agent, now scoped to Gemini Code Assist enterprise workflows; free and Pro/Ultra access moved to Antigravity CLI
- [GitHub Copilot](./github-copilot.md) — GitHub's AI pair programmer: completions, chat, and an autonomous coding agent woven through GitHub and major IDEs
- [Google Pomelli](./google-pomelli-2-0.md) — Google Labs AI marketing tool that turns a website's brand identity into on-brand social posts, product photos, short videos and websites
- [Goose](./goose.md) — Open-source, extensible local AI agent founded by Block and now stewarded by the Agentic AI Foundation (AAIF); automates engineering tasks via MCP extensions
- [gptme](./gptme.md) — Local-first CLI agent that runs shell, Python, patches and a browser, with an explicit approval gate
- [Gradio](./gradio.md) — A Python library for building and sharing machine learning demos quickly
- [Graphify](./graphify.md) — Agent skill and CLI that maps a codebase into a queryable knowledge graph instead of a vector index
- [Graphite](./graphite.md) — Stacked-PR code review platform with AI reviews, a merge queue, CI optimization, and GitHub integrations
- [Greptile](./greptile.md) — AI code review platform with cross-repository context, tiered reviews, QA testing, and security checks
- [headroom](./headroom.md) — Local compression layer for agent context that shrinks tool output, logs, files and RAG chunks before they hit the model
- [Honen](./honen.md) — AI course-creation and LMS platform that turns documents, recordings or topics into full interactive courses with AI tutoring
- [Instructor](./instructor.md) — A library for extracting typed structured outputs from language models
- [Jan](./jan.md) — Open-source, offline-first ChatGPT alternative desktop app powered by llama.cpp
- [Jules](./jules.md) — Google's asynchronous coding agent that clones a GitHub repo into a cloud VM, plans changes, and opens pull requests
- [Junie](./junie.md) — JetBrains coding agent with a terminal CLI and an IDE-local mode built on the IntelliJ engine, with bring-your-own-key models
- [Kimi Code](./kimi-code.md) — Moonshot's Kimi Code CLI, desktop app, and VS Code extension for agentic coding with Kimi K3.2 models
- [Kiro](./kiro.md) — Spec-driven agentic IDE with free credit tier, shared team credit pools and add-on credits
- [KiroCrew](./kirocrew.md) — Agent workspace that keeps files, shell history and learned helper scripts across sessions
- [Langfuse Prompts](./langfuse-prompts.md) — Prompt management and versioning workflows inside the Langfuse observability platform
- [LangSmith Hub](./langsmith-hub.md) — LangSmith prompt and dataset workflows for LangChain and LangGraph applications
- [LM Studio](./lm-studio.md) — Desktop app for discovering, downloading, and running local LLMs with chat UI and an OpenAI-compatible local server
- [marimo](./marimo.md) — Reactive Python notebook stored as pure Python, reproducible by construction, deployable as scripts and apps
- [mcp-use](./mcp-use.md) — TypeScript framework for building, testing and shipping MCP servers, clients and agent connectors
- [Mesop](./mesop.md) — Python UI framework from Google for internal apps and AI demos — archived on 30 September 2026, so it is a design reference rather than a dependency
- [MiMo Code](./mimo-code.md) — Xiaomi's MIT-licensed terminal coding agent fork of OpenCode with persistent memory, subagents, and goal loops
- [ml-engineering](./ml-engineering.md) — An open-access engineering manual covering memory optimization, GPU hardware characteristics, cluster networking, PyTorch execution mechanics, and Slurm orches…
- [Open Notebook](./open-notebook.md) — Self-hosted, MIT-licensed NotebookLM alternative with multi-provider chat, search, notes, and podcast generation
- [Open WebUI](./open-webui.md) — Self-hosted, extensible chat UI for local and API LLMs with RAG, tools, and multi-user management built in
- [OpenAI Codex CLI](./openai-codex-cli.md) — OpenAI's open-source terminal coding agent, written in Rust, that runs code changes in a sandboxed local environment
- [OpenUI](./openui.md) — Open generative-UI stack that turns prompts and screenshots into React and Tailwind components
- [Orca](./orca.md) — Agent IDE (ADE) for running fleets of coding agents in parallel worktrees, with Orca Bots, remote servers and iOS/Android companions
- [POML](./poml.md) — Microsoft's Prompt Orchestration Markup Language for structured prompts, data embedding, styling, and Python/Node SDKs
- [PromptBranch](./promptbranch.md) — Local-first prompt library with version branches, multi-model runs, LLM-judge ratings, and a human-approved MCP server
- [PromptKit](./promptkit.md) — Microsoft's MIT-licensed library of composable personas, protocols, formats, and task templates for engineering prompts
- [PromptLayer](./promptlayer.md) — Prompt registry, evaluation and observability platform that shut down permanently on 2026-12-22; dashboard and API are offline
- [PromptPro](./promptpro.md) — Apache-2.0 local prompt library for macOS and Linux with version history, browser extension, CLI, MCP server and A/B testing
- [Prompty](./prompty.md) — Microsoft prompt asset format and SDKs for managing, debugging, and evaluating LLM prompts
- [Qoder](./qoder.md) — Agentic coding platform with credit-based plans, repo wiki, cloud agents and bring-your-own-key free tier
- [Qursor](./qursor.md) — Chrome extension that turns annotated UI elements into structured, code-aware context for AI coding agents
- [Qwen Code](./qwen-code.md) — Open-source terminal, IDE and desktop coding agent with memory, skills, subagents and local-model support
- [Recursi](./recursi.md) — Recursively self-improving vibe-coding environment; AGPL-3.0 source on GitHub, with the hosted site offline as of 2026-12-27
- [Repomix](./repomix.md) — CLI that packs an entire repository into a single AI-friendly file for feeding codebases to LLMs
- [rtk](./rtk.md) — Rust CLI shim that rewrites shell command output into condensed form before a coding agent reads it
- [Serena](./serena.md) — Open-source MCP toolkit that gives coding agents semantic code retrieval, symbol editing, and refactoring
- [ShellMate](./shellmate.md) — Desktop SSH and infrastructure workspace with optional AI-assisted diagnostics, host management and team access
- [Sourcery](./sourcery.md) — AI code review and security scanning for GitHub, GitLab, and IDEs, with optional Sentry issue investigation and fixes
- [Streamlit](./streamlit.md) — A Python framework for building data and AI apps with minimal frontend code
- [Superpowers](./superpowers.md) — Composable agent-skills framework encoding a full software development methodology (spec, plan, TDD, subagent-driven implementation) for coding agents
- [Tabby](./tabby-ml.md) — Self-hosted, open-source AI coding assistant: an on-prem alternative to GitHub Copilot with completions and chat
- [TencentDB Agent Memory](./tencentdb-agent-memory.md) — Fully local agent memory hub combining symbolic short-term compression with a layered long-term store and shared skill, wiki and code-graph assets
- [Trae](./trae.md) — AI IDE from ByteDance with agent mode, cloud tasks and dollar-usage quotas per plan
- [unrefuse](./unrefuse.md) — Plugin for Pi, Claude Code and OpenCode that detects refusals and reruns the turn on another provider or model
- [Vaani](./vaani.md) — Open-source macOS dictation app with a global hotkey, AI formatting and a choice of cloud or on-device transcription
- [Vellum](./vellum.md) — Commercial platform to build LLM apps — prompt/workflow authoring, evaluation, versioning, and deployment via a visual builder plus SDK
- [Warp](./warp.md) — Agentic terminal and software-factory platform with cloud sandboxes and usage-based agent hours
- [Windsurf](./windsurf.md) — Agentic AI code editor built around Cascade, a context-aware agent that keeps working across your whole repo
- [Zed](./zed.md) — High-performance code editor with collaboration and Agent Client Protocol support for external coding agents
- [zerostack](./zerostack.md) — Lightweight coding agent written in Rust, optimized for memory footprint, rapid execution, and low-overhead local tool use
