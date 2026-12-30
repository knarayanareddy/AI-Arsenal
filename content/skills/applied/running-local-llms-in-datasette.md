---
id: running-local-llms-in-datasette
title: "Running Local LLMs in Datasette for Data Workflows"
entry_type: guide
section: skills
description: "Connect Datasette Agent to llama.cpp through datasette-llama-server so SQLite and CSV analysis can run with local GGUF models, including offline use"
tags:
  - llm
  - local
  - data
  - tool-use
  - self-hosted
related_entries:
  - agent-design
  - context-engineering
  - structured-output-and-tool-use
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Primary sources: Simon Willison, Running local LLMs like Qwen inside Datasette (2026-12-09) and the datasette-llama-server README (repo created 2026-12-05). Read both pages and verified the plugin, PyPI, and Datasette Agent links; no local install or model download was run."
---

## Overview

Datasette can run a local language model beside its databases through `datasette-llama-server`, a plugin that starts llama.cpp's `llama-server` as a subprocess. Simon Willison demonstrated the setup on 2026-12-09 with Qwen 3.5 4B (2.7 GB) and Qwen 4 35B-A3B (58.8 GB) to explore data, answer questions, and build a dashboard with Datasette Apps. Once a GGUF model is downloaded, the workflow can run offline: prompts, query results, and model output stay on the machine.

## Why It's in the Arsenal

Most data-agent guides assume a hosted model endpoint. This guide shows the local-first alternative when the data is sensitive, the network is unreliable, or a subscription is unnecessary. It pairs with [Agent Design](./agent-design.md) for tool loops and [Context Engineering](./context-engineering.md) for deciding what schema and row samples the model sees. The plugin also exposes local models through the LLM CLI layer, so the same server can serve Datasette Agent and other LLM-based tools.

## Key Features

- Router-mode `llama-server` runs as a subprocess and can download, load, and unload multiple GGUF models instead of managing one process per model.
- A management page at `/-/llama-server` lists installed models, disk space, download progress, context length, image support, and an "Enabled in Datasette" switch.
- Model search in the browser uses the Hugging Face public API and filters to models whose chat template supports tool calls, which Datasette Agent needs.
- Configuration includes `path`, `port`, `args`, `autostart`, `sleep_idle_seconds`, `stop_idle_seconds`, `base_url`, and `api_key`. The default keeps at most two models in memory and unloads the least recently used one when a third is needed.
- Security defaults keep `llama-server` on `127.0.0.1`, give each launch a random API key, disable the llama-server web UI, and stop the subprocess when Datasette exits.

## Architecture / How It Works

Datasette loads the plugin in the same Python environment as the application. The plugin finds the `llama-server` binary from an explicit `path`, the macOS companion package, or `PATH`, then starts it on a free local port. Models live in the standard Hugging Face cache (`HF_HUB_CACHE`, `HF_HOME/hub`, or `~/.cache/huggingface/hub`). Datasette Agent sends prompts to a model through the local server, and the plugin starts the server lazily on the first prompt or when an operator opens the management page. Idle models unload after 15 minutes by default; the whole process stops after 30 minutes idle. If `base_url` points at an existing `llama-server`, the plugin only connects to it and does not manage its lifecycle.

## Getting Started

The shortest path from Simon's post, for an existing SQLite file:

```bash
uvx --with datasette-apps \
  --with datasette-llama-server-mac \
  --with datasette-agent \
  datasette content.db --root --internal internal.db
```

Then open the root link, go to `/-/llama-server`, install a tool-calling GGUF such as a Qwen model, and enable it for Datasette. For a persistent installation in an existing Datasette environment:

```bash
datasette install datasette-llama-server
datasette serve data.db --internal internal.db
```

A minimal `datasette.yaml` with explicit lifecycle settings:

```yaml
plugins:
  datasette-llama-server:
    path: /opt/homebrew/bin/llama-server
    port: 8091
    args: ["--models-max", "1"]
    autostart: false
    sleep_idle_seconds: 900
    stop_idle_seconds: 1800
```

The plugin supports macOS and Linux; the README states Windows is not supported.

## Use Cases

1. **Private SQLite analysis:** ask questions over an internal database without sending schemas, rows, or prompts to a hosted API.
2. **Offline dashboard building:** use Datasette Apps with a local model on a laptop after the model files are downloaded.
3. **Model comparison:** switch between a small 4B model and a larger MoE GGUF from the same management page to see where tool calling or SQL generation breaks.
4. **Shared local server:** point `base_url` at an already-running `llama-server` so several tools use one model process.

## Strengths

The plugin makes a local model look like a normal Datasette Agent model, with a visible management page and no separate API gateway. The security defaults avoid exposing the model server on the network or leaking a static key in the process list. The lifecycle settings fit laptop use: models do not occupy memory until someone prompts, and the process stops when it is no longer needed.

## Limitations / When NOT to Use

The local model must support tool calls, and small models may still produce invalid SQL or call tools incorrectly; this setup does not add a query validator. macOS and Linux are supported, but Windows is not. Disk and RAM requirements are driven by the chosen GGUF: the demo's 58.8 GB model is not a laptop default. The plugin is new (repository created 2026-12-05), and the source article is a demo rather than a controlled benchmark. Avoid it when your organisation requires central model access controls, audit logs, or GPUs that cannot be attached to the Datasette host; use a hosted endpoint or a managed gateway there.

## Integration Patterns

Pair the local model with a read-only database connection or a SQL allowlist when the agent can run queries. Use [Structured Output & Tool Use](./structured-output-and-tool-use.md) to validate tool arguments before executing them. If the agent needs to run Python or Bash outside SQL, connect a sandbox backend such as the Fly Sprites plugin covered in [Sandboxing Agent Code Execution with Sprites](./sandboxing-agent-code-execution-with-sprites.md). For a system-level view, compare against the [Local-First Stack](../../architectures/reference-stacks/local-first.md).

## Resources

- [Running local LLMs like Qwen inside Datasette (Advent Day 9)](https://simonwillison.net/2026/Dec/9/running-local-llms/) — 2026-12-09.
- [datasette-llama-server repository](https://github.com/datasette/datasette-llama-server)
- [datasette-llama-server on PyPI](https://pypi.org/project/datasette-llama-server/)
- [Datasette Agent](https://agent.datasette.io/)
- [Datasette plugins documentation](https://docs.datasette.io/en/latest/internals.html)
- [Agent Design](./agent-design.md)
- [Structured Output & Tool Use](./structured-output-and-tool-use.md)
- [Local-First Stack](../../architectures/reference-stacks/local-first.md)

## Buzz & Reception

Simon Willison published the demo as Advent Day 9 on 2026-12-09, calling `datasette-llama-server` a brand-new plugin. The repository was created on 2026-12-05 and had 34 commits when checked on 2026-12-28. No independent benchmark or production case study was identified; the evidence here is the demo and the plugin README.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
