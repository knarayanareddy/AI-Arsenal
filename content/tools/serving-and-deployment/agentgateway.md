---
id: "agentgateway"
name: "agentgateway"
type: "tool"
job: ["production-serving","deployment"]
description: "Rust proxy that routes LLM, MCP and A2A traffic through one self-hosted or Kubernetes gateway"
url: "https://agentgateway.dev"
cost_model: "freemium"
pricing_detail: "Apache-2.0 core is free to self-host; an Enterprise edition is offered under a commercial agreement."
tags: ["routing","mcp","agents","kubernetes"]
maturity: "production"
stack: ["rust"]
free_tier: true
free_tier_limits: "Standalone and Kubernetes editions are free under Apache-2.0; enterprise features and support are licensed separately."
self_hostable: true
open_source: true
source_url: "https://github.com/agentgateway/agentgateway"
docs_url: "https://agentgateway.dev/docs/"
github_url: "https://github.com/agentgateway/agentgateway"
alternatives: ["mcp-context-forge","toolhive","ai-gateway"]
integrates_with: ["litellm","mcp-context-forge","toolhive"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "recommended"
verdict_rationale: "Strong default for one self-hosted data plane over LLM, MCP and A2A traffic, if the team can operate a gateway."
status: "active"
phase: "serving-and-deployment"
audience: ["production","prototype"]
best_when: ["You need one governed endpoint in front of model providers, MCP servers and agent-to-agent services instead of wiring each client separately.","Your platform team already runs Kubernetes and wants Gateway API resources, JWT or API-key auth and per-tool policies on agent traffic."]
avoid_when: ["You want a vendor-managed SaaS gateway with no proxy or Kubernetes operations, because agentgateway is self-hosted software you run and upgrade.","You only call one model API from one app, where the proxy adds configuration and a network hop without enough routing or policy benefit."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against agentgateway.dev docs and independent Pondhouse tutorial/test (https://www.pondhouse-data.com/blog/agentgateway-mcp-llm-gateway-tutorial, 2026-12-08). GitHub live check 2026-12-25: 7,049 stars, last commit 2026-12-24, Apache-2.0. Standalone/Kubernetes; MCP/A2A/LLM routing; 0.29ms median overhead in test. No hands-on benchmark here."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

agentgateway is a proxy for agent traffic. It accepts requests from clients and routes them to model providers, MCP servers or other agents over A2A, with authentication and policy at the gateway. It runs as a standalone binary or Docker container, or on Kubernetes with a controller and Gateway API resources.

## Why It's in the Arsenal

Most agent stacks end up with separate credentials, endpoints and policy checks for models and tools. agentgateway puts those concerns in one data plane while keeping the self-hosted deployment model that platform teams already know.

## Key Features

- One endpoint for LLM provider calls, MCP tool calls and A2A traffic.
- Standalone binary, Docker image and Kubernetes controller deployment modes.
- JWT, API-key and OAuth-based access controls, RBAC and rate limiting.
- Per-tool policy enforcement and CEL-based authorization rules.
- Open-source Apache-2.0 core with an enterprise edition.

## Architecture / How It Works

The data plane parses incoming HTTP, MCP and A2A requests, applies authentication and routing rules, then forwards them to a configured backend. In Kubernetes mode a built-in control plane watches Gateway API resources and updates routes dynamically; standalone mode reads local configuration. The proxy is written in Rust and exposes an OpenAI-compatible path for model traffic alongside MCP transports.

## Getting Started

For a local trial, run the standalone binary or Docker image and add model and MCP backends to its configuration. For cluster use, install the Kubernetes controller and Gateway API resources, then point clients at the gateway endpoint. The docs include an llms.txt and setup skills for coding agents; verify the current image tag and resource names before production.

## Use Cases

- Centralizing provider API keys and model routing for several internal agent applications.
- Giving a coding agent an MCP endpoint that exposes only an approved subset of tools.
- Connecting agents across services with A2A while keeping auth and rate limits at one boundary.

## Strengths

- The proxy covers three protocols that normally need separate glue: OpenAI-style model APIs, MCP and A2A.
- Self-hosting keeps credentials and traffic inside your network and avoids a third-party control plane.
- Kubernetes integration uses Gateway API concepts rather than a bespoke CRD-only model.
- The Rust data plane is designed for low overhead and runs as a single binary outside clusters.

## Limitations / When NOT to Use

You operate the proxy, its upgrades and its configuration. There is no managed service bundled with the open-source edition, and advanced governance functions may require the enterprise edition. Kubernetes mode adds controller and Gateway API dependencies, while standalone mode leaves high availability and rolling upgrades to you. A gateway is not a tool registry or an evaluation system, so catalog discovery and quality checks still need separate tooling.

## Integration Patterns

- Put agentgateway in front of MCP servers and provider APIs, then give each client a scoped credential instead of backend keys.
- Combine with LiteLLM or direct provider backends when you want model routing behind the same endpoint that serves MCP tools.
- Use per-tool CEL policies to deny destructive MCP tools for read-only agents while allowing them for privileged workflows.
- Emit gateway logs and metrics into your existing monitoring stack so policy denials and backend failures are visible.

## Resources

- [Documentation](https://agentgateway.dev/docs/)
- [GitHub repository](https://github.com/agentgateway/agentgateway)
- [Product site](https://agentgateway.dev)

## Buzz & Reception


Pondhouse tested agentgateway v1.8.1 locally on 2026-12-08, measuring 0.29 ms median overhead with JWT checks, role rules and Prometheus metrics active. agentgateway's docs and repository remain the official source; no hands-on benchmark was run for this entry.

