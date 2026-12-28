---
id: redamon
name: RedAmon
version_tracked: "v8.0.7"
artifact_type: platform
category: agents
subcategory: platforms
description: "Self-hosted AI penetration-testing platform that maps attack surfaces in Neo4j and runs LangGraph agents behind approval gates"
github_url: "https://github.com/samugit83/redamon"
license: MIT
primary_language: Python
org_or_maintainer: samugit83
tags: [agents, security, graphs, self-hosted, tool-use]
maturity: beta
cost_model: open-source
github_stars: 3987
github_stars_last_30d: 37
trending_score: 33
last_commit: "2026-12-18"
docs_url: "https://www.redamon.org/"
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [general-purpose]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [community-driven, actively-maintained]
ecosystem_role:
  - "Agentic offensive-security platform combining parallel reconnaissance, a Neo4j attack graph and human-approved exploitation"
best_for:
  - "An authorized security team wants a self-hosted lab that turns recon output into a graph and lets an agent plan exploitation steps"
  - "You need multi-user access, rules-of-engagement checks, approval gates and append-only audit records around penetration-testing agents"
  - "You want to run local models when target data cannot leave the environment"
avoid_if:
  - "You are not explicitly authorized to test the target systems; RedAmon automates offensive actions and is not a passive scanner"
  - "You need a lightweight library to add tool calls to an existing agent; RedAmon is a Dockerized platform with Neo4j, PostgreSQL and a web app"
  - "Your host cannot run several Docker services, a Kali sandbox and optional GVM/OpenVAS scanning"
upstream_dependencies: []
downstream_consumers: []
alternatives: [strix]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: samugit83/redamon README and redamon.org; MIT, Docker, Neo4j graph, approval gates and fix PRs confirmed (3,950 stars, push 2026-12-18). Independent: Ostorlab comparison (https://blog.ostorlab.co/8-open-source-ai-pentest-tools-2026.html) reports deepest attack chain on vulnbank. No hands-on run; authorized-use limits noted."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

RedAmon is a self-hosted platform for AI-driven penetration testing. It maps a target's attack surface into a graph, lets a LangGraph-based agent reason over that graph, runs exploitation tools from a Kali sandbox under human approval gates, and can turn fixes into pull requests. The project is aimed at authorized security assessments on infrastructure the operator controls.

## Why it's in the Arsenal

Security testing is a high-risk test case for agent systems because the agent's actions are intrusive and need a durable evidence trail. RedAmon makes the whole loop explicit: parallel reconnaissance feeds a graph database, the agent reasons over that state, and approvals, rules of engagement and audit records constrain execution. It is a useful reference for graph-grounded agents that act on external systems rather than only producing text.

## Architecture

The README organizes the platform around six pillars. A parallel fan-out and fan-in recon pipeline starts from a domain, IP address, CIDR range or batch of domains; subdomain discovery, port scanning, Nmap service detection and NSE scripts, HTTP probing, resource enumeration and vulnerability detection run concurrently through a ThreadPoolExecutor, while a background thread updates the graph database. Results are stored in Neo4j as a queryable attack graph, with PostgreSQL holding platform state and a Next.js web app providing the user interface.

A LangGraph agent orchestrates the assessment by querying that graph and calling MCP tool servers and a plugin runner. Exploitation executes from a Kali sandbox with human approval gates, and the system can create pull requests for fixes. Multiple users and tenants are supported with role-based access control, rules-of-engagement enforcement and append-only audit trails. The security documentation says a filtering Docker broker sits between the orchestrator and the host Docker socket, using an image allowlist and blocking privileged containers, host-root binds and dangerous capabilities. GVM/OpenVAS scanning is optional; white-box mode and secret-scanning modules extend the base black-box workflow.

## Ecosystem Position

RedAmon competes with Strix and other autonomous pentest agents, and overlaps with graph-based attack-surface tools. Compared with Strix, RedAmon is more of a platform: Neo4j graph, multi-tenant web UI, Docker isolation, GVM integration and rules-of-engagement controls are bundled. Compared with a general agent framework such as LangGraph, it supplies the security-specific graph, tools and approval model rather than leaving them to the developer. It is not an evaluation benchmark or a vulnerability scanner alone; the agent and exploitation loop are the center of the design.

## Getting Started

The README recommends cloning with submodules so the documentation navigator is available, then running the installer and starting the agent service with Docker Compose. An admin account is created and configuration is completed in the web app. The lighter start skips GVM/OpenVAS; the full stack takes roughly 30 minutes on first boot according to the README. Run this only in a lab or against systems covered by explicit written authorization.

```bash
git clone --recurse-submodules https://github.com/samugit83/redamon.git
cd redamon
# Follow README prerequisites and installer, then:
docker compose up -d agent
```

Review the deployment posture, network bindings, target scope and rules of engagement before the first scan. The project's security posture and threat-model documents are linked from the README.

## Key Use Cases

1. **Authorized external assessment**: graph a domain or CIDR range, inspect the attack surface and let the agent propose and execute validated steps behind approval gates.
2. **White-box code review**: combine source access with the attack graph to identify reachable vulnerabilities and generate fix pull requests.
3. **Security lab training**: run the stack in an isolated network to study agent planning, tool use and approval design for offensive workflows.

## Strengths

- Recon results become a queryable Neo4j graph that the agent can reason over instead of relying only on a flat text report.
- Human approval gates, rules-of-engagement enforcement and audit trails fit security work better than an unconstrained autonomous loop.
- Dockerized services and a dedicated Docker broker reduce host exposure compared with running offensive tools directly.
- Supports local models for environments where target data cannot leave the network.

## Limitations

- This is offensive software. Unauthorized use can be illegal and harmful, and misconfigured scope can cause real damage.
- The stack is resource-heavy: Neo4j, PostgreSQL, a Next.js app, sandbox containers and optional GVM/OpenVAS take time and memory to operate.
- Recon coverage still depends on the underlying tools and target reachability; an incomplete graph leads to incomplete agent decisions.
- Agent-generated findings and exploits need expert review; the platform's approval gates reduce risk but do not prove correctness.
- The project is community-driven and relatively young, so test upgrades and pin container images in any repeatable engagement.

## Relation to the Arsenal

RedAmon belongs in agent-systems near Strix and the security-focused entries in the tools and observability verticals. Use it when graph state and approval gates are required for an autonomous security workflow. For safer general-purpose automation, compare it with Ruflo or Omnigent; those systems orchestrate work but do not supply offensive tooling or a rules-of-engagement model.

## Resources

- [Website and documentation](https://www.redamon.org/)
- [GitHub repository](https://github.com/samugit83/redamon)
- [White-box mode guide](https://github.com/samugit83/redamon/wiki/White-Box-Mode)
