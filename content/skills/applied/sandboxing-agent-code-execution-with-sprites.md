---
id: sandboxing-agent-code-execution-with-sprites
title: "Sandboxing Agent Code Execution with Fly Sprites and Datasette"
entry_type: guide
section: skills
description: "Give a data agent an isolated Linux computer for Bash and Python, with offline-by-default networking, explicit host approvals, and disposable per-conversation state"
tags:
  - agents
  - security
  - tool-use
  - guardrails
related_entries:
  - agent-design
  - structured-output-and-tool-use
  - llm-observability
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Sources: Simon Willison (2026-12-15), Fly.io Sprites 2.0 launch post (2026-12-15), and datasette-agent-sandbox-sprites README (repo created 2026-12-15). Read all three; no Fly account, Sprites token, or paid sandbox was used. Security policy details are quoted from the plugin README and vendor post."
---

## Overview

A data agent that can only run SQL is limited when it needs to clean a CSV, extract an archive, or run a Python library. Giving that agent an arbitrary shell on the host is worse. The `datasette-agent-sandbox-sprites` plugin, demonstrated by Simon Willison on 2026-12-15, connects Datasette Agent to Fly Sprites 2.0: each conversation gets its own Sprite, the agent receives 12 sandbox tools, and every Sprite starts offline. The user must approve any network access. Fly's launch post describes the underlying product as a persistent Linux computer for agents with host-enforced network policy and credentials kept outside the VM.

## Why It's in the Arsenal

Agent frameworks usually describe tool permissions at the prompt or application layer; they rarely show how to isolate the code a tool runs. This guide fills that gap with a concrete boundary: untrusted code runs in a separate VM, network policy is enforced outside it, and the agent must ask before reaching a host. It complements [Agent Design](./agent-design.md) and [Structured Output & Tool Use](./structured-output-and-tool-use.md), which cover loop design and argument validation, not execution isolation.

## Key Features

- The plugin installs `datasette-agent-sandbox`, which provides 12 sandbox tools, approval dialogs, and Datasette integration; the Sprites backend runs Bash and Python inside a Sprite.
- Each conversation gets its own Sprite; the agent can clean a copy of selected tables, query live rows, bring back a SQLite database, or download files.
- New Sprites start offline. `request_internet_access(hosts=[...])` asks for exact hostnames, `request_internet_access()` asks for unrestricted access, `disable_internet_access()` restores deny-all immediately, and `sandbox_info()` shows policy and capabilities.
- Sprites 2.0 adds checkpoint forking, custom images, SSH and systemd, private networking with service grants, and a scoped Fly connector that reaches selected Machines or Managed Postgres without putting credentials in the VM.
- The plugin supports a SQLite snapshot limit up to 1 GiB by default, `exec_with_datasette` runs up to 300 seconds, and an internal database can be kept persistent.
- A per-install encryption key protects stored provider secrets; secrets can also come from `DATASETTE_SECRETS_SPRITES_API_KEY` in the environment.

## Architecture / How It Works

Datasette Agent calls the sandbox tools; the base plugin handles approvals and the Sprites backend translates tool calls to the Sprites 2 API. The provider uses the versioned API (the README links `beta-2026-12-01`) and reads back network rules from Fly to verify a policy change. The policy applies to every process in that Sprite. Before exposing the guest to agent tools, the backend applies the offline policy and checks it; before sharing uploaded data through the database tools, it returns the Sprite to offline mode. Fly's own security boundary sits on the host, so an agent inside the VM cannot edit the network rules, and API tokens used by connectors stay outside the guest.

## Getting Started

Install the plugin in the same environment as Datasette:

```bash
datasette install datasette-agent-sandbox-sprites
```

Create a one-time secrets encryption key and start Datasette with it:

```bash
(umask 077; set -C; datasette secrets generate-encryption-key > "$HOME/.datasette-sandbox.key")
datasette --root --internal internal.db -s 'plugins.datasette-secrets.encryption-key.$file' "$HOME/.datasette-sandbox.key"
```

Follow the root link to `/-/secrets` and set `SPRITES_API_KEY` to a raw Sprites 2 organisation token. The token needs permission to create, inspect, and delete Sprites, manage network policies, transfer files, and execute commands including WebSocket exec. Configure a model that supports tools, open `/-/agent`, and test with a narrow task: ask for internet access to one host, fetch a page, disable internet access, then extract the title with Python. Inspect and delete sandboxes at `/-/agent-sandboxes`.

A minimal configuration for a multi-backend setup:

```yaml
plugins:
  datasette-agent-sandbox:
    backend: sprites
    max_database_mb: 256
    allow_inserts: false
  datasette-agent-sandbox-sprites:
    cwd: /tmp
```

## Use Cases

1. **Data cleaning beyond SQL:** an operator uploads a CSV, the agent runs Python to normalise values in a Sprite, and only the resulting SQLite table or file comes back.
2. **Untrusted document processing:** an agent extracts or transforms an uploaded archive or script without receiving host filesystem access.
3. **Per-customer agents:** fork a seed Sprite with the right image and tools so each customer conversation starts from a known checkpoint.
4. **Approval-gated web access:** a research task can reach approved documentation hosts, then return to offline mode before touching private tables.

## Strengths

The network boundary is the strongest part: offline is the default, exact hostnames must be approved, and the policy is read back from the provider. Per-conversation Sprites contain damage from a bad Python or shell command and simplify cleanup. Checkpoint forking is useful when many conversations need the same preinstalled toolchain.

## Limitations / When NOT to Use

This is a managed, billable service: the README warns that the first operation needing a guest creates a Sprite and can incur charges, and a Sprite can outlive Datasette. The plugin is new (created 2026-12-15), and neither Simon's post nor the README reports a security audit or performance benchmark. Switching to or from unrestricted access can restart the Sprite and interrupt processes. Re-enabling network access can expose data already on the guest, so the README recommends separate conversations for web scraping and private data cleaning. Avoid this plugin when you cannot use an external sandbox provider, need Windows guests, or have not defined a data-retention policy for Sprite snapshots and audit logs.

## Integration Patterns

Keep the agent's SQL tools read-only unless `allow_inserts` is intentional, and route all execution through the sandbox tools rather than a generic shell. Pair the setup with [Agent Design](./agent-design.md) for step budgets and approvals, and with [LLM Observability](./llm-observability.md) so each sandbox call has a trace and correlation ID. For an end-to-end data example, combine it with [Running Local LLMs in Datasette](./running-local-llms-in-datasette.md) when data must stay on the machine.

## Resources

- [Using Fly Sprites as a sandboxed code execution environment for Datasette Agent](https://simonwillison.net/2026/Dec/15/fly-sprites-datasette-agent/) — 2026-12-15.
- [Fly.io: Sprites 2.0](https://fly.io/blog/sprites-2/)
- [datasette-agent-sandbox-sprites repository](https://github.com/datasette/datasette-agent-sandbox-sprites)
- [datasette-agent-sandbox-sprites on PyPI](https://pypi.org/project/datasette-agent-sandbox-sprites/)
- [datasette-agent-sandbox](https://github.com/datasette/datasette-agent-sandbox)
- [Datasette Advent Day 15 video](https://datasette.io/videos/day-15-fly-sprites)
- [Agent Design](./agent-design.md)
- [LLM Observability](./llm-observability.md)

## Buzz & Reception

Fly.io announced Sprites 2.0 as generally available on 2026-12-15, the same day Simon Willison published the Datasette Agent demo. The plugin repository was created on 2026-12-15 and had one commit when fetched on 2026-12-28, so treat it as an early integration. No independent security review or production case study was identified.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
