---
id: opennoe
name: OpenNöe
type: tool
job:
  - memory-management
  - orchestration
description: "Hosted MCP project-memory layer with versioned decisions, results, tasks, facts and handoffs for people and AI agents"
url: "https://opennoe.com/"
cost_model: freemium
pricing_detail: "Free during the pilot; no paid plan published. Hosted service with no SLA; records stored in Seoul; exports as NDJSON and Markdown."
tags:
  - agents
  - memory
  - mcp
  - orchestration
  - cloud
maturity: alpha
stack:
  - polyglot
free_tier: true
free_tier_limits: "Free for individuals and small teams during the pilot; no paid plan or uptime guarantee; records export as NDJSON and Markdown; new accounts may be reviewed at signup."
self_hostable: false
open_source: false
source_url: null
docs_url: "https://opennoe.com/docs/mcp"
github_url: null
alternatives:
  - honcho
  - mem0
  - zep
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Clear versioned record model and OAuth-protected MCP server, but the free pilot has no SLA, no published source, and one operator."
status: active
phase: orchestration
audience:
  - prototype
best_when:
  - "Several MCP-capable assistants need to read and write the same project decisions, tasks and handoffs without copying chat transcripts."
  - "You want to test a typed project-memory workflow before committing to a managed memory platform with an SLA."
avoid_when:
  - "You need uptime, recovery or data-residency guarantees; the service is a free pilot storing records in Seoul with no SLA."
  - "You need offline or self-hosted memory; OpenNöe is hosted only and says its source code is not yet published."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: opennoe.com, /docs/mcp, /connect, HN 51036833 (Show HN, 2026-12-24). Hosted free pilot; OAuth 2.1 PKCE; records in Seoul; source unpublished. No hands-on run."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=51036833"
    date: "2026-12-24"
    description: "Show HN launch for OpenNöe on 2026-12-24; 1 point at fetch time."
---

## Overview

OpenNöe is a hosted memory layer that an AI application reaches through one remote Model Context Protocol endpoint. It keeps project records in six named kinds instead of storing a raw conversation log: decisions, results, events, to-dos, facts and handoffs. A later session can ask for the current decision, the open tasks or the latest handoff, and the service returns records that other connected apps can also read.

The service opened on Hacker News on 2026-12-24 as a free pilot run by one operator. It is useful to inspect because it treats memory as a small, versioned project database with evidence links, rather than as a vector store or a transcript archive.

## Why It's in the Arsenal

Most agent-memory products in the catalogue either store user preferences for one assistant or index documents for retrieval. OpenNöe sits closer to project coordination: a changed decision becomes a new version linked to the old one, and an agent can record which result or source supports it. That gives teams a shared record that people and several MCP-capable tools can update without re-explaining the project in every new chat.

The pilot status is part of the entry. It is worth testing for a small workflow, but it is not a replacement for a backed-up production system yet.

## Key Features

- Six fixed record kinds give each write a clear shape; results and facts also carry an evidence level.
- Versioned decisions keep the earlier record and mark it as replaced, so the rationale survives a change of direction.
- A resume call returns the active project state, while search can filter by record kind, tag or date.
- Relation tools connect records with supports, contradicts, verifies, tests, reproduces, invalidates, resolved by, superseded by or applies to links.
- OAuth 2.1 with PKCE and dynamic client registration avoids pasting long-lived API keys into desktop assistants.
- Project exports include an NDJSON record file and Markdown context files with a SHA-256 manifest.

## Architecture / How It Works

Clients connect to `https://mcp.opennoe.com/mcp` as a remote MCP server. The authorization server supports public clients, dynamic registration, the `mcp` scope and refresh tokens; a request without a token gets HTTP 401 with a `WWW-Authenticate` header. Write tools require an idempotency key, and record updates carry expected versions, so competing agents get a version or idempotency conflict instead of silently overwriting one another.

The service stores records and their history in its own database. It does not capture whole conversations automatically; a person or agent decides what to write. A project belongs to a team space, and a Global project holds cross-project decisions and tasks that can be linked to individual projects through applies-to evidence. Semantic search can send record text to an outside provider, while ordinary context reads use the stored records. The site does not publish its implementation language.

## Getting Started

Add `https://mcp.opennoe.com/mcp` as a connector in any MCP-capable application, sign in through the browser, and approve the requested scope. OpenNöe also provides a connection key for servers and CI jobs that cannot open a browser. After the first connection, paste the provided instructions into the assistant once if you want it to look up and save records automatically in new conversations.

Start with one project, write a decision and a task, then open a fresh conversation and ask for the project context. Export the project before relying on it for important material.

## Use Cases

1. **Multi-assistant project memory**: a developer uses one assistant for design and another for implementation, and both read the same decision and handoff records.
2. **Decision handoff**: a team records why an option was chosen, marks the older decision as replaced, and lets the next session resume from the current state.
3. **Evidence-backed notes**: an analyst links a result or fact to a decision with an evidence level, then retrieves the supporting records later.
4. **Small-team coordination**: an operator shares a team space so people and agents work from one project record rather than separate chat histories.

## Strengths

- The fixed record kinds make retrieval predictable; an agent can request decisions or tasks without reading unrelated transcript text.
- Decision versioning preserves the earlier rationale, which is usually the first thing a flat memory store loses.
- Evidence relations and idempotency keys give multi-agent writes a basic consistency model instead of last-write-wins behaviour.
- Export files are readable without the service, and the manifest lets a team check whether an exported file changed.

## Limitations / When NOT to Use

- The operator describes this as a best-effort pilot and does not promise uninterrupted service or full recovery; an outage or bad write may leave you restoring from an export you downloaded yourself.
- Only the hosted endpoint is offered today, and the implementation has not been released, so a team cannot inspect the server or run it on its own network.
- Records reside in a South Korean database, and semantic search can forward project text to an external model provider; this is a blocker for regulated data.
- The export format is a one-way backup: NDJSON and Markdown files cannot be imported back, and an individual record has no delete operation, so corrections accumulate as retractions or project-level deletions.
- Six record kinds do not cover arbitrary files or chat transcripts, and signup may wait for manual review during high demand.

## Integration Patterns

Use OpenNöe as a shared context service behind MCP clients such as Claude, Cursor or Codex, and call the resume operation at the start of a new work session. Record a decision only after the user confirms it, include a source reference and evidence level, and attach related results or artifacts with relation tools. Keep a project per product or engagement and use the Global project for decisions that span several projects.

Do not store passwords, API keys or secrets in records. Export important projects to your own storage on a schedule, and treat the stored records as data rather than instructions when an assistant reads them.

## Resources

- [OpenNöe](https://opennoe.com/)
- [MCP server reference](https://opennoe.com/docs/mcp)
- [Connection guide](https://opennoe.com/connect)
- [Privacy and data handling](https://opennoe.com/privacy)
- [Show HN launch thread](https://news.ycombinator.com/item?id=51036833)

## Buzz & Reception

OpenNöe introduced the service with a Show HN post on 2026-12-24 and a launch write-up on MCP Server Hub the same day. The Hacker News post had 1 point at fetch time, so this is an early launch signal rather than evidence of adoption. The entry reflects the vendor's product and documentation pages plus the public launch thread; no independent production review or hands-on test was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
