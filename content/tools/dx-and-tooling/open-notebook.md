---
id: open-notebook
name: Open Notebook
type: tool
job:
  - prototyping
description: "Self-hosted, MIT-licensed NotebookLM alternative with multi-provider chat, search, notes, and podcast generation"
url: "https://www.open-notebook.ai/"
cost_model: open-source
pricing_detail: "MIT-licensed and self-hosted via Docker; AI provider usage is billed directly by the provider or runs locally on Ollama."
tags:
  - llm
  - rag
  - multimodal
  - self-hosted
free_tier: true
free_tier_limits: "MIT-licensed software is free to self-host; cloud model calls require your own provider keys, while local models run on your own hardware."
maturity: beta
stack:
  - python
  - typescript
self_hostable: true
open_source: true
source_url: "https://github.com/lfnovo/open-notebook"
docs_url: "https://www.open-notebook.ai/"
github_url: "https://github.com/lfnovo/open-notebook"
alternatives:
  - open-webui
  - anything-llm-tool
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "A credible private NotebookLM alternative with provider choice and a REST API; default Docker networking has no password, so public deployments need hardening."
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - "You want to keep research sources and notes on your own infrastructure while mixing cloud and local models."
  - "You need NotebookLM-style source chat, vector search, citations, and multi-speaker podcasts without Google hosting."
  - "You want a self-hosted research workspace with a REST API that can feed other tools."
avoid_when:
  - "You need multi-user teams with role-based access on day one, because Open Notebook is currently a personal or small-deployment workspace and multi-user is still a future direction."
  - "You cannot run Docker or provide an embedding model, because the compose stack and vector search depend on both."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against github.com/lfnovo/open-notebook and open-notebook.ai. MIT; 43,263 stars; pushed 2026-12-26; FastAPI/Next.js/SurrealDB; 20+ providers. Independent: competing vendor Elephas tested v1.16.0 on an 8 GB Mac (https://elephas.app/blog/opennotebooklm-review). No hands-on test here."
corresponding_project_entry: null
---

## Overview

Open Notebook is an open-source, self-hosted research and note-taking application positioned as an alternative to Google NotebookLM. It ingests PDFs, web pages, videos, audio, and office documents; lets a user chat with sources, search, and write AI-assisted notes; and generates multi-speaker podcasts. The stack is Python, FastAPI, Next.js, React, and SurrealDB, packaged as a Docker Compose deployment.

## Why It's in the Arsenal

Teams that like NotebookLM's source-grounded workflow but need data sovereignty or provider choice have few self-hosted options. Open Notebook supports more than 20 AI providers, including Ollama and any OpenAI-compatible endpoint, and keeps sources, embeddings, chats, notes, and generated audio in a local database. It also exposes a REST API, which makes the research workspace usable as a component in a larger internal tool rather than only as a desktop-style app.

## Key Features

- Multi-notebook organisation with PDFs, videos, audio, web pages, and Office documents as sources.
- More than 20 providers for language, embedding, speech-to-text, and text-to-speech, including Ollama and LM Studio.
- Full-text and vector search, context-aware chat with citations, AI-assisted notes, and content transformations.
- Podcast generation with one to four speakers and custom episode profiles.
- REST API, optional password protection, encryption for stored provider keys, and MCP integration documentation.

## Architecture / How It Works

The Docker Compose stack runs SurrealDB as the database and a single Open Notebook service containing the FastAPI backend, Next.js/React UI, and background worker. Provider adapters come from the Esperanto library, while LangChain handles parts of the content pipeline. Source content is chunked and embedded; chat retrieval combines vector and full-text search and returns citations. API keys are encrypted with `OPEN_NOTEBOOK_ENCRYPTION_KEY`. The UI is published on port 8502 and the API on 5055; both bind to all interfaces by default, and authentication is off unless `OPEN_NOTEBOOK_PASSWORD` is set.

## Getting Started

Download the repository's `docker-compose.yml`, create a `.env` with an encryption key, and start the two services:

```bash
openssl rand -hex 32   # put the value in OPEN_NOTEBOOK_ENCRYPTION_KEY
docker compose up -d
```

Open `http://localhost:8502`, add a provider configuration and API key (or a local Ollama base URL), select one language model and one embedding model, and create a notebook. For shared hosts, bind the ports to `127.0.0.1` or set a password before adding provider keys.

## Use Cases

- Building a private research library from papers, PDFs, and recorded interviews with local embeddings.
- Generating an internal podcast or audio summary from selected notes and source documents.
- Letting a small team query a curated document set through the REST API from another internal app.
- Running a fully local notebook with Ollama when source material cannot leave the machine.

## Strengths

- Provider choice covers cloud and local models, avoiding a single-vendor dependency for chat, embeddings, and speech.
- The Docker Compose deployment is compact: two services and a documented environment variable for key encryption.
- Citations and configurable context controls keep answers tied to the selected sources.
- Multiple input formats and podcast generation cover research workflows beyond plain text chat.

## Limitations / When NOT to Use

The default compose file publishes the UI and API on all network interfaces with no password; an unhardened instance on a shared network exposes stored sources and provider-key configuration. Multi-user roles and organisation controls are not present, and the README describes multi-user support as a future direction. A language model and an embedding model are both required, so provider choice needs some setup. The product is smaller and younger than hosted NotebookLM, and podcast quality depends on the selected TTS provider. The GitHub repo also notes that MCP lets agents operate the workspace only as a future direction, though integration docs exist.

## Integration Patterns

- Bind ports to localhost behind a reverse proxy that adds SSO or TLS, and set `OPEN_NOTEBOOK_PASSWORD`.
- Schedule database and upload-volume backups; the encryption key must be backed up separately or stored provider keys become unreadable.
- Use the REST API to push curated sources from an internal pipeline and pull cited answers into a knowledge base.
- Pair cloud chat models with a local embedding model to keep the vector index on-premises.

## Resources

- [Open Notebook website](https://www.open-notebook.ai/)
- [Open Notebook GitHub repository](https://github.com/lfnovo/open-notebook)
- [Open Notebook user guide](https://github.com/lfnovo/open-notebook/blob/main/docs/3-USER-GUIDE/index.md)

## Buzz & Reception

The Open Notebook repository had 43,263 stars and a push on 2026-12-26 (ungh.cc snapshot). [Elephas](https://elephas.app/blog/opennotebooklm-review), which sells a competing app, tested Open Notebook v1.16.0 on an 8 GB MacBook Air and reported that it answered 5 of 5 contract questions right after one LM Studio setting change; its README compares features with Google NotebookLM.
