---
id: nod
name: Nod
type: tool
job:
  - orchestration
description: Open-source personal AI agent desktop application built with Electron and TypeScript that executes multi-step web and system tasks using LLM vision and local c…
url: https://github.com/n8n-io/nod
cost_model: open-source
pricing_detail: Apache-2.0 licensed software. Requires user-provided LLM API credentials (e.g., Anthropic Claude 3.5 Sonnet, OpenAI GPT-4o) or a locally running LLM instance.
tags:
  - agents
  - tool-use
  - mcp
  - local
maturity: alpha
stack:
  - typescript
free_tier: true
self_hostable: true
open_source: true
added_date: '2026-11-21'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: watching
verdict_rationale: Nod provides a compelling local-first architecture for OS and web automation via multi-modal vision and MCP protocols, backed by the n8n ecosystem.
status: active
phase: orchestration
audience:
  - prototype
best_when:
  - You need an open-source, privacy-preserving desktop agent that acts locally to complete web interactions, chase invoices, or orchestrate workflows via standard messaging clients like Telegram or WhatsApp.
avoid_when:
  - You require deterministic enterprise RPA with sub-second SLA requirements, zero-human-supervision execution of destructive financial actions, or headless background worker pools running on minimal Linux server instances.
github_url: https://github.com/n8n-io/nod
docs_url: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official github.com/n8n-io/nod checked: Apache-2.0 research preview personal agent with its own browser and Linux workspace plus server-side permission checks. Independent review by andrew.ooo (Nov 2026) https://andrew.ooo/posts/nod-review-n8n-open-source-personal-agent confirms architecture, rapid release cadence and preview limits."
---

## Overview

Architecturally, Nod leverages foundation models with strong visual reasoning capabilities (such as Anthropic Claude 3.5 Sonnet or OpenAI GPT-4o) to evaluate screen state, synthesize mouse and keyboard primitives, and drive arbitrary web interfaces. By default, it operates with strict local control: execution runs locally on the host machine, user credentials remain within local storage, and remote interfaces like Telegram or WhatsApp bots interact with the local agent process through secured hooks.

## Why It's in the Arsenal

Unlike cloud-hosted AI autonomous agents that demand uploading auth cookies and session tokens to vendor servers, Nod enforces a local-first security boundary. Browser automation and desktop interaction occur in the user's native environment, mitigating data leak risks for sensitive tasks like managing subscriptions or retrieving financial invoices.

Nod integrates directly into the n8n automation lineage while adopting modern open standards like Model Context Protocol (MCP). This design allows engineers to extend the agent's action capabilities using standard JSON-RPC tool definitions, bridging multi-modal LLM reasoning with existing n8n webhooks and local system execution environments.

## Key Features

Multi-Modal OS & Web Automation: Translates intent into OS-level mouse movements, keystrokes, and web driver DOM actions using LLM vision feedback loops.

Human-in-the-Loop Safeguards: Implements explicit consent primitives ('asks before it acts') to intercept non-deterministic or high-risk tool calls prior to execution.

Extensible Messaging Interfaces: Bridges desktop automation routines to remote chat channels, including Telegram Bot and WhatsApp Bot bindings.

Local-First Cryptographic & Token Storage: Keeps session keys, model parameters, and local file access contained within the desktop application sandbox.

Model Agnostic Configuration: Supports direct integration with Anthropic, OpenAI, and local LLM endpoints (via Ollama or OpenAI-compatible local gateways).

## Architecture / How It Works

Nod is an open-source, local-first personal AI agent developed by n8n-io. Built using Electron and TypeScript, Nod runs directly on the user's workstation to combine OS-level computer use, browser automation, and multi-modal Model Context Protocol (MCP) tool bindings into a unified task execution agent.

## Getting Started

Nod is developed at https://github.com/n8n-io/nod. No separate documentation site is recorded for this entry yet — the repository README is the entry point. The recorded implementation stack is typescript; follow the upstream project's own installation instructions for your platform, then adopt it alongside the rest of your Orchestration tooling.


## Use Cases

1. **Scenario**: work that hinges on multi-Modal OS & Web Automation — Translates intent into OS-level mouse movements, keystrokes, and web driver DOM actions using LLM vision feedback loops.
2. **Scenario**: work that hinges on human-in-the-Loop Safeguards — Implements explicit consent primitives ('asks before it acts') to intercept non-deterministic or high-risk tool calls prior to execution.
3. **Scenario**: work that hinges on extensible Messaging Interfaces — Bridges desktop automation routines to remote chat channels, including Telegram Bot and WhatsApp Bot bindings.
4. **Scenario**: work that hinges on local-First Cryptographic & Token Storage — Keeps session keys, model parameters, and local file access contained within the desktop application sandbox.


## Strengths

On the recorded stack (typescript), the concrete case for adopting it is:

Nod provides a compelling local-first architecture for OS and web automation via multi-modal vision and MCP protocols, backed by the n8n ecosystem. However, as an early alpha, tool execution safety and LLM computer-use reliability require strict human-in-the-loop guardrails.


## Limitations / When NOT to Use

High Model Dependency and Token Cost: Operating visual loop feedback systems requires continuous consumption of high-resolution vision tokens, leading to potential latency and high inference costs.

Alpha Stability & Non-Deterministic Execution: Computer-use agents using screen layout inference can fail when UI elements dynamically shift or DOM structures undergo frequent modification.

Resource Footprint: Running an Electron runtime alongside Chromium browser drivers and local IPC event loops requires significant host system memory and CPU budget.

## Integration Patterns

Nod sits at the Orchestration layer of an AI stack, where its primary job is to orchestration. It exposes MCP tool calls for wiring into surrounding systems, and the implementation is primarily typescript.

Ecosystem ties recorded on this entry: mcp.

Pair it with the alternatives and dependencies recorded on this entry when composing a full stack; Nod's own best-fit and avoid-fit conditions are stated under Use Cases and Limitations above.


## Resources

- [Nod](https://github.com/n8n-io/nod)


## Buzz & Reception

Nod has no third-party buzz sources recorded yet — treat any adoption figure as unsourced until a link and a date are attached to this entry. The entry was added 2026-11-21 and last reviewed 2026-11-21; catalog-wide GitHub metrics are refreshed by the scheduled metrics workflow, and this entry picks them up on the next refresh.
