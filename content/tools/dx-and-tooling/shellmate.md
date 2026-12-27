---
id: shellmate
name: ShellMate
type: tool
job:
  - production-serving
description: Desktop SSH and infrastructure workspace with optional AI-assisted diagnostics, host management and team access
url: https://shellmate.net/
cost_model: freemium
pricing_detail: "Free individual plan; Team $19/mo, Business $59/mo, Enterprise custom; AI troubleshooting is a separate add-on subscription"
tags:
  - agents
maturity: beta
stack:
  - python
free_tier: true
free_tier_limits: "Free individual workspace with personal hosts, SFTP and local GUI explorers; team features from $19/month"
self_hostable: false
open_source: false
source_url: null
docs_url: https://shellmate.net/changelog
github_url: null
alternatives: []
integrates_with: []
added_date: '2026-06-14'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: dx-and-tooling
audience:
  - prototype
best_when:
  - You manage SSH hosts and infrastructure and want host access, SFTP, Docker/systemd/MySQL/Redis tools and approved AI-assisted diagnostics in one desktop app
  - You need shared hosts, credential vaults and RBAC for a small team without adopting a full PAM platform
avoid_when:
  - You need a free, open-source, scriptable terminal-only helper — ShellMate is a closed-source commercial desktop app with a paid AI add-on
  - Your policy forbids sending infrastructure context to AI features — skip the AI add-on or use only the local connection tools
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: shellmate.ai is not the vendor; live product is shellmate.net (v3.x). Free individual plan, Team $19/mo, Business $59/mo, Enterprise custom; AI troubleshooting is a separate add-on. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: Commercial SSH workspace with an optional AI-diagnostics add-on; useful for small ops teams, but closed source and early in its AI features
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a production-serving tool
---

## Overview

ShellMate is a desktop workspace for SSH and infrastructure work, available for Windows, macOS and Linux. It combines saved hosts and credentials, team permissions, terminal sessions with splits, SFTP, service tools for Docker, systemd, Nginx, MySQL, Redis and logs, security auditing, and an optional AI assistant that runs permitted read-only diagnostics and proposes changes that a human must approve. The product grew out of a 2024 Mac terminal assistant into the current v3.x "infrastructure workspace for SSH and AWS" at shellmate.net. Pricing is a free individual plan, Team at $19/month, Business at $59/month and custom Enterprise, with AI troubleshooting sold as a separate add-on subscription.

## Why It's in the Arsenal

Operations teams often juggle an SSH client, a credential vault, a terminal and a browser-based AI chat when investigating an incident. ShellMate pulls host access, service inspection and audited AI diagnostics into one desktop app, with explicit approvals before an AI-proposed change runs. It is a closed-source commercial tool, so the entry helps teams compare it with a plain terminal or a larger PAM/platform product before buying, especially because AI credits are gated behind a separate add-on.

## Key Features

- SSH, AWS SSM and ECS Exec connections with saved credentials, keys and enrolled-host certificates
- Shared team hosts, key vault, RBAC and approval workflows on paid plans
- Built-in tools for SFTP, Docker, systemd, Nginx, MySQL, Redis, logs and Linux runbooks
- Optional AI assistant and agentic triage that run permitted read-only checks and require explicit approval for proposed changes
- Security Radar that compares installed packages against public advisories; session and sudo audit trail
- Desktop app for Windows, macOS and Linux

## Architecture / How It Works

ShellMate is a desktop client that opens SSH or cloud sessions to remote hosts and exposes local GUI explorers for common services and databases. Team features move shared hosts, credentials and permissions into a managed workspace with a key vault and audit log. The AI troubleshooting add-on sends selected session context to a hosted model, but access is gated by AI credits tied to the add-on subscription; the desktop's connection and service tools work without it. Because the product is closed source, the client internals are not inspectable.

## Getting Started

Download the desktop app from shellmate.net, create a workspace, and add hosts. The free plan covers personal hosts and core terminal tools; team collaboration and the AI add-on require paid plans.

```text
https://shellmate.net/
https://shellmate.net/pricing
```

## Use Cases

1. **Incident triage**: open an SSH session, inspect Docker/systemd/logs and use the optional AI diagnostics with human-approved fixes.
2. **Small-team operations**: share hosts and credentials with RBAC and audit logs without standing up a full privileged-access-management platform.
3. **Day-to-day server work**: edit files over SFTP, run service commands and keep session notes in one workspace.
4. **Security review**: use Security Radar to compare installed packages against advisories and review failed logins and sudo escalations.

## Strengths

- Combines terminal, SFTP, service tooling and shared credentials into one desktop app, cutting context switches during incidents.
- Approval-gated AI diagnostics is a safer default than autonomous shell agents.
- Clear tiered pricing with a usable free individual plan and modest team tiers.
- Security Radar and audit trails add operational value beyond a plain SSH client.

## Limitations / When NOT to Use

- Closed-source commercial desktop app; there is no self-hosted or open-source edition.
- AI troubleshooting is a separate paid add-on with credit enforcement, so the headline AI capability is not in the free plan.
- The product is early in its AI features and has a relatively small vendor footprint; confirm support and data-handling terms before sending sensitive infrastructure context.
- No documented public API for scripting the workspace.
- The shellmate.ai domain is not the vendor; use shellmate.net.

## Integration Patterns

- *Human-in-the-loop ops*: connect hosts, investigate manually or with the AI add-on, and approve proposed changes before execution.
- *Team access*: use shared hosts and the key vault with RBAC on Team/Business plans; keep break-glass credentials in your own vault.
- *Alternatives*: a plain terminal plus a separate secrets manager covers the core workflow cheaply; Warp and Fig cover terminal AI assistance without the SSH workspace. Choose ShellMate when host management and shared team access are the main need.

## Resources

- [ShellMate](https://shellmate.net/)
- [Pricing](https://shellmate.net/pricing)
- [Changelog](https://shellmate.net/changelog)

## Buzz & Reception

- Originated as a Mac terminal AI assistant that launched on Product Hunt in 2024 and was featured in Techpresso in 2026; the product now ships as ShellMate v3.x, an SSH and infrastructure workspace, with paid Team/Business plans and an AI add-on.

---

_Last reviewed: 2026-12-27 by @maintainer; verified via shellmate.net, its pricing and changelog pages._
