---
id: quantdinger
name: QuantDinger
version_tracked: null
artifact_type: platform
category: agents
subcategory: platforms
description: "Self-hosted agentic trading OS with a Python strategy API, backtesting, paper and live broker execution and an MCP gateway"
github_url: "https://github.com/OpenByteInc/QuantDinger"
license: Apache-2.0
primary_language: Python
org_or_maintainer: OpenByteInc
tags: [agents, self-hosted, tool-use, planning, data]
maturity: beta
cost_model: open-source
github_stars: 14726
github_stars_last_30d: 36
trending_score: 33
last_commit: "2026-12-28"
docs_url: "https://github.com/OpenByteInc/QuantDinger/tree/main/docs"
demo_url: "https://ai.quantdinger.com"
paper_url: null
paper_id: null
phase: agent-system
domain: [general-purpose]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [org-backed, actively-maintained, community-driven]
ecosystem_role:
  - "Operator-controlled trading workspace where AI research agents, Python strategy code and broker execution share audited state"
best_for:
  - "A small trading team wants AI research, Python indicators, backtesting and paper or live execution in one self-hosted stack"
  - "You need an agent gateway or MCP interface that keeps automated trading paper-only by default and requires server-side approval for live orders"
  - "You want broker credentials, strategy code and market data to stay on infrastructure you operate"
avoid_if:
  - "You are looking for a simple backtesting library or notebook toolkit; QuantDinger is a multi-service platform with PostgreSQL, Kafka and Redis"
  - "You cannot operate production infrastructure securely or cannot accept the financial risk of automated trading"
  - "You need a broker or exchange integration that is not supported by the current release"
upstream_dependencies: []
downstream_consumers: []
alternatives: [vibe-trading]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: OpenByteInc/QuantDinger README, docs and ai.quantdinger.com; v5 stack, Strategy API and MCP tools confirmed (Apache-2.0, 14.6k stars). Independent: Moon The Train review (https://moonthetrain.com/lab/quantdinger-review) of v5.4.1 confirms backtest design and then-live-risk gaps. No trading test; metadata via GitHub API."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

QuantDinger is an open-source, self-hosted trading platform for independent traders and small teams. It combines multi-provider AI research, Python indicator and strategy development, server-side backtesting, paper and live execution across crypto exchanges and traditional brokers, and web, mobile, API, Agent Gateway and MCP access. Market data, strategy code, broker credentials and deployment stay under the operator's control.

## Why it's in the Arsenal

Most "agentic" systems stop at text or code. QuantDinger is an example of an agent platform with real side effects: an AI agent can research a market and propose a strategy, but orders pass through separate evaluator, risk and broker workers with auditing. The split between untrusted strategy code and privileged trading authority makes it a strong reference for domain-specific agents that touch money, exchanges or other regulated actions.

## Architecture

The default Docker Compose stack separates request handling, trading, strategy evaluation and finite jobs. A Flask API reads and writes durable state in PostgreSQL and uses Redis for cache and job queues; Celery workers run finite jobs. Closed bars flow through Kafka to a strategy dispatcher and evaluator, which write validated order intents and checkpoints back to PostgreSQL. A trading worker owns broker sessions and automated order submission, reconciles orders and fills, and writes runtime state back to the database.

Indicator code, Strategy API V2 discovery, backtests and live callbacks execute in credential-free child processes. The trusted workers keep database, credential, reconciliation and exchange-order authority. The security model uses leases, heartbeats and fencing tokens for long-running strategy ownership, encrypts broker credentials and MFA secrets, hashes and scopes agent tokens, and defaults agent trading to paper-only; live access requires both a token and server-side authorization. Untrusted-code execution fails closed unless Linux seccomp and Landlock confinement can be activated. The README also lists a community indicator and strategy library, optional pre-trade decision filters, observability features and Codex/MCP integrations.

## Ecosystem Position

QuantDinger overlaps with trading automation frameworks and with Vibe-Trading, another agentic trading project in the catalog. Compared with a generic agent framework, QuantDinger supplies the broker adapters, backtest runner, strategy API and risk boundary that a trading agent needs. Compared with a charting or notebook workflow, it adds durable job orchestration and a live-trading worker with explicit separation from untrusted strategy code. It is not a market-data vendor or a broker; live capability depends on supported venues and credentials, and it does not promise profitability.

## Getting Started

The README offers prebuilt Docker images, a source build and an AWS Marketplace deployment. The source path clones the repository and runs Docker Compose; the hosted try page is available at ai.quantdinger.com. After startup, complete administrator and settings notes from the README, connect an AI provider and a market-data or broker account in paper mode, and verify that agent tokens cannot place live orders until server-side authorization is deliberately enabled.

```bash
git clone https://github.com/OpenByteInc/QuantDinger.git
cd QuantDinger
docker compose up -d --build
```

Start with paper trading. Confirm that PostgreSQL state, the credential encryption key and broker secrets are backed up and not exposed through the default loopback-only ports.

## Key Use Cases

1. **AI-assisted strategy research**: ask an AI provider or MCP agent to inspect fundamentals, filings or news, then turn the idea into a Python strategy and backtest it.
2. **Paper-trading agent evaluation**: give an agent a scoped gateway token and observe its order intents without granting live broker authority.
3. **Self-hosted strategy operations**: run Python strategies on a schedule with durable jobs, reconciliation and audit records on your own server.

## Strengths

- Clear separation between credential-free strategy sandboxes and the trusted trading worker that owns broker sessions.
- Paper-only default for agent trading plus server-side authorization for live access is a sound safety posture for an AI trading product.
- Durable state, Kafka eventing and worker separation support long-running strategies and reconciliation.
- Multiple access surfaces, including web, mobile H5, API, Agent Gateway and MCP, share the same platform.

## Limitations

- Automated trading can lose money quickly. The platform's controls reduce operator and code-execution risk but do not validate strategy quality or protect against market losses.
- Running PostgreSQL, Kafka, two Redis instances, workers and the API is substantial operational overhead compared with a single-process backtester.
- Broker and exchange behavior varies; reconciliation bugs or unsupported order types remain possible and require monitoring.
- The platform is still evolving, and published performance or quality claims from the project have not been independently reproduced for this entry.
- Live access requires careful secret management; the default loopback binding is not a substitute for TLS, host hardening and network access control.

## Relation to the Arsenal

QuantDinger sits in agent-systems beside Vibe-Trading and other autonomous agent platforms. It is a domain-specific example of agent authority boundaries, with observability, audit and risk separation that general orchestration tools usually leave to the operator. Pair it with guardrail and tracing entries when an agent can influence orders, and with strategy research sources rather than treating AI output as investment advice.

## Resources

- [Repository documentation](https://github.com/OpenByteInc/QuantDinger/tree/main/docs)
- [Hosted demo](https://ai.quantdinger.com)
- [GitHub repository](https://github.com/OpenByteInc/QuantDinger)
- [License](https://github.com/OpenByteInc/QuantDinger/blob/main/LICENSE)
