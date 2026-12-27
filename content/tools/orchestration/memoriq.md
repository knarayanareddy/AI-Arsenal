---
id: memoriq
name: Memoriq
type: tool
job:
  - memory-management
description: Encrypted personal vault that saves, searches and organizes AI chats from ChatGPT, Claude, Gemini and Grok; hosted or self-hosted
url: https://memoriq.me
cost_model: open-source
pricing_detail: AGPL-3.0 open source; free hosted beta with a 100 MB vault; self-hosted with unlimited storage
tags:
  - memory
  - self-hosted
maturity: beta
stack:
  - typescript
free_tier: true
free_tier_limits: "Free hosted vault with 100 MB of storage; self-hosted is free with no storage cap"
self_hostable: true
open_source: true
source_url: https://github.com/memoriqme/memoriq
docs_url: https://memoriq.me
github_url: https://github.com/memoriqme/memoriq
alternatives: []
integrates_with: []
added_date: '2026-06-14'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: orchestration
audience:
  - prototype
best_when:
  - "You want one private, searchable archive of the useful conversations you have had across ChatGPT, Claude, Gemini and Grok"
  - "You want conversations encrypted in the browser (AES-256) before upload, with a hosted 100 MB vault or a self-hosted AGPL-3.0 app"
avoid_when:
  - "You need an agent-facing memory API that recalls context automatically; Memoriq is a vault for a person to search, not an agent memory layer"
  - "You need multi-user or team-wide knowledge management; this is a personal vault with no team features documented"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: memoriq.ai did not resolve; the live product is memoriq.me (memoriqme/memoriq, AGPL-3.0 per LICENSE, 16 stars, last push 2026-11-01). It is an encrypted personal AI-chat vault with a free 100 MB hosted tier or self-hosting, not a closed vendor agent-memory API. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: "Early personal chat-archive tool; compare with built-in provider history and note-taking tools before adopting"
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a memory-management tool
---

## Overview

Memoriq is an encrypted personal archive for conversations with AI assistants. A browser extension for Chrome and Firefox saves chats from ChatGPT, Claude, Gemini and Grok; on mobile you can paste a reply manually. Conversations are encrypted in the browser with AES-256 before upload, so the hosted storage service keeps only ciphertext and the keys stay on the user's devices; there is no public API for agents to query the vault. The vault supports search, projects, tags, and encrypted export and import.

## Why It's in the Arsenal

The decision it addresses is where the AI conversations worth keeping actually live. Provider chat histories are scattered across accounts, hard to search across providers, and can disappear when an account or product changes. Memoriq takes the opposite approach: you decide which chats are worth saving, and keep them in a vault encrypted with keys that stay on your devices. It is a human-facing archive, not an agent memory layer: no API recalls context for an agent automatically.

## Key Features

- Browser extension (Chrome and Firefox) saves ChatGPT, Claude, Gemini and Grok conversations
- Client-side AES-256 encryption before upload; keys stay on the user's device
- Search, projects/tags and encrypted export/import for saved chats
- Free hosted vault with 100 MB, or self-host the AGPL-3.0 app for unlimited storage

## Architecture / How It Works

The web app and browser extension capture conversations through best-effort DOM extraction, or through manual paste. The browser encrypts titles, metadata and message bodies with a locally unwrapped master key before sending them to the server, so the hosted vault stores ciphertext. Users unlock the vault to decrypt and search locally. The source is on GitHub under AGPL-3.0 as a TypeScript web app plus browser extension, and the README documents self-hosting; the hosted beta runs at memoriq.me.

## Getting Started

Open https://memoriq.me and create a free account (100 MB hosted vault), or clone https://github.com/memoriqme/memoriq and follow its README to self-host:

```bash
git clone https://github.com/memoriqme/memoriq
# follow the repository README for local setup and the browser extension
```

## Use Cases

1. Keep a searchable archive of research or planning chats that spanned several AI providers.
2. Store sensitive health or finance conversations encrypted before upload, then export an encrypted backup.
3. Self-host the vault when you want unlimited storage and control of the server.

## Strengths

- Provider-neutral archive rather than another model or agent runtime: it saves what you already wrote.
- Client-side encryption is verifiable in the open-source code, and the hosted service stores ciphertext it cannot read.
- A free 100 MB hosted tier plus self-hosting removes the usual storage cliff.
- Export and delete are first-class, so saved chats stay portable.

## Limitations / When NOT to Use

- It is an archive, not agent memory: it does not feed context into an agent or learn a knowledge base from documents.
- Capture relies on best-effort DOM extraction from provider pages, which change often; manual paste and import/export are the fallback.
- It is beta, hosted storage is 100 MB, and no paid tier is published.
- If you lose both the encryption password and the recovery key, the encrypted chats cannot be recovered.

## Integration Patterns

- *Wiring*: install the browser extension for everyday capture; use manual paste on mobile or import/export for migration.
- *Operation*: choose the hosted vault for zero setup, or self-host the app and point the extension at your instance.
- *Scope*: this sits on the personal knowledge-management side of the catalogue, not in an agent's retrieval path. For agent memory or retrieval, see the vector-search and memory-management tools in this catalogue.
- *Before relying on it*: verify capture reliability on the providers you use and keep encrypted exports as backups.

## Resources

- [Memoriq](https://memoriq.me)
- [GitHub — memoriqme/memoriq](https://github.com/memoriqme/memoriq)
- [License — AGPL-3.0](https://github.com/memoriqme/memoriq/blob/main/LICENSE)

## Buzz & Reception

- Featured in [Techpresso](https://toolradar.com/featured/techpresso).

---

_Last reviewed: 2026-12-27 by @maintainer._
