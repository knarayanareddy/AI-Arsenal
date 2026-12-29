---
title: "Benchmarks and Evals"
section: "projects/benchmarks-and-evals"
auto_generated: false
---

# Benchmarks and Evals

## What belongs here

Evaluation harnesses, LLM observability/tracing platforms, and RAG-specific evaluation frameworks — the tooling that tells you whether your AI system is working correctly, safely, or efficiently.

## What does NOT belong here

Data-labeling tools for building training data belong in [Data and Retrieval](../data-and-retrieval/_index.md); this folder is about judging behavior after the fact, not producing training data.

## Relation to the Tools vertical

Several entries here have a corresponding tool entry under `content/tools/evaluation-and-observability/` covering usage-oriented job guidance (e.g. langsmith, langfuse-prompts). Check each entry's `corresponding_tool_entry` field.

## Decision guidance

Before selecting an evaluation/observability platform:
- Key question to ask: do I need RAG-specific metrics (favor Ragas/DeepEval), general tracing (favor Langfuse/LangSmith/Phoenix), or OpenTelemetry-native instrumentation (favor OpenLIT/OpenLLMetry)?
- If you need usage guidance rather than architectural depth: see [tools/evaluation-and-observability/](../../tools/evaluation-and-observability/_index.md)
- See [Choose an Eval Framework](../../architectures/evaluation-strategy/choose-eval-framework.md) and [Choose an Observability Tool](../../architectures/evaluation-strategy/choose-observability-tool.md) for cross-cutting guidance

## Projects in this category

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Benchmarks And Evals in This Phase

### Recently Added

- [BenchSage](./benchsage.md)
- [CADFlow](./cadflow-bench.md)
- [Cyber-Jev-Bench](./cyber-jev-bench.md)
- [DogmaBench](./dogmabench.md)
- [EvolvingResearch](./evolvingresearch.md)
- [RSIBench](./rsibench.md)
- [tool-eval-bench](./tool-eval-bench.md)
- [WorldAAKit](./worldaakit.md)
- [AgentCompass](./agentcompass.md)
- [AgentEvals](./agentevals.md)

### Most Popular

- [iFixAi](./ifixai.md) — ⭐ 47334
- [Langfuse](./langfuse.md) — ⭐ 39106
- [Opik](./opik.md) — ⭐ 23608
- [DeepEval](./deepeval.md) — ⭐ 20509
- [Ragas for RAG Evaluation](./ragas-rag-evaluation.md) — ⭐ 16694
- [Phoenix](./phoenix.md) — ⭐ 12825
- [AiSOC](./aisoc.md) — ⭐ 9668
- [Harbor](./harbor.md) — ⭐ 8422
- [OpenCompass](./opencompass.md) — ⭐ 7723
- [OpenLLMetry](./openllmetry.md) — ⭐ 7603

### Browse All

- [Agenta](./agenta.md) — Self-hostable workspace where you build agents by chatting with them, then share them with a team and run them in the background on schedules or events
- [AgentCompass](./agentcompass.md) — Agent evaluation infrastructure that decouples model, benchmark, harness, and environment into composable modules
- [AgentEvals](./agentevals.md) — Evaluators for agent trajectories, including strict, unordered, subset, and LLM-as-judge checks on tool-call paths
- [Agentic Radar](./agentic-radar.md) — Security scanner and visualizer for LLM agent workflows that scans, hardens prompts, and tests for vulnerabilities
- [AiSOC](./aisoc.md) — A Docker Compose security operations center that normalizes telemetry, runs a rule library, and audits LLM triage step by step
- [openinference](./arize-ai-openinference.md) — OpenTelemetry semantic conventions and instrumentors for generative-AI spans, so LLM calls carry standard attributes regardless of which SDK issued them
- [attackgen](./attackgen.md) — Generates tailored incident-response exercise scenarios from threat-actor profiles and MITRE ATT&CK or ATLAS technique sets
- [AutoCVE](./autocve.md) — A multi-agent platform that audits source code for reportable vulnerabilities and produces CVE-ready findings with reproduction steps
- [BenchSage](./benchsage.md) — Four-role agent pipeline that turns a plain-language request into an executable agent benchmark using 269 distilled skills
- [BigCodeBench](./bigcodebench.md) — Code-generation benchmark testing diverse function calls and complex instructions across 139 libraries — the harder successor to HumanEval
- [Braintrust](./braintrust.md) — TypeScript SDK that emits traces, runs scored evals and wraps OpenAI, LangChain, OpenTelemetry and Temporal code for the Braintrust platform
- [CADFlow](./cadflow-bench.md) — Multimodal agent benchmark of 130 professional FreeCAD and KiCad assignments graded against 5,173 functional, engineering, and visual criteria
- [Claw-Eval](./claw-eval.md) — Human-verified agent benchmark and harness with 300 tasks, 2,159 rubrics, and Pass^3 scoring across completion, safety, and robustness
- [Coze Loop](./coze-loop.md) — Open-source platform for prompt development, agent debugging, evaluation, monitoring, and lifecycle optimization
- [cve-mcp-server](./cve-mcp-server.md) — A FastMCP server exposing 28 security tools across 24 APIs behind one triage_cve call that computes a composite risk score
- [Cyber-Jev-Bench](./cyber-jev-bench.md) — Cybersecurity decision benchmark with separate text and vision leaderboards, seven core domains, and offline scoring tools
- [DeepEval](./deepeval.md) — A pytest-shaped evaluation framework for LLM apps, with RAG, agent-trajectory and multimodal metrics in one Apache-2.0 Python library
- [DogmaBench](./dogmabench.md) — Execution-grounded benchmark of 46 biomolecular research tasks across DNA, RNA, protein, and cross-modal workflows
- [evalplus](./evalplus-evalplus.md) — Hardened successor to HumanEval and MBPP that adds far more test inputs to catch solutions passing weak tests
- [EvolvingResearch](./evolvingresearch.md) — Multi-turn deep research benchmark with 150 tasks and 543 turns that test adaptation to deepening, withdrawal, and direction changes
- [Future AGI](./future-agi.md) — Open-source platform for tracing, evaluating, simulating, and improving AI agents with datasets, gateway, and guardrails
- [gBench](./gbench.md) — Gemma and open-model benchmark harness covering serving performance, academic evals, golden smoke tests, and agentic quality
- [Harbor](./harbor.md) — Framework from the Terminal-Bench creators for running, building, and scaling agent benchmarks across local Docker and cloud sandboxes
- [Helicone](./helicone.md) — Apache-2.0 AI gateway plus observability: one base-URL change covers 100+ providers with routing, fallbacks, cost tracking and sessions
- [evaluate](./huggingface-evaluate.md) — A metrics registry where each metric declares the columns it needs, so a score is computed the same way in every project that uses it
- [iFixAi](./ifixai.md) — Independent auditor for AI agents that simulates a workday, sends policy-challenging requests, and grades every response
- [Inspect Evals](./inspect-evals.md) — Curated collection of Inspect AI evaluations spanning safety, coding, reasoning, and domain benchmarks
- [Langfuse](./langfuse.md) — Open-source LLM observability platform for traces, evals, prompts, metrics, and datasets
- [LangSmith](./langsmith-platform.md) — LangChain's observability, evaluation, prompt and agent-deployment platform — cloud by default, self-hosted on the enterprise plan
- [LightEval](./lighteval.md) — Hugging Face's all-in-one LLM evaluation toolkit for running benchmarks across multiple inference backends with reproducible
- [lmms-eval](./lmms-eval.md) — Multimodal evaluation toolkit spanning text, image, video, and audio tasks and model adapters
- [Lunary](./lunary.md) — Closed-source LLM observability platform for chatbot analytics, prompt templates and agent tracing — sold as SaaS at $20/user/month or self-hosted in your VPC
- [mcpkernel](./mcpkernel.md) — An MCP and A2A gateway that enforces policy, tracks taint, sandboxes tool calls, and signs audit records with Sigstore attestations
- [medusa](./medusa.md) — A single-binary security scanner with over forty thousand patterns targeting AI apps, agents, MCP servers, and leaked credentials
- [MLE-bench](./mle-bench.md) — Benchmark for machine-learning engineering agents built from 75 Kaggle competitions, with automated grading and medal-based scoring
- [MTEB](./mteb.md) — The Massive Text Embedding Benchmark — the standard evaluation suite and leaderboard for embedding and reranker models across 1000+ tasks
- [olmo-eval](./olmo-eval.md) — Evaluation workbench for language models with composable tasks, suites, harnesses, and vLLM, SGLang, or LiteLLM backends
- [OpenCompass](./opencompass.md) — LLM evaluation platform that runs 100+ benchmark datasets against local and hosted models under one configuration
- [OpenEvals](./openevals.md) — Ready-made LLM-as-judge and code evaluators for LLM applications, with Python and TypeScript packages and LangSmith integration
- [OpenLIT](./openlit.md) — Apache-2.0, OpenTelemetry-native platform for agent tracing, evals, guardrails, prompt management and GPU cost monitoring
- [OpenLLMetry](./openllmetry.md) — OpenTelemetry instrumentation for GenAI and LLM applications from Traceloop
- [Opik](./opik.md) — Open-source Comet platform for LLM tracing, evaluation, prompt optimization, and dashboards
- [OrcaReplay](./orcareplay.md) — Record, replay, fork, and debug AI agent runs offline, including byte-for-byte replay and model comparison at any step
- [Phoenix](./phoenix.md) — Arize Phoenix open-source observability and evaluation platform for LLM, RAG, and agent systems
- [Pipelock](./pipelock.md) — AI-agent firewall for MCP, A2A, HTTP, and WebSocket egress with exfiltration and SSRF controls
- [Ragas for RAG Evaluation](./ragas-rag-evaluation.md) — Evaluation framework for measuring retrieval-augmented generation quality and regressions
- [RSIBench](./rsibench.md) — Benchmark that tests whether coding agents can rewrite their own harness from task trajectories and generalize gains to held-out tasks
- [secure-code-game](./secure-code-game.md) — A browser-based in-editor game where players secure a simulated AI agent across four self-contained seasons
- [SWE-bench Pro](./swe-bench-pro-os.md) — Long-horizon software-engineering benchmark with 642 validated V2 tasks across 11 repositories and containerized, locked-protocol grading
- [SWE-bench](./swe-bench-swe-bench.md) — Real GitHub issues paired with hidden fail-to-pass and pass-to-pass test suites, and the harness that turns a patch into a resolution rate
- [SWE-smith](./swe-smith.md) — Toolkit and 52k-instance dataset for generating synthetic SWE-agent training tasks from GitHub repositories
- [Terminal-Bench](./terminal-bench.md) — Benchmark measuring AI agents on real end-to-end tasks in a sandboxed terminal environment, from compiling code to training models
- [tool-eval-bench](./tool-eval-bench.md) — Deterministic CLI benchmark for tool calling, KV-cache behavior, throughput, and quant drift across local and hosted LLM serving stacks
- [Tracely](./tracely.md) — Trace-native CI/CD for AI agents that turns production failures into regression tests and release gates
- [guidellm](./vllm-project-guidellm.md) — Benchmark driver that sweeps concurrency against a live endpoint and reports the first-token and inter-token latency a real user waits on
- [VLMEvalKit](./vlmevalkit.md) — Open-source evaluation toolkit for vision-language models with one-command benchmark runs and exact or LLM-extracted scoring
- [VulnClaw](./vulnclaw.md) — An autonomous penetration-testing CLI that runs recon, discovery, exploitation, and reporting from natural language with evidence-gated output
- [WorldAAKit](./worldaakit.md) — Open evaluation toolkit for world models across visual understanding, generation, interactive response and robotics tracks
