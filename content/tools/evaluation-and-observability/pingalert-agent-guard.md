---
id: pingalert-agent-guard
name: PingAlert Agent Guard
type: tool
job:
  - security-and-guardrails
  - orchestration
description: Self-hosted open-source control plane that gates agent tool and MCP calls with OPA policy, approvals, kill switches and tamper-evident audit logs
url: https://pingalert.io/agent-guard
cost_model: open-source
pricing_detail: "Apache-2.0 core is free to self-host; enterprise edition needs a signed licence key and is not on sale yet."
tags:
  - security
  - agents
  - mcp
  - guardrails
  - self-hosted
maturity: beta
stack:
  - go
  - python
  - typescript
free_tier: true
free_tier_limits: "Open-source core is free to self-host; local Docker Compose evaluation beta; no hosted service; enterprise edition not on sale yet."
self_hostable: true
open_source: true
source_url: https://github.com/pingalert/agent-guard
docs_url: https://github.com/pingalert/agent-guard/blob/main/docs/beta/BETA.md
github_url: https://github.com/pingalert/agent-guard
alternatives:
  - guardrails-ai
  - nemo-guardrails
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Early beta with a clear self-hosted governance scope and open-source core; one GitHub star and no hosted service make production use premature."
status: active
phase: evaluation-and-observability
audience:
  - prototype
best_when:
  - "You need a self-hosted gateway that decides whether an agent may call a tool or MCP server, with OPA policy, risk checks, human approval and a kill switch in one path."
  - "Your security team wants an audit record of every allowed, denied, steered or approval-gated tool call without sending agent traffic to a vendor cloud."
  - "You are evaluating an agent-governance design for a prototype and can run the local Docker Compose stack and seeded demo tenant."
avoid_when:
  - "You need a production-ready hosted service with an SLA; the project explicitly labels this a local evaluation beta and says it has not run at production scale."
  - "You need enterprise discovery across AWS and Google Cloud, SIEM exports, multi-tenancy or hybrid deployment now, because those features require an enterprise licence that is not on sale yet."
  - "You only need prompt or content guardrails around model input and output, because this product governs agent identity, tool and MCP calls, approvals and audit rather than content moderation."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: pingalert.io/agent-guard, GitHub repo and release v0.1.0-beta.1 (2026-12-17), beta docs and pricing page snippets. Repo created 2026-12-08, 1 star, Apache-2.0 core; beta only, no hands-on run."
buzz_sources: []
---

## Overview

PingAlert Agent Guard is a self-hosted control plane for governing what AI agents do. Agents call tools and models through a gateway, including over MCP, and the control plane checks identity, OPA policy and risk rules before allowing the call. Risky actions can wait for human approval, an operator can stop an agent with a kill switch, and every decision is written to a tamper-evident audit trail. The core is Apache-2.0 and runs as one Go binary with Python and TypeScript SDKs. PingAlert published the first beta release and introductory post on 2026-12-17 and marks the build as a local evaluation beta, not a production release or hosted service.

## Why It's in the Arsenal

Guardrail libraries usually sit inside the model call: they inspect a prompt, a response or a piece of content. Agent Guard sits at the action boundary instead. Its unit is a tool or MCP call with an agent identity, arguments, risk score and approval decision. That fills a different gap for teams building agents that can deploy, delete, pay or change permissions. The design is also honest about its stage: an Apache-2.0 core, an enterprise directory and a demo web UI, with no hosted service. It is worth watching as a reference architecture for identity-aware tool gateways, but the early beta and very small community make it a prototype choice only.

## Key Features

- Agent registry and local shadow discovery, with identity attached to each agent request.
- Tool gateway and MCP enforcement that checks calls before they reach the server and records the decision; a model gateway uses the same action envelope.
- OPA policy engine with policy templates, plus a risk engine that can allow, deny, steer or hold an action for approval.
- Human approvals, kill switches and separation-of-duties controls for risky changes.
- Tamper-evident audit log and evidence trail, with OpenTelemetry export and Python and TypeScript SDKs.
- Two editions in one binary: the open-source core runs without a licence, while a signed offline licence key unlocks enterprise directories and features under a separate licence.

## Architecture / How It Works

Go services under `cmd/` provide the control API, worker and supporting binaries. A policy check happens at the tool, model and MCP gateway boundary: the caller attaches identity and action context, the control plane evaluates OPA policy and risk rules, and the gateway returns a verdict or holds the action in an approval queue. The audit archive stores decision evidence; the local stack builds a MinIO image from upstream source for that archive rather than distributing one. An entitlement check via `GET /v1/edition` reports whether the open-source or enterprise edition is running, and enterprise routes without a licence return a 403 with an `enterprise_licence_required` error. The web UI at `localhost:3000` is explicitly a demo interface with seeded personas; the control API and SDKs are the product surface.

## Getting Started

The beta guide uses Docker Compose and a small Makefile workflow from the repository root:

```bash
git clone https://github.com/pingalert/agent-guard.git
cd agent-guard
make up          # builds the stack and writes a local deploy/local/.env
make seed-dev    # creates one local organization, tenant and admin
make smoke-local # runs endpoint and login-fixture checks
```

For the full demo with seeded agents, approvals and kills, the beta guide adds a MinIO fixture build and a separate demo startup script. The Python client is also published as a pre-release package, `pip install pingalert-agent-guard`, which wraps the Tool Gateway and Model Gateway client and exposes a `Guard` before-tool middleware. Read the beta guide before enabling any flow; the repository states that the beta is tested only on a staging setup.

## Use Cases

1. **Tool-call approval gate**: an agent wants to run a destructive database command. Agent Guard holds the call for a human approver and records who approved it and what exact action was allowed.
2. **MCP server front door**: several agents call internal MCP servers with shared credentials. The gateway puts each call behind identity and OPA policy and writes the decision to the audit trail.
3. **Kill switch during evaluation**: a tester sees an agent loop or an unexpected side effect and stops that agent without revoking every model key the application uses.
4. **Reference architecture**: a platform team wants to study an identity, policy, approval and audit design for agent gateways before building its own control plane.

## Strengths

- The boundary is concrete: identity, policy, tool and MCP gateway, approval, kill switch and audit are separate, named controls rather than one prompt-level filter.
- The open-source core can be evaluated locally without a vendor account, and the repository documents what is not included, including the fact that enterprise features are not on sale.
- One binary with an edition switch and explicit 403 responses for unlicensed enterprise routes makes the open-source versus enterprise boundary testable.
- Python and TypeScript SDKs plus OpenTelemetry export let an agent framework attach to the gateway without adopting a new agent runtime.

## Limitations / When NOT to Use

- The project labels itself a local evaluation build. Its docs say there is no hosted offering and no production-scale testing, and the GitHub repository had one star and a last push on 2026-12-20 when checked on 2026-12-28. Treat it as a design reference and a lab prototype, not a control you put in front of customer actions.
- Installation is heavier than a library. You need Docker Compose, a self-built MinIO image for the audit archive, seeded tenant data and a demo web interface; the project says the control API and SDKs are the product surface, so plan engineering time for the operator experience.
- Several capabilities sit behind an enterprise directory whose licence is described as a draft pending legal review and is not yet offered commercially. Cross-cloud discovery, SIEM export, multi-tenancy and hybrid deployment should not be assumed available in the open-source build.
- It governs actions, not content. Prompt-injection filtering, PII redaction and model-output checks happen elsewhere. Use Guardrails AI or NeMo Guardrails for content policy and a separate observability product for traces; this control plane answers who may call which tool, under what approval and with what audit evidence.
- The code is recent, so there are no independent failure reports, upgrade history or compatibility matrix. Official pages, the repository and the 2026-12-17 release note are the only evidence in this entry; no hands-on run was performed.

## Integration Patterns

- **Gateway in front of MCP**: point agent MCP clients at Agent Guard's gateway instead of the upstream server. The agent keeps its tool schema; the gateway adds identity, policy evaluation, approval and audit around `tools/call`.
- **SDK middleware in an agent framework**: use the Python attach client or before-tool middleware to send an action envelope with each call. The middleware fails closed before any network call when a required telemetry attribute is missing, which is the behavior to test first in a new integration.
- **Approval workflow**: route high-risk actions to the approval queue and separate the requester, approver and auditor personas. The seeded demo flows demonstrate each persona and what it is refused.
- **Comparison**: Guardrails AI and NeMo Guardrails validate or constrain model inputs and outputs; Agent Guard governs actions after the model has chosen a tool. In a production design, pair an action gateway like this with a content guardrail and an observability backend rather than choosing one layer to do both jobs.

## Resources

- [PingAlert Agent Guard product page](https://pingalert.io/agent-guard)
- [Beta guide](https://github.com/pingalert/agent-guard/blob/main/docs/beta/BETA.md)
- [Introducing Agent Guard, 2026-12-17](https://pingalert.io/blog/pingalert-agent-guard-open-source-ai-agent-governance)
- [GitHub repository](https://github.com/pingalert/agent-guard)
- [Beta release v0.1.0-beta.1](https://github.com/pingalert/agent-guard/releases/tag/v0.1.0-beta.1)
- [PyPI package](https://pypi.org/project/pingalert-agent-guard)

## Buzz & Reception

PingAlert published the beta announcement and GitHub release v0.1.0-beta.1 on 2026-12-17. The repository was created on 2026-12-08 and had one star and a last push on 2026-12-20 when checked on 2026-12-28. The launch is recent and small; no independent review or production user report was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
