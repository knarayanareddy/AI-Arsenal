---
id: malm
name: Malm
type: tool
job:
  - evaluation
description: Open-source evals that run real tasks against a CLI or MCP server with Claude Code, Codex, or OpenCode
url: https://github.com/malmhq/malm
cost_model: open-source
pricing_detail: Apache-2.0 CLI and local server are free to self-host with Docker; Malm Cloud is an optional hosted server; model and sandbox usage is billed by your providers.
tags:
  - agents
  - evaluation
  - mcp
  - local
  - code-gen
free_tier: true
free_tier_limits: Open-source CLI, local server, and Malm plugin are free; model API keys and optional hosted sandbox providers are billed separately.
maturity: alpha
stack:
  - typescript
self_hostable: true
open_source: true
source_url: https://github.com/malmhq/malm
docs_url: https://docs.malmhq.com/
github_url: https://github.com/malmhq/malm
alternatives:
  - promptfoo
  - inspect-ai
  - openai-evals
integrates_with:
  - claude-code
  - openai-codex-cli
  - opencode
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: watching
verdict_rationale: A focused way to test CLI and MCP products the way coding agents actually use them; the project is only weeks old, so API and runner stability are unproven.
status: active
phase: evaluation-and-observability
audience:
  - prototype
  - research
best_when:
  - You ship a CLI, MCP server, plugin, or docs set and want to see where Claude Code, Codex, or OpenCode get stuck using it.
  - You need evals that record real commands and tool calls in a sandbox instead of trusting the agent's final answer.
  - You want an open-source runner that keeps task definitions in eval.json and runs locally.
avoid_when:
  - You need production user-analytics or long-term trace storage, because Malm is an evaluation runner, not an observability backend.
  - You cannot run Docker locally or supply keys for Anthropic, OpenAI, DeepSeek, or OpenCode Go, since a first task needs one of them.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: github.com/malmhq/malm and docs.malmhq.com; Apache-2.0, alpha, eval.json tasks, records commands and tool calls, local Docker or E2B sandbox. Independent Digital Intelligence profile: https://digitalintelligence.review/company/malmhq — product and operator record. No hands-on test.'
corresponding_project_entry: null
---

## Overview

Malm is an open-source evaluation runner for agent-facing products. Instead of grading only a final answer, it gives coding agents like Claude Code, Codex, or OpenCode a task against your CLI, MCP server, plugin, or documentation, records the commands and tool calls in a sandbox, and reports where the agent got stuck. Tasks live in an eval.json file, and reports are graded from the recorded evidence.

## Why It's in the Arsenal

Most evaluation tools assume your product is an HTTP chat endpoint. Tools such as MCP servers and CLIs are judged by whether an agent can discover and use them, which requires running a real agent loop and capturing tool calls. Malm covers that gap with an open-source runner, local sandboxing, and a plugin that helps a coding agent write and read its own evals. The project is very new, so it belongs on the watch list rather than as a default CI dependency.

## Key Features

- Evals described in one eval.json for a CLI, MCP server, plugin, or docs set.
- Runs tasks through Claude Code, Codex, and OpenCode and records every command and tool call.
- Sandboxed execution in local Docker by default, with E2B or SlashInfra as hosted options.
- Reports grade tasks from recorded evidence rather than from what the agent claims it did.
- Malm plugin and Skills help a coding agent set up, run, and read evaluations.

## Architecture / How It Works

The CLI starts a local server and web UI, reads task definitions from eval.json, and launches an agent against the product inside a sandbox. A Docker container is the default execution environment; hosted sandbox providers can be selected after storing their keys. The runner captures the command stream, tool calls, and filesystem state, then an evaluator produces a per-task result. Model provider secrets are stored in the server's secret store and used to call Anthropic, OpenAI, DeepSeek, or OpenCode Go. Because the agent's own narration is not the grading input, evidence must be present in the recorded transcript for a task to pass.

## Getting Started

Install the CLI from npm, start the local server, and add a model provider key:

```bash
npm install -g @malmhq/malm
malm server up
malm secrets add anthropic --use model --from-env ANTHROPIC_API_KEY
```

The server prints the web UI password location on startup. Follow the quickstart to define a first eval.json, then run it against a small task so the recorded commands and grading output can be inspected.

## Use Cases

- Checking whether a coding agent can install and use a new MCP server without reading its source.
- Running a regression suite after changing CLI help text or command names.
- Comparing how Claude Code, Codex, and OpenCode approach the same task against your product.
- Testing documentation by asking an agent to complete a workflow using only the docs as guidance.

## Strengths

- It evaluates the actual agent-product interaction, which is closer to how MCP servers and CLIs are adopted than a synthetic chat prompt.
- Runs locally under Apache-2.0, with task definitions that can be versioned beside the product.
- Evidence-based grading does not depend on the tested agent reporting its own success.
- The plugin and Skills reduce the setup work for teams already using coding agents.

## Limitations / When NOT to Use

The project was created on 2026-12-06 and is explicitly young; command names, eval format, and sandbox behaviour may change. Local runs need Docker or a compatible runtime with at least 6 GiB of memory, plus a model API key before the first task. It does not provide long-term production tracing, dashboards, or alerting, and it does not replace unit tests for deterministic CLI logic. Hosted sandboxes and cloud servers add services outside the open-source core, and results depend on the agent and judge models chosen.

## Integration Patterns

- Put eval.json in the product repository and run Malm in CI on release branches.
- Use local Docker for developer runs and E2B or another hosted sandbox for parallel CI jobs.
- Pair each eval with a small deterministic check plus a rubric so flaky agent behaviour is not hidden by a single score.
- Feed failed transcripts back into the MCP tool descriptions or CLI help and rerun the same task set.

## Resources

- [Malm GitHub repository](https://github.com/malmhq/malm)
- [Malm documentation](https://docs.malmhq.com/)
- [Malm website](https://malmhq.com/)

## Buzz & Reception

Malm was published on 2026-12-06 and is maintained under the MalmHQ organisation; its public site links evaluations of real products. No independent third-party review was fetched on 2026-12-26, so adoption is not yet established.
