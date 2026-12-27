---
id: cloudskill
name: Cloudskill
type: tool
job:
  - orchestration
  - prompt-management
description: Hosted catalogue that versions, reviews, distributes and audits AI agent skills across a team
url: https://cloudskill.com
cost_model: paid
pricing_detail: "Per seat: £15/seat/month or £150/seat/year; minimum 5 seats; 14-day free trial"
tags:
  - orchestration
  - agents
maturity: beta
stack:
  - python
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: https://cloudskill.com/reference
github_url: null
alternatives: []
integrates_with: []
added_date: '2026-06-14'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: orchestration
audience:
  - production
best_when:
  - "You need to distribute and version reusable agent 'skills' across multiple teams or products"
  - "Your org requires an approval step and an audit trail over which agent has which skill enabled"
avoid_when:
  - "You only run a single agent or a small prototype where ad-hoc skill files in a repository are simpler"
  - "You need an open-source or self-hostable skill registry"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: cloudskill.com is the live product site; the old cloudskill.ai/GitHub-search URL did not resolve. Hosted skill catalogue with versioning, admin review, distribution links and an audit log; £15/seat/month or £150/seat/year, minimum 5 seats, 14-day trial. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: "Hosted AI-skill catalogue for teams; young product, so trial it against a shared repository of skill files first"
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a orchestration tool
---

## Overview

Cloudskill is a hosted platform for managing AI agent skills across a team. Skills in the Agent Skills format are written in the app or pasted in, stored in a central catalogue with descriptions, authors and version history, then reviewed and approved by admins, assigned to members and downloaded as `.skill` files through distribution links. An audit log records who created, edited, assigned or revoked each skill and can be exported. The site names Claude, Cursor, Codex, OpenClaw, Gemini CLI and GitHub Copilot as target agents.

## Why It's in the Arsenal

The decision it removes is how a team shares and governs agent skills once more than one person writes them. Left to ad-hoc files, skills conflict, drift between machines, and nobody can answer who approved which capability for which person. Cloudskill treats skills as versioned, reviewed software assets with access policies and an audit trail. The trade is that it is a closed hosted product with per-seat pricing and a 5-seat minimum, so a team already comfortable with a shared git repository is the honest comparison.

## Key Features

- Central catalogue with version history and one-click rollback to an earlier skill version
- Admin or stakeholder review and approval before a skill is distributed
- Distribution links and per-person access assignment, with `.skill` downloads in the Agent Skills format
- Searchable audit log of admin actions that can be exported for compliance reviews

## Architecture / How It Works

Cloudskill is a hosted web application: team members write or paste skills into the catalogue, admins approve them, and access policies decide which member can download which skill. Each edit creates a new version, and every admin action is recorded in the audit log. Downloaded skills live in the member's AI agent, so existing installed skills keep working if the Cloudskill service is unreachable; only the dashboard and distribution links stop working. The site says SSO/SCIM integration is planned rather than shipped.

## Getting Started

Go to https://cloudskill.com and start the 14-day free trial. Pricing is per seat, with a minimum of 5 seats; the reference page and pricing page document the plan and limits.

```text
https://cloudskill.com
https://cloudskill.com/pricing
```

## Use Cases

1. An IT or AI-enablement team publishing a curated set of approved skills to several departments.
2. Reviewing and versioning skills written by practitioners before they reach production agents.
3. Keeping an auditable record of who was assigned which agent capability, for internal or compliance review.

## Strengths

- Governance is the product: review, versioning, assignment and audit are first-class rather than bolted onto a file share.
- Distribution links produce standard `.skill` files, so the same catalogue can serve different agent clients.
- Installed skills remain usable offline, which limits the blast radius of a Cloudskill outage.
- A 14-day trial lets a team test the workflow before the 5-seat minimum commits it to a paid plan.

## Limitations / When NOT to Use

- Hosted and closed source with no self-hosted option, so your skill catalogue and audit trail live with the vendor.
- Per-seat pricing starts at 5 seats, which is heavy for a small team or a single agent.
- It is an early product; SSO and SCIM are described as coming soon, and there is no published SLA for standard plans.
- Compatibility depends on the target agent supporting the Agent Skills format; unsupported agents need another distribution path.

## Integration Patterns

- *Wiring*: use the admin dashboard as the source of truth, and share distribution links with members instead of sending skill files directly.
- *Governance*: connect skill approval to your existing change-review process, and export the audit log on the same cadence as other compliance records.
- *Alternatives*: for a small team, a reviewed git repository of skill files covers distribution and history; Cloudskill adds approval workflow and audit reporting on top.
- *Before production*: trial with one team, confirm the target agents in use support the downloaded skill format, and check the SSO timeline if your security review requires it.

## Resources

- [Cloudskill](https://cloudskill.com)
- [Reference](https://cloudskill.com/reference)
- [Pricing](https://cloudskill.com/pricing)

## Buzz & Reception

- Featured in [Techpresso](https://toolradar.com/featured/techpresso).

---

_Last reviewed: 2026-12-27 by @maintainer._
