---
id: 402guard
name: 402Guard
version_tracked: "v0.1.0"
artifact_type: library
category: tooling
subcategory: libraries
description: "MIT pre-payment firewall for AI agents calling HTTP 402 x402 APIs, with spend caps, SSRF checks and fail-closed defaults"
github_url: "https://github.com/oliveiratc/402guard"
license: "MIT"
primary_language: "TypeScript"
org_or_maintainer: "oliveiratc"
tags: [agents, security, guardrails, experimental]
maturity: experimental
cost_model: open-source
github_stars: 1
trending_score: 0
last_commit: "2026-12-27"
docs_url: "https://github.com/oliveiratc/402guard/blob/main/packages/sdk/README.md"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [general-purpose]
relation_to_stack: [build-on-top]
health_signals: [actively-maintained, experimental]
ecosystem_role:
  - "Client-side guardrail that validates x402 payment challenges before an autonomous agent signs or pays"
best_for:
  - "An autonomous agent or MCP client pays HTTP 402 x402 v2 APIs and needs local per-call, per-hour and per-day spend caps."
  - "You want fail-closed parsing of payment challenges, canonical Base USDC checks and SSRF filtering before wallet signing."
avoid_if:
  - "Your agents do not use x402 or HTTP 402 payments; the package adds no value outside that flow."
  - "You need an audited custody or wallet service; 402Guard is a 0.1.0 library with one star and no security audit."
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README, SDK README, LICENSE (MIT), release v0.1.0 (2026-12-25), ungh metadata (1 star, created 2026-12-25, pushed 2026-12-27), dev.to release post and HN 51059976 (2026-12-26, 1 point). No install or payment test."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

402Guard is an MIT-licensed pre-payment firewall for autonomous agents and MCP clients that pay HTTP 402 APIs using the x402 v2 flow. The repository was created on 2026-12-25 and published its v0.1.0 packages the same day. It consists of a zero-dependency rule parser called `402guard-core`, a guarded fetch wrapper called `402guard-sdk`, and reference Express and MCP applications.

## Why it's in the Arsenal

When an agent pays per request through HTTP 402, a hostile, misconfigured or hijacked endpoint can return a payment challenge that drains a wallet, points at a fake token contract or redirects the agent to an internal address. 402Guard checks the challenge locally before the application signs anything, applies hard spend caps across calls, hours and days, and defaults to fail-closed behavior when an optional remote inspector is unavailable. It is a concrete guardrail example for teams building agentic payment flows rather than a general LLM gateway.

## Architecture

`402guard-core` parses the `PAYMENT-REQUIRED` header with a 64 KB limit, verifies the challenge against canonical Base USDC networks (`eip155:8453` for mainnet and `eip155:84532` for testnet), validates or pins the `payTo` address, checks origin and domain mismatches, and applies anti-SSRF checks that include decimal, hex and octal IP forms, punycode checks and prompt-injection heuristics. `402guard-sdk` wraps `fetch` with `createGuardedFetch()`, atomic local caps per call, hour and day, a TTL verdict cache, `Idempotency-Key` support and a default fail-closed mode for remote checks. The application still supplies an `onPaymentRequired` callback that signs and pays; 402Guard is stateless and non-custodial. The repository also includes a reference Express API with `/v1/inspect` and an MCP server exposing `inspect_x402_challenge`.

## Ecosystem Position

No other catalog entry directly guards HTTP 402 payment challenges. 402Guard sits beside agent security and tool-permission controls rather than model gateways: a gateway decides which tools an agent may call, while 402Guard inspects the x402 challenge those tools return. It is not a wallet or facilitator, because the caller supplies the signing callback and keeps the keys. Compared with trusting a remote server's payment metadata, it adds local parsing, spend accounting and SSRF checks, but client-side enforcement can still be bypassed if the agent runtime itself is compromised.

## Getting Started

```bash
npm install 402guard-sdk
```

```ts
import { createGuardedFetch } from "402guard-sdk";

const guardedFetch = createGuardedFetch({
  maxPerCallAtomic: "500000",   // $0.50 USDC
  maxPerHourAtomic: "2000000",  // $2.00 USDC
  onPaymentRequired: async ({ challenge, targetUrl }) => {
    return payWithX402(targetUrl, challenge);
  },
});

const res = await guardedFetch("https://api.example.com/v1/data");
```

The reference API can be run in sandbox mode without on-chain charges by copying `.env.example` to `.env`, keeping `X402_MODE=sandbox`, and starting the `@402guard/api` workspace. Optional remote inspection uses a `guardUrl` such as a self-hosted endpoint; the README warns not to commit environment files or private keys.

## Key Use Cases

1. **Capped paid API calls**: let an agent call x402 endpoints while enforcing a hard per-call, hourly and daily USDC budget before signing.
2. **Challenge inspection in an MCP client**: expose `inspect_x402_challenge` so a tool-using agent can check a payment request before paying.
3. **Reference implementation for x402 merchants**: reuse the parser and validation rules in a pre-payment step while keeping the existing wallet or facilitator flow.

## Strengths

- The core parser has zero runtime dependencies and runs locally before any wallet signature is requested.
- Spend caps are atomic across call, hour and day, and the SDK defaults to fail-closed when remote verification fails.
- Validation covers token contract identity, `payTo` pinning, SSRF forms and prompt-injection patterns in challenge metadata.
- The repository provides both a guarded fetch SDK and reference API and MCP applications, which makes the intended integration points clear.

## Limitations

402Guard is v0.1.0, was created on 2026-12-25 and had one star on 2026-12-28; it has not been security audited. SSRF and prompt-injection checks are static heuristics and can produce false negatives or block legitimate edge cases. The documented token checks center on Base USDC, and the client-side caps can be bypassed if an agent executes code outside the guarded fetch wrapper. The optional remote guard adds a network dependency and its fail-closed default stops payments when the guard is down. This entry did not install the package or test a mainnet payment.

## Relation to the Arsenal

402Guard is a narrow agent-payment guardrail rather than an orchestration or model-serving entry. Use it together with the catalog's agent security, tool-permission and MCP guidance when an agent can spend money through HTTP 402 APIs. It complements [LangGraph](langgraph.md) or [CrewAI](crewai.md) workflows that call paid tools, but those frameworks do not validate payment challenges; 402Guard belongs at the boundary where a tool request becomes a signed payment.

## Resources

- [GitHub repository](https://github.com/oliveiratc/402guard)
- [SDK documentation](https://github.com/oliveiratc/402guard/blob/main/packages/sdk/README.md)
- [npm package](https://www.npmjs.com/package/402guard-sdk)
- [Show HN thread](https://news.ycombinator.com/item?id=51059976)
- [x402 v2 validator](https://x402brasil.com.br/en/validator)
