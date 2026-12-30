---
id: buncha-ai
name: Buncha.ai
type: tool
job:
  - production-serving
description: "Self-hosted OpenAI- and Anthropic-compatible AI router for pooling local inference servers with priority queues and sharing"
url: https://github.com/boristsr/buncha.ai
cost_model: open-source
pricing_detail: "Free to self-host under AGPL-3.0-only; no hosted or paid tier is listed, so users pay only for their own hardware and inference."
tags: [inference, routing, caching, streaming, docker, mcp, self-hosted, local, new-arrival]
maturity: beta
stack: [python]
free_tier: true
free_tier_limits: "Full self-hosted router is free under AGPL-3.0-only; no hosted service or paid plan is listed."
self_hostable: true
open_source: true
source_url: https://github.com/boristsr/buncha.ai
docs_url: https://github.com/boristsr/buncha.ai/tree/main/docs
github_url: https://github.com/boristsr/buncha.ai
alternatives:
  - litellm
  - portkey
  - llm-d-tool
integrates_with:
  - llama-cpp
  - vllm-tool
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Feature-rich local router with strong docs, but it was created 2026-12-24 and has no production track record yet."
status: active
phase: serving-and-deployment
audience:
  - prototype
  - production
best_when:
  - "You run several local inference engines and want one OpenAI-compatible endpoint with warm-model preference, connection pinning and failover before the first token."
  - "A small group shares GPU workstations and needs per-key priorities, invite codes and idle-capacity sharing without exposing each engine to the internet."
avoid_when:
  - "You need a vendor-managed router with commercial support and an SLA; buncha.ai is a self-hosted AGPL project with no paid tier."
  - "You operate a high-volume multi-tenant service that cannot accept a single FastAPI process with SQLite state and a Python 3.14 runtime."
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=51068182
    date: '2026-12-26'
    description: "Show HN post for the self-hosted AI router drew 6 points."
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: GitHub README/docs and AGPL-3.0-only licence; repo created 2026-12-24, pushed 2026-12-28, 4 stars; v0.2.1 released 2026-12-27; Show HN 2026-12-26 (item 51068182, 6 points). No hands-on run."
---

## Overview

Buncha.ai is a self-hosted reverse proxy that puts one API in front of multiple local inference engines. It was created on 2026-12-24 and renamed from LLM Router in December 2026. The project targets people who run llama.cpp, LM Studio, oMLX, vLLM, Strata or similar OpenAI-compatible servers at home or in a small team, and who want routing, priorities, connection pinning and sharing without exposing each server to the public internet.

The router exposes both the OpenAI `/v1` API and the Anthropic Messages API from one FastAPI process. A small tunnel agent, distributed as a separate container, lets an engine behind NAT register over an outbound WebSocket. The admin panel is server-rendered with Jinja2, so the main application stays in one Python process backed by SQLite.

## Why It's in the Arsenal

Most routers in the catalogue assume cloud providers or a Kubernetes fleet. Buncha.ai focuses on the messier local case: engines that go offline, unload models when idle, and differ in speed and memory. Its warm-model scoring, connection pinning for prompt-cache reuse and owner-priority sharing are concrete answers to those conditions. It also shows a low-operations deployment model for a self-hosted gateway: one router container, optional tunnel agents and no external database.

The December 2026 releases make it a timely entry. The repository was created on 2026-12-24, a Show HN post followed on 2026-12-26, and v0.2.1 was released on 2026-12-27. The project is early, so it is recorded as a watching entry rather than a default recommendation.

## Key Features

- One endpoint for OpenAI-compatible and Anthropic Messages requests, including chat, Responses, embeddings, images, audio and moderations where supported.
- Virtual models: `any` least-loaded, `preferred_order`, `fastest` measured throughput and custom models editable in the UI.
- Priority queues per server with low, medium and high client-key tiers plus an owner-priority pass.
- Connection pinning and conversation residency to keep multi-turn agent chains on a warm model and server.
- Warm-model state tracking with `ready`, `loading` and `unloaded` states and a warm-handoff gate.
- Failover before the first byte, capability-gap failover and cancel-on-disconnect.
- Tunnel mode using an outbound WebSocket agent for engines behind NAT.
- Admin REST API, JSON/YAML config import/export and a bundled MCP server exposing admin operations as tools.
- argon2id passwords, hashed keys and tokens, Fernet-encrypted upstream engine keys, CSRF tokens and SSRF checks.

## Architecture / How It Works

A request enters the FastAPI process and passes through key authentication, model resolution, candidate scoring, priority-queue admission, an engine slot and upstream dispatch. Routing is a plain HTTP proxy with a transport abstraction: direct mode uses `httpx` to reach an engine, while tunnel mode maps HTTP requests onto WebSocket frames between the router and a tunnel agent. The tunnel protocol sends `hello`, `ping`/`pong`, `req`, `req_data` and `res` frames, with chunked bodies and liveness checks for half-open sockets.

State lives in SQLite in WAL mode with Alembic migrations, plus a background request-log writer. Candidate scoring uses EWMA metrics for tokens per second, total latency, error rate, free capacity and node affinity; time to first byte is measured but not a score term. The proxy streams SSE responses through with keep-alive comments for nginx or Cloudflare idle timeouts, and enforces request body and per-key rate caps before buffering. The README is unusually candid about the design limit: one event loop sized for tens of concurrent streams across a shared pool of local engines.

## Getting Started

The documented quickstart runs the published router image on an internal LAN with Docker. Generate two secrets once, create a data volume and start the container:

```bash
cat > buncha.env <<EOF
BUNCHA_AI_SESSION_SECRET=$(openssl rand -hex 32)
BUNCHA_AI_ENGINE_SECRET=$(openssl rand -hex 32)
EOF
chmod 600 buncha.env
docker volume create buncha-ai-data
docker run -d --name buncha-ai --restart unless-stopped \
  -p 8000:8000 -v buncha-ai-data:/data --env-file buncha.env \
  ghcr.io/boristsr/buncha-ai:latest
docker logs buncha-ai 2>&1 | grep -A6 "First-boot bootstrap"
```

Sign in at `http://localhost:8000` as `admin` with the one-time password from the log, then register an engine or copy the generated tunnel-agent command for a server behind NAT. The repository also documents a Caddy HTTPS setup, a `uv` development path and config-as-code seeding.

## Use Cases

1. **Homelab model pool**: a household with two or three Macs or GPU boxes exposes one endpoint and lets each owner keep priority on their own hardware while donating idle capacity.
2. **Agent loops against one local server**: connection pinning and resident-model batching reduce repeated prefill when an agent sends a long conversation through several tool turns.
3. **Small-team workstation sharing**: a studio gives each project a client key with a priority tier and privacy mode, then caps concurrency per engine.
4. **Hidden engine behind NAT**: a home server runs the tunnel agent and registers with a public router without opening inbound ports.

## Strengths

The routing model matches real self-hosted failure modes instead of assuming a stable data centre. Warm-model preference, connection pinning and SSE keep-alives address concrete symptoms: cold-load latency, prompt-cache thrash and dropped streams through proxies. The security work is more complete than many young gateways: hashed secrets, encrypted upstream keys, a SSRF guard, CSRF tokens and no message-content logging. Documentation is also broad, with separate runbooks for Docker, Caddy, Coolify, security, API gaps and load testing.

## Limitations / When NOT to Use

Buncha.ai is very new: the repository was created on 2026-12-24, the README reports four GitHub stars on 2026-12-28, and there is no long production history to cite. The architecture is one Python 3.14 process backed by SQLite, so it is not aimed at a large multi-tenant SaaS or a horizontally scaled cluster; teams needing that shape should use a distributed gateway. The AGPL-3.0-only licence has network-copyleft obligations for modified deployments, which may matter for commercial hosting. Some admin and API surfaces are intentionally incomplete, and the README points readers to `docs/api.md` for documented gaps. Remote engines need the tunnel agent running, and direct-mode URLs pass through an SSRF guard that can reject unusual private-network setups. The metrics and routing thresholds have not been independently benchmarked here.

## Integration Patterns

Point existing OpenAI SDKs at the router's `/v1` base URL and use a client key; the README says the OpenAI SDKs work unchanged for chat, Responses, embeddings, images, audio and model listing. Anthropic clients can use the same host on the Messages path. For agent administration, connect the bundled MCP server to the router's admin API so an agent can create keys, inspect servers or change policies under the same permissions as an admin user. Use config export/import to seed a new deployment, and run one tunnel agent per remote engine with the generated command. Keep prompts and keys on the local network; the router does not log message contents but the engines and any external tunnel still need their own hardening.

## Resources

- [GitHub repository](https://github.com/boristsr/buncha.ai)
- [Documentation directory](https://github.com/boristsr/buncha.ai/tree/main/docs)
- [Technical plan](https://github.com/boristsr/buncha.ai/blob/main/TechnicalPlan.md)
- [Security and hardening](https://github.com/boristsr/buncha.ai/blob/main/docs/security.md)
- [v0.2.1 release](https://github.com/boristsr/buncha.ai/releases/tag/v0.2.1)
- [Show HN discussion](https://news.ycombinator.com/item?id=51068182)

## Buzz & Reception

A Show HN post for Buncha.ai drew 6 points on 2026-12-26. The project is also visible through its December release history: v0.2.0 on 2026-12-22 and v0.2.1 on 2026-12-27. No third-party review or benchmark was identified; the entry is based on the repository documentation.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
