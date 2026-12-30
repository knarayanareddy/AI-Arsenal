<div align="center">

<img src="docs/assets/readme-home.png" alt="AI Arsenal web app: search and filter the catalogue, browse featured entries, and preview an entry" width="100%">

# 🧰 AI Arsenal

**Find the right AI tool. Skip the hype.**

An open-source, schema-first catalogue of AI engineering tools, open-source projects, LLM frameworks, RAG and agent systems, research papers, benchmarks, and architecture guides. Catalogue entries carry dated reviews and machine-readable JSON; tool entries also carry a plain-language verdict.

[**Browse the live site**](https://knarayanareddy.github.io/AI-Arsenal/) · [**Use the MCP server**](#mcp-server) · [**Get the JSON data**](#static-data-access) · [**Contribute**](#contributing)

[![Website](https://img.shields.io/badge/site-knarayanareddy.github.io%2FAI--Arsenal-blue)](https://knarayanareddy.github.io/AI-Arsenal/)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](./LICENSE)
[![Content License: CC-BY-4.0](https://img.shields.io/badge/content-CC--BY--4.0-lightgrey.svg)](./LICENSE-CONTENT)
[![Node](https://img.shields.io/badge/Node-%3E%3D20-339933.svg)](https://nodejs.org/)

</div>

## Why AI Arsenal?

- **Curated, not scraped.** Entries pass a JSON Schema check, a controlled taxonomy, and an editorial quality gate. Low-signal links do not get in.
- **Decisions, not just descriptions.** Tool entries carry a verdict, best-when and avoid-when guidance, alternatives, cost model, and licence. Catalogue entries show when they were last reviewed and link to their source.
- **Built for humans and agents.** The same catalogue powers the website, a static JSON API, [`llms.txt`](./web/public/llms.txt), [`skill.md`](./web/public/skill.md), and an MCP server.
- **Open and forkable.** Content is Markdown plus YAML frontmatter under CC-BY-4.0. Code is MIT.

## Screenshots

| Technology Radar | Stack Builder |
|:---:|:---:|
| [![Technology Radar: tools grouped on Adopt, Trial, Assess, Hold and Removed rings](docs/assets/readme-radar.png)](https://knarayanareddy.github.io/AI-Arsenal/radar/) | [![Stack Builder: filter by decision area, cost, maturity and tags, with a reason for each match](docs/assets/readme-stack.png)](https://knarayanareddy.github.io/AI-Arsenal/stack/) |
| Every tool on an evidence ring, with the criteria and cap published. | Pick filters and see **why** each architecture, tool, or project matched. |

## Start Here

| Goal | Fast path |
|---|---|
| Find a tool for a task | [Search the live catalogue](https://knarayanareddy.github.io/AI-Arsenal/) or press `Ctrl/Cmd + K` |
| Compare two tools | [Browse alternatives and side-by-side pages](https://knarayanareddy.github.io/AI-Arsenal/tools/) |
| Plan a production stack | [Stack Builder](https://knarayanareddy.github.io/AI-Arsenal/stack/) and [architecture guides](./content/architectures/) |
| Give an agent the catalogue | [MCP server](#mcp-server) or [`llms.txt`](./web/public/llms.txt) |
| Build on the dataset | [Static JSON API](#static-data-access) or [`data/`](./data/) |

AI Arsenal is built around one core idea: **structured knowledge is more useful than scattered lists**. Every curated entry is a Markdown file with validated YAML frontmatter. That single source of truth feeds three surfaces: a browsable GitHub knowledge base, a static website with per-entry pages (`web/`, deployed to GitHub Pages), and a generated JSON data API under `data/`. Agents can read the same catalogue in three ways: over MCP, through `llms.txt` / `skill.md`, or by fetching the JSON directly.

---

## Table of Contents

- [Why AI Arsenal?](#why-ai-arsenal)
- [Screenshots](#screenshots)
- [Start Here](#start-here)
- [Overview](#overview)
- [Key Features](#key-features)
- [What Is Included](#what-is-included)
- [Repository Status](#repository-status)
- [Quick Start](#quick-start)
- [Website](#website)
- [Agent Access](#agent-access)
  - [MCP Server](#mcp-server)
  - [Agent and LLM Entry Points](#agent-and-llm-entry-points)
  - [Static Data Access](#static-data-access)
- [How to Browse](#how-to-browse)
- [Repository Structure](#repository-structure)
- [How the Repository Works](#how-the-repository-works)
- [Content Model](#content-model)
- [Generated Data API](#generated-data-api)
- [Common Workflows](#common-workflows)
- [Testing and Quality Gates](#testing-and-quality-gates)
- [Automation and CI](#automation-and-ci)
- [Contributing](#contributing)
- [Reports and Provenance](#reports-and-provenance)
- [Project Principles](#project-principles)
- [Important Files](#important-files)
- [FAQ](#faq)
- [Security](#security)
- [Share AI Arsenal](#share-ai-arsenal)
- [License](#license)

---

## Overview

AI Arsenal is a curated and machine-readable encyclopedia for practical AI engineering. It tracks:

- notable open-source AI projects
- production tools
- research papers
- architecture decision trees and reference stacks
- observability patterns
- tips and gotchas
- build examples
- benchmarks
- community resources, people, and trend digests
- generated JSON indexes for UI, search, API, and agent use

Unlike a normal awesome-list, AI Arsenal enforces structure:

```text
Markdown body         = human-readable explanation
YAML frontmatter      = machine-readable database record
JSON Schema           = quality gate
TAXONOMY.md           = controlled vocabulary
data/*.json           = generated static API contract
```

Who uses it:

- **AI engineers** compare tools, choose architectures, find build examples, and avoid common production mistakes.
- **Researchers and technical leads** map papers to practical system design decisions.
- **Product and platform teams** understand tradeoffs across cost, maturity, hosting model, observability, and operational complexity.
- **Contributors** add validated, high-quality entries with immediate feedback.
- **LLMs and agents** route, retrieve, filter, and summarize repository knowledge with low ambiguity.

---

## Key Features

- **Schema-validated content** — every entry must match a JSON Schema in [`schemas/`](./schemas/) and use only values from [`TAXONOMY.md`](./TAXONOMY.md).
- **Editorial quality gate** — entries must contain specific, non-generic analysis; restating frontmatter is a promotion failure. See [`docs/editorial-rubric.md`](./docs/editorial-rubric.md).
- **Generated data API** — `data/*.json` provides full records, plain text, rendered HTML, headings, reading time, and search facets.
- **Static website** — `web/` is a Vite/React app with pre-rendered per-entry pages, search, comparison, stack builder, RSS feed, and an in-browser agent tool console.
- **MCP server** — a zero-dependency Model Context Protocol server in [`mcp/server.mjs`](./mcp/server.mjs) exposes the catalogue to any MCP client over stdio.
- **Agent descriptors** — [`llms.txt`](./web/public/llms.txt), [`skill.md`](./web/public/skill.md), [`mcp.json`](./web/public/mcp.json), [`AGENT.md`](./AGENT.md), and [`CONTEXT.md`](./CONTEXT.md).
- **Traceable freshness** — `enrichment_status`, `last_reviewed`, link checks, stale reports, and provenance docs keep entries accountable. See [`docs/provenance.md`](./docs/provenance.md).
- **Automation** — GitHub Actions validate PRs, verify post-merge state, publish a JSON-only `data-release` branch, and run weekly/monthly maintenance.

---

## What Is Included

Population progress is tracked in [`PROGRESS.md`](./PROGRESS.md).

Current generated stats:

<!-- AUTO-GENERATED STATS TABLE — do not edit; run `pnpm run generate:readme-stats` -->
| Type | Count |
|---|---:|
| Projects | 731 |
| Tools | 510 |
| Papers | 419 |
| Tips | 361 |
| Guides | 74 |
| Benchmarks | 237 |
| People | 37 |
| Community | 33 |
| Architectures | 47 |
| Build examples | 11 |
| Observability | 16 |
| Trends | 4 |
| Digests | 2 |
| Total content entries | 2482 |
<!-- /AUTO-GENERATED STATS TABLE -->

Browse the generated statistics in [`data/stats.json`](./data/stats.json). The table above is regenerated from that file by `pnpm run generate:readme-stats`; do not hand-edit it. `pnpm run check:counts` fails CI if any published count drifts from `data/stats.json`.

---

## Repository Status

Implemented and hardened:

- ✅ Schema-first content foundation
- ✅ Controlled taxonomy and contributor templates
- ✅ Validation pipeline and editorial quality gate
- ✅ Generated JSON data layer and search index
- ✅ Generated registries, section indexes, and tool facet guides
- ✅ Link, stale, path, reference, duplicate-ID, and data-contract checks
- ✅ GitHub workflows for PR validation, post-merge verification, and scheduled maintenance
- ✅ Batched generated-data refresh policy to avoid git history pollution
- ✅ Web UI in-repo (`web/`): three-pane catalogue, per-entry SSG pages, stack builder, RSS, command palette — deployed to GitHub Pages
- ✅ Agent surface: `llms.txt`, `skill.md`, MCP manifest + zero-dependency server, `AGENTS.md`, `AGENT.md`, `CONTEXT.md`
- ✅ JSON-only `data-release` branch for external consumers

Intentionally separate or future:

- ⏳ Advanced integrations such as email digest providers, Cloudflare Workers API, VS Code extension, Discord bot, and mobile app are future phases

---

## Quick Start

### Prerequisites

- Node.js `>=22`
- pnpm `>=9` (the repo pins `pnpm@9.15.9` via `packageManager`)

If pnpm is not installed globally, use Corepack:

```bash
corepack enable
corepack prepare pnpm@9 --activate
```

### Install

```bash
pnpm install
pnpm --dir web install   # only needed for the website
```

### Validate the repository

```bash
pnpm run ci
```

This runs schema, taxonomy, structure, path, reference, internal-link, and editorial validation, duplicate and count checks, tool facet checks, migration enforcement, the unit tests, and data generation. See [Testing and Quality Gates](#testing-and-quality-gates) for the individual commands.

### Validate only your changes

```bash
pnpm run fix:changed
pnpm run validate:changed
pnpm run check:duplicates
```

### Regenerate all generated files

```bash
pnpm run generate:all
```

### Check links

```bash
pnpm run check:links
```

### Run a local validation watcher

```bash
pnpm run dev
```

---

## Website

The live site is [knarayanareddy.github.io/AI-Arsenal](https://knarayanareddy.github.io/AI-Arsenal/).

`web/` is a Vite + React application. Each entry has a statically generated page at `/{collection}/{id}/`, for example `/tools/anthropic-api/` or `/papers/ainslie-2023-gqa/`. Pages are built from `data/*.json`; the content and data layers stay the source of truth.

Run the site locally:

```bash
pnpm --dir web install
pnpm --dir web dev       # Vite dev server
pnpm --dir web build     # type-check and production build to web/dist
pnpm --dir web preview   # preview the production build
pnpm --dir web test:web  # Vitest suite
```

The site is deployed to GitHub Pages by `.github/workflows/deploy-pages.yml` on every push to `main`.

---

## Agent Access

AI Arsenal is designed so an agent can start with a small routing file and load only what it needs. All agent surfaces are generated from, or checked against, the same `data/*.json` layer.

### MCP Server

[`mcp/server.mjs`](./mcp/server.mjs) is a real [Model Context Protocol](https://modelcontextprotocol.io) server. It speaks newline-delimited JSON-RPC 2.0 over stdio and has **zero dependencies**. It supports `initialize`, `ping`, `tools/list`, and `tools/call`.

The four tool definitions come from [`web/public/mcp.json`](./web/public/mcp.json), which is the same manifest the website publishes. The manifest drives the tool list, so the advertised tools and the implemented tools cannot drift. `pnpm run ci` and [`tests/mcp-server.test.js`](./tests/mcp-server.test.js) exercise the server end to end.

| Tool | What it does |
|---|---|
| `search_arsenal` | Keyword search across all 2,482 entries (optional `vertical` and `phase` filters) |
| `get_entry_dossier` | Full dossier for an entry id, with its canonical site URL |
| `list_architectures` | The 47 architecture decision trees (optional `category` filter) |
| `compare_entries` | Side-by-side comparison of two entries |

Register it with an MCP client. Example for Claude Desktop's `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "ai-arsenal": {
      "command": "node",
      "args": ["/path/to/AI-Arsenal/mcp/server.mjs"]
    }
  }
}
```

Any MCP client that supports stdio servers works the same way: run `node /path/to/AI-Arsenal/mcp/server.mjs` and speak JSON-RPC on stdin/stdout.

Environment variables:

| Variable | Purpose | Default |
|---|---|---|
| `AI_ARSENAL_DATA_DIR` | Directory with `data/*.json` | `<repo>/data` |
| `AI_ARSENAL_MCP_MANIFEST` | Path to the tool manifest | `<repo>/web/public/mcp.json` |

Notes:

- The server reads `data/*.json` directly. Run `pnpm run generate:all` first if the data files are missing or stale.
- Diagnostics go to stderr. Stdout carries protocol messages only.
- The website also has an in-browser agent console that runs the same tool contracts client-side against `data/*.json`. It is a demo of the contracts, not a replacement for the stdio server.

### Agent and LLM Entry Points

Recommended loading order for an agent:

1. [`AGENTS.md`](./AGENTS.md) — repository instructions for coding agents
2. [`AGENT.md`](./AGENT.md) — routing map: where to look for each question
3. [`CONTEXT.md`](./CONTEXT.md) — dense generated summary of the catalogue
4. [`TAXONOMY.md`](./TAXONOMY.md) — controlled vocabulary and valid filter values
5. `data/index.json` or `data/search-index.json` — find candidates
6. Specific `data/*.json` records or `content/**/*.md` files — full detail

Published descriptors on the website:

| File | Purpose |
|---|---|
| [`llms.txt`](./web/public/llms.txt) | Compact catalogue summary with counts, verticals, and data endpoints |
| [`skill.md`](./web/public/skill.md) | Agent skill descriptor with capabilities and endpoints |
| [`mcp.json`](./web/public/mcp.json) | MCP tool manifest and catalogue counts |

Prompt templates live in [`meta/prompt-templates/`](./meta/prompt-templates/). Guides:

- [`docs/llm-agent-guide.md`](./docs/llm-agent-guide.md)
- [`meta/how-to-use-with-agents.md`](./meta/how-to-use-with-agents.md)
- [`meta/how-to-use-with-llm.md`](./meta/how-to-use-with-llm.md)
- [`meta/how-to-use-for-humans.md`](./meta/how-to-use-for-humans.md)

### Static Data Access

External consumers can fetch root-level JSON from the generated `data-release` branch. It is rebuilt by automation and is safe to treat as a stable, read-only endpoint:

```text
https://raw.githubusercontent.com/knarayanareddy/AI-Arsenal/data-release/index.json
https://raw.githubusercontent.com/knarayanareddy/AI-Arsenal/data-release/search-index.json
https://raw.githubusercontent.com/knarayanareddy/AI-Arsenal/data-release/stats.json
```

The same files are available in this repository under [`data/`](./data/) and on the website (`/data/...`). See [`docs/data-release.md`](./docs/data-release.md) for the full URL list and consumer example.

For an agent skill, `skill.md` describes the catalogue and its endpoints. For MCP clients, use `mcp/server.mjs` over stdio. For plain HTTP clients, use the `data-release` URLs or the `data/*.json` files.

---

## How to Browse

Start with these sections:

| Section | Path | Use it for |
|---|---|---|
| Projects | [`content/projects/`](./content/projects/) | Open-source projects, frameworks, models, platforms |
| Tools | [`content/tools/`](./content/tools/) | Products and tools, browsable by job (`by-job/`), cost, stack, or canonical lifecycle phase (`data-ingestion/`, `model-layer/`, `orchestration/`, `serving-and-deployment/`, `evaluation-and-observability/`, `dx-and-tooling/`) |
| Architectures | [`content/architectures/`](./content/architectures/) | Decision trees and reference stacks |
| Observability | [`content/observability/`](./content/observability/) | Tracing, monitoring, evaluation, cost tracking |
| Research | [`content/research/`](./content/research/) | Must-read papers and individual paper summaries |
| Tips | [`content/tips-and-tricks/`](./content/tips-and-tricks/) | Practical optimizations and production gotchas |
| Guides | `content/guides/` | End-to-end technical recipes and implementation guides |
| Benchmarks | [`content/benchmarks/`](./content/benchmarks/) | Performance, latency, cost, and throughput benchmark records |
| Build examples | [`content/build-examples/`](./content/build-examples/) | Starter, intermediate, and advanced project guides |
| Community | [`content/community/`](./content/community/) | People, channels, newsletters, and communities |
| Trending | [`content/trending/`](./content/trending/) | Weekly and evergreen ecosystem signals |
| Digests | [`content/digests/`](./content/digests/) | Monthly digest snapshots |

Each directory has an `_index.md` file for navigation. Registry files such as `content/projects/_registry.md` and `content/tools/_registry.md` are generated and should not be edited manually.

---

## Repository Structure

```text
AI-Arsenal/
├── AGENTS.md, AGENT.md, CONTEXT.md   # agent and LLM entry points
├── TAXONOMY.md                        # controlled vocabulary
├── CONTRIBUTING.md, GOVERNANCE.md     # contribution and decision process
├── SECURITY.md, CODE_OF_CONDUCT.md    # policies
├── LICENSE, LICENSE-CONTENT           # code and content licenses
├── schemas/                           # JSON Schemas per entry type
├── templates/                         # starter Markdown templates
├── content/                           # the knowledge base (Markdown + frontmatter)
├── data/                              # generated JSON API and reports
├── docs/                              # guides, policies, reports
├── meta/                              # usage guides, prompt templates, sources
├── mcp/                               # MCP server (stdio, zero dependencies)
├── scripts/                           # validation, generation, and automation scripts
├── tests/                             # Node test suite for scripts and the MCP server
├── web/                               # Vite/React website (public/ holds llms.txt, skill.md, mcp.json)
├── quarantine/                        # discovery candidates that do not meet the bar
├── .github/workflows/                 # CI, deploy, and scheduled maintenance
├── package.json                       # all commands are scripts here
├── PROGRESS.md, CHANGELOG.md          # progress and change history
```

---

## How the Repository Works

AI Arsenal has five layers:

```text
Layer 1: Schema Layer
  schemas/*.schema.json
  TAXONOMY.md
  templates/*.md
  validation scripts

Layer 2: Content Layer
  content/**/*.md
  YAML frontmatter + Markdown body

Layer 3: Automation Layer
  scripts/*.js
  GitHub Actions workflows

Layer 4: Data API Layer
  data/*.json
  generated static JSON

Layer 5: Experience Layer
  web/ (website and SSG entry pages)
  mcp/ (MCP server for agents)
  llms.txt, skill.md, mcp.json
```

The key design rule is:

> Content is authored in Markdown, but frontmatter is the database record.

---

## Content Model

A content entry has two parts:

```markdown
---
id: "langgraph"
name: "LangGraph"
tags:
  - agents
  - orchestration
maturity: "production"
status: "active"
---

## Overview

Human-readable explanation goes here.
```

### Content entry types

| Type | Schema | Typical location |
|---|---|---|
| Project | [`schemas/project.schema.json`](./schemas/project.schema.json) | `content/projects/**/[id].md` |
| Tool | [`schemas/tool.schema.json`](./schemas/tool.schema.json) | `content/tools/**/[id].md` |
| Paper | [`schemas/research.schema.json`](./schemas/research.schema.json) | `content/research/{phase}/[id].md` |
| Tip | [`schemas/tip.schema.json`](./schemas/tip.schema.json) | `content/tips-and-tricks/{phase}/[id].md` |
| Build example | [`schemas/build-example.schema.json`](./schemas/build-example.schema.json) | `content/build-examples/{phase}/[id].md` |
| Person | [`schemas/person.schema.json`](./schemas/person.schema.json) | `content/community/people/[id].md` |
| Digest | [`schemas/digest.schema.json`](./schemas/digest.schema.json) | `content/digests/YYYY-MM/digest.md` |
| Guide | [`schemas/guide.schema.json`](./schemas/guide.schema.json) | guide pages across content sections |
| Architecture | [`schemas/architecture.schema.json`](./schemas/architecture.schema.json) | `content/architectures/{category}/[id].md` |
| Observability | [`schemas/observability.schema.json`](./schemas/observability.schema.json) | `content/observability/{category}/[id].md` |
| Community | [`schemas/community.schema.json`](./schemas/community.schema.json) | `content/community/{kind}/[id].md` |
| Benchmark | [`schemas/benchmark.schema.json`](./schemas/benchmark.schema.json) | `content/benchmarks/{category}/[id].md` |
| Trend | [`schemas/trend.schema.json`](./schemas/trend.schema.json) | `content/trending/{kind}/[id].md` |

### Controlled vocabulary

All controlled values live in [`TAXONOMY.md`](./TAXONOMY.md), including:

- tags
- project categories
- maturity levels
- cost models
- tool jobs
- status values
- paper importance values
- buzz sources

If a value is not in `TAXONOMY.md`, validation rejects it. Read [`docs/content-model.md`](./docs/content-model.md) and [`docs/schema-and-taxonomy.md`](./docs/schema-and-taxonomy.md) for the full contract.

---

## Generated Data API

The `data/` directory is the generated static API contract.

| File | Purpose |
|---|---|
| [`data/index.json`](./data/index.json) | Lightweight master index of all entries |
| [`data/projects.json`](./data/projects.json) | Full project records |
| [`data/tools.json`](./data/tools.json) | Full tool records |
| [`data/papers.json`](./data/papers.json) | Full paper records |
| [`data/tips.json`](./data/tips.json) | Full tip records |
| [`data/guides.json`](./data/guides.json) | Full guide records |
| [`data/build-examples.json`](./data/build-examples.json) | Full build-example records |
| [`data/architectures.json`](./data/architectures.json) | Architecture decision records |
| [`data/observability.json`](./data/observability.json) | Observability playbooks |
| [`data/community.json`](./data/community.json) | Community resources |
| [`data/benchmarks.json`](./data/benchmarks.json) | Benchmark records |
| [`data/trending.json`](./data/trending.json) | Trending snapshots and source feeds |
| [`data/people.json`](./data/people.json) | Community people records |
| [`data/digests.json`](./data/digests.json) | Monthly digest records |
| [`data/tags.json`](./data/tags.json) | Tag counts and type distribution |
| [`data/stats.json`](./data/stats.json) | Repository statistics |
| [`data/search-index.json`](./data/search-index.json) | FlexSearch-compatible search documents and facets |
| [`data/enrichment-report.json`](./data/enrichment-report.json) | Enrichment status report |
| [`data/github-cache.json`](./data/github-cache.json) | Cached GitHub metrics from star refresh automation |
| [`data/link-check-report.json`](./data/link-check-report.json) | Latest link-check report |
| [`data/stale-report.json`](./data/stale-report.json) | Latest stale-content report |
| [`data/freshness-triage.json`](./data/freshness-triage.json) | Freshness triage worklist data |
| [`data/package-stats.json`](./data/package-stats.json) | Package download statistics |

Generated data includes:

- structured frontmatter fields
- canonical path and URL
- rendered `body_html`
- plain `body_text`
- headings
- word count
- reading time
- facets for filtering/search

Read more in [`docs/data-api.md`](./docs/data-api.md). External consumers can also fetch root-level JSON from the generated `data-release` branch; see [`docs/data-release.md`](./docs/data-release.md).

---

## Common Workflows

### Add a new entry

```bash
pnpm run new:project      # or new:tool, new:paper, new:tip, new:benchmark
pnpm run fix:changed
pnpm run validate:changed
pnpm run check:duplicates
```

Then write the Markdown body and open a PR. Scaffolded bodies contain placeholders and will not pass the editorial quality gate until they contain specific analysis.

Benchmarks require live verification: set `leaderboards[].last_checked`, use SOTA-safe wording (date + leaderboard URL + protocol variant), and flag unverified entries `enrichment_status: draft`. See [`docs/reports/PR_DESCRIPTION_BENCHMARKS.md`](./docs/reports/PR_DESCRIPTION_BENCHMARKS.md) for the full verification policy.

### Regenerate data locally

```bash
pnpm run generate:all
```

### Refresh GitHub stars and trending scores

```bash
pnpm run update:stars
pnpm run update:trending
pnpm run generate:all
```

For authenticated GitHub API access:

```bash
GITHUB_TOKEN=ghp_xxx pnpm run update:stars
```

### Find stale entries and reports

```bash
pnpm run check:stale
pnpm run report:enrichment
pnpm run report:debt
pnpm run audit:generated-prose
```

### Work on the website

```bash
pnpm --dir web install
pnpm --dir web dev
pnpm --dir web build
pnpm --dir web test:web
```

### Preview the data release locally

```bash
pnpm run generate:all
pnpm run prepare:data-release
```

The output appears in `.data-release/` and is not committed to `main`.

---

## Testing and Quality Gates

`pnpm run ci` is the full local gate. It runs:

- `pnpm run validate:all` — schema, taxonomy, structure, paths, references, internal links, editorial quality (changed and all)
- `pnpm run check:duplicates` — duplicate entry IDs and overlaps
- `pnpm run check:counts` — published counts match `data/stats.json`
- `pnpm run check:tool-facets` and `pnpm run check:tools-by-job` — generated tool guides are current
- migration enforcement for every vertical
- `pnpm test` — Node test suite (`tests/*.test.js`, including the MCP server) and the web Vitest suite
- `pnpm run generate:all` — regeneration succeeds and the data contract stays valid

Other focused checks:

| Command | Purpose |
|---|---|
| `pnpm test` | Unit tests for scripts, validators, and the MCP server |
| `pnpm --dir web run test:web` | Website tests |
| `pnpm run validate:editorial:all` | Full-catalog editorial quality gate |
| `pnpm run validate:data` | Validate the generated data contract |
| `pnpm run check:links` | Full link check (network) |
| `pnpm run validate:links` | Changed-file link check |
| `pnpm run check:a11y` | axe accessibility audit over the built website (build `web/` first) |
| `pnpm run check:stale` | Stale-content report |
| `node scripts/check-generated-fresh.js` | Verify generated docs and reports are current |

`--changed-only` modes use `git diff`, so untracked files show as "0 changed". Use the full validators for brand-new files.

---

## Automation and CI

AI Arsenal uses a scalable CI model:

- PRs validate changed content quickly.
- Global invariants are still checked.
- Generated data is verified but not committed on every merge.
- Scheduled workflows open batched maintenance PRs.
- The website deploys from `main` to GitHub Pages.

Key workflows:

| Workflow | File | Purpose |
|---|---|---|
| PR Validation | `.github/workflows/on-pr.yml` | Changed-file validation, global checks, generated data contract, changed-link checks, unit tests, accessibility, generated-doc freshness |
| Post-Merge Verification | `.github/workflows/on-merge.yml` | Full post-merge verification without committing generated files |
| Deploy to GitHub Pages | `.github/workflows/deploy-pages.yml` | Build `web/` and deploy the site on push to `main` |
| Data Release Refresh | `.github/workflows/data-refresh.yml` | Rebuild and publish generated JSON to the orphan `data-release` branch |
| Weekly Refresh | `.github/workflows/weekly.yml` | Weekly metrics, links, and trending PR |
| Monthly Digest & Snapshot | `.github/workflows/monthly.yml` | Monthly digest, stale report, and stats PR |
| Weekly Count Drift Check | `.github/workflows/count-drift.yml` | Scheduled check for count drift |
| Manual Maintenance | `.github/workflows/manual.yml` | Manual maintenance tasks |
| No-Skip-CI Enforcement | `.github/workflows/no-skip-ci.yml` | Reject commits that use `[skip ci]` |
| CodeQL | `.github/workflows/codeql.yml` | Static analysis for JavaScript |
| OSSF Scorecard | `.github/workflows/scorecard.yml` | Supply-chain security checks |
| Release | `.github/workflows/release.yml` | Release automation |

Read [`docs/automation-policy.md`](./docs/automation-policy.md) and [`docs/maintainer-runbook.md`](./docs/maintainer-runbook.md) for details.

---

## Contributing

Found a broken link, a missing tool, or an outdated fact? Open an issue or send a pull request. First-time contributors are welcome.

Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) first. Also see [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md) and [`GOVERNANCE.md`](./GOVERNANCE.md).

Before opening a PR:

```bash
pnpm run fix:changed
pnpm run validate:changed
pnpm run check:duplicates
```

For larger changes, run the full suite:

```bash
pnpm run ci
```

Important rules:

- Use templates or scaffold commands.
- Do not invent taxonomy values casually; update `TAXONOMY.md` only when justified.
- Entry IDs must be unique, kebab-case, and match the filename.
- Do not manually edit generated registries or `data/*.json`; change the source Markdown or generator and regenerate.
- Keep links real. Do not invent URLs. Verify sources and dates (YYYY-MM-DD).
- Substantive edits must meet the editorial quality gate and keep `enrichment_status` and `last_reviewed` accurate.
- Disclose AI assistance in PRs when relevant.
- Work on a branch; do not commit directly to `main`.

Read [`docs/contributor-guide.md`](./docs/contributor-guide.md) and [`docs/getting-started.md`](./docs/getting-started.md) for step-by-step help.

---

## Reports and Provenance

Audits and review reports live in [`docs/reports/`](./docs/reports/). Highlights:

- [`docs/reports/README.md`](./docs/reports/README.md) — report index
- [`docs/reports/full-review-2026-12-26/SPOTCHECK.md`](./docs/reports/full-review-2026-12-26/SPOTCHECK.md) — independent source spot-checks of promoted entries
- [`docs/reports/content-debt-report.md`](./docs/reports/content-debt-report.md) — content debt summary
- [`docs/generated-prose-audit.md`](./docs/generated-prose-audit.md) — generated prose quality audit
- [`docs/freshness-worklist.md`](./docs/freshness-worklist.md) — stale-entry triage worklist
- [`docs/status-drift-audit.md`](./docs/status-drift-audit.md) — status drift audit
- [`docs/editorial-baseline.json`](./docs/editorial-baseline.json) — baseline for the editorial quality gate

`enrichment_status` values (`draft`, `reviewed`, `verified`, and others) are defined in [`docs/provenance.md`](./docs/provenance.md). Reviews are source-based unless an entry says otherwise; they are not hands-on benchmarks.

---

## Project Principles

AI Arsenal follows five core pillars:

1. **Signal over noise** — curated, not aggregated
2. **Structure as feature** — schema discipline enables AI-native discovery
3. **Freshness as trust** — stale data is worse than no data
4. **Contributor delight** — low friction, high reward
5. **UI-ready from day 1** — the data layer is the product

These principles guide repository structure, schema choices, automation, and contribution rules.

---

## Important Files

| File | Purpose |
|---|---|
| [`AGENTS.md`](./AGENTS.md) | Instructions for coding agents working in this repository |
| [`AGENT.md`](./AGENT.md) | LLM/agent navigation map |
| [`CONTEXT.md`](./CONTEXT.md) | Dense generated repository summary |
| [`TAXONOMY.md`](./TAXONOMY.md) | Controlled vocabulary |
| [`PROGRESS.md`](./PROGRESS.md) | Population progress |
| [`CHANGELOG.md`](./CHANGELOG.md) | Change history |
| [`CONTRIBUTING.md`](./CONTRIBUTING.md) | Contributor guide |
| [`GOVERNANCE.md`](./GOVERNANCE.md) | Maintainer roles and decision process |
| [`SECURITY.md`](./SECURITY.md) | Security reporting policy |
| [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md) | Community standards |
| [`CITATION.cff`](./CITATION.cff) | Citation metadata |
| [`mcp/server.mjs`](./mcp/server.mjs) | MCP server (stdio, zero dependencies) |
| [`web/public/mcp.json`](./web/public/mcp.json) | MCP tool manifest |
| [`web/public/llms.txt`](./web/public/llms.txt) | LLM catalogue descriptor |
| [`web/public/skill.md`](./web/public/skill.md) | Agent skill descriptor |
| [`schemas/README.md`](./schemas/README.md) | Schema system overview |
| [`scripts/README.md`](./scripts/README.md) | Automation script reference |
| [`templates/README.md`](./templates/README.md) | Entry template guide |
| [`docs/getting-started.md`](./docs/getting-started.md) | Beginner-friendly setup guide |
| [`docs/contributor-guide.md`](./docs/contributor-guide.md) | Step-by-step contribution guide |
| [`docs/content-model.md`](./docs/content-model.md) | Content model details |
| [`docs/editorial-rubric.md`](./docs/editorial-rubric.md) | Editorial quality rules |
| [`docs/data-api.md`](./docs/data-api.md) | Generated JSON API guide |
| [`docs/data-release.md`](./docs/data-release.md) | Dedicated `data-release` branch guide |
| [`docs/llm-agent-guide.md`](./docs/llm-agent-guide.md) | LLM and agent usage guide |
| [`docs/maintainer-runbook.md`](./docs/maintainer-runbook.md) | Maintainer operations guide |
| [`docs/automation-policy.md`](./docs/automation-policy.md) | Automation and CI policy |
| [`docs/growth-playbook.md`](./docs/growth-playbook.md) | Discovery, sharing, and launch plan with source notes |
| [`docs/provenance.md`](./docs/provenance.md) | Content provenance and `enrichment_status` meanings |
| [`docs/release-process.md`](./docs/release-process.md) | Release process |
| [`docs/troubleshooting.md`](./docs/troubleshooting.md) | Common errors and fixes |
| [`docs/faq.md`](./docs/faq.md) | Frequently asked questions |
| [`docs/reports/README.md`](./docs/reports/README.md) | Reports index |
| [`meta/prompt-templates/README.md`](./meta/prompt-templates/README.md) | Prompt templates for agents |

---

## FAQ

### Is this a website?

Yes — and it lives in this repository. `web/` is a Vite/React app deployed to GitHub Pages (`knarayanareddy.github.io/AI-Arsenal`), with per-entry pages pre-rendered at build time. The content and data layer (`content/`, `data/`) remains the source of truth, so the repo also works as a browsable GitHub knowledge base and a JSON API on its own.

### Can agents query the catalogue over MCP?

Yes. Run `node mcp/server.mjs` as a stdio MCP server in any MCP client. It exposes `search_arsenal`, `get_entry_dossier`, `list_architectures`, and `compare_entries` from `web/public/mcp.json`. See [MCP Server](#mcp-server).

### Why Markdown instead of a database?

Markdown keeps the project forkable, reviewable, versioned, and contributor-friendly. YAML frontmatter provides the database-like structure, and JSON Schema enforces it.

### Why so much schema validation?

The schema layer is the quality guarantor. It makes the content queryable, comparable, and safe for UI, API, and LLM consumers. The editorial gate adds substance checks on top of structural validity.

### Should contributors edit `data/*.json`?

Usually no. Data files are generated. Edit Markdown content, then let automation regenerate the data layer.

### Why not auto-commit generated files on every merge?

Because it creates git history noise and merge conflicts at scale. Generated files are refreshed through batched automation PRs and the `data-release` branch instead.

### How current are the entries?

Every reviewed entry carries `last_reviewed` and `enrichment_status`. `pnpm run check:stale` and the freshness reports show what needs another look. See [`docs/provenance.md`](./docs/provenance.md).

### Where do I report a problem or a security issue?

Open an issue for content or tooling problems. For security issues, follow [`SECURITY.md`](./SECURITY.md); do not open a public issue.

---

## Security

- Report vulnerabilities as described in [`SECURITY.md`](./SECURITY.md).
- Never commit secrets, tokens, or private data. Link-check and star-refresh workflows read `GITHUB_TOKEN` from the workflow environment only.
- The MCP server reads local JSON files under `data/` (or `AI_ARSENAL_DATA_DIR`) and writes protocol messages to stdout only. It makes no network calls.
- External links and sources are checked by automation, but content is informational. Verify commands and code before you run them.

---

## Share AI Arsenal

If this catalogue saves you time:

- **Star the repository** at [knarayanareddy/AI-Arsenal](https://github.com/knarayanareddy/AI-Arsenal). Stars help more engineers find it.
- **Share the live site** when a teammate asks which AI tool to use: [knarayanareddy.github.io/AI-Arsenal](https://knarayanareddy.github.io/AI-Arsenal/).
- **Send one good entry** instead of ten average ones. See [Contributing](#contributing).

---

## License

- Code, scripts, schemas, and website: MIT. See [`LICENSE`](./LICENSE).
- Curated content under `content/`: CC-BY-4.0. See [`LICENSE-CONTENT`](./LICENSE-CONTENT).

When you reuse content, attribute AI Arsenal contributors and link to the repository. Citation metadata is in [`CITATION.cff`](./CITATION.cff).
