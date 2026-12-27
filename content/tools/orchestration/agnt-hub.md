---
id: agnt-hub
name: AGNT.Hub
type: tool
job: [orchestration, security-and-guardrails]
description: "Hosted platform for private cloud AI agents with installable skills, isolated VMs and approval queues"
url: "https://platform.agnthub.ai"
cost_model: freemium
pricing_detail: "Free plan: BYO Anthropic key, Markdown skills and capability MCPs. Pro $19/mo (5 agents, 100 compute-hours, 10 GB storage); Power $79/mo (25 agents, 500 compute-hours, 50 GB storage). Anthropic tokens billed at zero markup."
tags: [orchestration, security]
maturity: beta
stack: [python]
free_tier: true
free_tier_limits: "Free plan: BYO Anthropic key billed at zero markup, all Markdown skills, all capability MCPs where you supply keys, and community Discord support."
self_hostable: false
open_source: false
source_url: null
docs_url: null
github_url: null
alternatives: []
integrates_with: []
added_date: "2026-06-14"
last_reviewed: "2026-12-26"
added_by: maintainer
reviewed_by: ai-assisted
phase: orchestration
audience: [production]
best_when:
  - "You want an always-on private agent in the cloud with Gmail, Calendar, Sheets, Notion and market-data skills without running servers."
  - "You want to bring your own Anthropic key and pay zero markup, with sensitive actions gated by an approval queue."
avoid_when:
  - "You require email/password or SSO sign-in, because the platform uses wallet-only SIWE authentication and a crypto wallet."
  - "You need a self-hosted or open-source agent platform, or models other than Anthropic Claude."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: platform.agnthub.ai product, skills and safety pages (private cloud agents, skills, isolated Fly Machines, BYO Anthropic key, approval queue). Independent: Toolradar profile (https://toolradar.com/tools/agnt-hub) lists Free, Pro $19/mo and Power $79/mo plans, prices checked 2026-12-20. No hands-on test."
verdict: watching
verdict_rationale: "Wallet-only private cloud agents with skills and approval queues suit crypto and personal research; wallet authentication, Anthropic-only BYO keys and early maturity limit wider use."
status: active
buzz_sources: []
---

## Overview

AGNT.Hub is a hosted platform for creating private, always-on AI agents in the cloud. Users sign in with a crypto wallet (SIWE), bring their own Anthropic API key, pick a Claude model, and the platform provisions an isolated Fly Machine with its own filesystem, network egress allowlist and approval queue. Agents can install composable skills: procedural Markdown skills and capability MCP tools such as Gmail, Google Calendar, Google Sheets, Notion and crypto market data.

## Why It's in the Arsenal

Most hosted agent builders put many users in a shared multi-tenant workspace and bill a markup on model tokens. AGNT.Hub takes a different route: one isolated machine per agent, bring-your-own-key billing, and composable skills that mix read/write SaaS tools with crypto market data. It is a useful reference for private agent isolation and approval-queue design, even though its wallet-only onboarding narrows the audience.

## Key Features

- Per-agent isolated Fly Machines with a separate filesystem and network egress allowlist.
- Wallet-only SIWE sign-in with no email, password or KYC; the Anthropic key is encrypted with envelope KMS.
- Bring-your-own Anthropic key billed at zero markup, with a choice of Claude model.
- Composable skills: Markdown procedures and MCP capabilities for Gmail, Calendar, Sheets, Notion and market data.
- Approval queue for sensitive actions and an append-only audit log.

## Architecture / How It Works

The platform provisions a dedicated Fly Machine for each agent. Skills installed on that agent define its reasoning procedures (Markdown) or tool access (MCP); per-skill OAuth scopes and egress rules limit what each connector can reach. Sensitive tool calls pause on an approval queue before execution. Model calls go to Anthropic using the user's own key, encrypted with AWS KMS. Pricing covers platform resources such as concurrent agents, compute-hours and persistent storage, while Anthropic bills the user directly for tokens.

## Getting Started

Connect a crypto wallet at `platform.agnthub.ai` and sign one SIWE message. Create an agent, pick a Claude model, and add skills such as Gmail or Google Calendar. Install a procedure skill when you want a structured workflow, then test a read-only task before allowing skills that send or write data.

## Use Cases

- Crypto research and market monitoring with market-data skills and Sheets or Notion notes.
- A personal always-on assistant for Gmail, Calendar and Notion tasks behind approval gates.
- Small teams that want bring-your-own Anthropic keys and isolated agents instead of a shared chat workspace.
- Builders who want to publish procedural or MCP skills for other users to install.

## Strengths

- Per-agent VM isolation and egress allowlists limit the blast radius of a bad tool call.
- Bring-your-own Anthropic key avoids token markup.
- The approval queue and audit log give explicit control over sensitive actions.
- Skills compose on one agent, so it can cross-reference a Sheet, a market price and an email draft in one session.

## Limitations / When NOT to Use

- Wallet-only authentication and crypto-wallet UX exclude teams that need email or SSO sign-in.
- Agents are tied to Anthropic models and the user's own Anthropic key.
- The product is early-stage, with a small independent review base; no hands-on test was run here.
- It is hosted only. Pro and Power plans meter platform resources, with Anthropic token spend billed separately.

## Integration Patterns

- Start with read-only skills, then add write skills behind the approval queue.
- Keep OAuth scopes per skill and egress allowlists narrow.
- Use procedural Markdown skills to standardise recurring briefs and cross-reference Sheets with market data.
- Watch concurrent-agent, compute-hour and storage limits when sizing a plan.

## Resources

- [AGNT.Hub platform](https://platform.agnthub.ai)
- [AGNT.Hub pricing](https://platform.agnthub.ai/pricing)
- [AGNT.Hub profile on Toolradar](https://toolradar.com/tools/agnt-hub)

## Buzz & Reception

No independent hands-on review was found as of 2026-12-27. [Toolradar's directory profile](https://toolradar.com/tools/agnt-hub) lists Free, Pro $19/mo and Power $79/mo plans, with prices checked on 2026-12-20; product details above come from AGNT.Hub's own pages.

---

*Last reviewed: 2026-12-26 by ai-assisted editorial pipeline*
